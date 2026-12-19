import React, { useState, useEffect, useCallback, useRef } from 'react';
import LayoutShell from './components/LayoutShell';
import { ToastNotification } from './components/ui/Primitives';
import OnboardingScreen from './screens/OnboardingScreen';
import PatientDashboard from './screens/PatientDashboard';
import GamesLibrary from './screens/GamesLibrary';
import MemoryMatchGame from './screens/MemoryMatchGame';
import SequenceChallengeGame from './screens/SequenceChallengeGame';
import MemoryVault from './screens/MemoryVault';
import VoiceSaathi from './screens/VoiceSaathi';
import PatientProgress from './screens/PatientProgress';
import PatientProfile from './screens/PatientProfile';
import CaregiverDashboard from './screens/CaregiverDashboard';
import CaregiverPatientOverview from './screens/CaregiverPatientOverview';
import CaregiverActivity from './screens/CaregiverActivity';
import CaregiverMemoryManagement from './screens/CaregiverMemoryManagement';
import CaregiverSettings from './screens/CaregiverSettings';
import {
  INITIAL_ACCESSIBILITY,
  INITIAL_ACTIVITIES,
  INITIAL_CAREGIVER_SETTINGS,
  INITIAL_CARE_NOTES,
  INITIAL_MEMORIES,
  INITIAL_ROUTINES,
} from './data/demoData';
import type {
  AccessibilityPrefs,
  ActivityRecord,
  CareNote,
  CaregiverSettingsState,
  MemoryItem,
  RoutineItem,
  ScreenId,
  UserRole,
} from './types';
const CAREGIVER_SETTINGS_STORAGE_KEY = 'neurosaathi-caregiver-settings';

const loadCaregiverSettings = (): CaregiverSettingsState => {
  try {
    if (typeof window === 'undefined') {
      return INITIAL_CAREGIVER_SETTINGS;
    }

    const saved = window.localStorage.getItem(
      CAREGIVER_SETTINGS_STORAGE_KEY
    );

    if (!saved) {
      return INITIAL_CAREGIVER_SETTINGS;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!parsed || typeof parsed !== 'object') {
      return INITIAL_CAREGIVER_SETTINGS;
    }

    return {
      ...INITIAL_CAREGIVER_SETTINGS,
      ...(parsed as Partial<CaregiverSettingsState>),
    };
  } catch {
    return INITIAL_CAREGIVER_SETTINGS;
  }
};
const PATIENT_PREFS_STORAGE_KEY = 'neurosaathi-patient-preferences';

const loadPatientPrefs = (): AccessibilityPrefs => {
  try {
    if (typeof window === 'undefined') {
      return INITIAL_ACCESSIBILITY;
    }

    const saved = window.localStorage.getItem(
      PATIENT_PREFS_STORAGE_KEY
    );

    if (!saved) {
      return INITIAL_ACCESSIBILITY;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!parsed || typeof parsed !== 'object') {
      return INITIAL_ACCESSIBILITY;
    }

    return {
      ...INITIAL_ACCESSIBILITY,
      ...(parsed as Partial<AccessibilityPrefs>),
    };
  } catch {
    return INITIAL_ACCESSIBILITY;
  }
};
const parseTimeToMinutes = (value: string): number | null => {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);

  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toUpperCase();

  if (minutes < 0 || minutes > 59) return null;

  if (period) {
    if (hours < 1 || hours > 12) return null;

    hours %= 12;
    if (period === 'PM') hours += 12;
  } else if (hours < 0 || hours > 23) {
    return null;
  }

  return hours * 60 + minutes;
};

