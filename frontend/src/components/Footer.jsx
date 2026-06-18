import { Link } from 'react-router-dom';

const EXPLORE_LINKS = [
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/community', label: 'Community' },
  { to: '/mentors', label: 'Mentors' },
  { to: '/jobs', label: 'Jobs' },
];

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <nav className="footer-links" aria-label="Explore">
          {EXPLORE_LINKS.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </nav>

        <h2>Contact</h2>
        <div className="contact-links">
          <a href="https://wa.me/14168305630" className="btn whatsapp">
            <i className="fa-brands fa-whatsapp" /> WhatsApp
          </a>
          <a href="mailto:hello@yourbootcamp.com" className="btn email">
            <i className="fa-solid fa-envelope" /> Email
          </a>
          <a href="https://instagram.com/yourbootcamp" className="btn instagram">
            <i className="fa-brands fa-instagram" /> Instagram
          </a>
          <a href="https://t.me/yourbootcamp" className="btn telegram">
            <i className="fa-brands fa-telegram" /> Telegram
          </a>
        </div>
        <p className="copyright">&copy; 2024 thenookhq</p>
      </div>
    </footer>
  );
}
