import { globSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// Arabic is planned, so the layout has to flip: margin-inline-start, not
// margin-left. Biome checks neither the CSS nor the .astro files.
const PHYSICAL =
  /(?<![\w-])(?:(?:[a-z]+-)*(?:left|right)(?:-[a-z]+)*\s*:|(?:text-align|float|clear)\s*:\s*(?:left|right)\b)[^;}]*/g;

const styles = (file: string) => {
  const source = readFileSync(file, 'utf8');
  const css = file.endsWith('.css')
    ? source
    : [...source.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map((block) => block[1]).join('\n');
  return css.replace(/\/\*.*?\*\//gs, '');
};

it('styles use logical properties, never left or right', () => {
  const files = globSync('src/**/*.{astro,css}');
  expect(files.length).toBeGreaterThan(0);
  const found = files.flatMap((file) =>
    (styles(file).match(PHYSICAL) ?? []).map((declaration) => `${file}: ${declaration}`),
  );
  expect(found).toEqual([]);
});
