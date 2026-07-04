export interface AlarmPlayerHandle {
  stop: () => void;
}

type Pattern = {
  freqs: number[];
  toneDuration: number;
  gap: number;
  repeatEvery: number;
};

const PATTERNS: Record<string, Pattern> = {
  default: { freqs: [880, 1046], toneDuration: 0.18, gap: 0.12, repeatEvery: 1.1 },
  classic: { freqs: [660], toneDuration: 0.4, gap: 0, repeatEvery: 1.0 },
  soft: { freqs: [523], toneDuration: 0.6, gap: 0, repeatEvery: 2.0 },
  emergency: { freqs: [1200, 900], toneDuration: 0.12, gap: 0.08, repeatEvery: 0.45 },
};

function playSynthAlarm(soundId: string, volume: number): AlarmPlayerHandle {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  const pattern = PATTERNS[soundId] ?? PATTERNS.default;
  let stopped = false;
  let timeoutId: ReturnType<typeof setTimeout>;

  const playCycle = () => {
    if (stopped) return;
    const now = ctx.currentTime;
    let cursor = now;
    for (const freq of pattern.freqs) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = soundId === "soft" ? "sine" : "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, cursor);
      gain.gain.linearRampToValueAtTime(volume, cursor + 0.02);
      gain.gain.linearRampToValueAtTime(0, cursor + pattern.toneDuration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(cursor);
      osc.stop(cursor + pattern.toneDuration + 0.02);
      cursor += pattern.toneDuration + pattern.gap;
    }
    timeoutId = setTimeout(playCycle, pattern.repeatEvery * 1000);
  };

  playCycle();

  return {
    stop: () => {
      stopped = true;
      clearTimeout(timeoutId);
      ctx.close().catch(() => {});
    },
  };
}

function playCustomAlarm(dataUrl: string, volume: number): AlarmPlayerHandle {
  const audio = new Audio(dataUrl);
  audio.loop = true;
  audio.volume = volume;
  audio.play().catch(() => {});
  return {
    stop: () => {
      audio.pause();
      audio.currentTime = 0;
    },
  };
}

export function startAlarmSound(
  soundId: string,
  volume: number,
  customDataUrl?: string
): AlarmPlayerHandle {
  if (soundId === "custom" && customDataUrl) {
    return playCustomAlarm(customDataUrl, volume);
  }
  return playSynthAlarm(soundId, volume);
}

export function previewAlarmSound(
  soundId: string,
  volume: number,
  customDataUrl?: string
): void {
  const handle = startAlarmSound(soundId, volume, customDataUrl);
  setTimeout(() => handle.stop(), 1600);
}
