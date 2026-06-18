import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from './Layout';

export default function AdminRoute({ children }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return (
      <>
        <PageHeader
          title="Admin Sign In Required"
          description="Please sign in with an admin account to manage student applications."
        />
        <main className="container narrow">
          <section className="card">
            <Link className="btn primary" to="/login">Go to Sign In</Link>
          </section>
        </main>
      </>
    );
  }

  if (user.role !== 'admin') {
    return (
      <>
        <PageHeader
          title="Access Denied"
          description="Your account does not have admin access."
        />
        <main className="container narrow">
          <section className="card">
            <Link className="btn primary" to="/dashboard">Go to Dashboard</Link>
          </section>
        </main>
      </>
    );
  }

  return children;
}
