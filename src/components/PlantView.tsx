import type { PlantStage } from '../state/types';
import { PLANT_COPY } from '../engine/plant';

function Soil() {
  return <ellipse cx="100" cy="168" rx="58" ry="12" fill="#6d4c41" opacity="0.85" />;
}

function Pot() {
  return (
    <>
      <path d="M62 150h76l-8 28H70z" fill="#0b2a4a" />
      <rect x="56" y="142" width="88" height="12" rx="4" fill="#163a5f" />
    </>
  );
}

export function PlantView({ stage, compact, watering }: { stage: PlantStage; compact?: boolean; watering?: boolean }) {
  const copy = PLANT_COPY[stage];
  return (
    <div className={`plant-wrap ${compact ? 'compact' : ''} ${watering ? 'watering' : ''}`}>
      <svg className="plant-svg" viewBox="0 0 200 200" role="img" aria-label={`Planta de bienestar: ${copy.title}`}>
        <defs>
          <linearGradient id="leaf" x1="0" x2="1">
            <stop offset="0%" stopColor="#1e6bb8" />
            <stop offset="55%" stopColor="#1a9b8e" />
            <stop offset="100%" stopColor="#7cb342" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="88" fill="#e7f5ee" />
        <Soil />
        <Pot />
        {stage === 'semilla' && <circle cx="100" cy="136" r="8" fill="#7cb342" />}
        {stage === 'brote' && (
          <>
            <path d="M100 140v-28" stroke="#2e7d32" strokeWidth="4" fill="none" />
            <ellipse cx="88" cy="112" rx="12" ry="7" fill="url(#leaf)" transform="rotate(-20 88 112)" />
            <ellipse cx="112" cy="108" rx="12" ry="7" fill="url(#leaf)" transform="rotate(20 112 108)" />
          </>
        )}
        {(stage === 'creciendo' || stage === 'desarrollada' || stage === 'consolidada') && (
          <>
            <path d="M100 142c0-40 0-62 0-78" stroke="#2e7d32" strokeWidth="5" fill="none" />
            <ellipse cx="74" cy="108" rx="22" ry="10" fill="url(#leaf)" transform="rotate(-30 74 108)" />
            <ellipse cx="126" cy="100" rx="24" ry="11" fill="url(#leaf)" transform="rotate(28 126 100)" />
            <ellipse cx="80" cy="78" rx="16" ry="8" fill="url(#leaf)" transform="rotate(-18 80 78)" />
          </>
        )}
        {stage === 'desarrollada' && (
          <>
            <ellipse cx="118" cy="70" rx="18" ry="9" fill="url(#leaf)" transform="rotate(16 118 70)" />
            <circle cx="100" cy="58" r="7" fill="#7cb342" />
          </>
        )}
        {stage === 'consolidada' && (
          <>
            <ellipse cx="118" cy="70" rx="18" ry="9" fill="url(#leaf)" transform="rotate(16 118 70)" />
            <circle cx="92" cy="54" r="8" fill="#f6c445" />
            <circle cx="110" cy="48" r="6" fill="#f4b942" />
            <circle cx="100" cy="40" r="5" fill="#ffe082" />
          </>
        )}
      </svg>
      <p className="kicker">{copy.title}</p>
      <p className="muted" style={{ margin: 0 }}>
        {compact ? 'Tu planta está creciendo contigo.' : copy.body}
      </p>
    </div>
  );
}
