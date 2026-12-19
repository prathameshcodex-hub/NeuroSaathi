import React, { useState, useEffect } from 'react';
import {
  Home,
  Brain,
  HeartHandshake,
  Mic,
  TrendingUp,
  UserRound,
  LayoutDashboard,
  ClipboardList,
  Activity,
  Images,
  Settings,
  Menu,
  X,
  Sparkles,
  Type,
  ChevronRight,
} from 'lucide-react';
import NeuroSaathiLogo from './NeuroSaathiLogo';
import { DemoDataPill } from './ui/Primitives';
import type { AccessibilityPrefs, ScreenId, UserRole } from '../types';

interface NavItem {
  id: ScreenId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PATIENT_NAV: NavItem[] = [
  { id: 'patient-dashboard', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'games-library', label: 'Cognitive Games', shortLabel: 'Games', icon: Brain },
  { id: 'memory-vault', label: 'Memory Vault', shortLabel: 'Memories', icon: HeartHandshake },
  { id: 'voice-saathi', label: 'Voice Saathi', shortLabel: 'Saathi', icon: Mic },
  { id: 'patient-progress', label: 'My Progress', shortLabel: 'Progress', icon: TrendingUp },
  { id: 'patient-profile', label: 'My Profile', shortLabel: 'Profile', icon: UserRound },
];

const CAREGIVER_NAV: NavItem[] = [
  { id: 'caregiver-dashboard', label: 'Care Dashboard', shortLabel: 'Dashboard', icon: LayoutDashboard },
  { id: 'caregiver-patient-overview', label: 'Patient Overview', shortLabel: 'Patient', icon: ClipboardList },
  { id: 'caregiver-activity', label: 'Activity Monitoring', shortLabel: 'Activity', icon: Activity },
  { id: 'caregiver-memories', label: 'Memory Management', shortLabel: 'Memories', icon: Images },
  { id: 'caregiver-settings', label: 'Caregiver Settings', shortLabel: 'Settings', icon: Settings },
];

interface LayoutShellProps {
  role: UserRole;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onSwitchRole: (role: UserRole) => void;
  prefs: AccessibilityPrefs;
  onCycleTextScale: () => void;
  children: React.ReactNode;
}

export default function LayoutShell({
  role,
  activeScreen,
  onNavigate,
  onSwitchRole,
  prefs,
  onCycleTextScale,
  children,
}: LayoutShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const isCaregiver = role === 'caregiver';
  const navItems = isCaregiver ? CAREGIVER_NAV : PATIENT_NAV;

  const isNavItemActive = (id: ScreenId) => {
    if (activeScreen === id) return true;
    if (id === 'games-library' && (activeScreen === 'memory-match' || activeScreen === 'sequence-challenge')) {
      return true;
    }
    return false;
  };

  const handleSelectNav = (id: ScreenId) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  const textScaleLabel =
    prefs.textScale === 'standard' ? 'A' : prefs.textScale === 'large' ? 'A+' : 'A++';

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-6 pt-6 pb-5">
        <button
          type="button"
          onClick={() => handleSelectNav(isCaregiver ? 'caregiver-dashboard' : 'patient-dashboard')}
          className="text-left rounded-2xl focus-visible:outline-3 cursor-pointer"
        >
          <NeuroSaathiLogo theme={isCaregiver ? 'dark' : 'light'} size="md" />
        </button>

        <div
          className={`mt-6 p-1.5 rounded-2xl grid grid-cols-2 gap-1 ${
            isCaregiver ? 'bg-white/10 border border-white/10' : 'bg-ivory-200/80 border border-ivory-300/70'
          }`}
          role="tablist"
          aria-label="Switch experience mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isCaregiver}
            onClick={() => {
              onSwitchRole('patient');
              setDrawerOpen(false);
            }}
            className={`min-h-12 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              !isCaregiver
                ? 'bg-teal-700 text-white shadow-sm'
                : 'text-ivory-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Patient
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isCaregiver}
            onClick={() => {
              onSwitchRole('caregiver');
              setDrawerOpen(false);
            }}
            className={`min-h-12 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              isCaregiver
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-navy-700 hover:text-navy-900 hover:bg-white/60'
            }`}
          >
            Caregiver
          </button>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto" aria-label="Primary navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectNav(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`w-full min-h-12 px-4 py-3 rounded-2xl flex items-center gap-3.5 text-left font-medium text-base transition-all cursor-pointer ${
                isCaregiver
                  ? active
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'text-ivory-200/85 hover:bg-white/10 hover:text-white'
                  : active
                    ? 'bg-sage-100 text-teal-800 font-semibold ring-1 ring-sage-200'
                    : 'text-navy-700 hover:bg-ivory-100 hover:text-navy-900'
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 ${
                  isCaregiver
                    ? active
                      ? 'text-white'
                      : 'text-teal-200/80'
                    : active
                      ? 'text-teal-700'
                      : 'text-navy-500'
                }`}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {active && (
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${isCaregiver ? 'text-white/75' : 'text-teal-700/70'}`}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div
        className={`p-4 m-4 rounded-2xl border ${
          isCaregiver
            ? 'bg-white/5 border-white/10 text-ivory-100'
            : 'bg-ivory-50 border-ivory-200 text-navy-900'
        }`}
      >
        <div className="flex items-center gap-3">
          <img
            src={isCaregiver ? '/images/caregiver-ananya.png' : '/images/patient-meera.png'}
            alt={isCaregiver ? 'Ananya Sharma' : 'Meera Sharma'}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-teal-700/20 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div
  className="font-display font-bold text-sm leading-tight whitespace-normal break-words"
  style={{ color: isCaregiver ? '#FFFFFF' : '#172B3A' }}
>
  {isCaregiver ? 'Ananya Sharma' : `${prefs.preferredName} Sharma`}
</div>
            <div
              className={`text-xs truncate ${
                isCaregiver ? 'text-ivory-200/70' : 'text-navy-500'
              }`}
            >
              {isCaregiver ? 'Primary Caregiver' : 'Patient Companion'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleSelectNav('onboarding')}
          className={`mt-3 w-full min-h-12 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            isCaregiver
              ? 'bg-white/10 hover:bg-white/15 text-ivory-100'
              : 'bg-ivory-200/70 hover:bg-ivory-200 text-navy-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Welcome & Onboarding</span>
        </button>
      </div>
    </div>
  );

  const mobileBottomItems = navItems.slice(0, 4);

  return (
    <div className="min-h-screen flex bg-ivory-100 text-navy-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:rounded-xl focus:bg-teal-700 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <aside
        className={`hidden lg:flex lg:flex-col lg:w-76 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen transition-colors ${
          isCaregiver
            ? 'bg-navy-900 border-r border-navy-800'
            : 'bg-white border-r border-ivory-200'
        }`}
      >
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-navy-950/50 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            className={`relative w-80 max-w-[85vw] h-full shadow-2xl ${
              isCaregiver ? 'bg-navy-900' : 'bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className={`absolute top-5 right-4 min-w-12 min-h-12 rounded-2xl flex items-center justify-center cursor-pointer ${
                isCaregiver
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-ivory-100 text-navy-800 hover:bg-ivory-200'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-ivory-100/90 backdrop-blur-md border-b border-ivory-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-18 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden min-w-12 min-h-12 rounded-2xl bg-white border border-ivory-300 flex items-center justify-center text-navy-900 hover:bg-ivory-50 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="lg:hidden">
                <NeuroSaathiLogo variant="full" size="sm" />
              </div>
              <div className="hidden lg:flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase ${
                    isCaregiver
                      ? 'bg-navy-900 text-ivory-50'
                      : 'bg-sage-100 text-teal-800 border border-sage-200'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isCaregiver ? 'bg-coral-500' : 'bg-teal-600'
                    }`}
                  />
                  {isCaregiver ? 'Caregiver Portal' : 'Patient Experience'}
                </span>
                <DemoDataPill />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onCycleTextScale}
                title="Adjust text readability size"
                className="min-h-12 px-3.5 rounded-2xl bg-white border border-ivory-300 hover:border-teal-600 text-navy-900 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Type className="w-4 h-4 text-teal-700" />
                <span className="hidden sm:inline">Text:</span>
                <span className="text-teal-700 font-bold">{textScaleLabel}</span>
              </button>

              {!isCaregiver && activeScreen !== 'voice-saathi' && (
                <button
                  type="button"
                  onClick={() => onNavigate('voice-saathi')}
                  className="hidden sm:inline-flex min-h-12 px-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  <span>Talk to Saathi</span>
                </button>
              )}

              {isCaregiver && (
                <button
                  type="button"
                  onClick={() => onSwitchRole('patient')}
                  className="hidden sm:inline-flex min-h-12 px-4 rounded-2xl bg-white border border-ivory-300 hover:bg-sage-50 hover:border-sage-200 text-navy-900 font-semibold text-sm items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Preview Patient View</span>
                </button>
              )}
            </div>
          </div>
          <div className="lg:hidden px-4 pb-2.5 flex items-center justify-between gap-2">
            <DemoDataPill compact />
            <button
              type="button"
              onClick={() => onSwitchRole(isCaregiver ? 'patient' : 'caregiver')}
              className="text-xs font-semibold text-teal-700 underline underline-offset-4 py-1 px-2 cursor-pointer"
            >
              Switch to {isCaregiver ? 'Patient' : 'Caregiver'}
            </button>
          </div>
        </header>

        <main
          id="main-content"
          className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10 pb-28 lg:pb-12"
        >
          {children}
        </main>
      </div>

      <nav
        aria-label="Quick navigation"
        className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-md ${
          isCaregiver
            ? 'bg-navy-900/95 border-navy-800 text-ivory-100'
            : 'bg-white/95 border-ivory-200 text-navy-800'
        }`}
      >
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {mobileBottomItems.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-14 rounded-2xl flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  isCaregiver
                    ? active
                      ? 'bg-teal-700 text-white'
                      : 'text-ivory-200/75 hover:text-white'
                    : active
                      ? 'bg-sage-100 text-teal-800'
                      : 'text-navy-600 hover:bg-ivory-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="truncate max-w-[64px]">{item.shortLabel}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`min-h-14 rounded-2xl flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isCaregiver ? 'text-ivory-200/75 hover:text-white' : 'text-navy-600 hover:bg-ivory-100'
            }`}
          >
            <Menu className="w-5 h-5" />
            <span>More</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
