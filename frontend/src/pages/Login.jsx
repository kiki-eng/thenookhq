import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { login } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { PageHeader } from '../components/Layout';
import BackLink, { RegistrationSteps, useRedirectPath } from '../components/RegistrationFlow';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = useRedirectPath('/programs');
  const { loginSuccess } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const registered = location.state?.registered;
  const sessionExpired = location.state?.expired;
  const registeredEmail = location.state?.email || '';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    const form = event.target;

    try {
      const data = await login({
        email: form.email.value.trim(),
        password: form.password.value,
      });

      loginSuccess(data.token, data.user);

      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(redirectPath);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Sign In"
        description="Step 2: Sign in to choose your bootcamp program."
      >
        <RegistrationSteps currentStep={2} />
      </PageHeader>

      <main className="container narrow">
        <BackLink />
        {sessionExpired && (
          <div className="form-message error">
            Your session expired, usually after the server restarts. Please sign in again.
          </div>
        )}
        {registered && (
          <div className="form-message success">
            Account created successfully. Sign in to pick your program.
          </div>
        )}
        <section className="card">
          <form className="stack-form" onSubmit={handleSubmit}>
            <label>
              Email
              <input type="email" name="email" defaultValue={registeredEmail} required />
            </label>
            <label>
              Password
              <input type="password" name="password" required />
            </label>
            {error && <div className="form-message error">{error}</div>}
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
          <p className="form-footer">
            Need an account? <Link to="/signup">Register</Link>
          </p>
        </section>
      </main>
    </>
  );
}
