import { weeksBetween } from './plant';
import type { ActivityUse, CheckInRecord } from '../state/types';

export interface Achievement {
  id: string;
  title: string;
  body: string;
  unlocked: boolean;
}

export function getAchievements(uses: ActivityUse[], checkIns: CheckInRecord[], sanarteExplored: string[]): Achievement[] {
  const first = [...uses, ...checkIns.map((c) => ({ completedAt: c.createdAt }))].sort((a, b) =>
    a.completedAt.localeCompare(b.completedAt),
  )[0];
  const weeks = first ? weeksBetween(first.completedAt) : 0;

  return [
    {
      id: 'primer-paso',
      title: 'Primer paso',
      body: 'Primera actividad realizada.',
      unlocked: uses.length >= 1,
    },
    {
      id: 'pequenas-pausas',
      title: 'Pequeñas pausas',
      body: 'Cinco actividades realizadas.',
      unlocked: uses.length >= 5,
    },
    {
      id: 'constancia',
      title: 'Constancia',
      body: 'Uso durante tres semanas.',
      unlocked: weeks >= 3 && (uses.length > 0 || checkIns.length > 0),
    },
    {
      id: 'conectado',
      title: 'Conectado/a',
      body: 'Exploración o participación en una actividad SANARTE.',
      unlocked: sanarteExplored.length >= 1,
    },
  ];
}
