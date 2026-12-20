
import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import {
    login as loginUser,
    register as registerUser,
    getMe
} from '../services/api.js';

export const AuthContext = createContext(null);

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');

        const restoreSession = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const data = await getMe();
                setUser(data.user || data);
            } catch (error) {
                console.error('Session restoration failed:', error);

                // Only clear the token when the server rejects it.
                if (error.response?.status === 401 ||
                    error.response?.status === 400) {
                    localStorage.removeItem('token');
                }
            } finally {
                setLoading(false);
            }
        };

        restoreSession();
    }, []);

    const login = async (email, password) => {
        const response = await loginUser(email, password);

        localStorage.setItem('token', response.token);

        const authenticatedUser = {
            _id: response._id,
            name: response.name,
            email: response.email
        };

        setUser(authenticatedUser);
        return authenticatedUser;
    };

    const register = async (name, email, password) => {
        const response = await registerUser(name, email, password);

        localStorage.setItem('token', response.token);

        const authenticatedUser = {
            _id: response._id,
            name: response.name,
            email: response.email
        };

        setUser(authenticatedUser);
        return authenticatedUser;
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, register, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
}
