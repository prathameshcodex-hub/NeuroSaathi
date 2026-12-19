export type UserRole = 'patient' | 'caregiver';

export type ScreenId =
  | 'onboarding'
  | 'patient-dashboard'
  | 'games-library'
  | 'memory-match'
  | 'sequence-challenge'
  | 'memory-vault'
  | 'voice-saathi'
  | 'patient-progress'
  | 'patient-profile'
  | 'caregiver-dashboard'
  | 'caregiver-patient-overview'
  | 'caregiver-activity'
  | 'caregiver-memories'
  | 'caregiver-settings';

export type MemoryCategory = 'Family' | 'Places' | 'Traditions';

export interface MemoryItem {
  id: string;
  title: string;
  category: MemoryCategory;
  year: string;
  people: string[];
  location: string;
  story: string;
  imageUrl: string;
  pinned: boolean;
  favorite: boolean;
  hasVoiceNote: boolean;
  voiceNoteAuthor?: string;
  voiceNoteDuration?: string;
  scheduledPrompt?: boolean;
  addedBy: string;
}

export type ActivityType = 'Game' | 'Voice Saathi' | 'Memory Vault' | 'Routine';

export interface ActivityRecord {
  id: string;
  title: string;
  type: ActivityType;
  timestamp: string;
occurredAt?: string;
durationMinutes: number;
  outcome: string;
}

export interface RoutineItem {
  id: string;
  time: string;
  title: string;
  category: 'Wellness' | 'Cognitive' | 'Connection' | 'Medication';
  completed: boolean;
  note?: string;
}

export interface CareNote {
  id: string;
  author: string;
  role: string;
  date: string;
  tag: 'Observation' | 'Routine' | 'Family Update';
  content: string;
}

export interface AccessibilityPrefs {
  textScale: 'standard' | 'large' | 'xlarge';
  reduceMotion: boolean;
  highContrastFocus: boolean;
  voicePace: 'slow' | 'natural' | 'crisp';
  preferredName: string;
  dailyCheckInTime: string;
}

export interface CaregiverSettingsState {
  dailySummaryEmail: boolean;
  gentleRoutineNudges: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  companionTone: 'warm-gentle' | 'encouraging' | 'concise';
  autoPhotoPrompts: boolean;
  shareWeeklyWithDoctor: boolean;
}