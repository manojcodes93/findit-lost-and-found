
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getItemById, submitClaim } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export const ItemDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState(user?.email || '');
    const [location, setLocation] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchItem = async () => {
            try {
                setLoading(true);
                const data = await getItemById(id);
                setItem(data);
            } catch (err) {
                console.error(err);
                setError('Unable to find this item.');
            } finally {
                setLoading(false);
            }
        };

        fetchItem();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate('/auth');
            return;
        }

        try {
            setSubmitting(true);
            setFormError('');
            setSuccess('');

            await submitClaim(id, {
                phone,
                email,
                location
            });

            setSuccess('Your contact details have been sent to the item owner.');
            setShowForm(false);

        } catch (err) {
            setFormError(
                err.response?.data?.message ||
                'Unable to submit your request.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="p-12 text-center">Loading item...</div>;
    }

    if (error || !item) {
        return (
            <div className="p-12 text-center">
                <p className="text-red-600">{error || 'Item not found.'}</p>
                <Link to="/browse" className="text-teal-600 mt-4 inline-block">
                    Back to Browse
                </Link>
            </div>
        );
    }

    const isOwner = user && (
        user._id === item.reportedBy?._id ||
        user._id === item.reportedBy
    );

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-6">

                <Link to="/browse" className="text-teal-600 font-medium">
                    ← Back to Browse
                </Link>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-6">

                    {item.imageUrl && (
                        <img
                            src={`http://localhost:5000${item.imageUrl}`}
                            alt={item.title}
                            className="w-full max-h-[450px] object-cover"
                        />
                    )}

                    <div className="p-8">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            item.type === 'lost'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-green-100 text-green-700'
                        }`}>
                            {item.type}
                        </span>

                        <h1 className="text-3xl font-bold text-slate-900 mt-4">
                            {item.title}
                        </h1>

                        <p className="text-gray-600 mt-4 leading-7">
                            {item.description || 'No description provided.'}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-5 mt-8 border-t pt-6">
                            <div>
                                <p className="text-sm text-gray-400">Category</p>
                                <p className="font-semibold text-slate-800">
                                    {item.category || 'Uncategorized'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">Location</p>
                                <p className="font-semibold text-slate-800">
                                    {item.location || 'Not specified'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">Reported by</p>
                                <p className="font-semibold text-slate-800">
                                    {item.reportedBy?.name || 'Community member'}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">Date reported</p>
                                <p className="font-semibold text-slate-800">
                                    {item.date
                                        ? new Date(item.date).toLocaleDateString()
                                        : 'Unavailable'}
                                </p>
                            </div>
                        </div>

                        {!isOwner && (
                            <div className="mt-8 border-t pt-6">
                                {success && (
                                    <p className="text-green-700 bg-green-50 p-3 rounded-lg mb-4">
                                        {success}
                                    </p>
                                )}

                                {!showForm ? (
                                    <button
                                        onClick={() => {
                                            if (!user) {
                                                navigate('/auth');
                                                return;
                                            }
                                            setEmail(user.email || '');
                                            setShowForm(true);
                                        }}
                                        className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700"
                                    >
                                        {item.type === 'lost'
                                            ? 'I Found This Item'
                                            : 'This Is My Item'}
                                    </button>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <h2 className="text-xl font-bold text-slate-900">
                                            Submit Your Contact Details
                                        </h2>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">
                                                Contact Number
                                            </label>
                                            <input
                                                type="tel"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="w-full border rounded-lg px-4 py-3"
                                                placeholder="Enter your phone number"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full border rounded-lg px-4 py-3"
                                                placeholder="Enter your email"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">
                                                Location
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={location}
                                                onChange={(e) => setLocation(e.target.value)}
                                                className="w-full border rounded-lg px-4 py-3"
                                                placeholder="Enter your current location"
                                            />
                                        </div>

                                        {formError && (
                                            <p className="text-red-600 text-sm">
                                                {formError}
                                            </p>
                                        )}

                                        <div className="flex gap-3">
                                            <button
                                                type="submit"
                                                disabled={submitting}
                                                className="flex-1 bg-teal-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                                            >
                                                {submitting ? 'Submitting...' : 'Submit Details'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setShowForm(false)}
                                                className="px-5 border rounded-lg"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
