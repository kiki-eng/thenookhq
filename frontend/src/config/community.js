export const SLACK_INVITE_URL =
  import.meta.env.VITE_SLACK_INVITE_URL
  || 'https://join.slack.com/t/thenookhq-workspace/shared_invite/zt-41cqf7441-1NK00G1EvPBHj2_ZFDJ2CA';

export const SLACK_READY_STATUSES = [
  'Payment Pending',
  'Payment Confirmed',
  'Enrolled',
];

export function shouldShowSlackInvite(status) {
  return SLACK_READY_STATUSES.includes(status);
}
