import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

export function BrandLink({ to = '/' }) {
  return (
    <Link to={to} className="brand">
      <span className="brand-mark" />
      <span className="brand-name">
        the<span className="accent">nook</span>hq
      </span>
    </Link>
  );
}

export function PageHeader({ title, description, children }) {
  return (
    <header className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>
    </header>
  );
}
