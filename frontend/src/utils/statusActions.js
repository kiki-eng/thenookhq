export function getStatusAction(status) {
  if (status === 'Interview Scheduled') {
    return {
      linkTo: '/interview',
      label: 'Interview Scheduled kindly check your email',
      title: 'View interview details',
      hint: 'Click the status above to view your interview details.',
    };
  }

  if (status === 'Payment Pending') {
    return {
      linkTo: '/payment',
      label: null,
      title: 'Proceed to payment',
      hint: 'Click Payment Pending above to view payment instructions.',
    };
  }

  return {
    linkTo: null,
    label: null,
    title: null,
    hint: null,
  };
}
