import type { CommunityCategory, CommunityPost, ReportReason } from '../state/types';

export const COMMUNITY_NOTICE = `Este es un espacio de participación anónima. Para proteger tu privacidad y la de otras personas: no compartas nombres ni apellidos; no menciones información que permita identificar a pacientes, familiares o compañeros; no publiques historias clínicas ni datos personales; no compartas fotografías de pacientes, trabajadores o documentos institucionales; evita mencionar servicios, turnos o situaciones que permitan identificar directamente a una persona. Las publicaciones pueden ser moderadas para mantener un espacio seguro y respetuoso.`;

export const COMMUNITY_MODERATION =
  'Las publicaciones pueden ser moderadas para proteger la privacidad y mantener un espacio seguro.';

export const COMMUNITY_LIMIT =
  'Este espacio no reemplaza la atención profesional. Si necesitas apoyo, usa Necesito ayuda.';

export const ALIASES = [
  { name: 'Girasol', icon: '🌻' },
  { name: 'Lirio', icon: '🤍' },
  { name: 'Lavanda', icon: '💜' },
  { name: 'Trébol', icon: '🍀' },
  { name: 'Margarita', icon: '🌼' },
  { name: 'Luna', icon: '🌙' },
];

export const COMMUNITY_CATEGORIES: { id: CommunityCategory; label: string }[] = [
  { id: 'compartir', label: 'Hoy necesito compartir…' },
  { id: 'agradecer', label: 'Quiero agradecer…' },
  { id: 'me-ayudo', label: 'Algo que me ayudó hoy…' },
  { id: 'dia-dificil', label: 'Para quien esté pasando por un día difícil…' },
  { id: 'reflexion', label: 'Reflexión del día' },
];

export const REACTIONS = [
  { id: 'me-identifico' as const, label: 'Me identifico' },
  { id: 'gracias' as const, label: 'Gracias por compartir' },
  { id: 'animo' as const, label: 'Ánimo' },
];

export const REPORT_REASONS: { id: ReportReason; label: string }[] = [
  { id: 'informacion-personal', label: 'Contiene información personal' },
  { id: 'menciona-paciente', label: 'Menciona a un paciente' },
  { id: 'menciona-trabajador', label: 'Menciona a un trabajador identificable' },
  { id: 'ofensivo', label: 'Contenido ofensivo o inapropiado' },
  { id: 'necesito-ayuda', label: 'Necesito ayuda' },
];

export const DEMO_POSTS: CommunityPost[] = [
  {
    id: 'demo-1',
    alias: 'Lavanda',
    aliasIcon: '💜',
    category: 'me-ayudo',
    body: 'Hoy una pausa de tres minutos me ayudó a retomar el ritmo. Gracias a quienes también se dan permiso de detenerse un momento.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    status: 'aprobado',
    reactions: { 'me-identifico': 4, gracias: 2, animo: 1 },
  },
  {
    id: 'demo-2',
    alias: 'Trébol',
    aliasIcon: '🍀',
    category: 'dia-dificil',
    body: 'Si hoy se siente pesado, no estás solo/a. A veces alcanza con un vaso de agua y pedir un relevo breve cuando es posible.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    status: 'aprobado',
    reactions: { 'me-identifico': 6, gracias: 3, animo: 5 },
  },
  {
    id: 'demo-3',
    alias: 'Margarita',
    aliasIcon: '🌼',
    category: 'agradecer',
    body: 'Quiero agradecer a quien cubrió un momento para que pudiera respirar. Esos gestos también son cuidado.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    status: 'aprobado',
    reactions: { 'me-identifico': 2, gracias: 7, animo: 1 },
  },
];

export function pickAlias(seed: string) {
  let total = 0;
  for (const ch of seed) total += ch.charCodeAt(0);
  return ALIASES[total % ALIASES.length];
}
