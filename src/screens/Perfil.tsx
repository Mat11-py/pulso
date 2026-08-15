import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ABOUT, FAQ, PRIVACY_POLICY, TERMS } from '../data/legal';
import { SUPPORT_INTRO, SUPPORT_RESOURCES, SUPPORT_STEPS, SUPPORT_VALIDATION } from '../data/support';
import { usePulso } from '../state/store';

const MENU = [
  { to: '/app/perfil/mi-perfil', label: 'Mi perfil' },
  { to: '/app/perfil/identidad', label: 'Identidad utilizada en Comunidad' },
  { to: '/app/perfil/preferencias', label: 'Preferencias' },
  { to: '/app/perfil/privacidad', label: 'Privacidad' },
  { to: '/app/perfil/informacion', label: 'Mi información' },
  { to: '/app/perfil/config-privacidad', label: 'Configuración de privacidad' },
  { to: '/app/perfil/terminos', label: 'Términos y condiciones' },
  { to: '/app/perfil/politica', label: 'Política de privacidad' },
  { to: '/app/perfil/consentimiento', label: 'Consentimiento y tratamiento de datos' },
  { to: '/app/perfil/faq', label: 'Preguntas frecuentes' },
  { to: '/app/perfil/soporte', label: 'Soporte' },
  { to: '/app/perfil/acerca', label: 'Acerca de PULSO' },
];

