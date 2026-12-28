import { globSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { defaultLang, ui } from '~/i18n/ui';
import { locales } from '~/i18n/utils';

/** Files under `dir`, as paths a locale mirror should repeat. */
const files = (dir: string, exclude: string[] = []) =>
  globSync('**/*.*', { cwd: dir, exclude }).sort();

const translations = locales.filter((lang) => lang !== defaultLang);

// A missing string falls back to English and a missing page is a 404. Neither
// fails the build, so nothing else would notice.
describe.each(translations)('the %s mirror', (lang) => {
  it('translates every interface string', () => {
    expect(Object.keys(ui[lang]).sort()).toEqual(Object.keys(ui[defaultLang]).sort());
  });

  it('has every page, place and timeline event', () => {
    const mirrors = translations.map((other) => `${other}/**`);
    expect(files(`src/pages/${lang}`)).toEqual(files('src/pages', [...mirrors, '404.astro']));
    for (const collection of ['places', 'timeline']) {
      expect(files(`src/content/${collection}/${lang}`), collection).toEqual(
        files(`src/content/${collection}/${defaultLang}`),
      );
    }
  });
});
