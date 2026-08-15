import type { PlantStage } from '../state/types';

export function weeksBetween(fromIso: string, to = new Date()) {
  const from = new Date(fromIso).getTime();
  return Math.max(0, (to.getTime() - from) / (1000 * 60 * 60 * 24 * 7));
}

/**
 * Umbrales del prototipo (el documento indica que se definen en desarrollo):
 * - Semilla: primer check-in
 * - Brote: primera actividad
 * - Creciendo: 3 actividades
 * - Desarrollada: 8 actividades
 * - Consolidada: 15 actividades y al menos 3 semanas de uso
 */
export function getPlantStage(checkInCount: number, activityCount: number, firstUseIso?: string): PlantStage {
  if (checkInCount === 0 && activityCount === 0) return 'semilla';
  if (activityCount >= 15 && firstUseIso && weeksBetween(firstUseIso) >= 3) return 'consolidada';
  if (activityCount >= 8) return 'desarrollada';
  if (activityCount >= 3) return 'creciendo';
  if (activityCount >= 1) return 'brote';
  return 'semilla';
}

export const PLANT_COPY: Record<PlantStage, { title: string; body: string }> = {
  semilla: {
    title: 'Semilla',
    body: 'Tu planta empieza con el primer check-in. Crece contigo, sin presión.',
  },
  brote: {
    title: 'Brote',
    body: 'Aparecieron las primeras actividades. Tu planta está creciendo contigo.',
  },
  creciendo: {
    title: 'Planta creciendo',
    body: 'Vas incorporando pausas. Tu planta está creciendo contigo.',
  },
  desarrollada: {
    title: 'Planta desarrollada',
    body: 'Hay más continuidad en tu recorrido de bienestar.',
  },
  consolidada: {
    title: 'Planta consolidada',
    body: 'Has sostenido el uso durante varias semanas.',
  },
};
