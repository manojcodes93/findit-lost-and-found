
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {
    getItems,
    getReceivedClaims,
    getMyClaims
} from '../services/api.js';

export function Dashboard() {
    const { user, loading: authLoading } = useAuth();

    const [myItems, setMyItems] = useState([]);
    const [receivedClaims, setReceivedClaims] = useState([]);
    const [submittedClaims, setSubmittedClaims] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (authLoading || !user) return;

        const loadDashboard = async () => {
            try {
                setLoading(true);
                setError('');

                const [items, received, submitted] = await Promise.all([
                    getItems(),
                    getReceivedClaims(),
                    getMyClaims()
                ]);

                const userItems = items.filter(item =>
                    String(item.reportedBy?._id || item.reportedBy) ===
                    String(user._id)
                );

                setMyItems(userItems);
                setReceivedClaims(received);
                setSubmittedClaims(submitted);
            } catch (err) {
                console.error('Dashboard loading failed:', err);
                setError(
                    err.response?.data?.message ||
                    'Unable to load dashboard data.'
                );
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [user, authLoading]);

    if (authLoading || loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-gray-500">
                    Loading your dashboard...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="bg-red-50 text-red-700 p-5 rounded-xl">
                    {error}
                </div>
            </div>
        );
    }

    const stats = [
        {
            title: 'My Items',
            value: myItems.length,
            description: 'Items you have reported'
        },
        {
            title: 'Contact Requests Received',
            value: receivedClaims.length,
            description: 'People responding to your listings'
        },
        {
            title: 'Requests Submitted',
            value: submittedClaims.length,
            description: 'Requests you have submitted'
        }
    ];

    const formatDate = date => {
        if (!date) return 'Date unavailable';

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            pending: 'bg-amber-100 text-amber-700',
            accepted: 'bg-green-100 text-green-700',
            rejected: 'bg-red-100 text-red-700'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                styles[status] || 'bg-gray-100 text-gray-600'
            }`}>
                {status || 'Pending'}
            </span>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6 py-12">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
                    <div>
                        <p className="text-teal-600 font-semibold text-sm mb-2">
                            YOUR ACCOUNT
                        </p>

                        <h1 className="text-3xl font-bold text-slate-900">
                            Welcome back, {user?.name}
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Here's an overview of your FindIt activity.
                        </p>
                    </div>

                    <Link
                        to="/report"
                        className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-semibold text-center transition"
                    >
                        + Report an Item
                    </Link>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {stats.map(stat => (
                        <div
                            key={stat.title}
                            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
                        >
                            <p className="text-gray-500 text-sm font-medium">
                                {stat.title}
                            </p>

                            <h2 className="text-4xl font-bold text-slate-900 mt-3">
                                {stat.value}
                            </h2>

                            <p className="text-gray-400 text-sm mt-2">
                                {stat.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* My Items */}
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-xl font-bold text-slate-900">
                            My Reported Items
                        </h2>

                        <Link
                            to="/browse"
                            className="text-teal-600 font-semibold text-sm hover:underline"
                        >
                            Browse items
                        </Link>
                    </div>

                    {myItems.length === 0 ? (
                        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
                            <p className="text-gray-500">
                                You haven't reported any items yet.
                            </p>

                            <Link
                                to="/report"
                                className="inline-block mt-4 text-teal-600 font-semibold hover:underline"
                            >
                                Report your first item
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {myItems.map(item => (
                                <Link
                                    key={item._id}
                                    to={`/item/${item._id}`}
                                    className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition"
                                >
                                    {item.imageUrl ? (
                                        <img
                                            src={`http://localhost:5000${item.imageUrl}`}
                                            alt={item.title}
                                            className="w-full h-44 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-44 bg-gray-100 flex items-center justify-center text-gray-400">
                                            No image available
                                        </div>
                                    )}

                                    <div className="p-5">
                                        <div className="flex justify-between items-center gap-2 mb-3">
                                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                                item.type === 'lost'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-green-100 text-green-700'
                                            }`}>
                                                {item.type}
                                            </span>

                                            <span className="text-xs text-gray-400">
                                                {formatDate(item.date)}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-slate-900">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-2">
                                            {item.location || 'Location unavailable'}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/* Received Contact Requests */}
                <section className="mb-12">
                    <h2 className="text-xl font-bold text-slate-900 mb-5">
                        Contact Requests Received
                    </h2>

                    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                        {receivedClaims.length === 0 ? (
                            <p className="p-8 text-center text-gray-500">
                                No contact requests received yet.
                            </p>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {receivedClaims.map(claim => (
                                    <div key={claim._id} className="p-6">

                                        <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-900">
                                                    {claim.item?.title || 'Item'}
                                                </h3>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    {claim.item?.type === 'lost'
                                                        ? 'Someone found your lost item'
                                                        : 'Someone believes this is their item'}
                                                </p>

                                                <p className="text-sm text-gray-500 mt-2">
                                                    Submitted by: {claim.user?.name || 'User'}
                                                </p>

                                                <p className="text-xs text-gray-400 mt-1">
                                                    {formatDate(claim.date)}
                                                </p>
                                            </div>

                                            <StatusBadge status={claim.status} />
                                        </div>

                                        <div className="mt-5 bg-gray-50 rounded-xl p-4 space-y-3">
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Contact Number
                                                </p>

                                                <a
                                                    href={`tel:${claim.phone}`}
                                                    className="font-medium text-teal-600 hover:underline"
                                                >
                                                    {claim.phone || 'Not provided'}
                                                </a>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Email Address
                                                </p>

                                                <a
                                                    href={`mailto:${claim.email}`}
                                                    className="font-medium text-teal-600 hover:underline"
                                                >
                                                    {claim.email || 'Not provided'}
                                                </a>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Location
                                                </p>

                                                <p className="font-medium text-slate-800">
                                                    {claim.location || 'Not provided'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Submitted Requests */}
                <section>
                    <h2 className="text-xl font-bold text-slate-900 mb-5">
                        Contact Requests Submitted
                    </h2>

                    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                        {submittedClaims.length === 0 ? (
                            <p className="p-8 text-center text-gray-500">
                                You haven't submitted any contact requests yet.
                            </p>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {submittedClaims.map(claim => (
                                    <div
                                        key={claim._id}
                                        className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                                    >
                                        <div>
                                            <h3 className="font-semibold text-slate-900">
                                                {claim.item?.title || 'Item'}
                                            </h3>

                                            <p className="text-xs text-gray-400 mt-1">
                                                {formatDate(claim.date)}
                                            </p>
                                        </div>

                                        <StatusBadge status={claim.status} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
}
