import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { SANARTE_ACTIVITIES, SANARTE_CATEGORY_LABELS, SANARTE_INTRO, getSanarte } from '../data/sanarte';
import { usePulso } from '../state/store';

type SanarteActivityCategory = keyof typeof SANARTE_CATEGORY_LABELS;

export function Sanarte() {
  const [need, setNeed] = useState<'todas' | SanarteActivityCategory>('todas');
  const list = need === 'todas' ? SANARTE_ACTIVITIES : SANARTE_ACTIVITIES.filter((a) => a.category === need);

  return (
    <div className="stack">
      <section className="card">
        <p className="kicker">Programa institucional</p>
        <h1>{SANARTE_INTRO.title}</h1>
        <p>{SANARTE_INTRO.subtitle}</p>
        <p className="muted">{SANARTE_INTRO.body}</p>
        <p className="notice">{SANARTE_INTRO.distinction}</p>
      </section>
      <div className="tabs" role="tablist" aria-label="Filtro por necesidad">
        <button className={`tab ${need === 'todas' ? 'on' : ''}`} onClick={() => setNeed('todas')}>
          Todas
        </button>
        {(Object.keys(SANARTE_CATEGORY_LABELS) as SanarteActivityCategory[]).map((k) => (
          <button key={k} className={`tab ${need === k ? 'on' : ''}`} onClick={() => setNeed(k)}>
            {SANARTE_CATEGORY_LABELS[k]}
          </button>
        ))}
      </div>
      {list.map((a) => (
        <article className="card" key={a.id}>
          <p className="kicker">{SANARTE_CATEGORY_LABELS[a.category]}</p>
          <h2 style={{ marginTop: 0 }}>{a.name}</h2>
          <p>{a.description}</p>
          <p className="muted">
            <strong>Puede resultar atractiva para:</strong> {a.attractiveFor}
          </p>
          <span className="badge warn">Pendiente de validación con SANARTE/INSN</span>
          <div style={{ marginTop: 12 }}>
            <Link className="btn btn-secondary" to={`/app/sanarte/${a.id}`}>
              Ver detalle
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function SanarteDetalle() {
  const { id } = useParams();
  const item = id ? getSanarte(id) : undefined;
  const { exploreSanarte } = usePulso();

  useEffect(() => {
    if (item) exploreSanarte(item.id);
  }, [item?.id]);

  if (!item) {
    return (
      <div className="card">
        <p>Actividad no encontrada.</p>
        <Link to="/app/sanarte">Volver</Link>
      </div>
    );
  }

  return (
    <div className="stack">
      <Link to="/app/sanarte">← Volver al catálogo</Link>
      <section className="card">
        <p className="kicker">Actividad oficial SANARTE</p>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
        <p>
          <strong>Puede resultar atractiva para:</strong> {item.attractiveFor}
        </p>
        <ul className="list-plain">
          <li>Duración: {item.duration}</li>
          <li>Modalidad: {item.modality}</li>
          <li>Horario: {item.schedule}</li>
          <li>Ubicación: {item.location}</li>
          <li>Disponibilidad: {item.availability}</li>
        </ul>
        <p className="notice">{item.howToJoin}</p>
      </section>
      <section className="card">
        <p className="muted">
          Si buscas una microactividad digital inmediata, ve a <Link to="/app/mi-pausa">Mi Pausa</Link>.
        </p>
      </section>
    </div>
  );
}
