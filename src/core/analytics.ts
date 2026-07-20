/**
 * Learning Analytics
 *
 * Records per-round accuracy over time so progress can be measured by more
 * than just the current level number: an accuracy trend, and which keys/
 * levels are actually weak spots, not just a guess.
 *
 * @module core/analytics
 */

import { namespacedKey } from './profiles';

export interface RoundRecord {
  timestamp: number;
  level: number;
  subLevel: number;
  keyName: string;
  lessonDescription: string;
  accuracy: number; // 0-100
  wrongCount: number;
}

const HISTORY_KEY = 'sightreading-history';
const MAX_HISTORY = 500;

function getHistoryKey(): string {
  return namespacedKey(HISTORY_KEY);
}

export function getHistory(): RoundRecord[] {
  try {
    const raw = localStorage.getItem(getHistoryKey());
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(history: RoundRecord[]): void {
  try {
    localStorage.setItem(getHistoryKey(), JSON.stringify(history));
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
}

/**
 * Record the result of a completed round. Keeps only the most recent
 * MAX_HISTORY rounds so storage doesn't grow unbounded.
 */
export function recordRound(record: Omit<RoundRecord, 'timestamp'>): void {
  const history = getHistory();
  history.push({ ...record, timestamp: Date.now() });
  if (history.length > MAX_HISTORY) {
    history.splice(0, history.length - MAX_HISTORY);
  }
  saveHistory(history);
}

function toLocalDateString(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface DailyAccuracy {
  date: string; // YYYY-MM-DD
  accuracy: number; // 0 if no rounds that day
  count: number;
}

/**
 * Average accuracy per day for the last `days` days, including days with
 * zero rounds (so a chart has a fixed, gap-aware x-axis).
 */
export function getDailyAccuracyTrend(days: number = 14): DailyAccuracy[] {
  const history = getHistory();
  const buckets = new Map<string, { sum: number; count: number }>();

  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    buckets.set(toLocalDateString(d.getTime()), { sum: 0, count: 0 });
  }

  for (const record of history) {
    const date = toLocalDateString(record.timestamp);
    const bucket = buckets.get(date);
    if (bucket) {
      bucket.sum += record.accuracy;
      bucket.count += 1;
    }
  }

  return Array.from(buckets.entries()).map(([date, { sum, count }]) => ({
    date,
    accuracy: count > 0 ? Math.round(sum / count) : 0,
    count,
  }));
}

export interface GroupStats {
  label: string;
  avgAccuracy: number;
  count: number;
}

/**
 * Keys/levels are only reported once there are at least `minSamples`
 * rounds - otherwise a single unlucky round would look like a weakness.
 */
const DEFAULT_MIN_SAMPLES = 3;
const DEFAULT_TOP_N = 5;

export function getWeakestKeys(
  minSamples: number = DEFAULT_MIN_SAMPLES,
  topN: number = DEFAULT_TOP_N
): GroupStats[] {
  const groups = new Map<string, { sum: number; count: number }>();

  for (const record of getHistory()) {
    const g = groups.get(record.keyName) || { sum: 0, count: 0 };
    g.sum += record.accuracy;
    g.count += 1;
    groups.set(record.keyName, g);
  }

  return Array.from(groups.entries())
    .map(([label, { sum, count }]) => ({ label, avgAccuracy: Math.round(sum / count), count }))
    .filter((g) => g.count >= minSamples)
    .sort((a, b) => a.avgAccuracy - b.avgAccuracy)
    .slice(0, topN);
}

export function getWeakestLevels(
  minSamples: number = DEFAULT_MIN_SAMPLES,
  topN: number = DEFAULT_TOP_N
): GroupStats[] {
  const subLevelLetters = ['a', 'b', 'c', 'd'];
  const groups = new Map<string, { sum: number; count: number; description: string }>();

  for (const record of getHistory()) {
    const key = `${record.level}${subLevelLetters[record.subLevel] || 'a'}`;
    const g = groups.get(key) || { sum: 0, count: 0, description: record.lessonDescription };
    g.sum += record.accuracy;
    g.count += 1;
    groups.set(key, g);
  }

  return Array.from(groups.entries())
    .map(([label, { sum, count, description }]) => ({
      label: `${label} — ${description}`,
      avgAccuracy: Math.round(sum / count),
      count,
    }))
    .filter((g) => g.count >= minSamples)
    .sort((a, b) => a.avgAccuracy - b.avgAccuracy)
    .slice(0, topN);
}

export interface OverallStats {
  totalRounds: number;
  overallAccuracy: number | null;
  last7DaysAccuracy: number | null;
}

export function getOverallStats(): OverallStats {
  const history = getHistory();
  if (history.length === 0) {
    return { totalRounds: 0, overallAccuracy: null, last7DaysAccuracy: null };
  }

  const overallAccuracy = Math.round(
    history.reduce((sum, r) => sum + r.accuracy, 0) / history.length
  );

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recent = history.filter((r) => r.timestamp >= sevenDaysAgo);
  const last7DaysAccuracy =
    recent.length > 0
      ? Math.round(recent.reduce((sum, r) => sum + r.accuracy, 0) / recent.length)
      : null;

  return { totalRounds: history.length, overallAccuracy, last7DaysAccuracy };
}
