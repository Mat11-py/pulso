import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ActivityCard } from '../components/ActivityCard';
import { ACTIVITIES, CATEGORY_LABELS, getActivity } from '../data/activities';
import { usePulso } from '../state/store';
import type { ActivityCategory } from '../state/types';

export function MiPausa() {
  const { state, toggleFavorite } = usePulso();
  const [params] = useSearchParams();
  const initial = (params.get('cat') as ActivityCategory) || 'todas';
  const [cat, setCat] = useState<ActivityCategory | 'todas'>(initial === 'autocuidado' ? 'autocuidado' : 'todas');

  const recommended = useMemo(() => {
    const rec = state.lastRecommendation;
    if (!rec) return [];
    return [rec.primaryActivityId, ...rec.alternativeActivityIds]
      .map((id) => (id ? getActivity(id) : undefined))
      .filter(Boolean);
  }, [state.lastRecommendation]);

  const favorites = ACTIVITIES.filter((a) => state.favorites.includes(a.id));
  const catalog = cat === 'todas' ? ACTIVITIES : ACTIVITIES.filter((a) => a.category === cat);

  return (
    <div className="stack">
      <section className="card">
        <h1 style={{ marginTop: 0 }}>Mi Pausa</h1>
        <p className="muted">
          Microactividades propias de PULSO. Puedes explorarlas todas, con o sin check-in. Distintas de las actividades oficiales de SANARTE.
        </p>
      </section>

      {recommended.length > 0 && (
        <section>
          <h2>Recomendado para ti</h2>
          {recommended.map((a) =>
            a ? (
              <ActivityCard
                key={a.id}
                activity={a}
                recommended
                isFavorite={state.favorites.includes(a.id)}
                onFavorite={() => toggleFavorite(a.id)}
              />
            ) : null,
          )}
        </section>
      )}

      {favorites.length > 0 && (
        <section>
          <h2>Favoritas</h2>
          {favorites.map((a) => (
            <ActivityCard key={a.id} activity={a} isFavorite onFavorite={() => toggleFavorite(a.id)} />
          ))}
        </section>
      )}

      <section>
        <h2>Explorar actividades</h2>
        <div className="tabs" role="tablist" aria-label="Categorías">
          <button className={`tab ${cat === 'todas' ? 'on' : ''}`} onClick={() => setCat('todas')}>
            Todas
          </button>
          {(Object.keys(CATEGORY_LABELS) as ActivityCategory[]).map((key) => (
            <button key={key} className={`tab ${cat === key ? 'on' : ''}`} onClick={() => setCat(key)}>
              {CATEGORY_LABELS[key]}
            </button>
          ))}
        </div>
        {catalog.map((a) => (
          <ActivityCard
            key={a.id}
            activity={a}
            isFavorite={state.favorites.includes(a.id)}
            onFavorite={() => toggleFavorite(a.id)}
          />
        ))}
      </section>
    </div>
  );
}
