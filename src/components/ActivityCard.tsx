import { Link } from 'react-router-dom';
import type { Activity } from '../state/types';
import { CATEGORY_LABELS } from '../data/activities';

export function ActivityCard({
  activity,
  recommended,
  onFavorite,
  isFavorite,
}: {
  activity: Activity;
  recommended?: boolean;
  onFavorite?: () => void;
  isFavorite?: boolean;
}) {
  return (
    <article className="card">
      <p className="kicker">{recommended ? 'Recomendado para ti' : CATEGORY_LABELS[activity.category]}</p>
      <h3 style={{ margin: '0 0 6px' }}>{activity.name}</h3>
      <div className="activity-meta">
        <span className="badge">{activity.durationLabel}</span>
        <span className="badge">{activity.discipline === 'nutricion' ? 'NutriAcción' : activity.discipline === 'trabajo-social' ? 'Trabajo Social' : 'Enfermería'}</span>
      </div>
      <p className="muted" style={{ marginTop: 0 }}>
        <strong>Objetivo:</strong> {activity.objective}
      </p>
      <p className="muted">{activity.benefit}</p>
      <div className="row">
        <Link className="btn btn-primary" to={`/app/actividad/${activity.id}`}>
          Comenzar
        </Link>
        {onFavorite && (
          <button className="btn btn-ghost" onClick={onFavorite} aria-pressed={isFavorite}>
            {isFavorite ? 'En favoritas' : 'Guardar'}
          </button>
        )}
      </div>
    </article>
  );
}
