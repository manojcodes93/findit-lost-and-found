
import { Link } from 'react-router-dom';

export const ItemCard = function({ item }) {
    const image = item.imageUrl
        ? `http://localhost:5000${item.imageUrl}`
        : '/placeholder-item.jpg';

    const typeBadge = item.type === 'lost' ? 'LOST' : 'FOUND';

    const typeClass = item.type === 'lost'
        ? 'bg-red-100 text-red-800'
        : 'bg-emerald-100 text-emerald-800';

    const formattedDate = item.date
        ? new Date(item.date).toLocaleDateString()
        : 'Date unavailable';

    const reportedBy = item.reportedBy?.name || 'Community member';

    return (
        <Link
            to={`/item/${item._id}`}
            className="group hover:shadow-lg transition-shadow"
        >
            <div className="relative bg-white rounded-lg overflow-hidden h-full shadow-sm">

                <img
                    src={image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                />

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90">
                    <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${typeClass}`}>
                            {typeBadge}
                        </span>

                        <span className="text-sm text-gray-500">
                            {item.category || 'Uncategorized'}
                        </span>
                    </div>

                    <h3 className="mt-2 text-lg font-medium text-navy-900">
                        {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2">
                        {item.description || ''}
                    </p>

                    <p className="text-xs text-gray-500 mt-3">
                        Reported by: <span className="font-semibold text-slate-700">{reportedBy}</span>
                    </p>
                </div>

                <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="text-xs text-gray-400">
                        {item.location || 'Unknown'}
                    </span>

                    <span className="text-xs text-gray-400">
                        {formattedDate}
                    </span>
                </div>
            </div>
        </Link>
    );
};
