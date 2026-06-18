import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getMyApplication,
  getPrograms,
  saveSecondProgram,
  submitApplication,
} from '../api/client';
import { PageHeader } from '../components/Layout';
import BackLink, { RegistrationSteps } from '../components/RegistrationFlow';
import StatusBadge from '../components/StatusBadge';
import { getStatusAction } from '../utils/statusActions';
import { shouldShowSlackInvite } from '../config/community';
import SlackInviteCard from '../components/SlackInviteCard';

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [application, setApplication] = useState(undefined);
  const [firstProgramId, setFirstProgramId] = useState('');
  const [secondProgramId, setSecondProgramId] = useState('');
  const [loadError, setLoadError] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingFirst, setSavingFirst] = useState(false);
  const [savingSecond, setSavingSecond] = useState(false);
  const feedbackRef = useRef(null);

  const hasFirstChoice = Boolean(application?.programId);
  const hasSecondChoice = Boolean(application?.secondProgramId);
  const canEditSecond = !application || application.status === 'Registered';
  const firstProgram = programs.find((program) => program.id === firstProgramId);
  const secondProgram = programs.find((program) => program.id === secondProgramId);

  const secondOptions = programs.filter(
    (program) => program.id !== application?.programId && program.id !== firstProgramId
  );
  const statusAction = application ? getStatusAction(application.status) : null;

  useEffect(() => {
    async function load() {
      try {
        const [{ application: existingApplication }, programList] = await Promise.all([
          getMyApplication(),
          getPrograms(),
        ]);

        setApplication(existingApplication);
        setPrograms(programList);
        setFirstProgramId(existingApplication?.programId || '');
        setSecondProgramId(existingApplication?.secondProgramId || '');
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  function showSuccess(message) {
    setFormError('');
    setFormSuccess(message);
    feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function showError(message) {
    setFormSuccess('');
    setFormError(message);
    feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function handleSaveFirst(event) {
    event.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!firstProgramId) {
      showError('Please select your first program choice.');
      return;
    }

    setSavingFirst(true);

    try {
      const data = await submitApplication(firstProgramId);
      setApplication(data.application);
      showSuccess('First program choice saved. This choice is now locked.');
    } catch (err) {
      showError(err.message);
    } finally {
      setSavingFirst(false);
    }
  }

  async function handleSaveSecond(event) {
    event.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!secondProgramId) {
      showError('Please select your second program choice.');
      return;
    }

    if (secondProgramId === application?.programId) {
      showError('Your second program must be different from your first choice.');
      return;
    }

    setSavingSecond(true);

    try {
      const data = await saveSecondProgram(secondProgramId);
      setApplication(data.application);
      showSuccess(hasSecondChoice ? 'Second program choice updated.' : 'Second program choice saved.');
    } catch (err) {
      showError(err.message);
    } finally {
      setSavingSecond(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Bootcamp Programs"
        description="Choose up to two programs. Your first choice is locked once saved. You can add or update your second choice before review."
      >
        <RegistrationSteps currentStep={3} />
      </PageHeader>

      <main className="container">
        <BackLink />

        {loadError && <div className="form-message error">{loadError}</div>}

        {loading ? (
          <div className="loading-card">Loading programs...</div>
        ) : (
          <>
            <section className="card">
              <h2>Available Programs</h2>
              <ul className="program-list">
                {programs.map((program) => {
                  const isSelected =
                    program.id === application?.programId ||
                    program.id === application?.secondProgramId;

                  return (
                    <li key={program.id} className={isSelected ? 'selected' : ''}>
                      <strong>{program.name}</strong>
                      <span>{program.description}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="card">
              <h2>Your Program Choices</h2>

              {application && statusAction && (
                <div className="current-selection">
                  <StatusBadge
                    status={application.status}
                    label={statusAction.label}
                    linkTo={statusAction.linkTo}
                    title={statusAction.title}
                  />
                  {statusAction.hint && (
                    <p className="muted payment-hint">{statusAction.hint}</p>
                  )}
                </div>
              )}

              {application && shouldShowSlackInvite(application.status) && (
                <SlackInviteCard />
              )}

              {!hasFirstChoice ? (
                <form className="stack-form" onSubmit={handleSaveFirst}>
                  <label>
                    First Choice
                    <select
                      value={firstProgramId}
                      onChange={(event) => {
                        setFirstProgramId(event.target.value);
                        setFormSuccess('');
                        setFormError('');
                      }}
                      required
                    >
                      <option value="" disabled>Select your first program</option>
                      {programs.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  {firstProgram && <p className="muted">{firstProgram.description}</p>}

                  <div className="cta-buttons">
                    <button type="submit" className="btn primary" disabled={savingFirst}>
                      {savingFirst ? 'Saving...' : 'Save First Choice'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="choice-card locked-choice">
                  <p className="choice-label">First Choice (locked)</p>
                  <p><strong>{application.programName}</strong></p>
                  <p className="muted">This choice cannot be changed.</p>
                </div>
              )}

              {hasFirstChoice && canEditSecond && (
                <form className="stack-form choice-form" onSubmit={handleSaveSecond}>
                  <label>
                    Second Choice
                    <select
                      value={secondProgramId}
                      onChange={(event) => {
                        setSecondProgramId(event.target.value);
                        setFormSuccess('');
                        setFormError('');
                      }}
                      required
                    >
                      <option value="" disabled>Select your second program</option>
                      {secondOptions.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  {secondProgram && <p className="muted">{secondProgram.description}</p>}

                  <div className="cta-buttons">
                    <button type="submit" className="btn primary" disabled={savingSecond}>
                      {savingSecond
                        ? 'Saving...'
                        : hasSecondChoice
                          ? 'Update Second Choice'
                          : 'Save Second Choice'}
                    </button>
                    <Link className="btn secondary" to="/dashboard">View Application Status</Link>
                  </div>
                </form>
              )}

              {hasFirstChoice && !canEditSecond && (
                <div className="choice-card">
                  <p className="choice-label">Second Choice</p>
                  <p><strong>{application.secondProgramName || 'Not selected'}</strong></p>
                </div>
              )}

              <div ref={feedbackRef}>
                {formSuccess && (
                  <div className="form-message success" role="status" aria-live="polite">
                    {formSuccess}
                  </div>
                )}
                {formError && (
                  <div className="form-message error" role="alert">
                    {formError}
                  </div>
                )}
              </div>

              <div className="cta-buttons">
                <Link className="btn secondary" to="/">Back to Home</Link>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
