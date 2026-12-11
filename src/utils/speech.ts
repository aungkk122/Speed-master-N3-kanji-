// Native HTML5 SpeechSynthesis API wrapper optimized for ja-JP on iOS, Android, and Desktop
// Supports persisted global playback speed: Normal (1.0x) and Slow (0.75x)

export type SpeechSpeed = 1.0 | 0.75;

const SPEECH_SPEED_KEY = 'speed_master_n3_tts_speed';
let cachedJaVoice: SpeechSynthesisVoice | null = null;
let currentSpeechSpeed: SpeechSpeed = loadSavedSpeechSpeed();

function loadSavedSpeechSpeed(): SpeechSpeed {
  if (typeof window === 'undefined') return 1.0;
  try {
    const raw = window.localStorage.getItem(SPEECH_SPEED_KEY);
    if (raw === '0.75') return 0.75;
    return 1.0;
  } catch {
    return 1.0;
  }
}

export function getSpeechSpeed(): SpeechSpeed {
  return currentSpeechSpeed;
}

export function setSpeechSpeed(speed: SpeechSpeed): void {
  currentSpeechSpeed = speed === 0.75 ? 0.75 : 1.0;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SPEECH_SPEED_KEY, String(currentSpeechSpeed));
    } catch {
      // ignore storage errors
    }
  }
}

function selectJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  if (cachedJaVoice) return cachedJaVoice;

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const jaVoices = voices.filter(
    v => v.lang.toLowerCase().startsWith('ja') || v.lang.toLowerCase().includes('jp')
  );

  if (jaVoices.length === 0) return null;

  const preferredNames = ['Kyoko', 'Otoya', 'Google 日本語', 'Haruka', 'Ichiro', 'Siri'];
  for (const pref of preferredNames) {
    const found = jaVoices.find(v => v.name.includes(pref));
    if (found) {
      cachedJaVoice = found;
      return found;
    }
  }

  cachedJaVoice = jaVoices[0];
  return cachedJaVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedJaVoice = null;
    selectJapaneseVoice();
  };
}

export function speakJapanese(
  text: string,
  onStart?: () => void,
  onEnd?: () => void,
  overrideRate?: SpeechSpeed
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const cleanText = text
      .replace(/\[.*?\]|【.*?】/g, '')
      .replace(/\(~が\)|\(~を\)|\(~に\)|\(~と\)|\(する\)|\(な\)|\(お\)/g, '')
      .replace(/[★*~〜＿_]/g, '')
      .trim();

    if (!cleanText) {
      onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.pitch = 1.0;
    utterance.rate = overrideRate ?? getSpeechSpeed();

    const voice = selectJapaneseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      onStart?.();
    };
    utterance.onend = () => {
      onEnd?.();
    };
    utterance.onerror = () => {
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}
