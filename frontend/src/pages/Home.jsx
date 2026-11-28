import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SITE } from '../config/site';

const PROGRAMS = [
  { name: 'Frontend Development', description: 'Build modern web applications.' },
  { name: 'Mobile App Development', description: 'Create cross platform mobile apps.' },
  { name: 'Backend Development', description: 'Design APIs and scalable systems.' },
  { name: 'Data Engineering', description: 'Build data pipelines and workflows.' },
  { name: 'Azure Solutions Associate', description: 'Prepare for cloud certification.' },
  { name: 'Data Analysis', description: 'Turn data into actionable insights.' },
];

const FAQ_ITEMS = [
  {
    question: 'Do I need a laptop?',
    answer: 'A laptop is highly recommended for the best learning experience, but you can follow along on a tablet or phone for some lessons.',
  },
  {
    question: 'Can I join from my phone?',
    answer: 'Yes, you can join classes and access materials from your phone, but a laptop is best for coding practice.',
  },
  {
    question: 'What if I miss a class?',
    answer: 'All classes are recorded and you will have lifetime access to the recordings.',
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes! You will receive a certificate of completion at the end of the bootcamp.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  const { isAuthenticated, user } = useAuth();
  const isStudent = isAuthenticated && user?.role === 'student';

  return (
    <>
      <header id="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <h1>Start Your Software Development Journey</h1>
              <p>No coding experience? No problem. Learn from working engineers, build real projects, and grow a portfolio step by step.</p>
              <div className="cta-buttons">
                {isStudent ? (
                  <>
                    <Link to="/dashboard" className="btn primary">Go to Dashboard</Link>
                    <Link to="/programs" className="btn secondary">Choose a Program</Link>
                  </>
                ) : (
                  <>
                    <Link to="/signup" className="btn primary">Register for Bootcamp</Link>
                    <Link to="/login" className="btn secondary">Sign In</Link>
                  </>
                )}
              </div>
            </div>
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
                alt="Happy learner coding on a laptop"
              />
            </div>
          </div>
        </div>
      </header>

      <section id="learn" className="industry-learning">
        <div className="container">
          <h2>Industry Standard Learning</h2>
          <p className="section-intro">
            We teach the way modern tech teams actually work. You will learn the skills,
            habits, and workflows employers expect from day one.
          </p>

          <div className="learning-writeup">
            <p>
              Every program at thenookhq is built around real world standards. You will learn with the same
              tools professionals use in production: modern frameworks, version control, collaborative workflows,
              and problem solving approaches that mirror what happens inside startups and enterprise teams.
            </p>
            <p>
              Our curriculum is shaped by what the industry hires for today. That means hands on projects over
              passive lectures, code reviews that sharpen your thinking, and practical experience you can show
              in interviews, not just certificates on paper.
            </p>
            <p>
              Whether you choose frontend, backend, mobile, data, or cloud, you will graduate with a portfolio,
              professional habits, and the confidence to contribute on a real team. That is what industry
              standard learning looks like.
            </p>
          </div>

          <ul className="learning-highlights">
            <li><i className="fa-solid fa-check" /> Curriculum aligned with current job market demands</li>
            <li><i className="fa-solid fa-check" /> Project based learning with real code reviews</li>
            <li><i className="fa-solid fa-check" /> Professional tools, workflows, and team practices</li>
            <li><i className="fa-solid fa-check" /> Portfolio ready work you can present to employers</li>
          </ul>
        </div>
      </section>

      <section id="register">
        <div className="container">
          <h2>Bootcamp Registration</h2>
          <p>
            Create an account, choose your program, and submit your application. Our team will review it
            and guide you through interview, payment, and enrollment.
          </p>
          <div className="program-grid">
            {PROGRAMS.map((program) => (
              <div key={program.name} className="card program-card">
                <h3>{program.name}</h3>
                <p>{program.description}</p>
              </div>
            ))}
          </div>
          <p>
            {isStudent ? (
              <>
                <Link to="/programs" className="btn primary">Choose a Program</Link>
                <Link to="/dashboard" className="btn secondary">View Application Status</Link>
              </>
            ) : (
              <>
                <Link to="/signup" className="btn primary">Get Started</Link>
                <Link to="/login" state={{ from: '/programs' }} className="btn secondary">Sign In to Track Application</Link>
              </>
            )}
          </p>
        </div>
      </section>

      {SITE.instructor.bio && (
        <section id="instructor">
          <div className="container instructor-card card">
            {SITE.instructor.photo && (
              <img src={SITE.instructor.photo} alt={SITE.instructor.name} className="instructor-photo" />
            )}
            <div>
              <h2>Meet Your Instructor</h2>
              <h3>{SITE.instructor.name}</h3>
              {SITE.instructor.role && <p className="instructor-role">{SITE.instructor.role}</p>}
              <p>{SITE.instructor.bio}</p>
            </div>
          </div>
        </section>
      )}

      <section id="testimonial">
        <div className="container">
          <blockquote>
            &ldquo;I never believed I could learn code until I joined this bootcamp. Now I&apos;ve built my own website!&rdquo;
            <span>Student</span>
          </blockquote>
        </div>
      </section>

      <section id="faq">
        <div className="container">
          <h2>FAQ</h2>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, index) => (
              <div key={item.question} className={`faq-item ${openFaq === index ? 'active' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {item.question}
                </button>
                <div className="faq-answer">{item.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