const isWithinQuietHours = (
  currentMinutes: number,
  start: string,
  end: string
): boolean => {
  const startMinutes = parseTimeToMinutes(start);
  const endMinutes = parseTimeToMinutes(end);

  if (startMinutes === null || endMinutes === null) return false;
  if (startMinutes === endMinutes) return false;

  if (startMinutes < endMinutes) {
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  }

  return currentMinutes >= startMinutes || currentMinutes < endMinutes;
};
export default function App() {
  const [role, setRole] = useState<UserRole>('patient');
  const [activeScreen, setActiveScreen] = useState<ScreenId>('onboarding');
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(loadPatientPrefs);
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [activities, setActivities] = useState<ActivityRecord[]>(INITIAL_ACTIVITIES);
  const [routines, setRoutines] = useState<RoutineItem[]>(INITIAL_ROUTINES);
  const [careNotes, setCareNotes] = useState<CareNote[]>(INITIAL_CARE_NOTES);
  const [caregiverSettings, setCaregiverSettings] =
  useState<CaregiverSettingsState>(loadCaregiverSettings);
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [voicePrompt, setVoicePrompt] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const remindedRoutineKeysRef = useRef<Set<string>>(new Set());

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(id);
  }, [toast]);
useEffect(() => {
  if (!caregiverSettings.gentleRoutineNudges) return;

  const checkRoutineReminders = () => {
    const now = new Date();

    const currentMinutes =
      now.getHours() * 60 + now.getMinutes();

    const dateKey = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-');

    if (
      caregiverSettings.quietHoursEnabled &&
      isWithinQuietHours(
        currentMinutes,
        caregiverSettings.quietHoursStart,
        caregiverSettings.quietHoursEnd
      )
    ) {
      return;
    }

    const dueRoutines = routines.filter((routine) => {
      if (routine.completed) return false;

      const scheduledMinutes = parseTimeToMinutes(routine.time);

      if (scheduledMinutes === null || scheduledMinutes !== currentMinutes) {
        return false;
      }

      const reminderKey = `${dateKey}:${routine.id}`;
      const storageKey = `neurosaathi-routine-reminder:${reminderKey}`;

      if (remindedRoutineKeysRef.current.has(reminderKey)) {
        return false;
      }

      try {
        if (window.localStorage.getItem(storageKey) === 'shown') {
          remindedRoutineKeysRef.current.add(reminderKey);
          return false;
        }

        window.localStorage.setItem(storageKey, 'shown');
      } catch {
        // In-memory tracking still prevents repeated reminders this session.
      }

      remindedRoutineKeysRef.current.add(reminderKey);
      return true;
    });

    if (dueRoutines.length === 1) {
      showToast(`It's time for ${dueRoutines[0].title}.`);
    } else if (dueRoutines.length > 1) {
      const titles = dueRoutines.map((routine) => routine.title).join(', ');
      showToast(`These routines are scheduled now: ${titles}.`);
    }
  };

  checkRoutineReminders();

  const intervalId = window.setInterval(
    checkRoutineReminders,
    15000
  );

  return () => window.clearInterval(intervalId);
}, [
  routines,
  caregiverSettings.gentleRoutineNudges,
  caregiverSettings.quietHoursEnabled,
  caregiverSettings.quietHoursStart,
  caregiverSettings.quietHoursEnd,
  showToast,
]);
  // Live Accessibility Root Scaling & Classes
  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize =
      prefs.textScale === 'standard' ? '16px' : prefs.textScale === 'large' ? '18px' : '20px';
    html.classList.toggle('reduce-motion', prefs.reduceMotion);
    html.classList.toggle('high-contrast-focus', prefs.highContrastFocus);
  }, [prefs.textScale, prefs.reduceMotion, prefs.highContrastFocus]);

  const handleNavigate = (screen: ScreenId) => {
    setActiveScreen(screen);
    if (screen.startsWith('caregiver-')) {
      setRole('caregiver');
    } else if (screen !== 'onboarding') {
      setRole('patient');
    }
    window.scrollTo({ top: 0, behavior: prefs.reduceMotion ? 'auto' : 'smooth' });
  };

  const handleSwitchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setActiveScreen(nextRole === 'caregiver' ? 'caregiver-dashboard' : 'patient-dashboard');
    window.scrollTo({ top: 0, behavior: prefs.reduceMotion ? 'auto' : 'smooth' });
  };

  const handleUpdatePrefs = (patch: Partial<AccessibilityPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const handleCycleTextScale = () => {
    const next =
      prefs.textScale === 'standard'
        ? 'large'
        : prefs.textScale === 'large'
          ? 'xlarge'
          : 'standard';
    handleUpdatePrefs({ textScale: next });
    showToast(
      `Text readability set to ${next === 'standard' ? 'Standard' : next === 'large' ? 'Large' : 'Extra Large'}.`
    );
  };

  const logActivity = useCallback(
    (title: string, type: ActivityRecord['type'], outcome: string, durationMinutes: number) => {
     const occurredAt = new Date();
      const record: ActivityRecord = {
        id: `act-${Date.now()}`,
        title,
        type,
        timestamp: occurredAt.toLocaleTimeString([], {
  hour: 'numeric',
  minute: '2-digit',
}),
occurredAt: occurredAt.toISOString(),
        durationMinutes,
        outcome,

      };
      setActivities((prev) => [record, ...prev]);
    },
    []
  );

  const handleToggleRoutine = (id: string) => {
    setRoutines((prev) =>
      prev.map((rt) => (rt.id === id ? { ...rt, completed: !rt.completed } : rt))
    );
  };

  const handleAddRoutine = (item: Omit<RoutineItem, 'id'>) => {
    setRoutines((prev) => [...prev, { ...item, id: `rt-${Date.now()}` }]);
    showToast('Added new routine check-in to daily rhythm.');
  };

  const handleAddMemory = (item: Omit<MemoryItem, 'id'>) => {
    const created: MemoryItem = { ...item, id: `mem-${Date.now()}` };
    setMemories((prev) => [created, ...prev]);
    logActivity(`Added "${created.title}"`, 'Memory Vault', 'New family memory saved', 3);
    showToast(`Saved "${created.title}" to the Memory Vault.`);
  };

  const handleUpdateMemory = (id: string, patch: Partial<MemoryItem>) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
    showToast('Memory Vault updated.');
  };

  const handleDeleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
    showToast('Memory removed from Vault.');
  };

  const handleToggleFavorite = (id: string) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m)));
  };

  const handleAddCareNote = (note: Omit<CareNote, 'id' | 'date'>) => {
    const created: CareNote = {
      ...note,
      id: `note-${Date.now()}`,
      date: 'Just now',
    };
    setCareNotes((prev) => [created, ...prev]);
    showToast('Care circle note saved.');
  };

  const handleOpenMemoryFromDashboard = (memory: MemoryItem) => {
    setSelectedMemory(memory);
    handleNavigate('memory-vault');
  };

  const handleAskSaathi = (prompt: string) => {
    setVoicePrompt(prompt);
    handleNavigate('voice-saathi');
  };

  if (activeScreen === 'onboarding') {
    return (
      <>
        <OnboardingScreen
          prefs={prefs}
          onUpdatePrefs={handleUpdatePrefs}
          onComplete={(chosenRole) => handleSwitchRole(chosenRole)}
        />
        <ToastNotification message={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <>
      <LayoutShell
        role={role}
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
        onSwitchRole={handleSwitchRole}
        prefs={prefs}
        onCycleTextScale={handleCycleTextScale}
      >
        {activeScreen === 'patient-dashboard' && (
          <PatientDashboard
            prefs={prefs}
            memories={memories}
            routines={routines}
            onToggleRoutine={handleToggleRoutine}
            onNavigate={handleNavigate}
            onOpenMemory={handleOpenMemoryFromDashboard}
          />
        )}

        {activeScreen === 'games-library' && (
          <GamesLibrary
            onNavigate={handleNavigate}
            sessionsThisWeek={activities.filter((a) => a.type === 'Game').length}
          />
        )}

        {activeScreen === 'memory-match' && (
          <MemoryMatchGame
            onNavigate={handleNavigate}
            onLogCompletion={(summary, mins) => {
              logActivity('Memory Match — Botanical Calm', 'Game', summary, mins);
              showToast('Session recorded in your gentle weekly progress.');
            }}
          />
        )}

        {activeScreen === 'sequence-challenge' && (
          <SequenceChallengeGame
            onNavigate={handleNavigate}
            onLogCompletion={(summary, mins) => {
              logActivity('Sequence Challenge — Harmonic Steps', 'Game', summary, mins);
            }}
          />
        )}

        {activeScreen === 'memory-vault' && (
          <MemoryVault
            memories={memories}
            selectedMemory={selectedMemory}
            onSelectMemory={setSelectedMemory}
            onToggleFavorite={handleToggleFavorite}
            onAddMemory={handleAddMemory}
            onAskSaathi={handleAskSaathi}
            onNavigate={handleNavigate}
          />
        )}

        {activeScreen === 'voice-saathi' && (
          <VoiceSaathi
  prefs={prefs}
  companionTone={caregiverSettings.companionTone}
  autoPhotoPrompts={caregiverSettings.autoPhotoPrompts}
  onUpdatePrefs={handleUpdatePrefs}
            memories={memories}
            initialPrompt={voicePrompt}
            onClearInitialPrompt={() => setVoicePrompt(null)}
            onLogVoiceSession={(summary) =>
              logActivity('Conversation with Voice Saathi', 'Voice Saathi', summary, 4)
            }
          />
        )}

        {activeScreen === 'patient-progress' && (
          <PatientProgress activities={activities} onNavigate={handleNavigate} />
        )}

        {activeScreen === 'patient-profile' && (
          <PatientProfile
            prefs={prefs}
            onUpdatePrefs={handleUpdatePrefs}
            onSwitchRole={handleSwitchRole}
            onNavigate={handleNavigate}
            onSave={() => {
  try {
    window.localStorage.setItem(
      CAREGIVER_SETTINGS_STORAGE_KEY,
      JSON.stringify(caregiverSettings)
    );

    window.localStorage.setItem(
      PATIENT_PREFS_STORAGE_KEY,
      JSON.stringify(prefs)
    );

    showToast('Preferences saved on this device.');
  } catch {
    showToast('Unable to save preferences in this browser.');
  }
}}
          />
        )}

        {activeScreen === 'caregiver-dashboard' && (
          <CaregiverDashboard
            activities={activities}
            memories={memories}
            routines={routines}
            showDailyCareSummary={caregiverSettings.dailySummaryEmail}
            careNotes={careNotes}
            onAddCareNote={handleAddCareNote}
            onNavigate={handleNavigate}
            onNotify={showToast}
          />
        )}

        {activeScreen === 'caregiver-patient-overview' && (
          <CaregiverPatientOverview
            routines={routines}
            careNotes={careNotes}
            onToggleRoutine={handleToggleRoutine}
            onAddRoutine={handleAddRoutine}
            onAddCareNote={handleAddCareNote}
            onNotify={showToast}
          />
        )}

        {activeScreen === 'caregiver-activity' && <CaregiverActivity activities={activities} />}

        {activeScreen === 'caregiver-memories' && (
          <CaregiverMemoryManagement
            memories={memories}
            onAddMemory={handleAddMemory}
            onUpdateMemory={handleUpdateMemory}
            onDeleteMemory={handleDeleteMemory}
          />
        )}

        {activeScreen === 'caregiver-settings' && (
          <CaregiverSettings
            settings={caregiverSettings}
            onUpdateSettings={(patch) =>
              setCaregiverSettings((prev) => ({ ...prev, ...patch }))
            }
            patientPrefs={prefs}
            onUpdatePatientPrefs={handleUpdatePrefs}
            onNotify={showToast}
          />
        )}
      </LayoutShell>
      <ToastNotification message={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
