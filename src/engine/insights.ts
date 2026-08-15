import { getActivity } from '../data/activities';
import type { ActivityUse, CheckInRecord } from '../state/types';

export function buildInsights(uses: ActivityUse[], checkIns: CheckInRecord[]) {
  const insights: string[] = [];
  if (uses.length === 0) {
    return ['Cuando completes microactividades, aquí aparecerán observaciones basadas en tu uso de PULSO. No son un diagnóstico.'];
  }

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekUses = uses.filter((u) => new Date(u.completedAt).getTime() >= weekAgo);
  const short = weekUses.filter((u) => u.durationMin <= 5).length;
  if (weekUses.length > 0 && short >= weekUses.length / 2) {
    insights.push('Esta semana realizaste más actividades durante tus pausas de 3–5 minutos.');
  }

  const after = uses.filter((u) => {
    const h = new Date(u.completedAt).getHours();
    return h >= 17 || h < 6;
  }).length;
  if (after > uses.length / 2) {
    insights.push('La mayoría de tus actividades las realizaste después de tu jornada o en horarios de cierre.');
  }

  const counts = new Map<string, number>();
  for (const u of uses) counts.set(u.activityId, (counts.get(u.activityId) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  if (top) {
    const act = getActivity(top[0]);
    insights.push(`Tu actividad más realizada fue ${act?.name ?? top[0]} – ${top[1]} ${top[1] === 1 ? 'vez' : 'veces'}.`);
  }

  const rest = checkIns.filter((c) => c.factor === 'falta-descanso').length;
  if (rest >= 2) {
    insights.push('En varios check-ins señalaste falta de descanso. Puedes priorizar pausas breves o recuperación.');
  }

  return insights.slice(0, 3);
}
