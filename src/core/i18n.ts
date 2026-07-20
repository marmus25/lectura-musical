/**
 * Simple client-side i18n (English / Spanish)
 *
 * A flat string dictionary plus a DOM-attribute-driven apply step, so
 * translating a screen is: tag elements with data-i18n, call applyTranslations().
 * Language is a device/browser preference (not per-profile) and persists
 * across reloads.
 *
 * @module core/i18n
 */

export type Language = 'en' | 'es';

const LANGUAGE_KEY = 'sightreading-language';

const translations: Record<Language, Record<string, string>> = {
  en: {
    'app.title': 'Sight Reading',
    'app.pageTitle': 'Sight Reading Practice',
    'nav.progress': '📊 Progress',
    'nav.switchProfile': 'Switch profile',

    'lookAhead.study': 'Study the music…',
    'notation.ariaLabel': 'Music notation for sight reading practice',

    'celebration.complete': 'Complete!',
    'celebration.completeReview': 'Complete! Use ← to review.',

    'performance.title': 'Performance Complete',
    'performance.accuracySuffix': '% accuracy',
    'performance.detail': '{correct} correct · {wrong} wrong · {missed} missed',
    'performance.continue': 'Continue',

    'profile.title': "Who's practicing?",
    'profile.namePlaceholder': 'New profile name',
    'profile.add': 'Add',
    'profile.default': 'Player',
    'profile.close': 'Close',

    'analytics.title': 'Your Progress',
    'analytics.roundsPracticed': 'rounds practiced',
    'analytics.overallAccuracy': 'overall accuracy',
    'analytics.last7Days': 'last 7 days',
    'analytics.trendTitle': 'Accuracy, last 14 days',
    'analytics.weakestKeys': 'Weakest keys',
    'analytics.weakestLevels': 'Weakest levels',
    'analytics.notEnoughData': 'Not enough data yet — keep practicing!',
    'analytics.noPractice': 'no practice',
    'analytics.round': 'round',
    'analytics.rounds': 'rounds',
    'analytics.overRounds': 'over {count} rounds',
    'analytics.miss': 'miss',
    'analytics.misses': 'misses',

    'practice.learning': 'Learning',
    'practice.connecting': 'Connecting',
    'practice.consolidating': 'Consolidating',
    'practice.measure': 'Measure {n}',
    'practice.measures': 'Measures {a}-{b}',
    'practice.step': 'Step {n} of {total}',

    'controls.tempo': 'Tempo',
    'controls.bpm': 'BPM',
    'controls.level': 'Level {level}',
    'controls.moreToAdvance': '{n} more to advance',
    'controls.readyTempo': 'Ready to increase tempo!',
    'controls.atTempo': '{n} at tempo',

    'options.title': 'Options',
    'options.playback': 'Playback',
    'options.masterVolume': 'Master Volume',
    'options.silentMode': 'Silent Mode',
    'options.silentModeHint': "(metronome only, don't play the melody)",
    'options.metronome': 'Metronome',
    'options.metronomeVolume': 'Metronome Volume',
    'options.lookAhead': 'Look Before You Play (seconds)',
    'options.jumpToLevel': 'Jump to Level',
    'options.practiceKey': 'Practice Key',
    'options.useLevelDefault': 'Use level default',
    'options.practiceFigures': 'Rhythm Figures',
    'options.practiceFiguresHint': 'Pre-checked to match the current level. Check/uncheck to practice specific figures.',
    'options.useRecommended': 'Use recommended',
    'figure.whole': 'Whole note',
    'figure.dottedHalf': 'Dotted half note',
    'figure.half': 'Half note',
    'figure.quarter': 'Quarter note',
    'figure.dottedEighth': 'Dotted eighth note',
    'figure.eighth': 'Eighth note',
    'figure.sixteenth': 'Sixteenth note',
    'options.learningAids': 'Learning Aids',
    'options.showFingering': 'Show Fingering',
    'options.performanceMode': 'Performance Mode',
    'options.performanceModeHint': 'Play straight through, no auto-repeat on mistakes',
    'options.practiceSongs': 'Practice Songs',
    'options.chooseSong': 'Choose a song...',
    'options.orUploadFile': 'Or upload file',
    'options.returnToLevels': 'Return to Levels',
    'options.midiInput': 'MIDI Input',
    'options.noMidiDevice': 'No MIDI Device',
    'options.refreshMidi': 'Refresh MIDI devices',
    'options.viewOnGithub': 'View on GitHub',
    'options.language': 'Language',

    'song.beginner': 'Beginner',
    'song.easy': 'Easy',
    'song.intermediate': 'Intermediate',

    'alert.noMeasures': 'No measures found in the uploaded file.',
    'alert.parseError': 'Error parsing file. Please ensure it is a valid {fileTypes} file.',
  },
  es: {
    'app.title': 'Lectura Musical',
    'app.pageTitle': 'Práctica de Lectura Musical',
    'nav.progress': '📊 Progreso',
    'nav.switchProfile': 'Cambiar perfil',

    'lookAhead.study': 'Estudia la partitura…',
    'notation.ariaLabel': 'Notación musical para práctica de lectura a primera vista',

    'celebration.complete': '¡Completo!',
    'celebration.completeReview': '¡Completo! Usa ← para repasar.',

    'performance.title': 'Interpretación completa',
    'performance.accuracySuffix': '% de precisión',
    'performance.detail': '{correct} correctas · {wrong} incorrectas · {missed} omitidas',
    'performance.continue': 'Continuar',

    'profile.title': '¿Quién está practicando?',
    'profile.namePlaceholder': 'Nombre del nuevo perfil',
    'profile.add': 'Agregar',
    'profile.default': 'Jugador',
    'profile.close': 'Cerrar',

    'analytics.title': 'Tu Progreso',
    'analytics.roundsPracticed': 'rondas practicadas',
    'analytics.overallAccuracy': 'precisión general',
    'analytics.last7Days': 'últimos 7 días',
    'analytics.trendTitle': 'Precisión, últimos 14 días',
    'analytics.weakestKeys': 'Tonalidades más débiles',
    'analytics.weakestLevels': 'Niveles más débiles',
    'analytics.notEnoughData': 'Aún no hay suficientes datos — ¡sigue practicando!',
    'analytics.noPractice': 'sin práctica',
    'analytics.round': 'ronda',
    'analytics.rounds': 'rondas',
    'analytics.overRounds': 'en {count} rondas',
    'analytics.miss': 'error',
    'analytics.misses': 'errores',

    'practice.learning': 'Aprendiendo',
    'practice.connecting': 'Conectando',
    'practice.consolidating': 'Consolidando',
    'practice.measure': 'Compás {n}',
    'practice.measures': 'Compases {a}-{b}',
    'practice.step': 'Paso {n} de {total}',

    'controls.tempo': 'Tempo',
    'controls.bpm': 'BPM',
    'controls.level': 'Nivel {level}',
    'controls.moreToAdvance': 'Faltan {n} para avanzar',
    'controls.readyTempo': '¡Listo para subir el tempo!',
    'controls.atTempo': '{n} en este tempo',

    'options.title': 'Opciones',
    'options.playback': 'Reproducción',
    'options.masterVolume': 'Volumen General',
    'options.silentMode': 'Modo Silencioso',
    'options.silentModeHint': '(solo metrónomo, no reproduce la melodía)',
    'options.metronome': 'Metrónomo',
    'options.metronomeVolume': 'Volumen del Metrónomo',
    'options.lookAhead': 'Mirar Antes de Tocar (segundos)',
    'options.jumpToLevel': 'Saltar a Nivel',
    'options.practiceKey': 'Tonalidad de Práctica',
    'options.useLevelDefault': 'Usar tonalidad del nivel',
    'options.practiceFigures': 'Figuras Rítmicas',
    'options.practiceFiguresHint': 'Se precargan según el nivel actual. Tildá/destildá para practicar figuras específicas.',
    'options.useRecommended': 'Usar recomendado',
    'figure.whole': 'Redonda',
    'figure.dottedHalf': 'Blanca con puntillo',
    'figure.half': 'Blanca',
    'figure.quarter': 'Negra',
    'figure.dottedEighth': 'Corchea con puntillo',
    'figure.eighth': 'Corchea',
    'figure.sixteenth': 'Semicorchea',
    'options.learningAids': 'Ayudas de Aprendizaje',
    'options.showFingering': 'Mostrar Digitación',
    'options.performanceMode': 'Modo Interpretación',
    'options.performanceModeHint': 'Toca de corrido, sin repetir automáticamente los errores',
    'options.practiceSongs': 'Canciones de Práctica',
    'options.chooseSong': 'Elige una canción...',
    'options.orUploadFile': 'O sube un archivo',
    'options.returnToLevels': 'Volver a los Niveles',
    'options.midiInput': 'Entrada MIDI',
    'options.noMidiDevice': 'Sin dispositivo MIDI',
    'options.refreshMidi': 'Actualizar dispositivos MIDI',
    'options.viewOnGithub': 'Ver en GitHub',
    'options.language': 'Idioma',

    'song.beginner': 'Principiante',
    'song.easy': 'Fácil',
    'song.intermediate': 'Intermedio',

    'alert.noMeasures': 'No se encontraron compases en el archivo subido.',
    'alert.parseError': 'Error al leer el archivo. Verifica que sea un archivo {fileTypes} válido.',
  },
};

let currentLanguage: Language = loadLanguage();

function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'es';
}

export function getLanguage(): Language {
  return currentLanguage;
}

export function setLanguage(lang: Language): void {
  currentLanguage = lang;
  try {
    localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Translate a key, optionally interpolating {placeholder} params.
 * Falls back to the key itself if missing, so a typo is visible not silent.
 */
export function t(key: string, params?: Record<string, string | number>): string {
  const dict = translations[currentLanguage];
  let text = dict[key] ?? translations.en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}

/**
 * Apply translations to every element in `root` (default: whole document)
 * tagged with data-i18n (textContent), data-i18n-aria-label (aria-label),
 * or data-i18n-placeholder (placeholder).
 */
export function applyTranslations(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  root.querySelectorAll<HTMLElement>('[data-i18n-aria-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (key) el.setAttribute('aria-label', t(key));
  });

  root.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  root.querySelectorAll<HTMLElement>('[data-i18n-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-label');
    if (key) el.setAttribute('label', t(key));
  });

  document.documentElement.lang = currentLanguage;
  document.title = t('app.pageTitle');
}
