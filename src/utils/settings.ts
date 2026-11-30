import { sanitizePlayerName } from './playerName.ts';

const SETTINGS_KEY = 'runGame:settings';

interface Settings {
  muted: boolean;
  lastPlayerName: string;
}

const DEFAULT_SETTINGS: Settings = { muted: false, lastPlayerName: '' };

function readSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_SETTINGS.muted,
      lastPlayerName:
        typeof parsed.lastPlayerName === 'string'
          ? sanitizePlayerName(parsed.lastPlayerName)
          : DEFAULT_SETTINGS.lastPlayerName,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    return;
  }
}

export function getSoundMuted(): boolean {
  return readSettings().muted;
}

export function setSoundMuted(muted: boolean): void {
  writeSettings({ ...readSettings(), muted });
}

export function toggleSoundMuted(muted: boolean): boolean {
  const nextMuted = !muted;
  setSoundMuted(nextMuted);
  return nextMuted;
}

export function getLastPlayerName(): string {
  return readSettings().lastPlayerName;
}

export function setLastPlayerName(name: string): void {
  writeSettings({ ...readSettings(), lastPlayerName: sanitizePlayerName(name).trim() });
}
