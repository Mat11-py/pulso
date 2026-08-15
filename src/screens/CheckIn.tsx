import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CHECKIN_QUESTIONS } from '../data/checkin';
import { getActivity } from '../data/activities';
import { usePulso } from '../state/store';
import type { CheckInEstado, CheckInFactor, CheckInMomento, CheckInNecesidad, CheckInTiempo } from '../state/types';

type Answers = {
  estado?: CheckInEstado;
  factor?: CheckInFactor;
  necesidad?: CheckInNecesidad;
  tiempo?: CheckInTiempo;
  momento?: CheckInMomento;
};

export function CheckIn() {
  const { saveCheckIn } = usePulso();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const q = CHECKIN_QUESTIONS[step];
  const total = CHECKIN_QUESTIONS.length;
  const currentValue = answers[q.key];

  function select(id: string) {
    setAnswers((prev) => ({ ...prev, [q.key]: id }));
  }

  function next() {
    if (step < total - 1) {
      setStep(step + 1);
      return;
    }
    finish();
  }

  function finish() {
    if (!answers.estado || !answers.factor || !answers.necesidad || !answers.tiempo) return;
    saveCheckIn({
      estado: answers.estado,
      factor: answers.factor,
      necesidad: answers.necesidad,
      tiempo: answers.tiempo,
      momento: answers.momento,
    });
    navigate('/app/resultado');
  }

  const canContinue = q.key === 'momento' || Boolean(currentValue);

  return (
    <div className="stack">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-ghost" onClick={() => navigate('/app/inicio')}>
          Cancelar
        </button>
        <span className="muted">
          {step + 1} / {total}
        </span>
      </div>
      <div className="progress" aria-hidden>
        <span style={{ width: `${((step + 1) / total) * 100}%` }} />
      </div>
      <h1>{q.title}</h1>
      <p className="muted">No es un test diagnóstico. Puedes cancelar en cualquier momento.</p>
      <div>
        {q.options.map((opt) => (
          <button
            key={opt.id}
            className={`choice ${currentValue === opt.id ? 'selected' : ''}`}
            onClick={() => select(opt.id)}
            aria-pressed={currentValue === opt.id}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="row">
        {step > 0 && (
          <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
            Atrás
          </button>
        )}
        {q.key === 'momento' && (
          <button className="btn btn-secondary" onClick={finish}>
            Omitir
          </button>
        )}
        <button className="btn btn-primary" disabled={!canContinue} onClick={next} style={{ marginLeft: 'auto' }}>
          {step === total - 1 ? 'Ver orientación' : 'Continuar'}
        </button>
      </div>
    </div>
  );
}

export function Resultado() {
  const { state } = usePulso();
  const rec = state.lastRecommendation;
  const primary = rec?.primaryActivityId ? getActivity(rec.primaryActivityId) : undefined;
  const alts = useMemo(
    () => (rec?.alternativeActivityIds ?? []).map(getActivity).filter(Boolean),
    [rec],
  );

  if (!rec) {
    return (
      <div className="card">
        <p>Aún no hay un check-in reciente.</p>
        <Link className="btn btn-primary" to="/app/check-in">
          Hacer check-in
        </Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <section className="card">
        <p className="kicker">Resultado preventivo</p>
        <h1 style={{ marginTop: 0 }}>{rec.message}</h1>
        <p className="muted">PULSO identifica una necesidad preventiva actual. No diagnostica.</p>
      </section>
      {primary && (
        <section className="card">
          <p className="kicker">Recomendación principal</p>
          <h2>
            {primary.name} – {primary.durationLabel}
          </h2>
          <p>{primary.benefit}</p>
          <Link className="btn btn-primary btn-block" to={`/app/actividad/${primary.id}?src=check-in`}>
            Comenzar
          </Link>
        </section>
      )}
      {alts.length > 0 && (
        <section className="card">
          <p className="kicker">Otras opciones</p>
          {alts.map((a) =>
            a ? (
              <p key={a.id}>
                <Link to={`/app/actividad/${a.id}?src=check-in`}>
                  {a.name} – {a.durationLabel}
                </Link>
              </p>
            ) : null,
          )}
        </section>
      )}
      {rec.support && (
        <section className="card">
          <p className="kicker">Apoyo y orientación</p>
          <p>Si lo deseas, revisa los canales institucionales. Distintos de una actividad de bienestar.</p>
          <Link className="btn btn-secondary" to="/app/apoyo">
            Ir a apoyo
          </Link>
        </section>
      )}
      {rec.communityHint && (
        <Link className="btn btn-ghost btn-block" to="/app/comunidad">
          Ir a Comunidad
        </Link>
      )}
      <p className="muted">
        También puedes <Link to="/app/mi-pausa">explorar todas las microactividades</Link> sin quedarte solo con esta recomendación.
      </p>
    </div>
  );
}
