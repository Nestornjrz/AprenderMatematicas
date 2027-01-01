// Preferences kept in this browser. Storage can be blocked: the app then works without remembering.
const PREFIX = 'aprender-matematicas:';

export function readPreference(name: string): string | null {
  try {
    return localStorage.getItem(PREFIX + name);
  } catch {
    return null;
  }
}

export function savePreference(name: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + name, value);
  } catch {
    // Nothing to do: the change still applies to this visit.
  }
}
