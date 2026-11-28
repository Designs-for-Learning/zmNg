import { describe, it, expect, afterAll } from 'vitest';
import i18n from '../i18n';
import en from '../locales/en/translation.json';
import de from '../locales/de/translation.json';

describe('i18n setup', () => {
  afterAll(async () => {
    await i18n.changeLanguage('en');
  });

  it('loads the bundled translations for each language', async () => {
    await i18n.changeLanguage('de');
    expect(i18n.t('setup.subtitle')).toBe(de.setup.subtitle);
    await i18n.changeLanguage('en');
    expect(i18n.t('setup.subtitle')).toBe(en.setup.subtitle);
  });

  it('falls back to English for an unsupported language', async () => {
    await i18n.changeLanguage('xx');
    expect(i18n.t('setup.subtitle')).toBe(en.setup.subtitle);
  });

  // The password field placeholder is intentionally blank; i18next 27
  // changed the default so blank values fall back to the key.
  it('returns an empty translation as empty, not the key', async () => {
    await i18n.changeLanguage('en');
    expect(i18n.t('setup.password_placeholder')).toBe('');
  });
});
