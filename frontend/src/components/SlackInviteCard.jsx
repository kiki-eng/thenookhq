import { SLACK_INVITE_URL } from '../config/community';

export default function SlackInviteCard() {
  return (
    <section className="card slack-card">
      <h2>Join Slack</h2>
      <p>
        Congratulations on your progress. Please proceed to our Slack workspace for
        further communication and next steps.
      </p>
      <a
        className="btn primary"
        href={SLACK_INVITE_URL}
        target="_blank"
        rel="noreferrer"
      >
        Proceed to Slack
      </a>
    </section>
  );
}
