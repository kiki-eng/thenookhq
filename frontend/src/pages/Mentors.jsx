import { PageHeader } from '../components/Layout';

export default function Mentors() {
  return (
    <>
      <PageHeader
        title="Mentors"
        description="Experienced professionals from Africa and North America."
      />

      <main className="container">
        <section className="card">
          <h2>Become a Mentor</h2>
          <p>Help learners with guidance, feedback, and career advice.</p>
          <a className="btn primary" href="#">Apply to Mentor</a>
        </section>
      </main>
    </>
  );
}
