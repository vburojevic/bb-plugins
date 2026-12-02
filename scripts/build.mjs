#!/usr/bin/env node
/**
 * Regenerates README.md from the BB Community marketplace.
 *
 * Source of truth is https://getbb.app/marketplace/v1/marketplace.json — the same
 * catalog BB itself reads. This script filters it down to entries authored by
 * OWNER, vendors their icons into ./icons, draws the hero into ./assets, and
 * rewrites README.md. Each card's one-liner is the plugin repo's GitHub
 * description; its screenshot comes from showcase.json. plugins.order.json
 * names the featured plugin and groups the rest into sections.
 *
 * Run it by hand:  npm run build
 * There is no CI and no cron. GITHUB_TOKEN is optional; it only lifts
 * GitHub's anonymous rate limit. Nothing here runs on its own.
 */

import { writeFile, mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hero, SPOTS } from './hero.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

const OWNER = 'vburojevic'
const AUTHOR = 'Vedran Burojević'
const MARKETPLACE = 'https://getbb.app/marketplace/v1/marketplace.json'
const HUB = `https://github.com/${OWNER}/bb-plugins`

// ---------------------------------------------------------------- fetching

async function fetchJson (url) {
  const headers = { accept: 'application/json' }
  if (process.env.GITHUB_TOKEN && url.startsWith('https://api.github.com/')) {
    headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  let res = await fetch(url, { headers })
  if (res.status === 401 && headers.authorization) {
    console.warn('!  GITHUB_TOKEN was rejected; retrying without it')
    delete headers.authorization
    res = await fetch(url, { headers })
  }
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  return res.json()
}

// ------------------------------------------------------------------ semver

/**
 * Parse `^X.Y.Z` or `>=X.Y.Z` into an inclusive min and an exclusive max,
 * npm-style. An open-ended range has no max.
 */
function parseRange (range) {
  const text = range?.trim() ?? ''
  const open = /^>=\s*(\d+)\.(\d+)\.(\d+)$/.exec(text)
  if (open) return { min: open.slice(1).map(Number), max: null }
  const m = /^\^(\d+)\.(\d+)\.(\d+)$/.exec(text)
  if (!m) return null
  const [major, minor, patch] = m.slice(1).map(Number)
  // Below 1.0.0 the caret only admits patches: ^0.3.0 is >=0.3.0 <0.4.0.
  const max = major > 0 ? [major + 1, 0, 0] : [0, minor + 1, 0]
  return { min: [major, minor, patch], max }
}

function parseVersion (tag) {
  const m = /^v?(\d+)\.(\d+)\.(\d+)/.exec(tag?.trim() ?? '')
  return m ? m.slice(1).map(Number) : null
}

const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]

function satisfies (version, range) {
  const r = parseRange(range)
  if (!r || !version) return null // unknown shape — caller reports it as unchecked
  return cmp(version, r.min) >= 0 && (!r.max || cmp(version, r.max) < 0)
}

// ------------------------------------------------------------------ helpers

