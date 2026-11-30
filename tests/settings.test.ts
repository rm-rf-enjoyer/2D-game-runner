import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import {
  getLastPlayerName,
  getSoundMuted,
  setLastPlayerName,
  setSoundMuted,
} from '../src/utils/settings.ts';

class MemoryStorage {
  private readonly data = new Map<string, string>();

  public getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }

  public setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: new MemoryStorage(),
  });
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, 'localStorage');
});

test('last player name is empty by default', () => {
  assert.equal(getLastPlayerName(), '');
});

test('last player name is sanitized and persisted', () => {
  setLastPlayerName('  Neo!!   Runner  ');

  assert.equal(getLastPlayerName(), 'Neo Runner');
  assert.deepEqual(JSON.parse(localStorage.getItem('runGame:settings')!), {
    muted: false,
    lastPlayerName: 'Neo Runner',
  });
});

test('saving the name keeps the sound setting', () => {
  setSoundMuted(true);
  setLastPlayerName('Hero');

  assert.equal(getSoundMuted(), true);
  assert.equal(getLastPlayerName(), 'Hero');
});

test('corrupted settings fall back to defaults', () => {
  localStorage.setItem('runGame:settings', '{broken');

  assert.equal(getSoundMuted(), false);
  assert.equal(getLastPlayerName(), '');
});
