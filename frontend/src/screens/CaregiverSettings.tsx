import React from 'react';
import { Bell, Mic, Save } from 'lucide-react';
import { ToggleSwitch } from '../components/ui/Primitives';
import type { AccessibilityPrefs, CaregiverSettingsState } from '../types';

interface CaregiverSettingsProps {
  settings: CaregiverSettingsState;
  onUpdateSettings: (patch: Partial<CaregiverSettingsState>) => void;
  patientPrefs: AccessibilityPrefs;
  onUpdatePatientPrefs: (patch: Partial<AccessibilityPrefs>) => void;
  onSave: () => void;
}

export default function CaregiverSettings({
  settings,
  onUpdateSettings,
  patientPrefs,
  onUpdatePatientPrefs,
   onSave,
}: CaregiverSettingsProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Caregiver Settings
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-1.5">
            Configure gentle alerts, Voice Saathi companion boundaries, and privacy controls.
          </p>
        </div>
        <button
          type="button"
          onClick={onSave}
          className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Preferences</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Notifications & Quiet Hours */}
        <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">
                Alerts &amp; Quiet Hours
              </h2>
              <p className="text-sm text-navy-600">Respectful notifications without alarm fatigue</p>
            </div>
          </div>

          <div className="divide-y divide-ivory-200">
            <ToggleSwitch
              checked={settings.dailySummaryEmail}
              onChange={(v) => onUpdateSettings({ dailySummaryEmail: v })}
              label="Daily Care Summary"
description="Set your preference for a daily summary of recorded sessions and routine activity."
            />
            <ToggleSwitch
              checked={settings.gentleRoutineNudges}
              onChange={(v) => onUpdateSettings({ gentleRoutineNudges: v })}
              label="Gentle Routine Reminders"
              description="Show a gentle in-app reminder when a scheduled routine is due."
            />
            <ToggleSwitch
              checked={settings.quietHoursEnabled}
              onChange={(v) => onUpdateSettings({ quietHoursEnabled: v })}
              label="Overnight Quiet Hours"
              description="Pause scheduled routine reminders during your selected quiet hours."
            />
          </div>

          {settings.quietHoursEnabled && (
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <label htmlFor="qh-start" className="block text-xs font-bold text-navy-700 mb-1.5">
                  Quiet Start
                </label>
                <input
                  id="qh-start"
                  type="time"
                  value={settings.quietHoursStart}
                  onChange={(e) => onUpdateSettings({ quietHoursStart: e.target.value })}
                  className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-sm font-semibold text-navy-900"
                />
              </div>
              <div>
                <label htmlFor="qh-end" className="block text-xs font-bold text-navy-700 mb-1.5">
                  Quiet End
                </label>
                <input
                  id="qh-end"
                  type="time"
                  value={settings.quietHoursEnd}
                  onChange={(e) => onUpdateSettings({ quietHoursEnd: e.target.value })}
                  className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-sm font-semibold text-navy-900"
                />
              </div>
            </div>
          )}
        </section>

        {/* Companion AI Boundaries */}
        <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-lavender-50 text-lavender-700 flex items-center justify-center">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-navy-900">
                Voice Saathi Companion Tone
              </h2>
              <p className="text-sm text-navy-600">Guide how the AI companion speaks with Meera</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-2.5">
            {(
              [
                { id: 'warm-gentle', label: 'Warm & Gentle' },
                { id: 'encouraging', label: 'Encouraging' },
                { id: 'concise', label: 'Clear & Concise' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdateSettings({ companionTone: opt.id })}
                className={`min-h-12 px-3 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                  settings.companionTone === opt.id
                    ? 'border-lavender-500 bg-lavender-50 text-lavender-700'
                    : 'border-ivory-200 bg-ivory-50 text-navy-700 hover:border-ivory-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="divide-y divide-ivory-200">
            <ToggleSwitch
              checked={settings.autoPhotoPrompts}
              onChange={(v) => onUpdateSettings({ autoPhotoPrompts: v })}
              label="Memory Vault Reminiscence Prompts"
              description="Allow Saathi to suggest pinned family memories during conversations."
            />
            <ToggleSwitch
              checked={patientPrefs.reduceMotion}
              onChange={(v) => onUpdatePatientPrefs({ reduceMotion: v })}
              label="Enforce Reduced Motion for Patient"
              description="Keeps Meera's display completely calm with minimal animation."
            />
          </div>
        </section>
      </div>
    </div>
  );
}
