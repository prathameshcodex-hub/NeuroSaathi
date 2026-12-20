import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Volume2, Sparkles, Clock, HeartHandshake } from 'lucide-react';
import type {
  AccessibilityPrefs,
  CaregiverSettingsState,
  MemoryItem,
} from '../types';
interface ChatMessage {
  id: string;
  sender: 'saathi' | 'patient';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  "What is on my gentle schedule today?",
  'Tell me about the Jaipur courtyard garden',
  'Who is coming for afternoon tea?',
  'Guide me through a calm breathing pause',
];

function generateSaathiReply(
  input: string,
  preferredName: string,
  memories: MemoryItem[],
  companionTone: CaregiverSettingsState['companionTone'],
  autoPhotoPrompts: boolean
): string {
  const lower = input.toLowerCase();

  const reply = (
    warm: string,
    encouraging: string,
    concise: string
  ): string => {
    switch (companionTone) {
      case 'encouraging':
        return encouraging;
      case 'concise':
        return concise;
      case 'warm-gentle':
      default:
        return warm;
    }
  };

  if (
    lower.includes('schedule') ||
    lower.includes('today') ||
    lower.includes('plan')
  ) {
    return reply(
      `Of course, ${preferredName}. Let's take the day one step at a time. Your plan includes lunch and medication at 1:00 PM, followed by afternoon tea with Ananya and Aarav at 4:30 PM. Would you like to look at the afternoon plan together?`,
      `${preferredName}, you have a clear plan for today: lunch and medication at 1:00 PM, then tea with Ananya and Aarav at 4:30 PM. One step at a time - you've got this!`,
      `Today's plan: lunch and medication at 1:00 PM, then tea with Ananya and Aarav at 4:30 PM.`
    );
  }

  if (
    lower.includes('tea') ||
    lower.includes('ananya') ||
    lower.includes('terrace')
  ) {
    return reply(
      `That sounds like a lovely afternoon, ${preferredName}. Ananya is expected at 4:30 PM for ginger chai, and Aarav plans to bring a drawing. It brings to mind your Sunday tea on the Pune terrace, with the floral teapot and marigolds.`,
      `You have something nice to look forward to, ${preferredName}: Ananya's visit at 4:30 PM and Aarav's drawing. Would you like to talk about your terrace tea memories?`,
      `Ananya is scheduled for tea at 4:30 PM, and Aarav plans to bring a drawing.`
    );
  }

  if (
    lower.includes('jaipur') ||
    lower.includes('garden') ||
    lower.includes('courtyard')
  ) {
    return reply(
      `Ah, ${preferredName}, the Jaipur courtyard sounds like a lovely memory. The warm sandstone bench sat beneath the pink bougainvillea arch. Rohan also saved a story about the mornings spent listening to the sparrows.`,
      `That's a beautiful memory to revisit, ${preferredName}. The Jaipur courtyard, pink bougainvillea and morning birds make a lovely story. What do you remember most about that place?`,
      `Your Jaipur memory includes a sandstone bench, pink bougainvillea and the morning sparrows.`
    );
  }

  if (
    lower.includes('breath') ||
    lower.includes('calm') ||
    lower.includes('anxious')
  ) {
    return reply(
      `Let's take a gentle pause together, ${preferredName}. Breathe in through your nose for four counts, pause for two, and breathe out slowly. There's no rush. We can take our time.`,
      `Let's try three slow breaths together, ${preferredName}. Breathe in for four counts, pause for two, then breathe out slowly. Take it at your own pace. You're doing well.`,
      `Let's pause. Breathe in for four counts, hold for two, and breathe out slowly.`
    );
  }

  const matchedMemory = memories.find((memory) =>
    lower.includes(memory.title.toLowerCase().slice(0, 12))
  );

  if (matchedMemory) {
    return reply(
      `I remember "${matchedMemory.title}" from ${matchedMemory.year} in ${matchedMemory.location}. ${matchedMemory.story} Is there a part of that day you'd like to talk about?`,
      `That's a lovely memory, ${preferredName}: "${matchedMemory.title}" from ${matchedMemory.year}. Would you like to share what you remember most about it?`,
      `"${matchedMemory.title}" is a memory from ${matchedMemory.year} in ${matchedMemory.location}.`
    );
  }

   const pinnedMemory = autoPhotoPrompts
    ? memories.find((memory) => memory.pinned)
    : undefined;

  if (pinnedMemory) {
    return reply(
      `Thank you for sharing that, ${preferredName}. I'm here to listen at your pace. Would you like to revisit "${pinnedMemory.title}" together, or keep chatting?`,
      `Thank you for sharing, ${preferredName}. Would you like to revisit "${pinnedMemory.title}"? It's a lovely memory to explore.`,
      `Would you like to revisit "${pinnedMemory.title}" or keep chatting?`
    );
  }

  return reply(
    `Thank you for sharing that with me, ${preferredName}. I'm here to listen at your pace. What else would you like to talk about?`,
    `I appreciate you sharing that, ${preferredName}. What else would you like to tell me?`,
    `I'm listening, ${preferredName}. What next?`
  );
}
interface VoiceSaathiProps {
  prefs: AccessibilityPrefs;
    companionTone: CaregiverSettingsState['companionTone'];
    autoPhotoPrompts: boolean;
  onUpdatePrefs: (patch: Partial<AccessibilityPrefs>) => void;
  memories: MemoryItem[];
  initialPrompt: string | null;
  onClearInitialPrompt: () => void;
  onLogVoiceSession: (summary: string) => void;
}

