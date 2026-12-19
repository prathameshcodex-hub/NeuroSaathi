import type {
  AccessibilityPrefs,
  ActivityRecord,
  CareNote,
  CaregiverSettingsState,
  MemoryItem,
  RoutineItem,
} from '../types';

export const COVER_IMAGE_OPTIONS = [
  { label: 'Terrace Family Tea', url: '/images/memory-family-tea.png' },
  { label: 'Jaipur Courtyard Garden', url: '/images/memory-jaipur-garden.png' },
  { label: 'Reading Family Albums', url: '/images/memory-album-reading.png' },
  { label: 'Morning Chai & Recipes', url: '/images/memory-chai-recipes.png' },
];

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    title: 'Sunday Terrace Tea with Aarav & Ananya',
    category: 'Family',
    year: '2024',
    people: ['Meera', 'Ananya', 'Aarav'],
    location: 'Pune Home Terrace',
    story:
      "A bright winter afternoon on the terrace when Aarav insisted on pouring everyone's ginger chai from the floral teapot. We strung fresh marigolds along the railing and laughed over your childhood stories from Shimla.",
    imageUrl: '/images/memory-family-tea.png',
    pinned: true,
    favorite: true,
    hasVoiceNote: false,
    scheduledPrompt: true,
    addedBy: 'Ananya Sharma',
  },
  {
    id: 'mem-2',
    title: 'Morning Bougainvillea in the Jaipur Courtyard',
    category: 'Places',
    year: '2019',
    people: ['Meera', 'Rajesh'],
    location: 'Civil Lines, Jaipur',
    story:
      'Your favorite quiet sandstone bench beneath the pink bougainvillea arch. Every morning at seven, you sat here with warm lemon water listening to the sparrows before the household woke.',
    imageUrl: '/images/memory-jaipur-garden.png',
    pinned: true,
    favorite: true,
    hasVoiceNote: false,
    scheduledPrompt: true,
    addedBy: 'Ananya Sharma',
  },
  {
    id: 'mem-3',
    title: 'Turning Photo Album Pages with Aarohi',
    category: 'Family',
    year: '2025',
    people: ['Meera', 'Aarohi'],
    location: 'Living Room Window Seat',
    story:
      'Aarohi brought over the linen-bound 1982 album and asked you to name every cousin in the wedding photograph. You remembered the color of every silk sari and even the song the band played.',
    imageUrl: '/images/memory-album-reading.png',
    pinned: true,
    favorite: false,
    hasVoiceNote: false,
    scheduledPrompt: false,
    addedBy: 'Ananya Sharma',
  },
  {
    id: 'mem-4',
    title: 'Handwritten Cardamom Chai & Spice Notebook',
    category: 'Traditions',
    year: '1994',
    people: ['Meera', 'Ananya'],
    location: 'Family Kitchen',
    story:
      'Your cherished cream-paged notebook with pencil notes in the margins, especially the monsoon masala chai ratio with crushed green cardamom, fresh ginger, and a pinch of cinnamon.',
    imageUrl: '/images/memory-chai-recipes.png',
    pinned: false,
    favorite: true,
    hasVoiceNote: false,
    scheduledPrompt: false,
    addedBy: 'Meera Sharma',
  },
];

const createSampleDate = (daysAgo: number, time: string): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  const [clock, period] = time.trim().split(/\s+/);
  const [hours, minutes] = clock.split(':').map(Number);

  date.setHours(
    (hours % 12) + (period.toUpperCase() === 'PM' ? 12 : 0),
    minutes,
    0,
    0
  );

  return date.toISOString();
};

