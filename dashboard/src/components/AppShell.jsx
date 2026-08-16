import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clearToken } from '../api';
import { IconCalendar, IconUserPlus, IconLogOut } from './icons';

export default function AppShell() {
  const navigate = useNavigate();

  function handleLogout() {
    clearToken();
    navigate('/login', { replace: true });
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="dashboard-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">WhatsApp Flow</span>
        </div>
        <nav className="main-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <IconCalendar size={16} /> Dashboard
          </NavLink>
          <NavLink
            to="/onboard"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <IconUserPlus size={16} /> Add recipient
          </NavLink>
        </nav>
        <button className="icon-button" onClick={handleLogout} title="Log out" aria-label="Log out">
          <IconLogOut size={17} />
        </button>
      </header>
      <main id="main" className="dashboard-page">
        <Outlet />
      </main>
    </div>
  );
}
