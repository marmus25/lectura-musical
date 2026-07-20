/**
 * Local Multi-Profile Support
 *
 * Lets multiple people share one browser without mixing progress, entirely
 * client-side (no login, no server) - each profile just namespaces the same
 * localStorage keys the app already used for a single user.
 *
 * @module core/profiles
 */

export interface Profile {
  id: string;
  name: string;
  createdAt: string;
}

const PROFILES_KEY = 'sightreading-profiles';
const CURRENT_PROFILE_KEY = 'sightreading-current-profile';

// Keys used before multi-profile support existed - migrated into the first
// profile the first time this runs, so nobody's existing progress is lost.
const LEGACY_KEYS = ['sightreading-progress', 'practiceState', 'practiceMusic'];

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function getProfiles(): Profile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveProfiles(profiles: Profile[]): void {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
}

export function getProfileById(id: string): Profile | undefined {
  return getProfiles().find((p) => p.id === id);
}

export function getCurrentProfileId(): string | null {
  try {
    return localStorage.getItem(CURRENT_PROFILE_KEY);
  } catch {
    return null;
  }
}

export function setCurrentProfileId(id: string): void {
  try {
    localStorage.setItem(CURRENT_PROFILE_KEY, id);
  } catch {
    // Ignore storage errors
  }
}

export function createProfile(name: string): Profile {
  const trimmed = name.trim();
  const profile: Profile = {
    id: generateId(),
    name: trimmed || 'Player',
    createdAt: new Date().toISOString(),
  };
  const profiles = getProfiles();
  profiles.push(profile);
  saveProfiles(profiles);
  return profile;
}

/**
 * Delete a profile and all of its namespaced progress data.
 */
export function deleteProfile(id: string): void {
  saveProfiles(getProfiles().filter((p) => p.id !== id));

  for (const key of LEGACY_KEYS) {
    try {
      localStorage.removeItem(`${key}:${id}`);
    } catch {
      // Ignore storage errors
    }
  }

  if (getCurrentProfileId() === id) {
    try {
      localStorage.removeItem(CURRENT_PROFILE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Namespace a base storage key to the current profile, e.g.
 * "sightreading-progress" -> "sightreading-progress:abc123". Falls back to
 * the plain key if no profile is selected (shouldn't happen in normal use,
 * since the app requires a profile before it starts the main flow).
 */
export function namespacedKey(baseKey: string): string {
  const profileId = getCurrentProfileId();
  return profileId ? `${baseKey}:${profileId}` : baseKey;
}

/**
 * One-time migration: if pre-multi-profile data exists and no profiles have
 * been created yet, create a default profile and copy the legacy keys
 * forward under its namespace. Returns the created profile, or null if
 * there was nothing to migrate.
 */
export function migrateLegacyDataIfNeeded(): Profile | null {
  if (getProfiles().length > 0) return null;

  const hasLegacyData = LEGACY_KEYS.some((key) => {
    try {
      return localStorage.getItem(key) !== null;
    } catch {
      return false;
    }
  });
  if (!hasLegacyData) return null;

  const profile = createProfile('Player 1');
  for (const key of LEGACY_KEYS) {
    try {
      const value = localStorage.getItem(key);
      if (value !== null) {
        localStorage.setItem(`${key}:${profile.id}`, value);
      }
    } catch {
      // Ignore storage errors
    }
  }
  setCurrentProfileId(profile.id);
  return profile;
}

// Run migration as soon as this module loads, before any other module reads
// or writes namespaced storage via namespacedKey().
migrateLegacyDataIfNeeded();
