import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GuestRoute({ children }) {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    const destination = user.role === 'admin' ? '/admin' : '/programs';
    return <Navigate to={destination} />;
  }

  return children;
}
