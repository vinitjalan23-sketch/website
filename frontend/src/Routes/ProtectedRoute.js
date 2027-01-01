import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, isAdmin }) => {

    const { loading, isAuthenticated, user } = useSelector(state => state.user);

    const { pathname } = useLocation();
    const login = pathname === '/checkout' ? '/login?redirect=checkout' : '/login';

    return (
        <>
            {loading === false && (
                isAuthenticated === false ? <Navigate to={login} /> : isAdmin ? user.role !== "admin" ? <Navigate to="/login" /> : children : children
            )}
        </>
    );
};

export default ProtectedRoute;
