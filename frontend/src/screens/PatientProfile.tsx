import React from 'react';
import {
  Phone,
  MapPin,
  Shield,
  Sparkles,
  Check,
  Users,
  Clock,
} from 'lucide-react';
import { ToggleSwitch } from '../components/ui/Primitives';
import type { AccessibilityPrefs, ScreenId, UserRole } from '../types';

interface PatientProfileProps {
  prefs: AccessibilityPrefs;
  onUpdatePrefs: (patch: Partial<AccessibilityPrefs>) => void;
  onSwitchRole: (role: UserRole) => void;
  onNavigate: (screen: ScreenId) => void;
  onNotify: (msg: string) => void;
}

export default function PatientProfile({
  prefs,
  onUpdatePrefs,
  onSwitchRole,
  onNavigate,
  onNotify,
}: PatientProfileProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
          My Profile &amp; Comfort
        </h1>
        <p className="text-base sm:text-lg text-navy-600 mt-2">
          Personal details, family circle contacts, and live display accessibility controls.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center gap-4">
            <img
              src="/images/patient-meera.png"
              alt="Meera Sharma"
              className="w-20 h-20 rounded-3xl object-cover ring-3 ring-sage-200 shrink-0"
            />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Illustrative Profile
              </span>
              <h2 className="font-display text-2xl font-extrabold text-navy-900">
                {prefs.preferredName || 'Meera'} Sharma
              </h2>
              <p className="text-sm text-navy-600">Age 72 • Pune, India</p>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-ivory-200">
            <div className="flex items-center gap-3 text-sm text-navy-700">
              <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
              <span>Home Residence: Prabhat Road, Pune</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-navy-700">
              <Clock className="w-4 h-4 text-teal-700 shrink-0" />
              <span>Preferred Companion Check-in: {prefs.dailyCheckInTime} AM</span>
            </div>
          </div>

          <div className="rounded-3xl bg-sage-50 border border-sage-200 p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Primary Family Caregiver
            </div>
            <div className="flex items-center gap-3.5">
              <img
                src="/images/caregiver-ananya.png"
                alt="Ananya Sharma"
                className="w-13 h-13 rounded-2xl object-cover shrink-0"
              />
              <div>
                <div className="font-display font-bold text-base text-navy-900">Ananya Sharma</div>
                <div className="text-sm text-navy-600">Daughter • Connected via NeuroSaathi</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNotify('Demo call request sent to Ananya Sharma.')}
              className="w-full min-h-12 px-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Send Gentle Call Request to Ananya</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onSwitchRole('caregiver')}
              className="flex-1 min-h-12 px-4 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-900 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Caregiver Portal</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('onboarding')}
              className="flex-1 min-h-12 px-4 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-900 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Replay Welcome</span>
            </button>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-8 shadow-xs space-y-7">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Accessibility &amp; Display Comfort
              </h2>
              <p className="text-sm text-navy-600">
                Every change below takes effect immediately across NeuroSaathi.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="profile-greeting" className="block text-sm font-bold text-navy-900 mb-2">
              Preferred Greeting Name
            </label>
            <input
              id="profile-greeting"
              type="text"
              value={prefs.preferredName}
              onChange={(e) => onUpdatePrefs({ preferredName: e.target.value })}
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900 focus:bg-white focus:border-teal-700"
            />
          </div>

          <div>
            <div className="text-sm font-bold text-navy-900 mb-2.5">Text Readability Size</div>
            <div className="grid sm:grid-cols-3 gap-3">
              {(
                [
                  { id: 'standard', label: 'Standard', desc: 'Balanced editorial size' },
                  { id: 'large', label: 'Large', desc: 'Enhanced comfort' },
                  { id: 'xlarge', label: 'Extra Large', desc: 'Maximum visibility' },
                ] as const
              ).map((opt) => {
                const selected = prefs.textScale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onUpdatePrefs({ textScale: opt.id });
                      onNotify(`Text readability set to ${opt.label}.`);
                    }}
                    className={`min-h-18 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-teal-700 bg-teal-50'
                        : 'border-ivory-200 bg-ivory-50 hover:border-ivory-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-navy-900">{opt.label}</span>
                      {selected && <Check className="w-5 h-5 text-teal-700" />}
                    </div>
                    <div className="text-xs text-navy-600 mt-1">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-ivory-200 border-t border-b border-ivory-200">
            <ToggleSwitch
              checked={prefs.reduceMotion}
              onChange={(val) => {
                onUpdatePrefs({ reduceMotion: val });
                onNotify(val ? 'Reduced motion enabled.' : 'Subtle transitions restored.');
              }}
              label="Reduce Motion & Animations"
              description="Minimizes breathing animations and transitions for visual calm."
            />
            <ToggleSwitch
              checked={prefs.highContrastFocus}
              onChange={(val) => {
                onUpdatePrefs({ highContrastFocus: val });
                onNotify(val ? 'High-contrast keyboard focus enabled.' : 'Standard focus rings active.');
              }}
              label="High-Contrast Keyboard Focus Outlines"
              description="Strengthens focus indicators when navigating with a keyboard or switch."
            />
          </div>

          <div>
            <div className="text-sm font-bold text-navy-900 mb-2.5">Voice Saathi Speaking Pace</div>
            <div className="grid grid-cols-3 gap-3">
              {(['slow', 'natural', 'crisp'] as const).map((pace) => (
                <button
                  key={pace}
                  type="button"
                  onClick={() => {
                    onUpdatePrefs({ voicePace: pace });
                    onNotify(`Voice Saathi pace updated to ${pace}.`);
                  }}
                  className={`min-h-12 rounded-2xl border-2 font-semibold capitalize text-sm transition-all cursor-pointer ${
                    prefs.voicePace === pace
                      ? 'border-lavender-500 bg-lavender-50 text-lavender-700'
                      : 'border-ivory-200 bg-ivory-50 text-navy-700 hover:border-ivory-300'
                  }`}
                >
                  {pace}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
