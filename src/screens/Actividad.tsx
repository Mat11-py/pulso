import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getActivity } from '../data/activities';
import { FEELING_AFTER } from '../data/checkin';
import { PlantView } from '../components/PlantView';
import { getPlantStage } from '../engine/plant';
import { usePulso } from '../state/store';
import type { FeelingScale, Usefulness } from '../state/types';

type Phase = 'intro' | 'play' | 'utilidad' | 'feeling' | 'sanarte' | 'regar' | 'done';

export function Actividad() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const source = params.get('src') === 'check-in' ? 'check-in' : 'catalogo';
  const activity = id ? getActivity(id) : undefined;
  const navigate = useNavigate();
  const { state, completeActivity, waterPlant } = usePulso();
  const [phase, setPhase] = useState<Phase>('intro');
  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [usefulness, setUsefulness] = useState<Usefulness>();
  const [feeling, setFeeling] = useState<FeelingScale>();
  const [watering, setWatering] = useState(false);
  const startedAt = useState(() => new Date().toISOString())[0];

  useEffect(() => {
    if (phase !== 'play') return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  if (!activity) {
    return (
      <div className="card">
        <p>No encontramos esta actividad.</p>
        <Link to="/app/mi-pausa">Volver a Mi Pausa</Link>
      </div>
    );
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const stage = getPlantStage(state.checkIns.length, state.activityUses.length + (phase === 'done' || phase === 'regar' ? 1 : 0), state.checkIns[0]?.createdAt);

  function finishActivity() {
    completeActivity({
      activityId: activity!.id,
      startedAt,
      completedAt: new Date().toISOString(),
      durationMin: activity!.durationMin,
      usefulness,
      feelingAfter: feeling,
      source,
    });
    setPhase('sanarte');
  }

  return (
    <div className="stack">
      {phase === 'intro' && (
        <>
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>
            Volver
          </button>
          <section className="card">
            <p className="kicker">{activity.durationLabel}</p>
            <h1>{activity.name}</h1>
            <p>
              <strong>Objetivo:</strong> {activity.objective}
            </p>
            <p className="muted">{activity.benefit}</p>
            {activity.precaution && <p className="notice">{activity.precaution}</p>}
            <p className="muted" style={{ fontSize: '0.8rem' }}>
              {activity.meta.source} · {activity.meta.reviewedAt} · v{activity.meta.version}
            </p>
            <button className="btn btn-primary btn-block" onClick={() => setPhase('play')}>
              Comenzar
            </button>
          </section>
        </>
      )}

      {phase === 'play' && (
        <>
          <p className="timer" aria-live="polite">
            {mm}:{ss}
          </p>
          <section className="step-card">
            <p className="kicker">
              Paso {step + 1} de {activity.instructions.length}
            </p>
            <p>{activity.instructions[step]}</p>
          </section>
          <p className="notice">Detén la actividad si genera malestar.</p>
          <div className="row">
            {step > 0 && (
              <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                Paso anterior
              </button>
            )}
            {step < activity.instructions.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
                Siguiente
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => setPhase('utilidad')}>
                Terminé
              </button>
            )}
          </div>
          <button className="btn btn-danger btn-block" onClick={() => navigate('/app/mi-pausa')}>
            Detener
          </button>
        </>
      )}

      {phase === 'utilidad' && (
        <section className="card">
          <h2>¿Te resultó útil?</h2>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {(['si', 'un-poco', 'no'] as Usefulness[]).map((u) => (
              <button key={u} className={`choice ${usefulness === u ? 'selected' : ''}`} onClick={() => setUsefulness(u)}>
                {u === 'si' ? 'Sí' : u === 'un-poco' ? 'Un poco' : 'No'}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" disabled={!usefulness} onClick={() => setPhase('feeling')}>
            Continuar
          </button>
        </section>
      )}

      {phase === 'feeling' && (
        <section className="card">
          <h2>¿Cómo te sientes ahora?</h2>
          <p className="muted">Opcional. No es un diagnóstico.</p>
          <div className="mood-bar">
            {FEELING_AFTER.map((f) => (
              <button key={f.id} className={`mood ${feeling === f.id ? 'active' : ''}`} onClick={() => setFeeling(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" onClick={finishActivity} style={{ marginTop: 12 }}>
            Continuar
          </button>
        </section>
      )}

      {phase === 'sanarte' && (
        <section className="card">
          <h2>¿Quieres continuar?</h2>
          <p>Conoce actividades SANARTE que podrían interesarte. Son distintas de esta microactividad de PULSO.</p>
          <Link className="btn btn-primary btn-block" to="/app/sanarte">
            Conocer SANARTE
          </Link>
          <button className="btn btn-secondary btn-block" onClick={() => setPhase('regar')}>
            Ahora no
          </button>
        </section>
      )}

      {phase === 'regar' && (
        <section className="card">
          <PlantView stage={stage} watering={watering} />
          <h2>Tu planta necesita un poco de cuidado.</h2>
          <p>¿Quieres regarla? Es opcional y simbólico. No es una tarea diaria.</p>
          <button
            className="btn btn-primary btn-block"
            onClick={() => {
              waterPlant();
              setWatering(true);
              window.setTimeout(() => setPhase('done'), 900);
            }}
          >
            Regar
          </button>
          <button className="btn btn-ghost btn-block" onClick={() => setPhase('done')}>
            Ahora no
          </button>
        </section>
      )}

      {phase === 'done' && (
        <section className="card">
          <h2>¡Listo! Tu planta sigue creciendo contigo.</h2>
          <PlantView stage={stage} />
          <Link className="btn btn-primary btn-block" to="/app/mi-avance">
            Ver mi avance
          </Link>
          <Link className="btn btn-secondary btn-block" to="/app/inicio">
            Volver al inicio
          </Link>
        </section>
      )}
    </div>
  );
}
