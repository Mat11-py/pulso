import type { SanarteActivity } from '../state/types';

export const SANARTE_INTRO = {
  title: '¿Qué es SANARTE?',
  subtitle: 'Programa orientado al bienestar del personal del INSN.',
  body: 'SANARTE es el programa institucional de bienestar. PULSO funciona como puerta de acceso, orientación y personalización; no sustituye al programa ni a sus actividades oficiales.',
  distinction:
    'Las actividades de esta sección son oficiales de SANARTE. Las microactividades digitales de PULSO se encuentran en Mi Pausa.',
};

export const SANARTE_ACTIVITIES: SanarteActivity[] = [
  {
    id: 'yoga',
    name: 'Yoga',
    description: 'Actividad orientada al autocuidado, relajación y bienestar físico.',
    attractiveFor:
      'Personas que buscan una pausa consciente, disminuir tensión corporal o conectar mente y cuerpo.',
    category: 'autocuidado',
    duration: 'Pendiente de validación con SANARTE/INSN',
    modality: 'Pendiente de validación con SANARTE/INSN',
    schedule: 'Pendiente de validación con SANARTE/INSN',
    location: 'Pendiente de validación con SANARTE/INSN',
    availability: 'Pendiente de validación con SANARTE/INSN',
    howToJoin:
      'La forma de acceder o participar se mostrará cuando SANARTE/INSN confirme el canal oficial. Este prototipo no inventa horarios, cupos ni responsables.',
    validationStatus: 'pendiente-validacion',
  },
  {
    id: 'escritura',
    name: 'Escritura',
    description: 'Espacio de expresión personal, creatividad y reflexión.',
    attractiveFor:
      'Personas que disfrutan escribir o desean expresar pensamientos y emociones de forma creativa.',
    category: 'creatividad',
    duration: 'Pendiente de validación con SANARTE/INSN',
    modality: 'Pendiente de validación con SANARTE/INSN',
    schedule: 'Pendiente de validación con SANARTE/INSN',
    location: 'Pendiente de validación con SANARTE/INSN',
    availability: 'Pendiente de validación con SANARTE/INSN',
    howToJoin:
      'La forma de acceder o participar se mostrará cuando SANARTE/INSN confirme el canal oficial.',
    validationStatus: 'pendiente-validacion',
  },
  {
    id: 'coro',
    name: 'Coro',
    description: 'Actividad grupal orientada a la expresión y los vínculos.',
    attractiveFor:
      'Personas que disfrutan actividades colectivas, integración y desconexión de la rutina.',
    category: 'comunidad',
    duration: 'Pendiente de validación con SANARTE/INSN',
    modality: 'Pendiente de validación con SANARTE/INSN',
    schedule: 'Pendiente de validación con SANARTE/INSN',
    location: 'Pendiente de validación con SANARTE/INSN',
    availability: 'Pendiente de validación con SANARTE/INSN',
    howToJoin:
      'La forma de acceder o participar se mostrará cuando SANARTE/INSN confirme el canal oficial.',
    validationStatus: 'pendiente-validacion',
  },
  {
    id: 'tejido',
    name: 'Tejido',
    description: 'Actividad creativa y manual para dedicar un momento a una práctica tranquila.',
    attractiveFor: 'Personas que prefieren actividades manuales, creativas y de concentración.',
    category: 'creatividad',
    duration: 'Pendiente de validación con SANARTE/INSN',
    modality: 'Pendiente de validación con SANARTE/INSN',
    schedule: 'Pendiente de validación con SANARTE/INSN',
    location: 'Pendiente de validación con SANARTE/INSN',
    availability: 'Pendiente de validación con SANARTE/INSN',
    howToJoin:
      'La forma de acceder o participar se mostrará cuando SANARTE/INSN confirme el canal oficial.',
    validationStatus: 'pendiente-validacion',
  },
  {
    id: 'improvisacion',
    name: 'Improvisación',
    description: 'Actividad creativa y participativa basada en expresión e interacción.',
    attractiveFor: 'Personas que buscan una experiencia dinámica, expresiva y grupal.',
    category: 'emocional',
    duration: 'Pendiente de validación con SANARTE/INSN',
    modality: 'Pendiente de validación con SANARTE/INSN',
    schedule: 'Pendiente de validación con SANARTE/INSN',
    location: 'Pendiente de validación con SANARTE/INSN',
    availability: 'Pendiente de validación con SANARTE/INSN',
    howToJoin:
      'La forma de acceder o participar se mostrará cuando SANARTE/INSN confirme el canal oficial.',
    validationStatus: 'pendiente-validacion',
  },
];

export const SANARTE_CATEGORY_LABELS: Record<SanarteActivity['category'], string> = {
  emocional: 'Emocional',
  creatividad: 'Creatividad',
  comunidad: 'Comunidad',
  autocuidado: 'Autocuidado',
};

export function getSanarte(id: string) {
  return SANARTE_ACTIVITIES.find((a) => a.id === id);
}
