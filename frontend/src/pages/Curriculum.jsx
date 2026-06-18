import { useState } from 'react';
import { PageHeader } from '../components/Layout';
import { CURRICULUM_TRACKS } from '../data/curriculum';

export default function Curriculum() {
  const [activeTab, setActiveTab] = useState(CURRICULUM_TRACKS[0].id);
  const activeTrack = CURRICULUM_TRACKS.find((track) => track.id === activeTab);

  return (
    <>
      <PageHeader
        title="Curriculum"
        description="Select a niche to view the roadmap and modules."
      />

      <main className="container">
        <div className="tabs">
          {CURRICULUM_TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              className={`tab ${activeTab === track.id ? 'active' : ''}`}
              onClick={() => setActiveTab(track.id)}
            >
              {track.label}
            </button>
          ))}
        </div>

        {activeTrack && (
          <section className="tab-panel active">
            <h2>{activeTrack.title}</h2>
            <ul className="feature-bullets">
              {activeTrack.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
