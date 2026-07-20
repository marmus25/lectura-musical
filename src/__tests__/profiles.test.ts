import { describe, it, expect, beforeEach } from 'vitest';
import {
  getProfiles,
  getProfileById,
  getCurrentProfileId,
  setCurrentProfileId,
  createProfile,
  deleteProfile,
  namespacedKey,
  migrateLegacyDataIfNeeded,
} from '../core/profiles';

describe('profiles', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('createProfile / getProfiles', () => {
    it('should start with no profiles', () => {
      expect(getProfiles()).toEqual([]);
    });

    it('should create a profile with a trimmed name', () => {
      const profile = createProfile('  Alice  ');
      expect(profile.name).toBe('Alice');
      expect(profile.id).toBeTruthy();
      expect(getProfiles()).toHaveLength(1);
    });

    it('should default to "Player" for an empty name', () => {
      const profile = createProfile('   ');
      expect(profile.name).toBe('Player');
    });

    it('should support multiple profiles', () => {
      createProfile('Alice');
      createProfile('Bob');
      const profiles = getProfiles();
      expect(profiles).toHaveLength(2);
      expect(profiles.map((p) => p.name)).toEqual(['Alice', 'Bob']);
    });

    it('should find a profile by id', () => {
      const profile = createProfile('Alice');
      expect(getProfileById(profile.id)?.name).toBe('Alice');
      expect(getProfileById('nonexistent')).toBeUndefined();
    });
  });

  describe('current profile selection', () => {
    it('should have no current profile initially', () => {
      expect(getCurrentProfileId()).toBeNull();
    });

    it('should persist the selected current profile', () => {
      const profile = createProfile('Alice');
      setCurrentProfileId(profile.id);
      expect(getCurrentProfileId()).toBe(profile.id);
    });
  });

  describe('deleteProfile', () => {
    it('should remove the profile from the list', () => {
      const alice = createProfile('Alice');
      createProfile('Bob');
      deleteProfile(alice.id);
      expect(getProfiles().map((p) => p.name)).toEqual(['Bob']);
    });

    it('should clear the current profile if it was the one deleted', () => {
      const alice = createProfile('Alice');
      setCurrentProfileId(alice.id);
      deleteProfile(alice.id);
      expect(getCurrentProfileId()).toBeNull();
    });

    it('should clean up namespaced data for the deleted profile', () => {
      const alice = createProfile('Alice');
      localStorage.setItem(`sightreading-progress:${alice.id}`, '{"level":5}');
      deleteProfile(alice.id);
      expect(localStorage.getItem(`sightreading-progress:${alice.id}`)).toBeNull();
    });
  });

  describe('namespacedKey', () => {
    it('should namespace a key to the current profile', () => {
      const profile = createProfile('Alice');
      setCurrentProfileId(profile.id);
      expect(namespacedKey('sightreading-progress')).toBe(`sightreading-progress:${profile.id}`);
    });

    it('should fall back to the plain key when no profile is selected', () => {
      expect(namespacedKey('sightreading-progress')).toBe('sightreading-progress');
    });

    it('should isolate data between two profiles', () => {
      const alice = createProfile('Alice');
      const bob = createProfile('Bob');

      setCurrentProfileId(alice.id);
      localStorage.setItem(namespacedKey('sightreading-progress'), 'alice-data');

      setCurrentProfileId(bob.id);
      localStorage.setItem(namespacedKey('sightreading-progress'), 'bob-data');

      setCurrentProfileId(alice.id);
      expect(localStorage.getItem(namespacedKey('sightreading-progress'))).toBe('alice-data');

      setCurrentProfileId(bob.id);
      expect(localStorage.getItem(namespacedKey('sightreading-progress'))).toBe('bob-data');
    });
  });

  describe('migrateLegacyDataIfNeeded', () => {
    it('should do nothing when there is no legacy data', () => {
      expect(migrateLegacyDataIfNeeded()).toBeNull();
      expect(getProfiles()).toEqual([]);
    });

    it('should do nothing if a profile already exists', () => {
      createProfile('Alice');
      localStorage.setItem('sightreading-progress', '{"level":3}');
      expect(migrateLegacyDataIfNeeded()).toBeNull();
      expect(getProfiles()).toHaveLength(1);
    });

    it('should create a default profile and copy legacy data forward', () => {
      localStorage.setItem('sightreading-progress', '{"level":7}');
      localStorage.setItem('practiceState', '{"stepIndex":2}');

      const profile = migrateLegacyDataIfNeeded();

      expect(profile).not.toBeNull();
      expect(getCurrentProfileId()).toBe(profile!.id);
      expect(localStorage.getItem(`sightreading-progress:${profile!.id}`)).toBe('{"level":7}');
      expect(localStorage.getItem(`practiceState:${profile!.id}`)).toBe('{"stepIndex":2}');
      // Original legacy keys are left untouched, not deleted
      expect(localStorage.getItem('sightreading-progress')).toBe('{"level":7}');
    });
  });
});
