// Draws the README hero: a bb window with every plugin named where it lives in
// bb. bb's own chrome is drawn in a light line; what the plugins add is drawn
// in ink, so the eye lands on the plugins. Monochrome like the icons, theme-
// aware, with one staggered entrance that respects reduced motion.

const W = 960
const H = 496

// The top-left corner of each plugin's label, in hero coordinates. Kept beside
// the drawing so the two can't drift apart. A label that names a thing the
// plugin draws (a card, a window, a device) sits across that thing's top edge.
export const SPOTS = {
  'iris':              { x: 250, y: 157, label: 'Iris' },
  'linear':            { x: 366, y: 27,  label: 'Linear' },
  'handoff':           { x: 553, y: 27,  label: 'Handoff' },
  'xcode':             { x: 36,  y: 288, label: 'Xcode' },
  'ayu':               { x: 36,  y: 328, label: 'Ayu' },
  'cortado':           { x: 36,  y: 368, label: 'Cortado' },
  'prompts':           { x: 236, y: 340, label: 'Prompts' },
  'pets':              { x: 452, y: 365, label: 'Pets' },
  'prompt-enhancer':   { x: 410, y: 408, label: 'Prompt Enhancer' },
  'floating-notes':    { x: 580, y: 137, label: 'Floating Notes' },
  'floating-terminal': { x: 624, y: 297, label: 'Floating Terminal' },
  'revyl':             { x: 748, y: 77,  label: 'Revyl' }
}

const PALETTE = {
  light: { ink: '#1f2430', line: '#d0d7de', soft: '#eaeef2', surface: '#f6f8fa', muted: '#59636e', paper: '#ffffff', shadow: 0.10 },
  dark:  { ink: '#c9d1d9', line: '#3d444d', soft: '#262c36', surface: '#151b23', muted: '#9198a1', paper: '#0d1117', shadow: 0.45 }
}

const PILL = { h: 30, padLeft: 9, icon: 16, gap: 7, padRight: 13, size: 14 }

/**
 * Estimated width of a label in a semibold system font. An <img> SVG can't
 * measure text, and each OS draws a different font, so the label is given this
 * width with textLength: the pill then fits its text on every platform.
 */
function textWidth (s, size) {
  let em = 0
  for (const ch of s) {
    if (ch === ' ') em += 0.25
    else if ('iljI.\''.includes(ch)) em += 0.27
    else if ('ftr'.includes(ch)) em += 0.36
    else if ('mw'.includes(ch)) em += 0.86
    else if ('MW'.includes(ch)) em += 0.88
    else if (ch >= 'A' && ch <= 'Z') em += 0.68
    else em += 0.58
  }
  return Math.round(em * size)
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Inline an icon as a nested <svg> with its top-left corner at (x, y). */
function mark (svgText, x, y, size) {
  const open = /<svg\b([^>]*)>/i.exec(svgText)
  const viewBox = /viewBox="([^"]+)"/i.exec(open[1])?.[1] ?? '0 0 24 24'
  const keep = (open[1].match(/\s(fill|stroke|stroke-width|stroke-linecap|stroke-linejoin)="[^"]*"/gi) ?? []).join('')
  const body = svgText.slice(open.index + open[0].length, svgText.lastIndexOf('</svg>'))
    .replace(/<!--[\s\S]*?-->/g, '')
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${viewBox}"${keep}>${body}</svg>`
}

/**
 * @param icons    Map of plugin id to its raw icon SVG, in the order the
 *                 labels should appear.
 * @param paint    (svg, color) => the icon recolored in one color.
 * @param theme    'light' or 'dark'.
 * @param featured The plugin whose label is filled instead of outlined.
 */
