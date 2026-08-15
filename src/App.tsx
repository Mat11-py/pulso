import type { ReactNode } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/Layout';
import { PRIVACY_POLICY } from './data/legal';
import { Actividad } from './screens/Actividad';
import { CheckIn, Resultado } from './screens/CheckIn';
import { Comunidad } from './screens/Comunidad';
import { Inicio } from './screens/Inicio';
import { MiAvance } from './screens/MiAvance';
import { MiPausa } from './screens/MiPausa';
import { Consent, ProfileSetup, Register, Welcome } from './screens/Onboarding';
import { Apoyo, Perfil } from './screens/Perfil';
import { Sanarte, SanarteDetalle } from './screens/Sanarte';
import { usePulso } from './state/store';

function PoliticaPublica() {
  return (
    <div className="screen no-nav">
      <Link to="/consentimiento">← Volver</Link>
      <h1>Política de privacidad</h1>
      <section className="card legal">
        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{PRIVACY_POLICY}</pre>
      </section>
    </div>
  );
}

function Gate() {
  const { state } = usePulso();
  if (!state.sessionActive) return <Navigate to="/bienvenida" replace />;
  if (!state.consent) return <Navigate to="/consentimiento" replace />;
  if (!state.profile || state.onboardingStep !== 'done') return <Navigate to="/perfil-minimo" replace />;
  return <Navigate to="/app/inicio" replace />;
}

function RequireApp({ children }: { children: ReactNode }) {
  const { state } = usePulso();
  if (!state.sessionActive) return <Navigate to="/bienvenida" replace />;
  if (!state.consent) return <Navigate to="/consentimiento" replace />;
  if (state.onboardingStep !== 'done') return <Navigate to="/perfil-minimo" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="phone" id="contenido">
        <Routes>
          <Route path="/" element={<Gate />} />
          <Route path="/bienvenida" element={<Welcome />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/consentimiento" element={<Consent />} />
          <Route path="/perfil-minimo" element={<ProfileSetup />} />
          <Route path="/politica" element={<PoliticaPublica />} />
          <Route
            path="/app"
            element={
              <RequireApp>
                <AppLayout />
              </RequireApp>
            }
          >
            <Route path="inicio" element={<Inicio />} />
            <Route path="mi-pausa" element={<MiPausa />} />
            <Route path="comunidad" element={<Comunidad />} />
            <Route path="mi-avance" element={<MiAvance />} />
            <Route path="check-in" element={<CheckIn />} />
            <Route path="resultado" element={<Resultado />} />
            <Route path="actividad/:id" element={<Actividad />} />
            <Route path="sanarte" element={<Sanarte />} />
            <Route path="sanarte/:id" element={<SanarteDetalle />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="perfil/:section" element={<Perfil />} />
            <Route path="apoyo" element={<Apoyo />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
