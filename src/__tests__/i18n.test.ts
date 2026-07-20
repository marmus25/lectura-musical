import { describe, it, expect, beforeEach } from 'vitest';
import { t, getLanguage, setLanguage } from '../core/i18n';
import { translateKeyName, translateLessonDescription } from '../core/musicTranslations';

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    setLanguage('en');
  });

  describe('t()', () => {
    it('should return the English string by default', () => {
      expect(t('app.title')).toBe('Sight Reading');
    });

    it('should return the Spanish string when language is es', () => {
      setLanguage('es');
      expect(t('app.title')).toBe('Lectura Musical');
    });

    it('should interpolate params', () => {
      setLanguage('en');
      expect(t('controls.moreToAdvance', { n: 3 })).toBe('3 more to advance');
      setLanguage('es');
      expect(t('controls.moreToAdvance', { n: 3 })).toBe('Faltan 3 para avanzar');
    });

    it('should fall back to the key itself for an unknown key', () => {
      expect(t('does.not.exist')).toBe('does.not.exist');
    });
  });

  describe('setLanguage / getLanguage', () => {
    it('should persist the selected language', () => {
      setLanguage('es');
      expect(getLanguage()).toBe('es');
      expect(localStorage.getItem('sightreading-language')).toBe('es');
    });
  });

  describe('translateKeyName', () => {
    it('should return the English name when language is en', () => {
      setLanguage('en');
      expect(translateKeyName('G major')).toBe('G major');
    });

    it('should translate known key names to Spanish', () => {
      setLanguage('es');
      expect(translateKeyName('G major')).toBe('Sol mayor');
      expect(translateKeyName('F minor')).toBe('Fa menor');
    });

    it('should fall back to the original for an unknown key name', () => {
      setLanguage('es');
      expect(translateKeyName('Z major')).toBe('Z major');
    });
  });

  describe('translateLessonDescription', () => {
    it('should return the English description when language is en', () => {
      setLanguage('en');
      expect(translateLessonDescription('Syncopated patterns (RH)')).toBe('Syncopated patterns (RH)');
    });

    it('should translate an exact C-major description match', () => {
      setLanguage('es');
      expect(translateLessonDescription('Syncopated patterns (RH)')).toBe('Patrones sincopados (MD)');
    });

    it('should translate the "{key} — {fragment}" pattern used for levels 11+', () => {
      setLanguage('es');
      expect(translateLessonDescription('G major — both hands')).toBe('Sol mayor — ambas manos');
      expect(translateLessonDescription('A minor — landmark notes (RH)')).toBe('La menor — notas de referencia (MD)');
    });

    it('should fall back to the original for an unrecognized description', () => {
      setLanguage('es');
      expect(translateLessonDescription('Some totally new description')).toBe('Some totally new description');
    });
  });
});
