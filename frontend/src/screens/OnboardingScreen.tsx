import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  HeartHandshake,
  Mic,
  Brain,
  Check,
  Users,
  Sun,
} from 'lucide-react';
import NeuroSaathiLogo from '../components/NeuroSaathiLogo';
import { DemoDataPill } from '../components/ui/Primitives';
import type { AccessibilityPrefs, UserRole } from '../types';

interface OnboardingScreenProps {
  prefs: AccessibilityPrefs;
  onUpdatePrefs: (patch: Partial<AccessibilityPrefs>) => void;
  onComplete: (role: UserRole) => void;
}

export default function OnboardingScreen({
  prefs,
  onUpdatePrefs,
  onComplete,
}: OnboardingScreenProps) {
  const [step, setStep] = useState<'welcome' | 'personalize'>('welcome');

  return (
    <div className="min-h-screen bg-ivory-100 text-navy-900 flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4">
        <NeuroSaathiLogo size="md" />
        <DemoDataPill />
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-6 lg:py-10 flex items-center">
        {step === 'welcome' ? (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-sage-100 border border-sage-200 text-teal-800 text-sm font-semibold">
                <Sun className="w-4 h-4 text-coral-500" />
                <span>Dignified Cognitive Care, Every Day</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-navy-900 leading-[1.1] tracking-tight">
                A calm, intelligent companion for{' '}
                <span className="text-teal-700">memory, clarity,</span> and family connection.
              </h1>

              <p className="text-lg sm:text-xl text-navy-600 leading-relaxed max-w-2xl">
                NeuroSaathi brings together gentle daily cognitive exercises, cherished family
                memories, and a patient AI voice companion—paired with serene peace-of-mind tools
                for caregivers.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onComplete('patient')}
                  className="group text-left p-6 rounded-3xl bg-teal-700 hover:bg-teal-800 text-white shadow-lg shadow-teal-800/15 transition-all cursor-pointer flex flex-col justify-between min-h-44"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/patient-meera.png"
                        alt="Meera Sharma"
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white/30"
                      />
                      <div>
                        <div className="text-xs uppercase tracking-wider text-teal-100 font-semibold">
                          Patient Companion
                        </div>
                        <div className="font-display text-lg font-bold">
                          Continue as {prefs.preferredName}
                        </div>
                      </div>
                    </div>
                    <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-sm text-teal-50/90 mt-4 leading-relaxed">
                    Large readable controls, calming memory games, Voice Saathi, and family
                    stories.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onComplete('caregiver')}
                  className="group text-left p-6 rounded-3xl bg-white hover:bg-ivory-50 border border-ivory-300 hover:border-navy-700/40 text-navy-900 shadow-sm transition-all cursor-pointer flex flex-col justify-between min-h-44"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/caregiver-ananya.png"
                        alt="Ananya Sharma"
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-ivory-200"
                      />
                      <div>
                        <div className="text-xs uppercase tracking-wider text-navy-500 font-semibold">
                          Caregiver Portal
                        </div>
                        <div className="font-display text-lg font-bold">Open as Ananya</div>
                      </div>
                    </div>
                    <div className="w-11 h-11 rounded-2xl bg-ivory-100 text-navy-800 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-sm text-navy-600 mt-4 leading-relaxed">
                    Monitor daily engagement trends, curate Memory Vault stories, and adjust
                    comfort settings.
                  </p>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('personalize')}
                  className="min-h-12 px-6 rounded-2xl bg-sage-100 hover:bg-sage-200/80 text-teal-800 font-semibold text-base transition-colors cursor-pointer"
                >
                  Personalize Comfort & Accessibility First
                </button>
                
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[2rem] overflow-hidden bg-white p-3 border border-ivory-300 shadow-xl shadow-navy-900/5">
                <img
                  src="/images/memory-album-reading.png"
                  alt="Grandmother and granddaughter smiling over a family photo album in morning light"
                  className="w-full h-[360px] sm:h-[440px] object-cover rounded-[1.5rem]"
                />
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-sage-50 p-3.5 border border-sage-200/70">
                    <Brain className="w-5 h-5 text-teal-700 mb-1.5" />
                    <div className="font-display font-bold text-sm text-navy-900">Gentle Play</div>
                    <div className="text-xs text-navy-600">Untimed recall</div>
                  </div>
                  <div className="rounded-2xl bg-lavender-50 p-3.5 border border-lavender-100">
                    <Mic className="w-5 h-5 text-lavender-700 mb-1.5" />
                    <div className="font-display font-bold text-sm text-navy-900">Voice Saathi</div>
                    <div className="text-xs text-navy-600">Patient AI guide</div>
                  </div>
                  <div className="rounded-2xl bg-coral-50 p-3.5 border border-coral-100">
                    <HeartHandshake className="w-5 h-5 text-coral-600 mb-1.5" />
                    <div className="font-display font-bold text-sm text-navy-900">Family Vault</div>
                    <div className="text-xs text-navy-600">Shared stories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto w-full bg-white rounded-[2rem] border border-ivory-300 shadow-lg p-6 sm:p-10">
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="min-h-12 px-4 -ml-2 rounded-2xl text-navy-600 hover:text-navy-900 hover:bg-ivory-100 font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Welcome</span>
            </button>

            <h2 className="font-display text-3xl font-extrabold text-navy-900">
              Tailor NeuroSaathi for everyday comfort
            </h2>
            <p className="text-base sm:text-lg text-navy-600 mt-2 leading-relaxed">
              These settings adjust the entire experience right away and can be changed anytime in
              My Profile.
            </p>

            <div className="mt-8 space-y-7">
              <div>
                <label
                  htmlFor="preferred-name"
                  className="block font-display font-bold text-base text-navy-900 mb-2"
                >
                  How should Voice Saathi greet you?
                </label>
                <input
                  id="preferred-name"
                  type="text"
                  value={prefs.preferredName}
                  onChange={(e) => onUpdatePrefs({ preferredName: e.target.value })}
                  placeholder="e.g., Meera or Meera Ji"
                  className="w-full min-h-13 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-lg text-navy-900 focus:bg-white focus:border-teal-700 transition-colors"
                />
              </div>

              <div>
                <div className="font-display font-bold text-base text-navy-900 mb-2.5">
                  Reading Text Size
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'standard', label: 'Comfortable', sample: 'Standard readability' },
                      { id: 'large', label: 'Large', sample: 'Larger, effortless text' },
                      { id: 'xlarge', label: 'Extra Large', sample: 'Maximum clarity' },
                    ] as const
                  ).map((opt) => {
                    const selected = prefs.textScale === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdatePrefs({ textScale: opt.id })}
                        className={`min-h-20 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-teal-700 bg-teal-50'
                            : 'border-ivory-200 bg-ivory-50 hover:border-ivory-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-navy-900">{opt.label}</span>
                          {selected && <Check className="w-5 h-5 text-teal-700" />}
                        </div>
                        <div className="text-xs text-navy-600 mt-1">{opt.sample}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="font-display font-bold text-base text-navy-900 mb-2.5">
                  Voice Saathi Speaking Pace
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'slow', label: 'Unrushed & Slow', desc: 'Extra pause between thoughts' },
                      { id: 'natural', label: 'Warm & Natural', desc: 'Conversational companion pace' },
                      { id: 'crisp', label: 'Clear & Crisp', desc: 'Direct everyday pacing' },
                    ] as const
                  ).map((opt) => {
                    const selected = prefs.voicePace === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdatePrefs({ voicePace: opt.id })}
                        className={`min-h-20 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-lavender-500 bg-lavender-50'
                            : 'border-ivory-200 bg-ivory-50 hover:border-ivory-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-navy-900">{opt.label}</span>
                          {selected && <Check className="w-5 h-5 text-lavender-700" />}
                        </div>
                        <div className="text-xs text-navy-600 mt-1">{opt.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-ivory-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onComplete('caregiver')}
                className="min-h-12 px-5 rounded-2xl border border-ivory-300 text-navy-800 hover:bg-ivory-100 font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Enter Caregiver Portal</span>
              </button>
              <button
                type="button"
                onClick={() => onComplete('patient')}
                className="min-h-13 px-7 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-base inline-flex items-center gap-2.5 shadow-md transition-colors cursor-pointer"
              >
                <span>Open My Companion Home</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
