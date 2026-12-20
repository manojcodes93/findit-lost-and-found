
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ItemCard } from '../components/ItemCard.jsx';
import api from '../services/api.js';

export default function LandingPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchItems() {
            try {
                const response = await api.get('/api/items', {
                params: { type: 'found' }
                });
                
                setItems(Array.isArray(response.data) ? response.data : []);

            } catch (error) {
                console.error('Failed to fetch items:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchItems();
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-12">
                        <p className="text-teal-600 font-semibold mb-4">
                            LOST & FOUND COMMUNITY
                        </p>

                        <h1 className="text-5xl font-bold text-slate-900 leading-tight">
                            Lost something?
                            <span className="text-teal-600">
                                {' '}Let's help you find it.
                            </span>
                        </h1>

                        <p className="text-gray-600 mt-6 text-lg">
                            A simple way to reconnect people with their
                            lost belongings. Report an item or browse
                            things others have found.
                        </p>

                        <div className="flex gap-4 mt-8">
                            <Link
                                to="/browse"
                                className="bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700"
                            >
                                Browse Items
                            </Link>

                            <Link
                                to="/report"
                                className="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-50"
                            >
                                Report an Item
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-slate-900">
                            Recently Found Items
                        </h2>

                        <Link to="/browse" className="text-teal-600">
                            View all →
                        </Link>
                    </div>

                    {loading ? (
                        <p>Loading items...</p>
                    ) : items.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.slice(0, 6).map(item => (
                                <ItemCard key={item._id} item={item} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">
                            No found items have been reported yet.
                        </p>
                    )}
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-slate-900 mb-10">
                        How It Works
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            ['01', 'Report', 'Share details about your lost or found item.'],
                            ['02', 'Search', 'Browse listings to find your belongings.'],
                            ['03', 'Reconnect', 'Submit a claim and reconnect with your item.']
                        ].map(([number, title, description]) => (
                            <div key={number} className="p-6 border border-gray-200 rounded-xl">
                                <p className="text-teal-600 text-xl font-bold mb-4">
                                    {number}
                                </p>
                                <h3 className="text-xl font-semibold mb-2">
                                    {title}
                                </h3>
                                <p className="text-gray-600">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
