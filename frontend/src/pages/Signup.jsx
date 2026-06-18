import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../api/client';
import { COUNTRY_CODES } from '../constants/countryCodes';
import { PageHeader } from '../components/Layout';
import BackLink, { RegistrationSteps } from '../components/RegistrationFlow';

export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const form = event.target;
    const password = form.password.value;

    if (password !== form.confirmPassword.value) {
      setError('Passwords do not match.');
      return;
    }

    const phone = `${form.countryCode.value}${form.phoneNumber.value}`.replace(/\s+/g, '');

    setLoading(true);
    try {
      await signup({
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        password,
        phone,
      });

      navigate('/login', { state: { registered: true, email: form.email.value.trim() } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Create Your Account"
        description="Step 1: Register your account. You will sign in next to choose a program."
      >
        <RegistrationSteps currentStep={1} />
      </PageHeader>

      <main className="container narrow">
        <BackLink />
        <section className="card">
          <form className="stack-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Phone Number
              <div className="phone-group">
                <select name="countryCode" required aria-label="Country code" defaultValue="">
                  <option value="" disabled>Select code</option>
                  {COUNTRY_CODES.map((code) => (
                    <option key={code.value} value={code.value}>{code.label}</option>
                  ))}
                </select>
                <input type="tel" name="phoneNumber" placeholder="Phone number" required />
              </div>
            </label>
            <label>
              Password
              <input type="password" name="password" minLength={6} required />
            </label>
            <label>
              Confirm Password
              <input type="password" name="confirmPassword" minLength={6} required />
            </label>
            {error && <div className="form-message error">{error}</div>}
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>
          <p className="form-footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </section>
      </main>
    </>
  );
}
