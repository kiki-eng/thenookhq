import { PageHeader } from '../components/Layout';
import { SLACK_INVITE_URL } from '../config/community';

export default function Community() {
  return (
    <>
      <PageHeader
        title="Community"
        description="Join peers and mentors on Slack. Learn together, grow faster."
      />

      <main className="container grid-2">
        <section className="card">
          <h2>Slack</h2>
          <p>
            Join the thenookhq Slack workspace for cohort updates, Q&amp;A, and further
            communication after you are accepted.
          </p>
          <a
            className="btn primary"
            href={SLACK_INVITE_URL}
            target="_blank"
            rel="noreferrer"
          >
            Join Slack
          </a>
        </section>
        <section className="card">
          <h2>Need Help?</h2>
          <p>Accepted students should join Slack for next steps and ongoing support.</p>
          <a className="btn secondary" href="mailto:hello@thenookhq.com">Email Us</a>
        </section>
      </main>
    </>
  );
}
