import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { DEMO_POSTS, pickAlias } from '../data/community';
import { CONSENT_VERSION } from '../data/legal';
import { runRuleEngine } from '../engine/ruleEngine';
import type {
  ActivityUse,
  AppState,
  CheckInRecord,
  CommunityCategory,
  CommunityPost,
  FeelingScale,
  ReactionType,
  Recommendation,
  ReportReason,
  Usefulness,
  UserProfile,
} from './types';

const STORAGE_KEY = 'pulso-state-v1';

const initialState: AppState = {
  sessionActive: false,
  onboardingStep: 'welcome',
  email: '',
  alias: { name: 'Girasol', icon: '🌻' },
  communityNoticeAccepted: false,
  checkIns: [],
  lastRecommendation: null,
  activityUses: [],
  favorites: [],
  plantWaters: 0,
  posts: DEMO_POSTS,
  reports: [],
  myReactions: {},
  factIndex: 0,
  sanarteExplored: [],
  privacy: { shareAggregated: true, reminders: false },
};

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

type Action =
  | { type: 'HYDRATE'; state: AppState }
  | { type: 'START_SESSION'; email: string }
  | { type: 'ACCEPT_CONSENT' }
  | { type: 'SAVE_PROFILE'; profile: UserProfile }
  | { type: 'LOGOUT' }
  | { type: 'SAVE_CHECKIN'; checkIn: CheckInRecord; recommendation: Recommendation }
  | { type: 'COMPLETE_ACTIVITY'; use: ActivityUse }
  | { type: 'TOGGLE_FAVORITE'; activityId: string }
  | { type: 'WATER_PLANT' }
  | { type: 'ACCEPT_COMMUNITY' }
  | { type: 'ADD_POST'; post: CommunityPost }
  | { type: 'REACT'; postId: string; reaction: ReactionType }
  | { type: 'REPORT'; postId: string; reason: ReportReason }
  | { type: 'ROTATE_FACT' }
  | { type: 'EXPLORE_SANARTE'; id: string }
  | { type: 'SET_PRIVACY'; privacy: AppState['privacy'] }
  | { type: 'CLEAR_DATA' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return action.state;
    case 'START_SESSION':
      return {
        ...state,
        sessionActive: true,
        email: action.email,
        onboardingStep: state.consent ? (state.profile ? 'done' : 'profile') : 'consent',
        alias: state.email === action.email ? state.alias : pickAlias(action.email),
      };
    case 'ACCEPT_CONSENT':
      return {
        ...state,
        consent: { acceptedAt: new Date().toISOString(), version: CONSENT_VERSION },
        onboardingStep: state.profile ? 'done' : 'profile',
      };
    case 'SAVE_PROFILE':
      return { ...state, profile: action.profile, onboardingStep: 'done' };
    case 'LOGOUT':
      return { ...state, sessionActive: false };
    case 'SAVE_CHECKIN':
      return {
        ...state,
        checkIns: [...state.checkIns, action.checkIn],
        lastRecommendation: action.recommendation,
      };
    case 'COMPLETE_ACTIVITY':
      return { ...state, activityUses: [...state.activityUses, action.use] };
    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        favorites: state.favorites.includes(action.activityId)
          ? state.favorites.filter((id) => id !== action.activityId)
          : [...state.favorites, action.activityId],
      };
    case 'WATER_PLANT':
      return { ...state, plantWaters: state.plantWaters + 1 };
    case 'ACCEPT_COMMUNITY':
      return { ...state, communityNoticeAccepted: true };
    case 'ADD_POST':
      return { ...state, posts: [{ ...action.post, status: 'aprobado' }, ...state.posts] };
    case 'REACT': {
      const prev = state.myReactions[action.postId];
      return {
        ...state,
        myReactions: { ...state.myReactions, [action.postId]: action.reaction },
        posts: state.posts.map((p) => {
          if (p.id !== action.postId) return p;
          const reactions = { ...p.reactions };
          if (prev) reactions[prev] = Math.max(0, reactions[prev] - 1);
          reactions[action.reaction] = (reactions[action.reaction] ?? 0) + 1;
          return { ...p, reactions };
        }),
      };
    }
    case 'REPORT':
      return {
        ...state,
        reports: [...state.reports, { id: uid('rep'), postId: action.postId, reason: action.reason, createdAt: new Date().toISOString() }],
        posts: state.posts.map((p) =>
          p.id === action.postId ? { ...p, status: action.reason === 'necesito-ayuda' ? p.status : 'retirado' } : p,
        ),
      };
    case 'ROTATE_FACT':
      return { ...state, factIndex: state.factIndex + 1 };
    case 'EXPLORE_SANARTE':
      if (state.sanarteExplored.includes(action.id)) return state;
      return { ...state, sanarteExplored: [...state.sanarteExplored, action.id] };
    case 'SET_PRIVACY':
      return { ...state, privacy: action.privacy };
    case 'CLEAR_DATA':
      return { ...initialState };
    default:
      return state;
  }
}

