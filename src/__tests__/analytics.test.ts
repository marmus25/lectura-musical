import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import {
  recordRound,
  getHistory,
  getDailyAccuracyTrend,
  getWeakestKeys,
  getWeakestLevels,
  getOverallStats,
} from '../core/analytics';

const baseRound = {
  level: 5,
  subLevel: 0,
  keyName: 'C major',
  lessonDescription: 'Quarter notes — stepwise (RH)',
  accuracy: 90,
  wrongCount: 1,
};

describe('analytics', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('recordRound / getHistory', () => {
    it('should start with empty history', () => {
      expect(getHistory()).toEqual([]);
    });

    it('should record a round with a timestamp', () => {
      recordRound(baseRound);
      const history = getHistory();
      expect(history).toHaveLength(1);
      expect(history[0].accuracy).toBe(90);
      expect(history[0].timestamp).toBeGreaterThan(0);
    });

    it('should cap history at 500 rounds, keeping the most recent', () => {
      for (let i = 0; i < 510; i++) {
        recordRound({ ...baseRound, accuracy: i });
      }
      const history = getHistory();
      expect(history).toHaveLength(500);
      // The oldest 10 (accuracy 0-9) should have been dropped
      expect(history[0].accuracy).toBe(10);
      expect(history[history.length - 1].accuracy).toBe(509);
    });
  });

  describe('getOverallStats', () => {
    it('should report nulls with no history', () => {
      const stats = getOverallStats();
      expect(stats.totalRounds).toBe(0);
      expect(stats.overallAccuracy).toBeNull();
      expect(stats.last7DaysAccuracy).toBeNull();
    });

    it('should average accuracy across all rounds', () => {
      recordRound({ ...baseRound, accuracy: 80 });
      recordRound({ ...baseRound, accuracy: 100 });
      const stats = getOverallStats();
      expect(stats.totalRounds).toBe(2);
      expect(stats.overallAccuracy).toBe(90);
      expect(stats.last7DaysAccuracy).toBe(90);
    });

    it('should exclude rounds older than 7 days from the recent average', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2026-01-01T12:00:00'));
      recordRound({ ...baseRound, accuracy: 50 });

      vi.setSystemTime(new Date('2026-01-10T12:00:00'));
      recordRound({ ...baseRound, accuracy: 100 });

      const stats = getOverallStats();
      expect(stats.overallAccuracy).toBe(75); // both rounds
      expect(stats.last7DaysAccuracy).toBe(100); // only the recent one
    });
  });

  describe('getDailyAccuracyTrend', () => {
    it('should return the requested number of days, including empty ones', () => {
      const trend = getDailyAccuracyTrend(14);
      expect(trend).toHaveLength(14);
      expect(trend.every((d) => d.count === 0 && d.accuracy === 0)).toBe(true);
    });

    it("should bucket today's rounds into today's entry", () => {
      recordRound({ ...baseRound, accuracy: 60 });
      recordRound({ ...baseRound, accuracy: 80 });

      const trend = getDailyAccuracyTrend(14);
      const today = trend[trend.length - 1];
      expect(today.count).toBe(2);
      expect(today.accuracy).toBe(70);
    });
  });

  describe('getWeakestKeys', () => {
    it('should return nothing below the minimum sample count', () => {
      recordRound({ ...baseRound, keyName: 'F minor', accuracy: 40 });
      recordRound({ ...baseRound, keyName: 'F minor', accuracy: 40 });
      // Only 2 samples, default minSamples is 3
      expect(getWeakestKeys()).toEqual([]);
    });

    it('should rank keys ascending by average accuracy once minSamples is met', () => {
      for (let i = 0; i < 3; i++) recordRound({ ...baseRound, keyName: 'F minor', accuracy: 40 });
      for (let i = 0; i < 3; i++) recordRound({ ...baseRound, keyName: 'C major', accuracy: 95 });

      const weakest = getWeakestKeys();
      expect(weakest[0].label).toBe('F minor');
      expect(weakest[0].avgAccuracy).toBe(40);
      expect(weakest[1].label).toBe('C major');
    });
  });

  describe('getWeakestLevels', () => {
    it('should group by level + sub-level letter and include the lesson description', () => {
      for (let i = 0; i < 3; i++) {
        recordRound({ ...baseRound, level: 9, subLevel: 2, lessonDescription: 'Syncopated patterns (RH)', accuracy: 55 });
      }
      const weakest = getWeakestLevels();
      expect(weakest).toHaveLength(1);
      expect(weakest[0].label).toBe('9c — Syncopated patterns (RH)');
      expect(weakest[0].avgAccuracy).toBe(55);
    });
  });
});