export const INITIAL_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'act-1',
    title: 'Memory Match - Botanical Calm',
    type: 'Game',
    timestamp: '9:45 AM',
    occurredAt: createSampleDate(0, '9:45 AM'),
    durationMinutes: 8,
    outcome: '6 pairs matched calmly',
  },
  {
    id: 'act-2',
    title: 'Morning Orientation with Voice Saathi',
    type: 'Voice Saathi',
    timestamp: '9:10 AM',
    occurredAt: createSampleDate(0, '9:10 AM'),
    durationMinutes: 6,
    outcome: 'Reviewed afternoon tea with Ananya',
  },
  {
    id: 'act-3',
    title: 'Revisited "Sunday Terrace Tea"',
    type: 'Memory Vault',
    timestamp: '4:20 PM',
    occurredAt: createSampleDate(1, '4:20 PM'),
    durationMinutes: 5,
    outcome: "Revisited the Terrace Tea memory",
  },
  {
    id: 'act-4',
    title: 'Sequence Challenge - Harmonic Pattern',
    type: 'Game',
    timestamp: '10:30 AM',
    occurredAt: createSampleDate(1, '10:30 AM'),
    durationMinutes: 7,
    outcome: 'Reached gentle level 4',
  },
  {
    id: 'act-5',
    title: 'Evening Walk & Hydration Check-in',
    type: 'Routine',
    timestamp: '6:00 PM',
    occurredAt: createSampleDate(2, '6:00 PM'),
    durationMinutes: 15,
    outcome: 'Completed with gentle reminder',
  },
  {
    id: 'act-6',
    title: 'Story Reminiscence - Jaipur Courtyard',
    type: 'Voice Saathi',
    timestamp: '11:15 AM',
    occurredAt: createSampleDate(2, '11:15 AM'),
    durationMinutes: 11,
    outcome: 'Shared garden memories clearly',
  },
];

export const INITIAL_ROUTINES: RoutineItem[] = [
  {
    id: 'rt-1',
    time: '8:30 AM',
    title: 'Morning hydration & sunlit stretch',
    category: 'Wellness',
    completed: true,
    note: 'Warm water with lemon on the balcony',
  },
  {
    id: 'rt-2',
    time: '9:30 AM',
    title: 'Morning cognitive warm-up',
    category: 'Cognitive',
    completed: true,
    note: 'Memory Match or Sequence Challenge (5-10 mins)',
  },
  {
    id: 'rt-3',
    time: '1:00 PM',
    title: 'Midday medication with lunch',
    category: 'Medication',
    completed: false,
    note: 'Gentle audio chime enabled',
  },
  {
    id: 'rt-4',
    time: '4:30 PM',
    title: 'Afternoon tea & family photo call with Ananya',
    category: 'Connection',
    completed: false,
    note: 'Aarav will share his art drawing',
  },
  {
    id: 'rt-5',
    time: '7:30 PM',
    title: 'Evening reflection with Voice Saathi',
    category: 'Cognitive',
    completed: false,
    note: 'Calm breathing and listening to a saved voice note',
  },
];

export const INITIAL_CARE_NOTES: CareNote[] = [
  {
    id: 'note-1',
    author: 'Ananya Sharma',
    role: 'Primary Caregiver (Daughter)',
    date: 'Today, 10:15 AM',
    tag: 'Observation',
    content:
      'Spent time revisiting the Terrace Tea memory during the morning.',
  },

  {
    id: 'note-3',
    author: 'Rohan Sharma',
    role: 'Family Care Circle (Son)',
    date: '5 days ago',
    tag: 'Family Update',
    content:
      'Added a family story about the Jaipur courtyard garden for Meera to revisit during afternoon tea.',
  },
];

export const INITIAL_ACCESSIBILITY: AccessibilityPrefs = {
  textScale: 'standard',
  reduceMotion: false,
  highContrastFocus: false,
  voicePace: 'natural',
  preferredName: 'Meera',
  dailyCheckInTime: '09:30',
};

export const INITIAL_CAREGIVER_SETTINGS: CaregiverSettingsState = {
  dailySummaryEmail: true,
  gentleRoutineNudges: true,
  quietHoursEnabled: true,
  quietHoursStart: '21:00',
  quietHoursEnd: '07:30',
  companionTone: 'warm-gentle',
  autoPhotoPrompts: true,
  shareWeeklyWithDoctor: false,
};