import fs from 'fs';

const path = 'src/index.css';
let css = fs.readFileSync(path, 'utf8');

css = css.replace(
  /@import url\('https:\/\/fonts\.googleapis\.com\/css2\?family=[^']+'\);/,
  "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');"
);

css = css.replaceAll('"Fraunces", Georgia, serif', 'var(--font-display)');
css = css.replaceAll('"Inter", -apple-system, BlinkMacSystemFont, sans-serif', 'var(--font-body)');
css = css.replaceAll('"Inter", sans-serif', 'var(--font-body)');

const colorMap = [
  ['rgba(31, 191, 166, 0.1)', 'var(--accent-bg)'],
  ['rgba(31, 191, 166, 0.08)', 'var(--accent-bg)'],
  ['rgba(31, 191, 166, 0.14)', 'var(--accent-bg)'],
  ['rgba(31, 191, 166, 0.15)', 'var(--accent-bg)'],
  ['rgba(31, 191, 166, 0.2)', 'var(--accent-glow)'],
  ['rgba(31, 191, 166, 0.3)', 'var(--accent-glow)'],
  ['rgba(55, 165, 164, 0.02)', 'rgba(12, 21, 36, 0.02)'],
  ['rgba(55, 165, 164, 0.1)', 'var(--accent-bg)'],
  ['rgba(55, 165, 164, 0.12)', 'var(--accent-bg)'],
  ['rgba(55, 165, 164, 0.15)', 'var(--accent-bg)'],
  ['rgba(55, 165, 164, 0.2)', 'var(--accent-glow)'],
  ['rgba(55, 165, 164, 0.3)', 'var(--accent-glow)'],
  ['rgba(55, 165, 164, 0.4)', 'var(--accent-glow)'],
  ['rgba(84, 205, 154, 0.1)', 'var(--accent-bg)'],
  ['rgba(84, 205, 154, 0.15)', 'var(--accent-bg)'],
  ['#1FBFA6', 'var(--accent)'],
  ['#0E7C6B', 'var(--accent-hover)'],
  ['#F7F8FA', 'var(--bg)'],
  ['#f5f7fa', 'var(--bg-alt)'],
  ['%2337a5a4', '%23B8935A'],
];

for (const [from, to] of colorMap) {
  css = css.replaceAll(from, to);
}

const newRoot = `:root {
    /* ── IPA Redesign: Premium Corporate System ── */
    --primary: #0C1524;
    --secondary: #1B2D45;
    --accent: #B8935A;
    --accent-hover: #967648;
    --accent-light: rgba(184, 147, 90, 0.14);
    --accent-bg: rgba(184, 147, 90, 0.1);
    --accent-glow: rgba(184, 147, 90, 0.22);

    --teal: var(--accent);
    --teal-h: var(--accent-hover);
    --green: var(--accent);
    --gold: var(--accent);
    --navy: var(--primary);

    --bg: #F9F7F4;
    --bg-alt: #F0EDE8;
    --card: #FFFFFF;
    --card-h: #FDFCFB;
    --light: var(--primary);
    --muted: #4D5969;
    --subtle: #7A8494;
    --text: var(--primary);
    --border: #E2DDD5;
    --border-strong: #C9C2B8;

    --shadow: 0 4px 20px rgba(12, 21, 36, 0.06);
    --shadow-lg: 0 12px 40px rgba(12, 21, 36, 0.1);

    --font-display: "Cormorant Garamond", Georgia, serif;
    --font-body: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;

    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 20px;
    --radius-xl: 28px;

    --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
    --ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
    --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
    --duration-fast: 180ms;
    --duration-normal: 280ms;
    --duration-slow: 380ms;
    --duration-reveal: 700ms;
    --move-sm: 8px;
    --move-md: 12px;
    --move-lg: 16px;
}`;

css = css.replace(/:root \{[\s\S]*?\}/, newRoot);

fs.writeFileSync(path, css);
console.log('index.css transformed successfully');
