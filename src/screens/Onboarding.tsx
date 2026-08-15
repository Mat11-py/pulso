import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { CONSENT_SUMMARY, WELCOME } from '../data/legal';
import { usePulso } from '../state/store';
import type { AreaOption, WorkModality, WorkerType } from '../state/types';

export function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="screen no-nav">
      <div className="hero">
        <img className="logo-lg" src="/logo-pulso.jpeg" alt="PULSO" />
        <h1>{WELCOME.title}</h1>
        <p className="muted">{WELCOME.subtitle}</p>
      </div>
      <div className="card">
        <p>PULSO te acompaña a cuidar tu bienestar durante la jornada, pensado para el personal asistencial y administrativo del INSN San Borja.</p>
        <button className="btn btn-primary btn-block" onClick={() => navigate('/registro')}>
          Continuar
        </button>
      </div>
    </div>
  );
}

export function Register() {
  const { state, register } = usePulso();
  const [email, setEmail] = useState(state.email);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Ingresa un correo institucional. No se solicita DNI ni otros datos innecesarios.');
      return;
    }
    register(email.trim().toLowerCase());
    navigate('/consentimiento');
  }

  return (
    <div className="screen no-nav">
      <h1>Ingreso</h1>
      <p className="muted">Autenticación de demostración mediante correo. No se solicita DNI, domicilio ni información familiar.</p>
      <form className="card" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="email">Correo institucional</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <p className="error">{error}</p>}
        </div>
        <button className="btn btn-primary btn-block" type="submit">
          Ingresar
        </button>
        <p className="muted" style={{ fontSize: '0.85rem' }}>
          Al continuar podrás leer la política de privacidad y dar tu consentimiento.
        </p>
      </form>
    </div>
  );
}

export function Consent() {
  const { state, acceptConsent } = usePulso();
  const navigate = useNavigate();
  const [checked, setChecked] = useState(false);

  if (!state.sessionActive) return <Navigate to="/registro" replace />;
  if (state.consent && !state.profile) return <Navigate to="/perfil-minimo" replace />;
  if (state.consent && state.profile) return <Navigate to="/app/inicio" replace />;

  return (
    <div className="screen no-nav">
      <h1>{CONSENT_SUMMARY.title}</h1>
      <p className="muted">{CONSENT_SUMMARY.intro}</p>
      {CONSENT_SUMMARY.points.map((p) => (
        <section className="card" key={p.title}>
          <h2 style={{ marginTop: 0, fontSize: '1rem' }}>{p.title}</h2>
          <p className="muted">{p.body}</p>
        </section>
      ))}
      <p>
        <Link to="/politica">Leer política de privacidad completa</Link>
      </p>
      <label className="card" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        <span>He leído este resumen y acepto el tratamiento de datos para las finalidades descritas. Puedo dejar de usar PULSO cuando quiera.</span>
      </label>
      <button
        className="btn btn-primary btn-block"
        disabled={!checked}
        onClick={() => {
          acceptConsent();
          navigate('/perfil-minimo');
        }}
      >
        Aceptar y continuar
      </button>
    </div>
  );
}

export function ProfileSetup() {
  const { state, saveProfile } = usePulso();
  const navigate = useNavigate();
  const [workerType, setWorkerType] = useState<WorkerType>(state.profile?.workerType ?? 'asistencial');
  const [area, setArea] = useState<AreaOption>(state.profile?.area ?? 'no-especifica');
  const [modality, setModality] = useState<WorkModality>(state.profile?.modality ?? 'regular');
  const [reminder, setReminder] = useState(state.profile?.reminderPreference ?? '');

  if (!state.consent) return <Navigate to="/consentimiento" replace />;

  return (
    <div className="screen no-nav">
      <h1>Perfil mínimo</h1>
      <p className="muted">Estos datos contextualizan contenidos y, en una etapa institucional, análisis agregados. No se usan para calificar productividad.</p>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          saveProfile({
            workerType,
            area,
            modality,
            reminderPreference: reminder || undefined,
          });
          navigate('/app/inicio');
        }}
      >
        <div className="field">
          <label htmlFor="tipo">Tipo de trabajador</label>
          <select id="tipo" value={workerType} onChange={(e) => setWorkerType(e.target.value as WorkerType)}>
            <option value="asistencial">Asistencial</option>
            <option value="administrativo-soporte">Administrativo / soporte</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="area">Área o unidad (categoría general)</label>
          <select id="area" value={area} onChange={(e) => setArea(e.target.value as AreaOption)}>
            <option value="asistencial">Área asistencial</option>
            <option value="administrativa">Área administrativa</option>
            <option value="soporte">Soporte</option>
            <option value="no-especifica">Prefiero no especificar</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="jornada">Modalidad de jornada</label>
          <select id="jornada" value={modality} onChange={(e) => setModality(e.target.value as WorkModality)}>
            <option value="regular">Regular</option>
            <option value="rotativa">Rotativa</option>
            <option value="guardia">Guardia</option>
            <option value="postguardia">Postguardia</option>
            <option value="otra">Otra</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="recordatorio">Preferencia opcional de horario para recordatorios</label>
          <input id="recordatorio" placeholder="Ej. después del turno" value={reminder} onChange={(e) => setReminder(e.target.value)} />
        </div>
        <button className="btn btn-primary btn-block" type="submit">
          Entrar a PULSO
        </button>
      </form>
    </div>
  );
}
