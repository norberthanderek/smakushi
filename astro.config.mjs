// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * @typedef {'normal' | 'italic' | 'oblique'} FontStyle
 * @typedef {{ src: [string], weight: string, style: FontStyle, unicodeRange: [string, ...string[]] }} FontVariant
 */

/**
 * @param {string} face
 * @param {RegExp} pattern
 */
function cssValue(face, pattern) {
  const value = face.match(pattern)?.[1];
  if (!value) throw new Error(`fontsource @font-face without ${pattern}`);
  return value;
}

/**
 * Latin and Latin Extended faces (Polish needs both),
 * read from a fontsource stylesheet so the ranges come from the package.
 * @param {string} pkg
 * @param {string} stylesheet
 * @returns {[FontVariant, ...FontVariant[]]}
 */
function fontsourceVariants(pkg, stylesheet) {
  const css = readFileSync(`./node_modules/${pkg}/${stylesheet}`, 'utf8');
  const variants = css.split('@font-face').flatMap(/** @returns {FontVariant[]} */ (face) => {
    const file = face.match(/url\(\.\/files\/(\S+-latin(?:-ext)?-\S+\.woff2)\)/)?.[1];
    if (!file) return [];
    return [{
      src: [`./node_modules/${pkg}/files/${file}`],
      weight: cssValue(face, /font-weight: ([^;]+);/),
      style: /** @type {FontStyle} */ (cssValue(face, /font-style: (\w+);/)),
      unicodeRange: /** @type {[string, ...string[]]} */ (cssValue(face, /unicode-range: ([^;]+);/).split(', ')),
    }];
  });
  const [first, ...rest] = variants;
  if (!first) throw new Error(`No Latin faces in ${pkg}/${stylesheet}`);
  return [first, ...rest];
}

// https://astro.build/config
export default defineConfig({
  site: 'https://smakushi.pl',
  base: '/',
  trailingSlash: 'never',
  // Astro 7 defaults to 'jsx', which drops the space between inline elements.
  compressHTML: true,
  build: {
    format: 'file'
  },
  integrations: [sitemap()],
  // Weight-only fontsource files, half the size of what the
  // fontsource provider would download. `block` keeps text hidden
  // until the real font arrives (at most 3 s) instead of flashing.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      display: 'block',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: { variants: fontsourceVariants('@fontsource-variable/inter', 'wght.css') },
    },
    {
      provider: fontProviders.local(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      display: 'block',
      fallbacks: ['ui-serif', 'Georgia', 'serif'],
      options: {
        variants: [
          ...fontsourceVariants('@fontsource-variable/source-serif-4', 'wght.css'),
          ...fontsourceVariants('@fontsource-variable/source-serif-4', 'wght-italic.css'),
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    // Tailwind 4's browser baseline. Without it Vite 8 targets esnext and drops
    // prefixes such as -webkit-backdrop-filter that older Safari still needs.
    build: {
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
