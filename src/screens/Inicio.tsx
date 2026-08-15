import { Link } from 'react-router-dom';
import { FactCard } from '../components/FactCard';
import { PlantView } from '../components/PlantView';
import { getActivity } from '../data/activities';
import { getPlantStage } from '../engine/plant';
import { usePulso } from '../state/store';

export function Inicio() {
  const { state } = usePulso();
  const firstName = state.email.split('@')[0] || 'equipo';
  const rec = state.lastRecommendation;
  const primary = rec?.primaryActivityId ? getActivity(rec.primaryActivityId) : undefined;
  const stage = getPlantStage(
    state.checkIns.length,
    state.activityUses.length,
    state.checkIns[0]?.createdAt ?? state.activityUses[0]?.completedAt,
  );

  return (
    <div className="stack">
      <section className="card">
        <p className="kicker">Hola</p>
        <h1 style={{ marginTop: 0 }}>¿Cómo estás hoy?</h1>
        <p className="muted">Check-in breve y voluntario. No es un test diagnóstico.</p>
        <Link className="btn btn-primary btn-block" to="/app/check-in">
          Hacer check-in
        </Link>
        <p className="privacy-chip" style={{ marginTop: 12 }}>
          Tus respuestas no se usan para evaluación laboral.
        </p>
      </section>

      <section className="card">
        <p className="kicker">Para ti hoy</p>
        {primary ? (
          <>
            <p>Según tus respuestas, tenemos algo que puede ayudarte:</p>
            <h2 style={{ margin: '6px 0' }}>
              {primary.name} – {primary.durationLabel}
            </h2>
            <Link className="btn btn-primary" to={`/app/actividad/${primary.id}`}>
              Comenzar
            </Link>
            {rec?.alternativeActivityIds[0] && (
              <p className="muted">
                También puedes explorar <Link to="/app/mi-pausa">todas las actividades</Link>.
              </p>
            )}
          </>
        ) : (
          <>
            <p>Aún no hay una recomendación de hoy. El check-in personaliza, pero no es un requisito para explorar.</p>
            <Link className="btn btn-secondary" to="/app/mi-pausa">
              Explorar Mi Pausa
            </Link>
          </>
        )}
      </section>

      <FactCard />

      <section className="card">
        <p className="kicker">Mi planta</p>
        <PlantView stage={stage} compact />
        <Link className="btn btn-ghost btn-block" to="/app/mi-avance">
          Ver mi avance
        </Link>
      </section>

      <section className="card">
        <p className="kicker">Conoce SANARTE</p>
        <h2 style={{ marginTop: 0 }}>Programa orientado al bienestar del personal del INSN.</h2>
        <p>Descubre las actividades de bienestar disponibles para ti.</p>
        <Link className="btn btn-secondary" to="/app/sanarte">
          Conocer SANARTE →
        </Link>
      </section>

      <p className="muted" style={{ fontSize: '0.8rem', textAlign: 'center' }}>
        Hola, {firstName}. PULSO es preventivo y voluntario.
      </p>
    </div>
  );
}
