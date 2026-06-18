import { useEffect, useState } from 'react';
import {
  confirmPayment,
  getAdminApplications,
  getAdminStats,
  scheduleInterview,
  sendConfirmationEmail,
  updateApplicationStatus,
} from '../api/client';
import StatusBadge from '../components/StatusBadge';
import { PageHeader } from '../components/Layout';

function ApplicationActions({ application, onComplete, onError }) {
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewNotes, setInterviewNotes] = useState('');
  const [loading, setLoading] = useState(false);

  async function runAction(action) {
    setLoading(true);
    onError('');

    try {
      if (action === 'schedule') {
        await scheduleInterview(application._id, { interviewDate, interviewNotes });
      }
      if (action === 'accept') {
        await updateApplicationStatus(application._id, 'Accepted');
      }
      if (action === 'reject') {
        await updateApplicationStatus(application._id, 'Rejected');
      }
      if (action === 'confirm-payment') {
        await confirmPayment(application._id);
      }
      if (action === 'send-confirmation') {
        await sendConfirmationEmail(application._id);
      }
      await onComplete();
    } catch (err) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (application.status === 'Registered') {
    return (
      <div className="action-stack">
        <input
          type="datetime-local"
          value={interviewDate}
          onChange={(event) => setInterviewDate(event.target.value)}
        />
        <input
          type="text"
          placeholder="Interview notes"
          value={interviewNotes}
          onChange={(event) => setInterviewNotes(event.target.value)}
        />
        <button type="button" className="btn primary" disabled={loading} onClick={() => runAction('schedule')}>
          Schedule Interview
        </button>
        <button type="button" className="btn secondary" disabled={loading} onClick={() => runAction('reject')}>
          Reject
        </button>
      </div>
    );
  }

  if (application.status === 'Interview Scheduled') {
    return (
      <div className="action-stack">
        <button type="button" className="btn primary" disabled={loading} onClick={() => runAction('accept')}>
          Accept
        </button>
        <button type="button" className="btn secondary" disabled={loading} onClick={() => runAction('reject')}>
          Reject
        </button>
      </div>
    );
  }

  if (application.status === 'Payment Pending') {
    return (
      <button type="button" className="btn primary" disabled={loading} onClick={() => runAction('confirm-payment')}>
        Confirm Payment
      </button>
    );
  }

  if (application.status === 'Payment Confirmed') {
    return (
      <button type="button" className="btn primary" disabled={loading} onClick={() => runAction('send-confirmation')}>
        Send Confirmation &amp; Enroll
      </button>
    );
  }

  return <span className="muted">No actions available</span>;
}

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    setError('');
    setLoading(true);

    try {
      const [statsData, applicationsData] = await Promise.all([
        getAdminStats(),
        getAdminApplications(),
      ]);
      setStats(statsData);
      setApplications(applicationsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = stats
    ? [
        { label: 'Total Applications', value: stats.total },
        ...Object.entries(stats.byStatus).map(([label, value]) => ({ label, value })),
      ]
    : [];

  return (
    <>
      <PageHeader
        title={<><i className="fa-solid fa-chart-line" /> Bootcamp Admin Dashboard</>}
        description="Review applications, schedule interviews, and manage enrollment."
      />

      <main className="container">
        <button type="button" className="btn secondary" onClick={loadDashboard}>
          <i className="fa-solid fa-refresh" /> Refresh
        </button>

        {error && <div className="form-message error">{error}</div>}

        {stats && (
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className="stat-card">
                <div className="stat-number">{card.value}</div>
                <div className="stat-label">{card.label}</div>
              </div>
            ))}
          </div>
        )}

        <section className="card table-card">
          <h2>Student Applications</h2>
          {loading ? (
            <div className="loading-card">Loading applications...</div>
          ) : applications.length === 0 ? (
            <div className="loading-card">No applications yet.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Programs</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((application) => (
                    <tr key={application._id}>
                      <td>
                        <strong>{application.user.name}</strong><br />
                        <span className="muted">{application.user.email}</span><br />
                        <span className="muted">{application.user.phone}</span>
                      </td>
                      <td>
                        <strong>1. {application.programName}</strong>
                        {application.secondProgramName && (
                          <>
                            <br />
                            <strong>2. {application.secondProgramName}</strong>
                          </>
                        )}
                      </td>
                      <td><StatusBadge status={application.status} /></td>
                      <td>{new Date(application.submittedAt).toLocaleDateString()}</td>
                      <td>
                        <ApplicationActions
                          application={application}
                          onComplete={loadDashboard}
                          onError={setError}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
