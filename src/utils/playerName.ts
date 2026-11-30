export const PLAYER_NAME_MAX_LENGTH = 16;

const INVALID_NAME_PATTERN = /[^A-Za-z0-9 _-]/g;

export function sanitizePlayerName(value: string): string {
  return value
    .replace(INVALID_NAME_PATTERN, '')
    .replace(/\s+/g, ' ')
    .slice(0, PLAYER_NAME_MAX_LENGTH);
}
