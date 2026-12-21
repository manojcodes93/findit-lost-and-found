import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Container({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navClass = ({ isActive }) =>
        `font-medium transition px-3 py-2 rounded-lg ${
            isActive
                ? 'bg-teal-50 text-teal-700'
                : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'
        }`;

    return (
        <div className="min-h-screen flex flex-col bg-white">

            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
                            <span className="text-white text-xl font-bold">F</span>
                        </div>
                        <span className="text-2xl font-bold text-slate-900">
                            Find<span className="text-teal-600">It.</span>
                        </span>
                    </Link>

                    {/* Navigation */}
                    <div className="hidden md:flex items-center gap-4">
                        <NavLink
                            to="/"
                            end
                            className={navClass}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/browse"
                            className={navClass}
                        >
                            Browse Items
                        </NavLink>

                        <NavLink
                            to="/report"
                            className={navClass}
                        >
                            Report Item
                        </NavLink>

                        {user && (
                            <NavLink
                                to="/dashboard"
                                className={navClass}
                            >
                                Dashboard
                            </NavLink>
                        )}
                    </div>

                    {/* Authentication */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <span className="hidden sm:block text-sm text-gray-600">
                                    Hi, {user.name}
                                </span>

                                <button
                                    onClick={handleLogout}
                                    className="px-5 py-2.5 rounded-lg border border-gray-200 text-slate-700 font-medium hover:bg-gray-50 transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/auth"
                                className="px-6 py-2.5 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700 transition shadow-sm"
                            >
                                Login / Register
                            </Link>
                        )}
                    </div>

                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-white mt-auto">
                <div className="max-w-7xl mx-auto px-6 py-12">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                        <div>
                            <h2 className="text-2xl font-bold">
                                Find<span className="text-teal-400">It.</span>
                            </h2>
                            <p className="text-gray-400 mt-4 text-sm leading-6">
                                Helping people reconnect with their lost
                                belongings through a simple community platform.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Explore</h3>
                            <div className="flex flex-col gap-3 text-sm text-gray-400">
                                <Link to="/" className="hover:text-teal-400">Home</Link>
                                <Link to="/browse" className="hover:text-teal-400">Browse Items</Link>
                                <Link to="/report" className="hover:text-teal-400">Report an Item</Link>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Account</h3>
                            <div className="flex flex-col gap-3 text-sm text-gray-400">
                                {user ? (
                                    <Link to="/dashboard" className="hover:text-teal-400">
                                        My Dashboard
                                    </Link>
                                ) : (
                                    <Link to="/auth" className="hover:text-teal-400">
                                        Login / Register
                                    </Link>
                                )}
                            </div>
                        </div>

                    </div>

                    <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
                        © 2026 FindIt. All rights reserved.
                    </div>

                </div>
            </footer>

        </div>
    );
}