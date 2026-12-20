
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { Container } from './layouts/DefaultLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import { AuthPage } from './pages/AuthPage.jsx';
import { BrowsePage } from './pages/BrowsePage.jsx';
import { ItemDetailPage } from './pages/ItemDetailPage.jsx';
import { ReportItemPage } from './pages/ReportItemPage.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return user ? children : <Navigate to="/auth" replace />;
}

export default function App() {
    return (
        <Router>
            <Container>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/auth" element={<AuthPage />} />

                    <Route
                        path="/browse"
                        element={
                            <ProtectedRoute>
                                <BrowsePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/report"
                        element={
                            <ProtectedRoute>
                                <ReportItemPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/item/:id"
                        element={<ItemDetailPage />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>
            </Container>
        </Router>
    );
}