export function Perfil() {
  const { section } = useParams();
  const { state, logout, setPrivacy, clearData } = usePulso();
  const navigate = useNavigate();

  if (!section) {
    return (
      <div className="stack">
        <section className="card">
          <h1 style={{ marginTop: 0 }}>Perfil</h1>
          <p className="muted">{state.email}</p>
        </section>
        {MENU.map((item) => (
          <Link key={item.to} className="card" to={item.to} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
            {item.label}
          </Link>
        ))}
        <Link className="btn btn-secondary btn-block" to="/app/apoyo">
          Apoyo y orientación
        </Link>
        <button
          className="btn btn-ghost btn-block"
          onClick={() => {
            logout();
            navigate('/bienvenida');
          }}
        >
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <div className="stack">
      <button className="btn btn-ghost" onClick={() => navigate('/app/perfil')}>
        ← Perfil
      </button>
      {section === 'mi-perfil' && (
        <section className="card">
          <h1>Mi perfil</h1>
          <p>Correo: {state.email}</p>
          <p>Tipo: {state.profile?.workerType === 'asistencial' ? 'Asistencial' : 'Administrativo / soporte'}</p>
          <p>Área: {state.profile?.area}</p>
          <p>Jornada: {state.profile?.modality}</p>
        </section>
      )}
      {section === 'identidad' && (
        <section className="card">
          <h1>Identidad en Comunidad</h1>
          <p>
            {state.alias.icon} {state.alias.name}
          </p>
          <p className="muted">Esta identidad está separada de tu perfil institucional. No se muestra tu cargo junto a las publicaciones.</p>
        </section>
      )}
      {section === 'preferencias' && (
        <section className="card">
          <h1>Preferencias</h1>
          <p>Recordatorios: {state.profile?.reminderPreference || 'sin preferencia'}</p>
          <p className="muted">Los recordatorios del piloto son opcionales y solo se activarán si la institución lo permite.</p>
        </section>
      )}
      {section === 'privacidad' && (
        <section className="card legal">
          <h1>Privacidad</h1>
          <p>PULSO minimiza datos, no vigila el desempeño y no expone resultados individuales a jefaturas.</p>
          <Link to="/app/perfil/politica">Ver política completa</Link>
        </section>
      )}
      {section === 'informacion' && (
        <section className="card">
          <h1>Mi información</h1>
          <p>Check-ins guardados: {state.checkIns.length}</p>
          <p>Actividades: {state.activityUses.length}</p>
          <p>Publicaciones propias: {state.posts.filter((p) => p.mine).length}</p>
          <button className="btn btn-danger" onClick={() => { if (confirm('¿Eliminar los datos locales de este prototipo?')) { clearData(); navigate('/bienvenida'); } }}>
            Eliminar datos de este dispositivo
          </button>
        </section>
      )}
      {section === 'config-privacidad' && (
        <section className="card">
          <h1>Configuración de privacidad</h1>
          <label style={{ display: 'flex', gap: 8 }}>
            <input
              type="checkbox"
              checked={state.privacy.shareAggregated}
              onChange={(e) => setPrivacy({ ...state.privacy, shareAggregated: e.target.checked })}
            />
            Permitir que, en una etapa institucional, mis check-ins alimenten el Mapa de Bienestar solo de forma agregada.
          </label>
          <label style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <input
              type="checkbox"
              checked={state.privacy.reminders}
              onChange={(e) => setPrivacy({ ...state.privacy, reminders: e.target.checked })}
            />
            Recordatorios opcionales (si el piloto lo permite).
          </label>
        </section>
      )}
      {section === 'terminos' && (
        <section className="card legal">
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{TERMS}</pre>
        </section>
      )}
      {section === 'politica' && (
        <section className="card legal">
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{PRIVACY_POLICY}</pre>
        </section>
      )}
      {section === 'consentimiento' && (
        <section className="card">
          <h1>Consentimiento</h1>
          <p>Versión: {state.consent?.version || 'no registrado'}</p>
          <p>Fecha: {state.consent?.acceptedAt ? new Date(state.consent.acceptedAt).toLocaleString('es-PE') : '—'}</p>
          <p className="muted">Puedes dejar de usar PULSO cuando quieras. El prototipo guarda los datos solo en este dispositivo.</p>
        </section>
      )}
      {section === 'faq' && (
        <div className="stack">
          {FAQ.map((item) => (
            <section className="card" key={item.q}>
              <h2 style={{ fontSize: '1rem' }}>{item.q}</h2>
              <p className="muted">{item.a}</p>
            </section>
          ))}
        </div>
      )}
      {section === 'soporte' && (
        <section className="card">
          <h1>Soporte</h1>
          <p>Para el prototipo, usa este menú y Apoyo y orientación. El canal institucional de soporte técnico será definido por el INSN.</p>
          <Link className="btn btn-secondary" to="/app/apoyo">
            Apoyo y orientación
          </Link>
        </section>
      )}
      {section === 'acerca' && (
        <section className="card legal">
          <h1>Acerca de PULSO</h1>
          <p>{ABOUT}</p>
        </section>
      )}
    </div>
  );
}

export function Apoyo() {
  const [step, setStep] = useState(0);
  const [showResources, setShowResources] = useState(false);

  return (
    <div className="stack">
      <section className="card">
        <p className="kicker">Atención / orientación profesional</p>
        <h1>Apoyo y orientación</h1>
        <p>{SUPPORT_INTRO}</p>
        <p className="notice">{SUPPORT_VALIDATION}</p>
      </section>

      <section className="card">
        <p className="kicker">Paso {step + 1} de 3</p>
        <h2>{SUPPORT_STEPS[step].title}</h2>
        <p>{SUPPORT_STEPS[step].body}</p>
        {step === 1 && (
          <div>
            <Link className="btn btn-secondary btn-block" to="/app/mi-pausa?cat=autocuidado">
              Un contenido informativo breve
            </Link>
            <button className="btn btn-secondary btn-block" onClick={() => setShowResources(true)}>
              Un recurso institucional
            </button>
            <Link className="btn btn-secondary btn-block" to="/app/comunidad">
              Comunidad SANARTE
            </Link>
          </div>
        )}
        <div className="row" style={{ marginTop: 12 }}>
          {step > 0 && (
            <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
              Atrás
            </button>
          )}
          {step < 2 && (
            <button className="btn btn-primary" onClick={() => setStep(step + 1)} style={{ marginLeft: 'auto' }}>
              Continuar
            </button>
          )}
        </div>
      </section>

      {(showResources || step === 2) &&
        SUPPORT_RESOURCES.map((r) => (
          <article className="card" key={r.id}>
            <h3>{r.title}</h3>
            <p>{r.attends}</p>
            <span className="badge warn">{r.status}</span>
          </article>
        ))}
    </div>
  );
}
