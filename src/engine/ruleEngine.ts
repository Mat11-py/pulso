import type { CheckInRecord, Recommendation } from '../state/types';
import { RULES } from './rules';

function hasPersistentSignals(history: CheckInRecord[]) {
  const last = history.slice(-3);
  if (last.length < 3) return false;
  return last.every((c) => c.estado === 'muy-cansado' || c.estado === 'sobrepasado');
}

function matches(ruleConditions: (typeof RULES)[number]['conditions'], checkIn: CheckInRecord, persistent: boolean) {
  const c = ruleConditions;
  if (c.persistentSignals && !persistent) return false;
  if (c.estado && !c.estado.includes(checkIn.estado)) return false;
  if (c.factor && !c.factor.includes(checkIn.factor)) return false;
  if (c.necesidad && !c.necesidad.includes(checkIn.necesidad)) return false;
  if (c.tiempo && !c.tiempo.includes(checkIn.tiempo)) return false;
  if (c.momento) {
    if (!checkIn.momento || !c.momento.includes(checkIn.momento)) return false;
  }
  return true;
}

export function runRuleEngine(checkIn: CheckInRecord, history: CheckInRecord[]): Recommendation {
  const persistent = hasPersistentSignals([...history, checkIn]);
  const matched = RULES.filter((rule) => rule.id !== 'R20-fallback' && matches(rule.conditions, checkIn, persistent)).sort(
    (a, b) => a.priority - b.priority,
  );

  const selected = matched.length > 0 ? matched : RULES.filter((r) => r.id === 'R20-fallback');
  const primary = selected[0];
  const extras = selected.slice(1, 3);

  const ids: string[] = [];
  for (const rule of [primary, ...extras]) {
    for (const id of rule.output.activityIds ?? []) {
      if (!ids.includes(id)) ids.push(id);
    }
  }

  return {
    message: primary.output.message,
    primaryActivityId: ids[0],
    alternativeActivityIds: ids.slice(1, 3),
    support: selected.some((r) => r.output.support),
    sanarteHint: selected.some((r) => r.output.sanarteHint),
    communityHint: selected.some((r) => r.output.communityHint),
    ruleIds: selected.slice(0, 3).map((r) => r.id),
  };
}
