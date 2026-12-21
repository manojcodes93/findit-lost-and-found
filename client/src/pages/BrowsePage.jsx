
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getItems } from '../services/api.js';

export const BrowsePage = () => {
    const [searchParams] = useSearchParams();

    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState(
        searchParams.get('type') || ''
    );
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await getItems({
                    type: typeFilter || undefined,
                    search: search || undefined
                });

                setItems(Array.isArray(data) ? data : []);
            } catch (err) {
                setError('Unable to load items.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchItems();
    }, [search, typeFilter]);

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-6">

                <div className="mb-8">
                    <p className="text-teal-600 font-semibold text-sm mb-2">
                        EXPLORE THE COMMUNITY
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Browse Items
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Search through reported lost and found belongings.
                    </p>
                </div>

                <div className="bg-white rounded-xl p-5 border border-gray-100 mb-8 flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search items..."
                        className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    />

                    <select
                        value={typeFilter}
                        onChange={e => setTypeFilter(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-lg bg-white"
                    >
                        <option value="">All Items</option>
                        <option value="lost">Lost Items</option>
                        <option value="found">Found Items</option>
                    </select>
                </div>

                {loading ? (
                    <p className="text-center text-gray-500 py-12">
                        Loading items...
                    </p>
                ) : error ? (
                    <p className="text-center text-red-600 py-12">
                        {error}
                    </p>
                ) : items.length === 0 ? (
                    <div className="bg-white rounded-xl p-12 text-center">
                        <h2 className="text-xl font-semibold text-slate-800">
                            No items found
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Try another search or filter.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.map(item => (
                            <Link
                                key={item._id}
                                to={`/item/${item._id}`}
                                className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition"
                            >
                                {item.imageUrl ? (
                                    <img
                                        src={`http://localhost:5000${item.imageUrl}`}
                                        alt={item.title}
                                        className="w-full h-52 object-cover"
                                    />
                                ) : (
                                    <div className="h-52 bg-gray-100 flex items-center justify-center text-gray-400">
                                        No image available
                                    </div>
                                )}

                                <div className="p-5">
                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                        item.type === 'lost'
                                            ? 'bg-red-100 text-red-700'
                                            : 'bg-green-100 text-green-700'
                                    }`}>
                                        {item.type}
                                    </span>

                                    <h2 className="text-lg font-bold text-slate-900 mt-3">
                                        {item.title}
                                    </h2>

                                    <p className="text-gray-500 text-sm mt-2">
                                        {item.location || 'Location unavailable'}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
