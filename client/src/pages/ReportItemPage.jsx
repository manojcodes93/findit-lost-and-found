
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createItem } from '../services/api.js';

export const ReportItemPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        type: 'lost',
        location: ''
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
            setError('Only JPG, PNG and WEBP images are allowed.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Image size must be less than 5 MB.');
            e.target.value = '';
            return;
        }

        setError('');
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError('');

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            if (image) {
                data.append('image', image);
            }

            await createItem(data);

            alert('Item reported successfully!');
            navigate('/dashboard');
        } catch (err) {
            console.error('Item submission failed:', err);

            setError(
                err.response?.data?.message ||
                'Unable to report item. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-6">

                <div className="mb-8">
                    <p className="text-teal-600 font-semibold text-sm mb-2">
                        COMMUNITY SUPPORT
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Report an Item
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Provide the details below to help reunite
                        lost belongings with their owners.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-6"
                >
                    {error && (
                        <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Item Title *
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Black leather wallet"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Describe the item and identifying details..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Category *
                            </label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                            >
                                <option value="">Select category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Keys">Keys</option>
                                <option value="Wallet">Wallet</option>
                                <option value="Documents">Documents</option>
                                <option value="Bags">Bags</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Report Type *
                            </label>

                            <div className="flex gap-3">
                                {['lost', 'found'].map(type => (
                                    <label
                                        key={type}
                                        className={`flex-1 text-center py-3 border rounded-lg cursor-pointer transition ${
                                            formData.type === type
                                                ? 'border-teal-600 bg-teal-50 text-teal-700'
                                                : 'border-gray-200 text-gray-600'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="type"
                                            value={type}
                                            checked={formData.type === type}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        {type.charAt(0).toUpperCase() + type.slice(1)}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Location *
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. University Library, Bengaluru"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Upload Item Image
                            <span className="text-gray-400 font-normal">
                                {' '}(Optional)
                            </span>
                        </label>

                        <label className="flex flex-col items-center justify-center w-full min-h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-teal-500 hover:bg-teal-50/30 transition p-6">
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Selected item preview"
                                    className="max-h-64 max-w-full object-contain rounded-lg"
                                />
                            ) : (
                                <>
                                    <span className="text-3xl mb-3">↑</span>
                                    <span className="font-semibold text-slate-700">
                                        Choose an image
                                    </span>
                                    <span className="text-sm text-gray-400 mt-2">
                                        JPG, PNG or WEBP · Maximum 5 MB
                                    </span>
                                </>
                            )}
                        </label>

                        {image && (
                            <div className="flex items-center justify-between mt-3 text-sm">
                                <span className="text-gray-500 truncate">
                                    {image.name}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setImage(null);
                                        setPreview('');
                                    }}
                                    className="text-red-600 font-medium ml-4"
                                >
                                    Remove image
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="px-6 py-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 disabled:opacity-60 transition"
                        >
                            {submitting ? 'Submitting...' : 'Submit Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
