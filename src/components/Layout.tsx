import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { usePulso } from '../state/store';

function IconHome() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" />
    </svg>
  );
}
function IconPause() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <path d="M10 9v6M14 9v6" />
    </svg>
  );
}
function IconCommunity() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="8" cy="10" r="3" />
      <circle cx="16" cy="10" r="3" />
      <path d="M4 18c.8-2.4 2.6-3.5 4-3.5s3.2 1.1 4 3.5M12 18c.8-2.4 2.6-3.5 4-3.5s3.2 1.1 4 3.5" />
    </svg>
  );
}
function IconProgress() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 19V9M12 19V5M19 19v-7" />
    </svg>
  );
}

const TITLES: Record<string, string> = {
  '/app/inicio': 'Inicio',
  '/app/mi-pausa': 'Mi Pausa',
  '/app/comunidad': 'Comunidad',
  '/app/mi-avance': 'Mi avance',
  '/app/check-in': 'Check-in',
  '/app/resultado': 'Para ti hoy',
  '/app/sanarte': 'Conoce SANARTE',
  '/app/perfil': 'Perfil',
  '/app/apoyo': 'Apoyo y orientación',
};

export function AppLayout() {
  const { state } = usePulso();
  const navigate = useNavigate();
  const loc = useLocation();
  const letter = (state.email[0] || 'P').toUpperCase();
  const hideNav = loc.pathname.startsWith('/app/check-in') || loc.pathname.startsWith('/app/actividad');
  const title =
    TITLES[loc.pathname] ||
    (loc.pathname.startsWith('/app/actividad')
      ? 'Actividad'
      : loc.pathname.startsWith('/app/sanarte')
        ? 'Conoce SANARTE'
        : loc.pathname.startsWith('/app/perfil')
          ? 'Perfil'
          : 'PULSO');

  return (
    <>
      <header className="header">
        <div className="header-brand">
          <img src="/logo-pulso.jpeg" alt="" />
          <div>
            <p className="header-title">{title}</p>
            <p className="header-sub">INSN San Borja</p>
          </div>
        </div>
        <button className="avatar-btn" aria-label="Abrir perfil" onClick={() => navigate('/app/perfil')}>
          {letter}
        </button>
      </header>
      <main id="contenido" className={`screen ${hideNav ? 'no-nav' : ''}`}>
        <Outlet />
      </main>
      {!hideNav && (
        <nav className="bottom-nav" aria-label="Navegación principal">
          <NavLink to="/app/inicio" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <IconHome />
            Inicio
          </NavLink>
          <NavLink to="/app/mi-pausa" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <IconPause />
            Mi Pausa
          </NavLink>
          <NavLink to="/app/comunidad" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <IconCommunity />
            Comunidad
          </NavLink>
          <NavLink to="/app/mi-avance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <IconProgress />
            Mi avance
          </NavLink>
        </nav>
      )}
    </>
  );
}
