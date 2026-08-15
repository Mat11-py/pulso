export const SUPPORT_INTRO =
  'Buscar orientación es una forma de cuidado. PULSO distingue una actividad de bienestar de la atención u orientación profesional. Esta sección no reemplaza un servicio clínico.';

export const SUPPORT_VALIDATION =
  'Los canales, horarios y ubicaciones reales deben ser autorizados por el INSN. En este prototipo se muestran las categorías propuestas, marcadas como pendientes de validación. No se inventan teléfonos ni responsables.';

export const SUPPORT_RESOURCES = [
  {
    id: 'psicologica',
    title: 'Orientación psicológica o canal equivalente autorizado',
    attends: 'Situaciones en las que deseas orientación profesional en bienestar emocional.',
    status: 'Pendiente de validación institucional',
  },
  {
    id: 'social',
    title: 'Orientación social',
    attends: 'Redes de apoyo, convivencia, recursos sociales y orientación sobre rutas institucionales.',
    status: 'Pendiente de validación institucional',
  },
  {
    id: 'sst',
    title: 'Recursos de Seguridad y Salud en el Trabajo',
    attends: 'Consultas relacionadas con condiciones de trabajo y salud ocupacional, según lo que autorice el INSN.',
    status: 'Pendiente de validación institucional',
  },
  {
    id: 'rrhh',
    title: 'Recursos Humanos, cuando corresponda',
    attends: 'Consultas administrativas o laborales que el INSN determine como pertinentes.',
    status: 'Pendiente de validación institucional',
  },
];

export const SUPPORT_STEPS = [
  {
    id: 'validacion',
    title: 'Tu bienestar también importa',
    body: 'Pedir apoyo no es una falta. Es una decisión voluntaria y confidencial respecto de tus compañeros. PULSO no usa tus respuestas para evaluación de desempeño.',
  },
  {
    id: 'opciones',
    title: '¿Qué necesitas ahora?',
    options: [
      { id: 'informativo', label: 'Un contenido informativo breve', to: '/app/mi-pausa?cat=autocuidado' },
      { id: 'institucional', label: 'Un recurso institucional', to: 'recursos' },
      { id: 'comunidad', label: 'Comunidad SANARTE', to: '/app/comunidad' },
    ],
  },
  {
    id: 'derivacion',
    title: 'Cuando se necesita un contacto humano',
    body: 'Si la situación sugiere aislamiento severo, violencia o crisis familiar, la ruta correcta es una derivación con contacto humano, no solo contenido automatizado. En el piloto, el canal exacto lo definirá el INSN. Este prototipo no realiza intervención de emergencia por sí mismo.',
  },
];
