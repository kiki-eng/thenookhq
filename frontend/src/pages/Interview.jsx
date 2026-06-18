import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getInterviewDetails } from '../api/client';
import { PageHeader } from '../components/Layout';
import BackLink from '../components/RegistrationFlow';
import StatusBadge from '../components/StatusBadge';

export default function Interview() {
  const [interview, setInterview] = useState(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getInterviewDetails();
        setInterview(data);
      } catch (err) {
        setError(err.message);
      }
    }

    load();
  }, []);

  return (
    <>
      <PageHeader
        title="Interview Details"
        description="Your interview has been scheduled. The details below match your email."
      />

      <main className="container">
        <BackLink to="/dashboard" label="Back to application status" />

        {error && (
          <section className="card">
            <div className="form-message error">{error}</div>
            <Link className="btn secondary" to="/dashboard">Go to Dashboard</Link>
          </section>
        )}

        {interview === undefined && !error && (
          <div className="loading-card">Loading interview details...</div>
        )}

        {interview && (
          <section className="card payment-card">
            <div className="application-header">
              <div>
                <h2>Interview Scheduled</h2>
              </div>
              <StatusBadge
                status={interview.status}
                label="Interview Scheduled kindly check your email"
              />
            </div>

            <div className="payment-email-copy">
              <p>Hi {interview.studentName},</p>
              <p>
                Your interview for <strong>{interview.programName}</strong> has been scheduled.
              </p>
              {interview.secondProgramName && (
                <p className="muted">Second choice: {interview.secondProgramName}</p>
              )}
              <p><strong>Date:</strong> {interview.dateText}</p>
              {interview.interviewNotes && <p>{interview.interviewNotes}</p>}
            </div>

            <div className="cta-buttons">
              <Link className="btn secondary" to="/dashboard">View Application Status</Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
