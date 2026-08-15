import { FactCard } from '../components/FactCard';
import { PlantView } from '../components/PlantView';
import { getActivity } from '../data/activities';
import { CHECKIN_ESTADO, FEELING_AFTER, mapEstadoToFeeling } from '../data/checkin';
import { getAchievements } from '../engine/achievements';
import { buildInsights } from '../engine/insights';
import { getPlantStage } from '../engine/plant';
import { usePulso } from '../state/store';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }).toUpperCase();
}

export function MiAvance() {
  const { state } = usePulso();
  const stage = getPlantStage(
    state.checkIns.length,
    state.activityUses.length,
    state.checkIns[0]?.createdAt ?? state.activityUses[0]?.completedAt,
  );
  const timeline = [
    ...state.activityUses.map((u) => ({
      at: u.completedAt,
      label: `${getActivity(u.activityId)?.name ?? 'Actividad'} – ${u.durationMin} min`,
    })),
    ...state.checkIns.map((c) => ({
      at: c.createdAt,
      label: `Check-in – ${CHECKIN_ESTADO.find((e) => e.id === c.estado)?.label}`,
    })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  const moodCounts: Record<string, number> = { 'muy-bien': 0, bien: 0, regular: 0, cansado: 0, tenso: 0 };
  for (const c of state.checkIns) moodCounts[mapEstadoToFeeling(c.estado)] += 1;
  for (const u of state.activityUses) {
    if (u.feelingAfter) moodCounts[u.feelingAfter] += 1;
  }
  const insights = buildInsights(state.activityUses, state.checkIns);
  const achievements = getAchievements(state.activityUses, state.checkIns, state.sanarteExplored);
  const favs = state.favorites.map((id) => getActivity(id)?.name).filter(Boolean);

  return (
    <div className="stack">
      <section className="card">
        <p className="kicker">Mi planta de bienestar</p>
        <PlantView stage={stage} />
      </section>

      <section className="card">
        <h2>Tu recorrido de bienestar</h2>
        {timeline.length === 0 ? (
          <p className="muted">Aún no hay actividades ni check-ins. Empieza cuando quieras.</p>
        ) : (
          <div className="timeline">
            {timeline.slice(0, 12).map((item) => (
              <div className="timeline-item" key={item.at + item.label}>
                <strong>{formatDate(item.at)}</strong>
                <div className="muted">{item.label}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <h2>¿Cómo has estado?</h2>
        <p className="muted">Escala visual de tus registros. No es un diagnóstico clínico.</p>
        <div className="mood-bar">
          {FEELING_AFTER.map((f) => (
            <div key={f.id} className={`mood ${moodCounts[f.id] ? 'active' : ''}`}>
              {f.label}
              <div>{moodCounts[f.id] || 0}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Lo que descubrí de mí</h2>
        {insights.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>

      <section className="card">
        <h2>Mis logros de bienestar</h2>
        {achievements.map((a) => (
          <div className={`achievement ${a.unlocked ? '' : 'locked'}`} key={a.id}>
            <div className="icon-dot" aria-hidden>
              {a.unlocked ? '✓' : '○'}
            </div>
            <div>
              <strong>{a.title}</strong>
              <div className="muted">{a.body}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>Mi historial</h2>
        <p>Actividades realizadas: {state.activityUses.length}</p>
        <p>Check-ins: {state.checkIns.length}</p>
        <p>Favoritas: {favs.length ? favs.join(', ') : 'ninguna aún'}</p>
        {state.sanarteExplored.length > 0 && <p>Actividades SANARTE exploradas: {state.sanarteExplored.length}</p>}
      </section>

      <FactCard compact />
    </div>
  );
}
