import { Link } from 'react-router-dom';
import { SITE } from '../config/site';

const EXPLORE_LINKS = [
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/community', label: 'Community' },
  { to: '/mentors', label: 'Mentors' },
  { to: '/jobs', label: 'Jobs' },
];

const { contact } = SITE;

const CONTACT_LINKS = [
  { href: contact.whatsapp, className: 'whatsapp', icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
  { href: contact.email && `mailto:${contact.email}`, className: 'email', icon: 'fa-solid fa-envelope', label: 'Email' },
  { href: contact.instagram, className: 'instagram', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: contact.telegram, className: 'telegram', icon: 'fa-brands fa-telegram', label: 'Telegram' },
].filter((link) => link.href);

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <nav className="footer-links" aria-label="Explore">
          {EXPLORE_LINKS.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </nav>

        {CONTACT_LINKS.length > 0 && (
          <>
            <h2>Contact</h2>
            <div className="contact-links">
              {CONTACT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`btn ${link.className}`}
                  target={link.className === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                >
                  <i className={link.icon} /> {link.label}
                </a>
              ))}
            </div>
          </>
        )}
        <p className="copyright">&copy; {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  );
}
