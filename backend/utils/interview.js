function formatInterviewDate(interviewDate) {
  if (!interviewDate) {
    return 'To be confirmed';
  }

  return new Date(interviewDate).toLocaleString('en-NG', {
    dateStyle: 'full',
    timeStyle: 'short',
  });
}

module.exports = {
  formatInterviewDate,
};
