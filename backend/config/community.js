const DEFAULT_SLACK_INVITE_URL =
  'https://join.slack.com/t/thenookhq-workspace/shared_invite/zt-41cqf7441-1NK00G1EvPBHj2_ZFDJ2CA';

function getSlackInviteUrl() {
  return process.env.SLACK_INVITE_URL || DEFAULT_SLACK_INVITE_URL;
}

function slackEmailText() {
  const url = getSlackInviteUrl();
  return `\n\nPlease proceed to our Slack workspace for further communication:\n${url}`;
}

function slackEmailHtml() {
  const url = getSlackInviteUrl();
  return `<p>Please proceed to our <a href="${url}">Slack workspace</a> for further communication.</p>`;
}

module.exports = {
  getSlackInviteUrl,
  slackEmailText,
  slackEmailHtml,
};