/** `https://github.com/vburojevic/bb-plugin-ayu.git` -> `vburojevic/bb-plugin-ayu` */
function repoSlug (entry) {
  const url = entry.source?.git?.url
  if (!url) return null
  const m = /github\.com[/:]([^/]+)\/(.+?)(?:\.git)?$/.exec(url)
  return m ? `${m[1]}/${m[2]}` : null
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** Text safe inside a markdown link's [label]. */
const escLink = (s) => esc(s).replace(/([[\]*_`\\])/g, '\\$1')

/**
 * A repo description that opens with the plugin's own name ("Iris: live, …")
 * repeats the card's title, so that prefix is dropped and the next word gets
 * its capital. "bb" stays in lower case, as it is written everywhere.
 */
function tagline (displayName, description) {
  const text = String(description ?? '').trim()
  const name = String(displayName ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const rest = name ? text.replace(new RegExp(`^${name}:\\s+`, 'i'), '') : text
  if (!rest || rest === text || /^bb\b/.test(rest)) return rest || text
  return rest[0].toUpperCase() + rest.slice(1)
}

/** Where a file in a plugin's repo is served from. */
const rawUrl = (slug, path) => `https://raw.githubusercontent.com/${slug}/HEAD/${path}`

// These icons are authored as CSS *mask sources* for BB, which keys off alpha
// coverage and paints the result itself — so they hardcode #000 (or
// currentColor, which has no inherited context inside an <img>). Dropped
// straight into a README that is black-on-black in dark mode. Recolour them
// into an explicit pair instead, and let <picture> choose.
//
// Every paint is rewritten, brand colours included: BB shows these icons as
// one-colour masks, so the index draws them the same way, as a monochrome set.
// `none` and paint-server references (url(#…)) are left alone.
const INK = { light: '#1f2430', dark: '#c9d1d9' }

function theme (svg, colour) {
  const painted = svg.replace(/\b(stroke|fill)="(?!none"|url\()[^"]+"/gi,
                              (_, attr) => `${attr}="${colour}"`)
  // A shape with no fill of its own paints black by default (iris draws its
  // mark that way), so give the root a fill unless it already sets one.
  return painted.replace(/<svg\b(?![^>]*\sfill=)/i, `<svg fill="${colour}"`)
}

// -------------------------------------------------------------------- main

async function main () {
  let catalog
  try {
    catalog = await fetchJson(MARKETPLACE)
  } catch (err) {
    // A CDN blip must never be allowed to publish a shrunken or empty index.
    console.error(`\n✗ could not read the marketplace: ${err.message}`)
    console.error('  Nothing was written. Re-run when getbb.app is reachable.\n')
    process.exit(1)
  }

  const mine = (catalog.plugins ?? []).filter((p) => p.author?.github === OWNER)
  if (mine.length === 0) {
    console.error('\n✗ the marketplace returned 0 entries authored by ' + OWNER + '.')
    console.error('  That is almost certainly upstream breakage, not you unlisting 8 plugins.')
    console.error('  Nothing was written.\n')
    process.exit(1)
  }

  // An id lands in anchors, file names and install commands, unescaped.
  const odd = mine.map((p) => String(p.id)).filter((id) => !/^[a-z0-9][a-z0-9-]*$/.test(id))
  if (odd.length) {
    console.error(`\n✗ the marketplace lists an id this page can't write safely: ${odd.join(', ')}`)
    console.error('  Nothing was written.\n')
    process.exit(1)
  }

  // plugins.order.json: the featured plugin, then named sections. A plugin
  // the marketplace lists but the file does not is appended under "More".
  const layout = JSON.parse(await readFile(join(ROOT, 'plugins.order.json'), 'utf8'))
  const byId = new Map(mine.map((p) => [p.id, p]))
  const ordered = [layout.featured, ...layout.sections.flatMap((s) => s.plugins)].filter(Boolean)

  const repeated = ordered.filter((id, i) => ordered.indexOf(id) !== i)
  if (repeated.length) console.warn(`!  listed twice in plugins.order.json: ${[...new Set(repeated)].join(', ')}`)

  const missing = ordered.filter((id) => !byId.has(id))
  if (missing.length) console.warn(`!  in plugins.order.json but not on the marketplace: ${missing.join(', ')}`)

  const extra = mine.map((p) => p.id).filter((id) => !ordered.includes(id)).sort()
  if (extra.length) console.warn(`!  on the marketplace but not in plugins.order.json, listed under "More": ${extra.join(', ')}`)

  const seen = new Set()
  const take = (ids) => ids.filter((id) => byId.has(id) && !seen.has(id) && seen.add(id)).map((id) => byId.get(id))
  const featured = take([layout.featured].filter(Boolean))[0] ?? null
  const sections = [
    ...layout.sections.map((s) => ({ title: s.title, plugins: take(s.plugins) })),
    { title: 'More', plugins: take(extra) }
  ].filter((s) => s.plugins.length)
  const plugins = [...(featured ? [featured] : []), ...sections.flatMap((s) => s.plugins)]

  // ---- read everything remote first, so a failed fetch writes nothing
  const showcase = JSON.parse(await readFile(join(ROOT, 'showcase.json'), 'utf8'))
  const icons = new Map()
  try {
    for (const p of plugins) {
      if (!showcase[p.id]) console.warn(`!  ${p.id} has no screenshot in showcase.json`)

      // One-liner: the plugin repo's own GitHub description. Only a repo that
      // really has none falls back to the marketplace's first sentence; an
      // API error (rate limit, bad token, outage) stops the build instead.
      const slug = repoSlug(p)
      p.tagline = slug ? (await fetchJson(`https://api.github.com/repos/${slug}`)).description : null
      if (!p.tagline) {
        console.warn(`!  ${p.id}: no GitHub description, using the marketplace's first sentence`)
        p.tagline = /^[^.]*\./.exec(p.description)?.[0] ?? p.description
      }
      p.tagline = tagline(p.displayName, p.tagline)

      // The screenshot is served from the plugin's own repo. When that repo
      // moves the file the card shows a broken image, so a path that no
      // longer answers stops the build.
      for (const path of [showcase[p.id]?.shot, showcase[p.id]?.dark].filter(Boolean)) {
        const res = slug ? await fetch(rawUrl(slug, path), { method: 'HEAD' }) : null
        if (res && !res.ok) throw new Error(`screenshot for ${p.id} -> HTTP ${res.status} (${path}); fix the path in showcase.json`)
      }

      // A full-color marketplace icon (a gradient app tile) recolors to a
      // solid square, so icon-overrides/<id>.svg can supply a monochrome mark.
      let svg = await readFile(join(ROOT, 'icon-overrides', `${p.id}.svg`), 'utf8').catch(() => null)
      if (!svg) {
        const src = p.icon?.url
        if (!src) { console.warn(`!  ${p.id} has no icon`); continue }
        const res = await fetch(new URL(src, MARKETPLACE))
        if (!res.ok) throw new Error(`icon for ${p.id} -> HTTP ${res.status}`)
        svg = await res.text()
      }
      // The hero inlines every icon into one SVG, where ids would collide.
      if (/\sid="/.test(svg)) throw new Error(`icon for ${p.id} uses id="…"; the hero can't inline it safely`)
      icons.set(p.id, svg)
    }
  } catch (err) {
    console.error(`\n✗ ${err.message}`)
    console.error('  Nothing was written. For an API error, check GITHUB_TOKEN or wait out the rate limit, then re-run.\n')
    process.exit(1)
  }

  // ---- vendor the icons (GitHub's camo proxy will not render remote SVGs)
  await mkdir(join(ROOT, 'icons'), { recursive: true })
  for (const [id, svg] of icons) {
    await writeFile(join(ROOT, 'icons', `${id}.svg`), theme(svg, INK.light))
    await writeFile(join(ROOT, 'icons', `${id}-dark.svg`), theme(svg, INK.dark))
  }

  // ---- the hero: every plugin's mark where it lives in bb
  const unplaced = plugins.map((p) => p.id).filter((id) => !SPOTS[id])
  if (unplaced.length) console.warn(`!  not placed in the hero yet (add a spot in scripts/hero.mjs): ${unplaced.join(', ')}`)
  await mkdir(join(ROOT, 'assets'), { recursive: true })
  for (const t of ['light', 'dark']) {
    await writeFile(join(ROOT, 'assets', `hero-${t}.svg`), hero(icons, theme, t, featured?.id))
  }

  // ---- stranded-version check
  //
  // Below 1.0.0 a caret range only admits patches, so tagging a new *minor*
  // silently puts your release out of range: everyone who installed from BB's
  // store just stops receiving updates, with no error anywhere. This is the
  // only place that failure mode is ever visible, so it prints on every build.
  console.log('')
  for (const p of plugins) {
    const slug = repoSlug(p)
    const range = p.source?.git?.range
    if (!slug || !range) { console.log(`·  ${p.id.padEnd(18)} not a git source — skipped`); continue }
    let tags
    try {
      tags = await fetchJson(`https://api.github.com/repos/${slug}/tags?per_page=10`)
    } catch {
      console.log(`·  ${p.id.padEnd(18)} could not read tags (rate limit?) — unchecked`)
      continue
    }
    const latest = tags.map((t) => parseVersion(t.name)).filter(Boolean).sort(cmp).at(-1)
    if (!latest) { console.log(`·  ${p.id.padEnd(18)} no version tags — unchecked`); continue }
    const v = `v${latest.join('.')}`
    const ok = satisfies(latest, range)
    if (ok === null) console.log(`·  ${p.id.padEnd(18)} range ${range} is neither ^ nor >=: unchecked`)
    else if (ok) console.log(`✓  ${p.id.padEnd(18)} ${v} is inside ${range}`)
    else {
      console.log(`⚠  ${p.id.padEnd(18)} latest tag ${v} is OUTSIDE marketplace range ${range}`)
      console.log(`   ${' '.repeat(18)} → store installs are stranded until you PR entries/${p.id}.json`)
    }
  }

  await writeFile(join(ROOT, 'README.md'), render(featured, sections, showcase))
  console.log(`\n✓ README.md — ${plugins.length} plugins, ${plugins.length} icons vendored\n`)
}

// ------------------------------------------------------------------ render

/** Light icon with its dark twin, picked by GitHub's colour scheme. */
function iconTag (p, size) {
  if (!p.icon?.url) return ''
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="icons/${p.id}-dark.svg">` +
         `<img src="icons/${p.id}.svg" width="${size}" height="${size}" align="top" alt=""></picture>`
}

/** The plugin's screenshot from its own repo, linked to it, light/dark when it has both. */
function shotTag (p, s) {
  const slug = repoSlug(p)
  if (!s?.shot || !slug) return ''
  const img = `<img src="${rawUrl(slug, s.shot)}" width="100%" alt="${esc(s.alt ?? '')}">`
  const pic = s.dark
    ? `<picture><source media="(prefers-color-scheme: dark)" srcset="${rawUrl(slug, s.dark)}">${img}</picture>`
    : img
  return `<a href="https://github.com/${slug}">${pic}</a>`
}

// A card is three bands: the screenshot, the name with its one-liner, and the
// install command with the long description. Each band is its own table row,
// so in a row of two cards the names line up whatever the screenshots'
// heights, and the install commands line up whatever the one-liners' lengths.

/** The anchor the jump links point at. */
const anchor = (p) => `<a id="${p.id}"></a>`

/** Band 1: the screenshot with the card's anchor, or nothing when showcase.json has none. */
function shotBand (p, s) {
  const shot = shotTag(p, s)
  return shot ? `${anchor(p)}${shot}` : ''
}

/** Band 2: icon, name, latest release, one-liner, and the plugin's own link if it has one. */
function nameBand (p, s) {
  const slug = repoSlug(p)
  const name = esc(p.displayName)
  const title = slug ? `[${escLink(p.displayName)}](https://github.com/${slug})` : name
  const version = slug
    ? ` <a href="https://github.com/${slug}/releases/latest"><img src="https://img.shields.io/github/v/release/${slug}?style=flat-square&label=&color=57606a" alt="Latest ${name} release" align="top"></a>`
    : ''
  const link = s?.link ? `\n\n<a href="${esc(s.link.url)}">${esc(s.link.label)}</a>` : ''
  // A card without a screenshot carries its anchor here instead.
  const mark = shotTag(p, s) ? '' : anchor(p)
  return `### ${mark}${iconTag(p, 20)} ${title}${version}

${esc(p.tagline)}${link}`
}

// GitHub removes the bottom margin of a cell's last child. Where the name band
// ends a cell, that leaves its text sitting on the border under a heading with
// a full top margin. An empty last element keeps the margin on the text.
const SPACER = '\n\n<span></span>'

/** Band 3: the install command, then the marketplace description and tags. */
function installBand (p) {
  const tags = (p.tags ?? []).slice(0, 6).map(esc).join(' · ')
  return `\`\`\`sh
bb plugin install ${p.id}
\`\`\`

<details>
<summary>More about ${esc(p.displayName)}</summary>

${esc(p.description)}

${tags ? `<sub>${tags}</sub>` : ''}
</details>`
}

/** A table cell holding markdown: the blank lines make GitHub parse it. */
const cell = (attrs, body) => `<td ${attrs}>\n\n${body}\n\n</td>`

// GitHub tints every second row of a table. One <tbody> per row makes every
// row a first child, so no band is tinted and every code block keeps its box.
const band = (...cells) => `<tbody>\n<tr>\n${cells.join('\n')}\n</tr>\n</tbody>`

const table = (...bands) => `<table>\n${bands.filter(Boolean).join('\n')}\n</table>`

/**
 * The featured plugin: the only card as wide as the page. A single column, so
 * it also holds its shape on a phone.
 */
function fullCard (p, s) {
  const shot = shotBand(p, s)
  return table(
    shot && band(cell('align="center"', shot)),
    band(cell('valign="top"', nameBand(p, s) + SPACER)),
    band(cell('valign="top"', installBand(p)))
  )
}

/** Two cards side by side. */
function pairOfCards (pair, showcase) {
  const cells = (attrs, fn) => pair.map((p) => cell(`width="50%" ${attrs}`, fn(p, showcase[p.id])))
  const anyShot = pair.some((p) => shotTag(p, showcase[p.id]))
  return table(
    anyShot && band(...cells('align="center" valign="middle"', shotBand)),
    band(...cells('valign="top"', (p, s) => nameBand(p, s) + SPACER)),
    band(...cells('valign="top"', installBand))
  )
}

/**
 * A section's odd card out: the screenshot in the left column of the grid, the
 * name and install command beside it. About half the height of the featured
 * card, so that one stays the largest thing on the page.
 */
function wideCard (p, s) {
  const shot = shotBand(p, s)
  if (!shot) return fullCard(p, s)
  return table(band(
    cell('width="50%" align="center" valign="middle"', shot),
    cell('width="50%" valign="middle"', `${nameBand(p, s)}\n\n${installBand(p)}`)
  ))
}

function section (s, showcase) {
  // GitHub draws tables as display:block with a max-content width. Cells that
  // sit side by side are pinned to 50% and hold full-width images, so long
  // text wraps inside its card instead of widening the table.
  const blocks = []
  for (let i = 0; i < s.plugins.length; i += 2) {
    const pair = s.plugins.slice(i, i + 2)
    blocks.push(pair.length === 2 ? pairOfCards(pair, showcase) : wideCard(pair[0], showcase[pair[0].id]))
  }
  return `## ${esc(s.title)}\n\n${blocks.join('\n\n')}`
}

function render (featured, sections, showcase) {
  const plugins = [...(featured ? [featured] : []), ...sections.flatMap((s) => s.plugins)]
  // Jump links, written as the names `bb plugin install` takes, in two even
  // rows so the second row is never a couple of stragglers. A word joiner
  // after each hyphen keeps a name from breaking across two lines on a phone.
  const chips = plugins.map((p) => `<a href="#${p.id}"><code>${esc(p.id).replace(/-/g, '-&#8288;')}</code></a>`)
  const half = Math.ceil(chips.length / 2)
  const jump = [chips.slice(0, half), chips.slice(half)].filter((row) => row.length).map((row) => row.join('\n')).join('<br>\n')

  return `<!--
  GENERATED FILE — do not edit by hand.
  Every change here is overwritten by \`npm run build\`, which regenerates this
  page from https://getbb.app/marketplace/v1/marketplace.json
-->

<h1 align="center">bb plugins</h1>

<p align="center"><b>${plugins.length} plugins for <a href="https://getbb.app">bb</a>, the agent IDE.</b><br>Each one is in the BB Community marketplace and installs with one command.</p>

<p align="center">
<img src="https://img.shields.io/badge/plugins-${plugins.length}-57606a?style=flat-square" alt="${plugins.length} plugins">
<a href="https://github.com/get-bb/marketplace"><img src="https://img.shields.io/badge/BB%20Community-marketplace-57606a?style=flat-square" alt="Listed in the BB Community marketplace"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-57606a?style=flat-square" alt="MIT license"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img src="assets/hero-light.svg" width="100%" alt="A bb window with each plugin shown where it lives in bb">
</picture>

<p align="center">
${jump}
</p>
${featured ? `\n## Featured\n\n${fullCard(featured, showcase[featured.id])}\n` : ''}
${sections.map((s) => section(s, showcase)).join('\n\n')}

## Install

Every plugin here is listed in the [BB Community marketplace](https://github.com/get-bb/marketplace), so bb installs it by name:

\`\`\`sh
bb plugin install <name>
\`\`\`

> [!TIP]
> Or browse them inside bb under **Settings → Plugins**. Updates arrive the same way.

## About this page

Generated from the marketplace catalog bb itself reads, so the names, descriptions, tags and icons here are the same ones you see in the store. Each one-liner comes from the plugin repo's GitHub description, and each screenshot from that repo.

\`\`\`sh
npm run build
\`\`\`

<p align="center"><sub>Plugins by <a href="https://github.com/${OWNER}">${AUTHOR}</a> · MIT</sub></p>
`
}

main().catch((err) => {
  console.error(`\n✗ ${err.message}\n`)
  process.exit(1)
})
