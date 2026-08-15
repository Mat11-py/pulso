import type { WellnessFact } from '../state/types';

export const WELLNESS_FACTS: WellnessFact[] = [
  {
    id: 'enf-1',
    discipline: 'enfermeria',
    text: 'Una pausa breve durante una jornada exigente puede ayudarte a recuperar la atención.',
    meta: {
      source: 'Enfermería – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'enf-2',
    discipline: 'enfermeria',
    text: 'La respiración lenta y controlada puede utilizarse como estrategia breve de regulación ante momentos de tensión.',
    meta: {
      source: 'Enfermería – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'enf-3',
    discipline: 'enfermeria',
    text: 'El autocuidado también puede organizarse sin abandonar la continuidad de la atención, eligiendo una pausa segura.',
    meta: {
      source: 'Enfermería – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'nut-1',
    discipline: 'nutricion',
    text: 'Mantener una alimentación e hidratación adecuadas durante la jornada forma parte del autocuidado.',
    meta: {
      source: 'Nutrición – NutriAcción',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'nut-2',
    discipline: 'nutricion',
    text: 'Si el turno se prolonga, una colación práctica puede ser más realista que esperar una comida completa.',
    meta: {
      source: 'Nutrición – NutriAcción',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'nut-3',
    discipline: 'nutricion',
    text: 'En postguardia, organizar una comida accesible y priorizar hidratación puede facilitar la recuperación.',
    meta: {
      source: 'Nutrición – NutriAcción',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'ts-1',
    discipline: 'trabajo-social',
    text: 'Pedir orientación es una forma de cuidado. No significa debilidad ni afecta tu evaluación laboral.',
    meta: {
      source: 'Trabajo Social – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'ts-2',
    discipline: 'trabajo-social',
    text: 'Una red de apoyo puede incluir pares, familia y recursos institucionales. Activarla es parte del bienestar.',
    meta: {
      source: 'Trabajo Social – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
  {
    id: 'ts-3',
    discipline: 'trabajo-social',
    text: 'En Comunidad, comparte desde tu experiencia y evita datos que identifiquen a pacientes, familiares o compañeros.',
    meta: {
      source: 'Trabajo Social – prototipo PULSO',
      reviewedAt: '2026-08-14',
      version: '1.0-prototipo',
    },
  },
];

export const DISCIPLINE_LABELS = {
  enfermeria: 'Enfermería',
  nutricion: 'Nutrición',
  'trabajo-social': 'Trabajo Social',
  pulso: 'PULSO',
};