function loadState(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppState;
    return { ...initialState, ...parsed, posts: parsed.posts?.length ? parsed.posts : DEMO_POSTS };
  } catch {
    return null;
  }
}

const PulsoContext = createContext<{
  state: AppState;
  register: (email: string) => void;
  acceptConsent: () => void;
  saveProfile: (profile: UserProfile) => void;
  logout: () => void;
  saveCheckIn: (partial: Omit<CheckInRecord, 'id' | 'createdAt'>) => Recommendation;
  completeActivity: (use: Omit<ActivityUse, 'id'>) => void;
  toggleFavorite: (id: string) => void;
  waterPlant: () => void;
  acceptCommunity: () => void;
  addPost: (category: CommunityCategory, body: string) => { ok: boolean; message?: string };
  react: (postId: string, reaction: ReactionType) => void;
  report: (postId: string, reason: ReportReason) => void;
  rotateFact: () => void;
  exploreSanarte: (id: string) => void;
  setPrivacy: (privacy: AppState['privacy']) => void;
  clearData: () => void;
} | null>(null);

export function PulsoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    if (loaded) dispatch({ type: 'HYDRATE', state: loaded });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const api = useMemo(
    () => ({
      state,
      register: (email: string) => dispatch({ type: 'START_SESSION', email }),
      acceptConsent: () => dispatch({ type: 'ACCEPT_CONSENT' }),
      saveProfile: (profile: UserProfile) => dispatch({ type: 'SAVE_PROFILE', profile }),
      logout: () => dispatch({ type: 'LOGOUT' }),
      saveCheckIn: (partial: Omit<CheckInRecord, 'id' | 'createdAt'>) => {
        const checkIn: CheckInRecord = { ...partial, id: uid('ci'), createdAt: new Date().toISOString() };
        const recommendation = runRuleEngine(checkIn, state.checkIns);
        dispatch({ type: 'SAVE_CHECKIN', checkIn, recommendation });
        return recommendation;
      },
      completeActivity: (use: Omit<ActivityUse, 'id'>) =>
        dispatch({ type: 'COMPLETE_ACTIVITY', use: { ...use, id: uid('use') } }),
      toggleFavorite: (activityId: string) => dispatch({ type: 'TOGGLE_FAVORITE', activityId }),
      waterPlant: () => dispatch({ type: 'WATER_PLANT' }),
      acceptCommunity: () => dispatch({ type: 'ACCEPT_COMMUNITY' }),
      addPost: (category: CommunityCategory, body: string) => {
        const post: CommunityPost = {
          id: uid('post'),
          alias: state.alias.name,
          aliasIcon: state.alias.icon,
          category,
          body,
          createdAt: new Date().toISOString(),
          status: 'pendiente',
          reactions: { 'me-identifico': 0, gracias: 0, animo: 0 },
          mine: true,
        };
        dispatch({ type: 'ADD_POST', post });
        return { ok: true };
      },
      react: (postId: string, reaction: ReactionType) => dispatch({ type: 'REACT', postId, reaction }),
      report: (postId: string, reason: ReportReason) => dispatch({ type: 'REPORT', postId, reason }),
      rotateFact: () => dispatch({ type: 'ROTATE_FACT' }),
      exploreSanarte: (id: string) => dispatch({ type: 'EXPLORE_SANARTE', id }),
      setPrivacy: (privacy: AppState['privacy']) => dispatch({ type: 'SET_PRIVACY', privacy }),
      clearData: () => {
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: 'CLEAR_DATA' });
      },
    }),
    [state],
  );

  return <PulsoContext.Provider value={api}>{children}</PulsoContext.Provider>;
}

export function usePulso() {
  const ctx = useContext(PulsoContext);
  if (!ctx) throw new Error('usePulso debe usarse dentro de PulsoProvider');
  return ctx;
}

