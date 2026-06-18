export const STATUS_MESSAGES = {
  Registered: 'Your application has been received. Our team will review it and schedule an interview.',
  'Interview Scheduled': 'Your interview has been scheduled. View your interview details or check your email.',
  Accepted: 'Congratulations! You have been accepted. Proceed to Slack for further communication.',
  Rejected: 'Thank you for applying. Unfortunately, we cannot offer you a place in this cohort.',
  'Payment Pending': 'You have been accepted. Proceed to payment, then join Slack for further communication.',
  'Payment Confirmed': 'Your payment has been confirmed. Proceed to Slack for further communication.',
  Enrolled: 'You are officially enrolled. Proceed to Slack for further communication and next steps.',
};

export function statusClass(status) {
  return (status || 'unknown').toLowerCase().replace(/\s+/g, '-');
}
