import { Link, useLocation } from 'react-router-dom';

export default function BackLink({ to = '/', label = 'Back to home' }) {
  return (
    <p className="back-link">
      <Link to={to}>&larr; {label}</Link>
    </p>
  );
}

export function RegistrationSteps({ currentStep }) {
  const steps = [
    { id: 1, label: 'Register' },
    { id: 2, label: 'Sign in' },
    { id: 3, label: 'Choose program' },
  ];

  return (
    <ol className="registration-steps" aria-label="Registration progress">
      {steps.map((step) => (
        <li
          key={step.id}
          className={
            step.id === currentStep
              ? 'active'
              : step.id < currentStep
                ? 'complete'
                : ''
          }
        >
          <span className="step-number">{step.id}</span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function useRedirectPath(fallback = '/dashboard') {
  const location = useLocation();
  return location.state?.from || fallback;
}
