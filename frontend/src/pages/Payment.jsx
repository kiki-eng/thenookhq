import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPaymentDetails } from '../api/client';
import { PageHeader } from '../components/Layout';
import BackLink from '../components/RegistrationFlow';
import StatusBadge from '../components/StatusBadge';
import SlackInviteCard from '../components/SlackInviteCard';

export default function Payment() {
  const [payment, setPayment] = useState(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getPaymentDetails();
        setPayment(data);
      } catch (err) {
        setError(err.message);
      }
    }

    load();
  }, []);

  return (
    <>
      <PageHeader
        title="Complete Your Payment"
        description="You have been accepted. Use the same payment details from your email below."
      />

      <main className="container">
        <BackLink to="/dashboard" label="Back to application status" />

        {error && (
          <section className="card">
            <div className="form-message error">{error}</div>
            <Link className="btn secondary" to="/dashboard">Go to Dashboard</Link>
          </section>
        )}

        {payment === undefined && !error && (
          <div className="loading-card">Loading payment details...</div>
        )}

        {payment && (
          <section className="card payment-card">
            <div className="application-header">
              <div>
                <h2>Payment Instructions</h2>
              </div>
              <StatusBadge status={payment.application.status} />
            </div>

            <div className="payment-email-copy">
              <p>Hi {payment.studentName},</p>
              <p>
                You have been accepted into <strong>{payment.application.programName}</strong>.
              </p>
              {payment.application.secondProgramName && (
                <p className="muted">
                  Second choice: {payment.application.secondProgramName}
                </p>
              )}
              <p>Please complete payment using the instructions below:</p>
              <pre className="payment-instructions">{payment.instructions}</pre>
            </div>

            <SlackInviteCard />

            <div className="cta-buttons">
              <a
                className="btn primary"
                href={`mailto:${payment.contactEmail}?subject=${encodeURIComponent('Bootcamp payment proof')}&body=${encodeURIComponent(`Hi thenookhq,\n\nI have completed my bootcamp payment for ${payment.application.programName}. My proof of payment is attached.\n\nThank you.`)}`}
              >
                Email Payment Proof
              </a>
              <Link className="btn secondary" to="/dashboard">View Application Status</Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
