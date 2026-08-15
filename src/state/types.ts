export type WorkerType = 'asistencial' | 'administrativo-soporte';
export type WorkModality = 'regular' | 'rotativa' | 'guardia' | 'postguardia' | 'otra';
export type AreaOption = 'asistencial' | 'administrativa' | 'soporte' | 'no-especifica';

export type CheckInEstado = 'bien' | 'algo-cansado' | 'muy-cansado' | 'sobrepasado';
export type CheckInFactor =
  | 'carga-trabajo'
  | 'falta-descanso'
  | 'situacion-emocional'
  | 'ambiente-relaciones'
  | 'alimentacion-hidratacion'
  | 'otro';
export type CheckInNecesidad =
  | 'pausa-breve'
  | 'actividad-bienestar'
  | 'consejo-practico'
  | 'orientacion-apoyo'
  | 'compartir'
  | 'nada';
export type CheckInTiempo = '1-3' | '3-5' | '5-10' | '10-15' | 'sin-tiempo';
export type CheckInMomento =
  | 'antes-turno'
  | 'durante-turno'
  | 'pausa'
  | 'postguardia'
  | 'fuera-jornada';

export type ActivityCategory =
  | 'bienestar-emocional'
  | 'pausas-fisicas'
  | 'recuperacion-postjornada'
  | 'autocuidado';

export type Discipline = 'enfermeria' | 'nutricion' | 'trabajo-social' | 'pulso';

export type PlantStage = 'semilla' | 'brote' | 'creciendo' | 'desarrollada' | 'consolidada';

export type FeelingScale = 'muy-bien' | 'bien' | 'regular' | 'cansado' | 'tenso';

export type Usefulness = 'si' | 'un-poco' | 'no';

export type CommunityCategory =
  | 'compartir'
  | 'agradecer'
  | 'me-ayudo'
  | 'dia-dificil'
  | 'reflexion';

export type ReactionType = 'me-identifico' | 'gracias' | 'animo';

export type ReportReason =
  | 'informacion-personal'
  | 'menciona-paciente'
  | 'menciona-trabajador'
  | 'ofensivo'
  | 'necesito-ayuda';

export type PostStatus = 'pendiente' | 'aprobado' | 'rechazado' | 'retirado';

export type RecommendationKind = 'activity' | 'support' | 'community' | 'content';

export interface ContentMeta {
  source: string;
  reviewedAt: string;
  version: string;
}

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategory;
  durationLabel: string;
  durationMin: number;
  objective: string;
  benefit: string;
  instructions: string[];
  precaution?: string;
  discipline: Discipline;
  moment?: CheckInMomento[];
  meta: ContentMeta;
}

export interface SanarteActivity {
  id: string;
  name: string;
  description: string;
  attractiveFor: string;
  category: 'emocional' | 'creatividad' | 'comunidad' | 'autocuidado';
  duration: string;
  modality: string;
  schedule: string;
  location: string;
  availability: string;
  howToJoin: string;
  validationStatus: 'pendiente-validacion';
}

export interface WellnessFact {
  id: string;
  discipline: Discipline;
  text: string;
  meta: ContentMeta;
}

export interface Rule {
  id: string;
  version: string;
  priority: 1 | 2 | 3 | 4;
  conditions: Partial<{
    estado: CheckInEstado[];
    factor: CheckInFactor[];
    necesidad: CheckInNecesidad[];
    tiempo: CheckInTiempo[];
    momento: CheckInMomento[];
    persistentSignals: boolean;
  }>;
  output: {
    kind: RecommendationKind;
    activityIds?: string[];
    message: string;
    support?: boolean;
    sanarteHint?: boolean;
    communityHint?: boolean;
  };
  vigencia: string;
  responsableValidacion: string;
}

export interface CheckInRecord {
  id: string;
  createdAt: string;
  estado: CheckInEstado;
  factor: CheckInFactor;
  necesidad: CheckInNecesidad;
  tiempo: CheckInTiempo;
  momento?: CheckInMomento;
}

export interface Recommendation {
  message: string;
  primaryActivityId?: string;
  alternativeActivityIds: string[];
  support: boolean;
  sanarteHint: boolean;
  communityHint: boolean;
  ruleIds: string[];
}

export interface ActivityUse {
  id: string;
  activityId: string;
  startedAt: string;
  completedAt: string;
  durationMin: number;
  usefulness?: Usefulness;
  feelingAfter?: FeelingScale;
  watered?: boolean;
  source: 'check-in' | 'catalogo' | 'favorita';
}

export interface CommunityPost {
  id: string;
  alias: string;
  aliasIcon: string;
  category: CommunityCategory;
  body: string;
  createdAt: string;
  status: PostStatus;
  reactions: Record<ReactionType, number>;
  mine?: boolean;
}

export interface CommunityReport {
  id: string;
  postId: string;
  reason: ReportReason;
  createdAt: string;
}

export interface UserProfile {
  workerType: WorkerType;
  area: AreaOption;
  modality: WorkModality;
  reminderPreference?: string;
}

export interface ConsentRecord {
  acceptedAt: string;
  version: string;
}

export interface AppState {
  sessionActive: boolean;
  onboardingStep: 'welcome' | 'register' | 'consent' | 'profile' | 'done';
  email: string;
  consent?: ConsentRecord;
  profile?: UserProfile;
  alias: { name: string; icon: string };
  communityNoticeAccepted: boolean;
  checkIns: CheckInRecord[];
  lastRecommendation: Recommendation | null;
  activityUses: ActivityUse[];
  favorites: string[];
  plantWaters: number;
  posts: CommunityPost[];
  reports: CommunityReport[];
  myReactions: Record<string, ReactionType>;
  factIndex: number;
  sanarteExplored: string[];
  privacy: {
    shareAggregated: boolean;
    reminders: boolean;
  };
}
