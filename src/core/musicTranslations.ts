/**
 * Spanish translations for the procedurally-composed strings that come out
 * of musicGenerator.ts (lesson descriptions, key names). These are separate
 * from the general UI dictionary in i18n.ts because they're translating the
 * *output* of another module rather than static screen text.
 *
 * @module core/musicTranslations
 */

import { getLanguage } from './i18n';

const KEY_NAME_ES: Record<string, string> = {
  'C major': 'Do mayor',
  'G major': 'Sol mayor',
  'F major': 'Fa mayor',
  'D major': 'Re mayor',
  'Bb major': 'Sib mayor',
  'A major': 'La mayor',
  'Eb major': 'Mib mayor',
  'E major': 'Mi mayor',
  'Ab major': 'Lab mayor',
  'B major': 'Si mayor',
  'Db major': 'Reb mayor',
  'A minor': 'La menor',
  'E minor': 'Mi menor',
  'D minor': 'Re menor',
  'B minor': 'Si menor',
  'G minor': 'Sol menor',
  'F# minor': 'Fa# menor',
  'C minor': 'Do menor',
  'C# minor': 'Do# menor',
  'F minor': 'Fa menor',
};

// The 40 C-major-foundation lesson descriptions (levels 1-10)
const LESSON_DESCRIPTION_ES: Record<string, string> = {
  'Middle C — landmark note (RH)': 'Do central — nota de referencia (MD)',
  'Treble G — second landmark (RH)': 'Sol — segunda nota de referencia (MD)',
  'D and F — step from the landmarks (RH)': 'Re y Fa — un paso desde las notas de referencia (MD)',
  'E — filling the gap, full 5-note position (RH)': 'Mi — se completa la posición de 5 notas (MD)',
  'Middle C — landmark note (LH)': 'Do central — nota de referencia (MI)',
  'G — second landmark (LH)': 'Sol — segunda nota de referencia (MI)',
  'D and F — step from the landmarks (LH)': 'Re y Fa — un paso desde las notas de referencia (MI)',
  'E — filling the gap, full 5-note position (LH)': 'Mi — se completa la posición de 5 notas (MI)',
  'Both hands — simple coordination': 'Ambas manos — coordinación simple',
  'Both hands — triad patterns': 'Ambas manos — patrones de tríadas',
  'Both hands — stepwise, full 5-note range': 'Ambas manos — por grados conjuntos, rango completo de 5 notas',
  'Both hands — full patterns, first chords': 'Ambas manos — patrones completos, primeros acordes',
  'Half notes (RH)': 'Blancas (MD)',
  'Half notes (LH)': 'Blancas (MI)',
  'Whole and half notes (RH)': 'Redondas y blancas (MD)',
  'Whole and half notes — both hands': 'Redondas y blancas — ambas manos',
  'Quarter notes — stepwise (RH)': 'Negras por grados conjuntos (MD)',
  'Quarter notes — stepwise (LH)': 'Negras por grados conjuntos (MI)',
  'Quarter and half notes (RH)': 'Negras y blancas (MD)',
  'Quarter notes — both hands': 'Negras — ambas manos',
  'Quarter rests (RH)': 'Silencios de negra (MD)',
  'Quarter rests (LH)': 'Silencios de negra (MI)',
  '3/4 time signature (RH)': 'Compás de 3/4 (MD)',
  '3/4 time — both hands': 'Compás de 3/4 — ambas manos',
  'Dotted half notes (RH)': 'Blancas con puntillo (MD)',
  'Dotted half notes (LH)': 'Blancas con puntillo (MI)',
  'Wider intervals — 6ths (RH)': 'Intervalos más amplios — 6as (MD)',
  'Full range — both hands': 'Rango completo — ambas manos',
  'Eighth notes — stepwise (RH)': 'Corcheas por grados conjuntos (MD)',
  'Eighth notes — stepwise (LH)': 'Corcheas por grados conjuntos (MI)',
  'Eighth and quarter notes (RH)': 'Corcheas y negras (MD)',
  'Eighth notes — both hands': 'Corcheas — ambas manos',
  'Dotted eighth rhythms (RH)': 'Ritmos de corchea con puntillo (MD)',
  'Dotted eighth rhythms (LH)': 'Ritmos de corchea con puntillo (MI)',
  'Syncopated patterns (RH)': 'Patrones sincopados (MD)',
  'Dotted eighths — both hands': 'Corcheas con puntillo — ambas manos',
  'Sixteenth notes — stepwise (RH)': 'Semicorcheas por grados conjuntos (MD)',
  'Sixteenth notes — stepwise (LH)': 'Semicorcheas por grados conjuntos (MI)',
  'Mixed rhythms (RH)': 'Ritmos mixtos (MD)',
  'Sixteenth notes — both hands': 'Semicorcheas — ambas manos',
};

// The 4 reusable fragments used in the "{key} — {fragment}" template for
// levels 11+ (see getLessonDescription in musicGenerator.ts)
const FRAGMENT_ES: Record<string, string> = {
  'landmark notes (RH)': 'notas de referencia (MD)',
  'landmark notes (LH)': 'notas de referencia (MI)',
  'quarter notes (RH)': 'negras (MD)',
  'both hands': 'ambas manos',
};

export function translateKeyName(keyName: string): string {
  if (getLanguage() !== 'es') return keyName;
  return KEY_NAME_ES[keyName] || keyName;
}

export function translateLessonDescription(description: string): string {
  if (getLanguage() !== 'es') return description;

  const exact = LESSON_DESCRIPTION_ES[description];
  if (exact) return exact;

  // "{key} — {fragment}" pattern used for levels 11+
  const separator = ' — ';
  const sepIndex = description.lastIndexOf(separator);
  if (sepIndex !== -1) {
    const keyPart = description.slice(0, sepIndex);
    const fragmentPart = description.slice(sepIndex + separator.length);
    const translatedKey = KEY_NAME_ES[keyPart];
    const translatedFragment = FRAGMENT_ES[fragmentPart];
    if (translatedKey || translatedFragment) {
      return `${translatedKey || keyPart}${separator}${translatedFragment || fragmentPart}`;
    }
  }

  return description;
}