export function hero (icons, paint, theme, featured) {
  const c = PALETTE[theme]
  const font = `ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`
  const mono = `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

  const pills = []
  let i = 0
  for (const [id, svg] of icons) {
    const s = SPOTS[id]
    if (!s) continue
    const filled = id === featured
    const tw = textWidth(s.label, PILL.size)
    const w = PILL.padLeft + PILL.icon + PILL.gap + tw + PILL.padRight
    const fg = filled ? c.paper : c.ink
    pills.push(`
    <g class="m" style="animation-delay:${(0.3 + i * 0.09).toFixed(2)}s">
      <rect x="${s.x}" y="${s.y}" width="${w}" height="${PILL.h}" rx="${PILL.h / 2}" fill="${filled ? c.ink : c.paper}" stroke="${c.ink}" stroke-width="1.5"/>
      ${mark(paint(svg, fg), s.x + PILL.padLeft, s.y + (PILL.h - PILL.icon) / 2, PILL.icon)}
      <text x="${s.x + PILL.padLeft + PILL.icon + PILL.gap}" y="${s.y + PILL.h / 2 + 5}" font-size="${PILL.size}" font-weight="600" fill="${fg}" textLength="${tw}" lengthAdjust="spacing">${xml(s.label)}</text>
    </g>`)
    i++
  }

  const bar = (x, y, w, fill = c.soft, h = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`
  const thread = (y, w, active = false) =>
    (active ? `<rect x="32" y="${y - 11}" width="168" height="30" rx="8" fill="${c.soft}"/>` : '') +
    `<circle cx="46" cy="${y + 4}" r="3.5" fill="${c.line}"/>` + bar(58, y, w, active ? c.line : c.soft)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${font}" role="img" aria-label="A bb window with each plugin shown where it lives in bb">
  <style>
    .m { animation: in .45s cubic-bezier(.2,.7,.2,1) both; transform-box: fill-box; transform-origin: center; }
    @keyframes in { from { opacity: 0; transform: translateY(5px) } to { opacity: 1; transform: none } }
    @media (prefers-reduced-motion: reduce) { .m { animation: none } }
  </style>
  <defs>
    <clipPath id="window"><rect x="20" y="20" width="920" height="440" rx="16"/></clipPath>
    <filter id="lift" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000" flood-opacity="${c.shadow}"/></filter>
    <filter id="rest" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="${(c.shadow * 0.6).toFixed(2)}"/></filter>
  </defs>

  <!-- window -->
  <rect x="20" y="20" width="920" height="440" rx="16" fill="${c.paper}" filter="url(#rest)"/>
  <g clip-path="url(#window)">
    <!-- sidebar: threads, then what plugins add at its foot -->
    <rect x="20" y="20" width="192" height="440" fill="${c.surface}"/>
    <circle cx="44" cy="44" r="5" fill="${c.line}"/><circle cx="62" cy="44" r="5" fill="${c.line}"/><circle cx="80" cy="44" r="5" fill="${c.line}"/>
    ${thread(84, 112)}${thread(112, 92, true)}${thread(140, 124)}${thread(168, 80)}${thread(196, 104)}${thread(224, 96)}
    <line x1="36" y1="266" x2="196" y2="266" stroke="${c.line}" stroke-width="1.5"/>
    <rect x="38" y="426" width="12" height="12" rx="3.5" fill="${c.line}"/><rect x="60" y="426" width="12" height="12" rx="3.5" fill="${c.line}"/><rect x="82" y="426" width="12" height="12" rx="3.5" fill="${c.line}"/>
    <line x1="212" y1="20" x2="212" y2="460" stroke="${c.line}" stroke-width="1.5"/>

    <!-- thread header -->
    <line x1="212" y1="64" x2="940" y2="64" stroke="${c.line}" stroke-width="1.5"/>
    ${bar(232, 38, 120, c.line)}

    <!-- chat: a message, a reply, then an Iris card -->
    <rect x="484" y="84" width="160" height="32" rx="12" fill="${c.soft}"/>
    ${bar(236, 128, 210)}${bar(236, 144, 160)}
    <rect x="236" y="172" width="312" height="150" rx="12" fill="${c.paper}" stroke="${c.ink}" stroke-width="1.5"/>
    ${bar(256, 204, 36, c.soft, 6)}${bar(256, 216, 56, c.line, 9)}
    ${bar(348, 204, 36, c.soft, 6)}${bar(348, 216, 56, c.line, 9)}
    ${bar(440, 204, 36, c.soft, 6)}${bar(440, 216, 56, c.line, 9)}
    <polygon points="256,290 296,281 336,285 376,266 416,270 456,252 496,256 528,240 528,304 256,304" fill="${c.soft}" opacity=".7"/>
    <line x1="256" y1="304" x2="528" y2="304" stroke="${c.line}" stroke-width="1.5"/>
    <polyline points="256,290 296,281 336,285 376,266 416,270 456,252 496,256 528,240" fill="none" stroke="${c.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="528" cy="240" r="3.5" fill="${c.ink}"/>

    <!-- composer -->
    <rect x="236" y="380" width="344" height="64" rx="14" fill="${c.paper}" stroke="${c.line}" stroke-width="1.5"/>
    ${bar(254, 398, 150)}
    <circle cx="261" cy="424" r="7" fill="none" stroke="${c.line}" stroke-width="1.5"/>${bar(278, 420, 60)}

    <!-- side panel: a cloud device, with the tap the agent just sent -->
    <line x1="664" y1="20" x2="664" y2="460" stroke="${c.line}" stroke-width="1.5"/>
    <rect x="680" y="31" width="70" height="22" rx="7" fill="${c.soft}"/>
    <rect x="758" y="31" width="56" height="22" rx="7" fill="none" stroke="${c.line}" stroke-width="1.5"/>
    <rect x="762" y="92" width="104" height="194" rx="18" fill="${c.paper}" stroke="${c.ink}" stroke-width="1.5"/>
    <rect x="774" y="122" width="80" height="54" rx="8" fill="${c.soft}"/>
    ${bar(774, 188, 64)}${bar(774, 204, 48)}
    <circle cx="836" cy="236" r="10" fill="none" stroke="${c.ink}" stroke-width="1.5"/><circle cx="836" cy="236" r="3.5" fill="${c.ink}"/>
    ${bar(796, 272, 36, c.line, 4)}
  </g>
  <rect x="20" y="20" width="920" height="440" rx="16" fill="none" stroke="${c.line}" stroke-width="1.5"/>

  <!-- floating windows over the thread -->
  <rect x="568" y="152" width="172" height="112" rx="10" fill="${c.paper}" stroke="${c.ink}" stroke-width="1.5" filter="url(#lift)"/>
  <rect x="584" y="184" width="10" height="10" rx="3" fill="${c.ink}"/>${bar(604, 185, 104, c.line)}
  <rect x="584.75" y="206.75" width="8.5" height="8.5" rx="2.5" fill="none" stroke="${c.muted}" stroke-width="1.5"/>${bar(604, 207, 84)}
  <rect x="584.75" y="228.75" width="8.5" height="8.5" rx="2.5" fill="none" stroke="${c.muted}" stroke-width="1.5"/>${bar(604, 229, 116)}
  <rect x="612" y="312" width="272" height="124" rx="10" fill="${c.paper}" stroke="${c.ink}" stroke-width="1.5" filter="url(#lift)"/>
  <text x="630" y="358" font-family="${mono}" font-size="13" fill="${c.muted}">$ npm test</text>
  <text x="630" y="380" font-family="${mono}" font-size="13" fill="${c.muted}">✓ 146 passed</text>
  <text x="630" y="402" font-family="${mono}" font-size="13" fill="${c.muted}">$</text><rect x="646" y="391" width="8" height="14" rx="1.5" fill="${c.muted}"/>
${pills.join('')}
</svg>
`
}
