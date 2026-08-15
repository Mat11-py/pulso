import type { CheckInEstado, CheckInFactor, CheckInMomento, CheckInNecesidad, CheckInTiempo } from '../state/types';

export const CHECKIN_ESTADO: { id: CheckInEstado; label: string }[] = [
  { id: 'bien', label: 'Bien' },
  { id: 'algo-cansado', label: 'Algo cansado/a' },
  { id: 'muy-cansado', label: 'Muy cansado/a' },
  { id: 'sobrepasado', label: 'Sobrepasado/a' },
];

export const CHECKIN_FACTOR: { id: CheckInFactor; label: string }[] = [
  { id: 'carga-trabajo', label: 'Carga de trabajo' },
  { id: 'falta-descanso', label: 'Falta de descanso' },
  { id: 'situacion-emocional', label: 'Situación emocional' },
  { id: 'ambiente-relaciones', label: 'Ambiente o relaciones' },
  { id: 'alimentacion-hidratacion', label: 'Alimentación/hidratación' },
  { id: 'otro', label: 'Otro' },
];

export const CHECKIN_NECESIDAD: { id: CheckInNecesidad; label: string }[] = [
  { id: 'pausa-breve', label: 'Una pausa breve' },
  { id: 'actividad-bienestar', label: 'Una actividad de bienestar' },
  { id: 'consejo-practico', label: 'Un consejo práctico' },
  { id: 'orientacion-apoyo', label: 'Orientación o apoyo' },
  { id: 'compartir', label: 'Compartir con otros' },
  { id: 'nada', label: 'Nada por ahora' },
];

export const CHECKIN_TIEMPO: { id: CheckInTiempo; label: string }[] = [
  { id: '1-3', label: '1–3 minutos' },
  { id: '3-5', label: '3–5 minutos' },
  { id: '5-10', label: '5–10 minutos' },
  { id: '10-15', label: '10–15 minutos' },
  { id: 'sin-tiempo', label: 'No tengo tiempo ahora' },
];

export const CHECKIN_MOMENTO: { id: CheckInMomento; label: string }[] = [
  { id: 'antes-turno', label: 'Antes del turno' },
  { id: 'durante-turno', label: 'Durante el turno' },
  { id: 'pausa', label: 'Pausa' },
  { id: 'postguardia', label: 'Postguardia' },
  { id: 'fuera-jornada', label: 'Fuera de jornada' },
];

export const CHECKIN_QUESTIONS = [
  {
    key: 'estado' as const,
    title: '¿Cómo te sientes en este momento?',
    options: CHECKIN_ESTADO,
  },
  {
    key: 'factor' as const,
    title: '¿Qué está influyendo más en cómo te sientes hoy?',
    options: CHECKIN_FACTOR,
  },
  {
    key: 'necesidad' as const,
    title: '¿Qué necesitas ahora?',
    options: CHECKIN_NECESIDAD,
  },
  {
    key: 'tiempo' as const,
    title: '¿Cuánto tiempo tienes?',
    options: CHECKIN_TIEMPO,
  },
  {
    key: 'momento' as const,
    title: '¿En qué momento de tu jornada estás?',
    options: CHECKIN_MOMENTO,
    optional: true,
  },
];

export const FEELING_AFTER = [
  { id: 'muy-bien' as const, label: 'Muy bien' },
  { id: 'bien' as const, label: 'Bien' },
  { id: 'regular' as const, label: 'Regular' },
  { id: 'cansado' as const, label: 'Cansado/a' },
  { id: 'tenso' as const, label: 'Tenso/a' },
];

export function mapEstadoToFeeling(estado: CheckInEstado) {
  if (estado === 'bien') return 'bien' as const;
  if (estado === 'algo-cansado') return 'regular' as const;
  if (estado === 'muy-cansado') return 'cansado' as const;
  return 'tenso' as const;
}
