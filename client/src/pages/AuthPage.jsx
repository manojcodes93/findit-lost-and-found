
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export const AuthPage = () => {
    const [mode, setMode] = useState('login');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (mode === 'login') {
                await login(formData.email, formData.password);
            } else {
                await register(
                    formData.name,
                    formData.email,
                    formData.password
                );
            }

            navigate('/dashboard');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setError('');
        setFormData({
            name: '',
            email: '',
            password: ''
        });
    };

    return (
        <div className="min-h-[650px] bg-slate-50 flex items-center justify-center px-4 py-16">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">

                {/* Heading */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-600 flex items-center justify-center mb-5">
                        <span className="text-white text-2xl font-bold">
                            F
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        {mode === 'login'
                            ? 'Welcome back'
                            : 'Create your account'}
                    </h1>

                    <p className="text-gray-500 mt-2">
                        {mode === 'login'
                            ? 'Sign in to continue to FindIt.'
                            : 'Join the community and reconnect with lost belongings.'}
                    </p>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-2 bg-gray-100 rounded-lg p-1 mb-7">
                    <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className={`py-2.5 rounded-md text-sm font-semibold transition ${
                            mode === 'login'
                                ? 'bg-white text-teal-700 shadow-sm'
                                : 'text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        onClick={() => switchMode('register')}
                        className={`py-2.5 rounded-md text-sm font-semibold transition ${
                            mode === 'register'
                                ? 'bg-white text-teal-700 shadow-sm'
                                : 'text-gray-500 hover:text-gray-800'
                        }`}
                    >
                        Register
                    </button>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {mode === 'register' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                minLength={2}
                                autoComplete="name"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            required
                            autoComplete="email"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                required
                                minLength={6}
                                autoComplete={
                                    mode === 'login'
                                        ? 'current-password'
                                        : 'new-password'
                                }
                                className="w-full px-4 py-3 pr-20 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-teal-700 font-medium"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading
                            ? 'Please wait...'
                            : mode === 'login'
                                ? 'Sign In'
                                : 'Create Account'}
                    </button>

                </form>

                <p className="text-center text-sm text-gray-500 mt-7">
                    {mode === 'login'
                        ? "Don't have an account? "
                        : 'Already have an account? '}

                    <button
                        type="button"
                        onClick={() => switchMode(
                            mode === 'login' ? 'register' : 'login'
                        )}
                        className="text-teal-700 font-semibold hover:underline"
                    >
                        {mode === 'login' ? 'Register' : 'Login'}
                    </button>
                </p>

            </div>
        </div>
    );
};