export default function VoiceSaathi({
  prefs,
  companionTone,
  autoPhotoPrompts,
  onUpdatePrefs,
  memories,
  initialPrompt,
  onClearInitialPrompt,
  onLogVoiceSession,
}: VoiceSaathiProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'saathi',
      text: `Namaste ${prefs.preferredName || 'Meera'}. I am Saathi, your calm daily companion. We can chat about your day, revisit cherished family memories, or simply take a peaceful pause together.`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const loggedOnceRef = useRef(false);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'patient',
      text: trimmed,
      time: now,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSpeaking(true);

    if (!loggedOnceRef.current) {
      loggedOnceRef.current = true;
      onLogVoiceSession(`Warm conversation with Voice Saathi`);
    }

    const delay = prefs.voicePace === 'slow' ? 900 : prefs.voicePace === 'crisp' ? 450 : 650;
    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `s-${Date.now()}`,
        sender: 'saathi',
        text: generateSaathiReply(
  trimmed,
  prefs.preferredName || 'Meera',
  memories,
  companionTone,
  autoPhotoPrompts
),
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, reply]);
      window.setTimeout(() => setIsSpeaking(false), 1800);
    }, delay);
  };

  useEffect(() => {
    if (initialPrompt) {
      sendMessage(initialPrompt);
      onClearInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const toggleVoiceCapture = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }
    setIsListening(true);
    // Simulated serene voice recognition for reliable prototype demo without mic permission errors
    window.setTimeout(() => {
      setIsListening(false);
      sendMessage('Who is coming for afternoon tea?');
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Voice Saathi
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-1.5">
            Patient, warm AI conversation designed for clear listening and zero rush.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-white border border-ivory-300 rounded-2xl p-1.5 self-start sm:self-auto">
          <span className="text-xs font-semibold text-navy-500 pl-2.5">Voice Pace:</span>
          {(['slow', 'natural', 'crisp'] as const).map((pace) => (
            <button
              key={pace}
              type="button"
              onClick={() => onUpdatePrefs({ voicePace: pace })}
              className={`min-h-10 px-3 rounded-xl text-xs font-semibold capitalize transition-colors cursor-pointer ${
                prefs.voicePace === pace
                  ? 'bg-teal-700 text-white'
                  : 'text-navy-700 hover:bg-ivory-100'
              }`}
            >
              {pace}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Luminous Companion Orb Panel */}
        <section className="lg:col-span-5 rounded-[2rem] bg-gradient-to-b from-navy-900 via-navy-800 to-teal-800 text-ivory-50 p-7 sm:p-8 flex flex-col items-center text-center shadow-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-teal-100">
            <Sparkles className="w-3.5 h-3.5 text-coral-500" />
            <span>
              {isListening
                ? 'Listening gently...'
                : isSpeaking
                  ? 'Saathi is responding...'
                  : 'Companion Ready'}
            </span>
          </div>

          {/* Breathing Companion Presence Orb */}
          <div className="relative my-9 flex items-center justify-center w-48 h-48">
            {(isListening || isSpeaking) && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-teal-200/40 animate-soft-ring"
              />
            )}
            <div
              className={`w-40 h-40 rounded-full flex items-center justify-center transition-all shadow-2xl ${
                isListening
                  ? 'bg-gradient-to-br from-coral-500 via-lavender-500 to-teal-600 scale-105'
                  : 'bg-gradient-to-br from-teal-600 via-teal-700 to-lavender-700 animate-gentle-breathe'
              }`}
            >
              <div className="w-28 h-28 rounded-full bg-navy-900/40 backdrop-blur-xs border border-white/20 flex items-center justify-center">
                {isListening ? (
                  <div className="flex items-center gap-1.5 h-10" aria-hidden="true">
                    {[0.5, 1, 0.7, 0.9, 0.55].map((h, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${h * 34}px`,
                          animation: `wave-bar 0.85s ease-in-out ${i * 0.1}s infinite`,
                        }}
                        className="w-2 rounded-full bg-ivory-50"
                      />
                    ))}
                  </div>
                ) : (
                  <Volume2 className="w-11 h-11 text-ivory-50" />
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleVoiceCapture}
            className={`w-full min-h-14 px-6 rounded-2xl font-display font-bold text-lg inline-flex items-center justify-center gap-3 transition-all cursor-pointer shadow-md ${
              isListening
                ? 'bg-coral-500 hover:bg-coral-600 text-white'
                : 'bg-ivory-50 hover:bg-white text-navy-900'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5 text-teal-700" />}
            <span>{isListening ? 'Stop Listening' : 'Tap to Speak to Saathi'}</span>
          </button>

          <p className="text-xs text-ivory-200/75 mt-3 leading-relaxed">
            Demo voice simulation: tapping above listens briefly and demonstrates a spoken question,
            or type any message in the panel beside.
          </p>

          <div className="w-full mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-left">
            <div className="rounded-2xl bg-white/8 p-3.5">
              <Clock className="w-4 h-4 text-teal-100 mb-1" />
              <div className="text-xs font-semibold text-white">Patient Repetition</div>
              <div className="text-[11px] text-ivory-200/75">Ask anytime, as often as helpful</div>
            </div>
            <div className="rounded-2xl bg-white/8 p-3.5">
              <HeartHandshake className="w-4 h-4 text-coral-100 mb-1" />
              <div className="text-xs font-semibold text-white">Memory Aware</div>
              <div className="text-[11px] text-ivory-200/75">Knows your pinned family stories</div>
            </div>
          </div>
        </section>

        {/* Right Conversation Transcript & Prompts */}
        <section className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 shadow-xs flex flex-col min-h-[540px]">
          <div className="px-6 py-4 border-b border-ivory-200 flex items-center justify-between">
            <div className="font-display font-bold text-lg text-navy-900">
              Live Readable Transcript
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-lavender-50 text-lavender-700">
              Simulated AI Companion
            </span>
          </div>

          <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[380px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'patient' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-3xl px-5 py-4 text-base leading-relaxed ${
                    msg.sender === 'patient'
                      ? 'bg-teal-700 text-white rounded-br-md'
                      : 'bg-sage-50 border border-sage-200/80 text-navy-900 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-xs text-navy-500 mt-1.5 px-2">
                  {msg.sender === 'patient' ? prefs.preferredName || 'Meera' : 'Voice Saathi'} •{' '}
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-6 py-3 border-t border-ivory-200 bg-ivory-50/70">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500 mb-2">
              Gentle Conversation Starters
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="min-h-11 px-3.5 py-2 rounded-2xl bg-white border border-ivory-300 hover:border-teal-700 hover:bg-teal-50 text-sm font-medium text-navy-800 transition-colors cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-4 border-t border-ivory-200 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message to Saathi..."
              aria-label="Message Voice Saathi"
              className="flex-1 min-h-13 px-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-base text-navy-900 focus:bg-white focus:border-teal-700"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="min-w-13 min-h-13 px-5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
