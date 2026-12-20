
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItemById } from '../services/api.js';

export const ItemDetailPage = () => {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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
                    </div>
                </div>
            </div>
        </div>
    );
};
