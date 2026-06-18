import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplication } from '../api/client';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import { PageHeader } from '../components/Layout';
import BackLink from '../components/RegistrationFlow';
import { STATUS_MESSAGES } from '../utils/status';
import { getStatusAction } from '../utils/statusActions';
import { shouldShowSlackInvite } from '../config/community';
import SlackInviteCard from '../components/SlackInviteCard';

export default function Dashboard() {
  const { user } = useAuth();
  const [application, setApplication] = useState(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getMyApplication();
        setApplication(data.application);
      } catch (err) {
        setError(err.message);
      }
    }

    load();
  }, []);

  const interviewDate = application?.interviewDate
    ? new Date(application.interviewDate).toLocaleString('en-NG', { dateStyle: 'full', timeStyle: 'short' })
    : null;
  const statusAction = application ? getStatusAction(application.status) : null;

  return (
    <>
      <PageHeader
        title="Application Status"
        description={`Welcome, ${user.name}. Here is the status of your bootcamp application.`}
      />

      <main className="container">
        <BackLink to="/programs" label="Back to programs" />

        {error && <div className="form-message error">{error}</div>}

        {application === undefined && !error && (
          <div className="loading-card">Loading your application...</div>
        )}

        {application === null && (
          <section className="card">
            <h2>No Program Selected Yet</h2>
            <p>Sign in and choose your first program to complete your registration.</p>
            <Link className="btn primary" to="/programs">Go to Programs</Link>
          </section>
        )}

        {application && (
          <section className="card application-card">
            <div className="application-header">
              <div>
                <h2>Your Application</h2>
                <p className="muted">
                  Registered {new Date(application.submittedAt).toLocaleDateString()}
                </p>
              </div>
              <StatusBadge
                status={application.status}
                label={statusAction?.label}
                linkTo={statusAction?.linkTo}
                title={statusAction?.title}
              />
            </div>

            <p>
              {application.status === 'Payment Pending' ? (
                <>
                  You have been accepted.{' '}
                  <Link to="/payment">Proceed to payment</Link> to secure your place.
                </>
              ) : application.status === 'Interview Scheduled' ? (
                <>
                  Your interview has been scheduled.{' '}
                  <Link to="/interview">View interview details</Link> or check your email.
                </>
              ) : shouldShowSlackInvite(application.status) ? (
                STATUS_MESSAGES[application.status]
              ) : (
                STATUS_MESSAGES[application.status] || 'Your application is being processed.'
              )}
            </p>

            {shouldShowSlackInvite(application.status) && <SlackInviteCard />}

            <dl className="detail-list">
              <div><dt>First Choice</dt><dd>{application.programName}</dd></div>
              <div>
                <dt>Second Choice</dt>
                <dd>{application.secondProgramName || 'Not selected yet'}</dd>
              </div>
              <div><dt>Status</dt><dd>{application.status}</dd></div>
              {interviewDate && <div><dt>Interview</dt><dd>{interviewDate}</dd></div>}
              {application.interviewNotes && (
                <div><dt>Interview Notes</dt><dd>{application.interviewNotes}</dd></div>
              )}
              {application.paymentConfirmedAt && (
                <div>
                  <dt>Payment Confirmed</dt>
                  <dd>{new Date(application.paymentConfirmedAt).toLocaleDateString()}</dd>
                </div>
              )}
            </dl>

            <div className="cta-buttons">
              <Link className="btn secondary" to="/">Back to Home</Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
