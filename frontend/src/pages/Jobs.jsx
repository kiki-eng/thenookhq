import { PageHeader } from '../components/Layout';

export default function Jobs() {
  return (
    <>
      <PageHeader
        title="Job Board"
        description="Showcase top performers and curated early career roles."
      />

      <main className="container">
        <section className="card">
          <h2>Featured Graduates</h2>
          <p>Coming soon. We will highlight standout portfolios here.</p>
        </section>
      </main>
    </>
  );
}
