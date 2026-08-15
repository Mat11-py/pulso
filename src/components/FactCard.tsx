import { DISCIPLINE_LABELS, WELLNESS_FACTS } from '../data/wellnessFacts';
import { usePulso } from '../state/store';

export function FactCard({ compact }: { compact?: boolean }) {
  const { state, rotateFact } = usePulso();
  const fact = WELLNESS_FACTS[state.factIndex % WELLNESS_FACTS.length];
  return (
    <section className="card">
      <p className="kicker">Dato de bienestar</p>
      <p>{fact.text}</p>
      {!compact && (
        <p className="muted" style={{ fontSize: '0.8rem' }}>
          {DISCIPLINE_LABELS[fact.discipline]} · v{fact.meta.version}
        </p>
      )}
      <button className="btn btn-secondary" onClick={rotateFact}>
        Ver otro dato
      </button>
    </section>
  );
}
