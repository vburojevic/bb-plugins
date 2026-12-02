<!--
  GENERATED FILE — do not edit by hand.
  Every change here is overwritten by `npm run build`, which regenerates this
  page from https://getbb.app/marketplace/v1/marketplace.json
-->

<h1 align="center">bb plugins</h1>

<p align="center"><b>12 plugins for <a href="https://getbb.app">bb</a>, the agent IDE.</b><br>Each one is in the BB Community marketplace and installs with one command.</p>

<p align="center">
<img src="https://img.shields.io/badge/plugins-12-57606a?style=flat-square" alt="12 plugins">
<a href="https://github.com/get-bb/marketplace"><img src="https://img.shields.io/badge/BB%20Community-marketplace-57606a?style=flat-square" alt="Listed in the BB Community marketplace"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-57606a?style=flat-square" alt="MIT license"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
  <img src="assets/hero-light.svg" width="100%" alt="A bb window with each plugin shown where it lives in bb">
</picture>

<p align="center">
<a href="#iris"><code>iris</code></a>
<a href="#xcode"><code>xcode</code></a>
<a href="#revyl"><code>revyl</code></a>
<a href="#handoff"><code>handoff</code></a>
<a href="#linear"><code>linear</code></a>
<a href="#floating-terminal"><code>floating-&#8288;terminal</code></a><br>
<a href="#floating-notes"><code>floating-&#8288;notes</code></a>
<a href="#prompts"><code>prompts</code></a>
<a href="#prompt-enhancer"><code>prompt-&#8288;enhancer</code></a>
<a href="#ayu"><code>ayu</code></a>
<a href="#cortado"><code>cortado</code></a>
<a href="#pets"><code>pets</code></a>
</p>

## Featured

<table>
<tbody>
<tr>
<td align="center">

<a id="iris"></a><a href="https://github.com/vburojevic/bb-plugin-iris"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-iris/HEAD/docs/hero-dark.webp"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-iris/HEAD/docs/hero-light.webp" width="100%" alt="Iris: live, interactive UI in your bb chat. Cards for a migration forecast, a ranked decision and session spend"></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/iris-dark.svg"><img src="icons/iris.svg" width="20" height="20" align="top" alt=""></picture> [Iris](https://github.com/vburojevic/bb-plugin-iris) <a href="https://github.com/vburojevic/bb-plugin-iris/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-iris?style=flat-square&label=&color=57606a" alt="Latest Iris release" align="top"></a>

Live, interactive UI in bb chat. Agents draw charts, tables, plans, diffs, test runs, pickers and small apps in your theme.

<a href="https://vburojevic.github.io/bb-plugin-iris/">Try it in the web playground</a>

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td valign="top">

```sh
bb plugin install iris
```

<details>
<summary>More about Iris</summary>

Turns agent replies into live cards you can use: charts, test runs, decisions, plans, agent traces, eval reports and small apps, drawn in your bb theme. Agents pick from well over a hundred components on their own and check each card before you see it, so a status report arrives as metrics and progress, and proof of done as criteria with their evidence. Sliders and toggles recompute cards in place, buttons and pickers send your answer back to the agent (design variants, a theme preview, colors, marks on a screenshot, comments on a spec, a ranked list), and live cards re-read files while a job runs. Pin up to five live cards per thread, or let the agent pin a status card: a pinned chip above the composer opens them, bb's home page shows every thread's pins, and a pin can alert you when its condition turns true. Copy any card as an image, or open it in the web playground. Cards also read bb itself: the thread's context use, the threads it started, its pull request, commits, terminals and plan usage. Adds under 4,000 tokens of instructions to each top-level session, and maps and photos call OpenStreetMap, Photon and Wikimedia Commons unless you turn web lookups off.

<sub>inline-ui · generative-ui · charts · interactive · components · test-reports</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Build and test

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="xcode"></a><a href="https://github.com/vburojevic/bb-plugin-xcode"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-xcode/HEAD/docs/screenshots/live-picker.png" width="100%" alt="The live simulator with the device picker open"></a>

</td>
<td width="50%" align="center" valign="middle">

<a id="revyl"></a><a href="https://github.com/vburojevic/bb-plugin-revyl"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-revyl/HEAD/assets/screenshots/hero-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-revyl/HEAD/assets/screenshots/hero.png" width="100%" alt="A bb thread with Test on Revyl on: the agent's test results and cloud device pinned in its reply, and the iPhone live in the Revyl device pane beside the chat."></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/xcode-dark.svg"><img src="icons/xcode.svg" width="20" height="20" align="top" alt=""></picture> [Xcode](https://github.com/vburojevic/bb-plugin-xcode) <a href="https://github.com/vburojevic/bb-plugin-xcode/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-xcode?style=flat-square&label=&color=57606a" alt="Latest Xcode release" align="top"></a>

Every Xcode build on your machine tracked live with zero configuration — and the simulators they run on, streamed and fully touchable, in your bb sidebar.

<span></span>

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/revyl-dark.svg"><img src="icons/revyl.svg" width="20" height="20" align="top" alt=""></picture> [Revyl](https://github.com/vburojevic/bb-plugin-revyl) <a href="https://github.com/vburojevic/bb-plugin-revyl/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-revyl?style=flat-square&label=&color=57606a" alt="Latest Revyl release" align="top"></a>

Builds and tests your iOS app on Revyl's cloud from a bb thread, with the agent's cloud device live beside the chat. Unofficial.

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

```sh
bb plugin install xcode
```

<details>
<summary>More about Xcode</summary>

Tracks every Xcode build and test on the machine with no per-project configuration — live progress, verdicts, errors with file:line, history and trends — and streams the simulators they run on into the panel with full touch input, a build-aware device picker, SwiftUI preview diffs, and gated agent tools.

<sub>xcode · ios · simulator · builds · tests · swiftui</sub>
</details>

</td>
<td width="50%" valign="top">

```sh
bb plugin install revyl
```

<details>
<summary>More about Revyl</summary>

Builds and tests your iOS apps on Revyl's cloud from a bb thread, with the agent's cloud device live beside the chat. Turn on Test on Revyl in a thread's composer and its Claude Code, Codex or Cursor agent builds on Revyl's runners and proves its change with Revyl tests. When the agent starts a cloud device, a side pane opens and streams it live, with each tap and swipe the agent sends. Builds and test runs show live above the composer, and each run's report carries its video and steps. The agent pins its test results and device screenshots in its reply. Needs a Revyl account with device minutes and the Revyl CLI on the bb server's machine. Verified on iOS; Android is not verified yet. Unofficial; not affiliated with Revyl.

<sub>ios · mobile-testing · ui-testing · e2e-testing · cloud-devices · cloud-builds</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Sessions and issues

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="handoff"></a><a href="https://github.com/vburojevic/bb-plugin-handoff"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-handoff/HEAD/assets/screenshots/handoff-panel-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-handoff/HEAD/assets/screenshots/handoff-panel.png" width="100%" alt="The Hand off panel: pick a target agent, a machine, a model and a workspace mode"></picture></a>

</td>
<td width="50%" align="center" valign="middle">

<a id="linear"></a><a href="https://github.com/vburojevic/bb-plugin-linear"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-linear/HEAD/assets/readme/thread-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-linear/HEAD/assets/readme/thread.png" width="100%" alt="A bb thread working on ENG-101: the issue sits above the composer and is open in the side panel"></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/handoff-dark.svg"><img src="icons/handoff.svg" width="20" height="20" align="top" alt=""></picture> [Handoff](https://github.com/vburojevic/bb-plugin-handoff) <a href="https://github.com/vburojevic/bb-plugin-handoff/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-handoff?style=flat-square&label=&color=57606a" alt="Latest Handoff release" align="top"></a>

Move a whole session between agents and machines in both directions — hand a bb thread off to Codex, Claude Code, Kimi or opencode, or adopt an outside terminal session as a bb thread.

<span></span>

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/linear-dark.svg"><img src="icons/linear.svg" width="20" height="20" align="top" alt=""></picture> [Linear](https://github.com/vburojevic/bb-plugin-linear) <a href="https://github.com/vburojevic/bb-plugin-linear/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-linear?style=flat-square&label=&color=57606a" alt="Latest Linear release" align="top"></a>

Linear inside bb — issues, inbox, projects and cycles, with every thread knowing which issue it works on

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

```sh
bb plugin install handoff
```

<details>
<summary>More about Handoff</summary>

Moves a whole session between agents and machines in both directions: hands a bb thread's rendered transcript to another provider (optionally on another enrolled machine, carrying uncommitted work as a patch), or adopts a Claude Code, Codex, Gemini CLI or OpenCode session from your terminal as a bb thread in the same directory.

<sub>handoff · session · transcript · providers · machines · claude-code</sub>
</details>

</td>
<td width="50%" valign="top">

```sh
bb plugin install linear
```

<details>
<summary>More about Linear</summary>

Linear inside bb — a list-first issue browser, inbox, and create dialog served from a local mirror, thirteen linear_* agent tools, a bb linear CLI, and every thread resolving which issue it works on, shown live in the header and side panel and injected into agent context.

<sub>linear · issues · issue-tracking · inbox · agent-tools · threads</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Floating windows

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="floating-terminal"></a><a href="https://github.com/vburojevic/bb-plugin-floating-terminal"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-floating-terminal/HEAD/docs/media/dark/hero.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-floating-terminal/HEAD/docs/media/light/hero.png" width="100%" alt="Three shells floating over a bb thread"></picture></a>

</td>
<td width="50%" align="center" valign="middle">

<a id="floating-notes"></a><a href="https://github.com/vburojevic/bb-plugin-floating-notes"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-floating-notes/HEAD/docs/media/dark/hero.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-floating-notes/HEAD/docs/media/light/hero.png" width="100%" alt="The Floating Notes window and three stickies over a bb thread"></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/floating-terminal-dark.svg"><img src="icons/floating-terminal.svg" width="20" height="20" align="top" alt=""></picture> [Floating Terminal](https://github.com/vburojevic/bb-plugin-floating-terminal) <a href="https://github.com/vburojevic/bb-plugin-floating-terminal/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-floating-terminal?style=flat-square&label=&color=57606a" alt="Latest Floating Terminal release" align="top"></a>

A draggable terminal window for bb — tabbed PTY shells in any project or machine, opened from the sidebar footer or Ctrl+`, that keep running while it is hidden.

<span></span>

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/floating-notes-dark.svg"><img src="icons/floating-notes.svg" width="20" height="20" align="top" alt=""></picture> [Floating Notes](https://github.com/vburojevic/bb-plugin-floating-notes) <a href="https://github.com/vburojevic/bb-plugin-floating-notes/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-floating-notes?style=flat-square&label=&color=57606a" alt="Latest Floating Notes release" align="top"></a>

Sticky notes that float over your bb agents: a notes window a keystroke away, stickies pinned to a thread or project, per-thread scratchpads, and a live-markdown editor.

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

```sh
bb plugin install floating-terminal
```

<details>
<summary>More about Floating Terminal</summary>

Adds a draggable terminal window over bb, opened from the sidebar footer or Ctrl+`, with a tab per shell in any project checkout or machine home directory; tabs are persisted, so a reload or a bb restart reattaches to the same shells with their scrollback.

<sub>terminal · shell · developer-tools · xterm · pty · tabs</sub>
</details>

</td>
<td width="50%" valign="top">

```sh
bb plugin install floating-notes
```

<details>
<summary>More about Floating Notes</summary>

Keep a note beside the work it belongs to, one keystroke from any thread. Notes group themselves by project, thread and day, so nothing lands in a flat pile. Stickies pin to a thread or a project and appear only while you are looking at it, and every thread gets a scratchpad your agents can append findings to. Writes real markdown — clickable checklists, highlighted code fences, wiki links — and stores everything in a local SQLite file with no account and no network.

<sub>notes · sticky-notes · markdown · scratchpad · checklists · capture</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Composer

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="prompts"></a><a href="https://github.com/vburojevic/bb-plugin-prompts"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-prompts/HEAD/assets/hero-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-prompts/HEAD/assets/hero.png" width="100%" alt="A bb thread with the Prompts queue open above the composer: three prompts for this thread, one set to auto-send and one booked for a time, with the project and global queues one tab away."></picture></a>

</td>
<td width="50%" align="center" valign="middle">

<a id="prompt-enhancer"></a><a href="https://github.com/vburojevic/bb-plugin-prompt-enhancer"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-prompt-enhancer/HEAD/assets/screenshots/hero-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-prompt-enhancer/HEAD/assets/screenshots/hero.png" width="100%" alt="A rough one-line draft rewritten into a brief with a Done when list"></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/prompts-dark.svg"><img src="icons/prompts.svg" width="20" height="20" align="top" alt=""></picture> [Prompts](https://github.com/vburojevic/bb-plugin-prompts) <a href="https://github.com/vburojevic/bb-plugin-prompts/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-prompts?style=flat-square&label=&color=57606a" alt="Latest Prompts release" align="top"></a>

Prompt queue + snippet library for bb: stash prompts while an agent works, auto-send or schedule them, and keep reusable {{fill-in}} templates.

<span></span>

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/prompt-enhancer-dark.svg"><img src="icons/prompt-enhancer.svg" width="20" height="20" align="top" alt=""></picture> [Prompt Enhancer](https://github.com/vburojevic/bb-plugin-prompt-enhancer) <a href="https://github.com/vburojevic/bb-plugin-prompt-enhancer/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-prompt-enhancer?style=flat-square&label=&color=57606a" alt="Latest Prompt Enhancer release" align="top"></a>

Rewrites your rough composer draft into a prompt worth sending — in place, via a hidden bb thread

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

```sh
bb plugin install prompts
```

<details>
<summary>More about Prompts</summary>

Stashes prompts you write while an agent is busy and injects, schedules, or auto-sends them when it next goes idle, alongside a searchable snippet library with {{fill-in}} templates.

<sub>prompts · queue · snippets · templates · composer · scheduling</sub>
</details>

</td>
<td width="50%" valign="top">

```sh
bb plugin install prompt-enhancer
```

<details>
<summary>More about Prompt Enhancer</summary>

Rewrites the composer draft into a clearer prompt through a hidden bb thread, keeping follow-ups short, preserving @mentions and file paths, and offering Undo.

<sub>composer · prompt · writing · interface · keyboard-shortcuts</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Look and feel

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="ayu"></a><a href="https://github.com/vburojevic/bb-plugin-ayu"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-ayu/HEAD/assets/screenshots/hero-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-ayu/HEAD/assets/screenshots/hero-light.png" width="100%" alt="Ayu Light, Ayu Dark and Ayu Mirage side by side"></picture></a>

</td>
<td width="50%" align="center" valign="middle">

<a id="cortado"></a><a href="https://github.com/vburojevic/bb-plugin-cortado"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-cortado/HEAD/assets/full/thread-dark.png"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-cortado/HEAD/assets/full/thread-light.png" width="100%" alt="One bb thread in Cortado. The chat shows a reply with a list, a table and a TypeScript block."></picture></a>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/ayu-dark.svg"><img src="icons/ayu.svg" width="20" height="20" align="top" alt=""></picture> [Ayu](https://github.com/vburojevic/bb-plugin-ayu) <a href="https://github.com/vburojevic/bb-plugin-ayu/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-ayu?style=flat-square&label=&color=57606a" alt="Latest Ayu release" align="top"></a>

The three ayu themes for BB — Light, Dark, Mirage — with a palette explorer and a bb ayu colour CLI

<span></span>

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/cortado-dark.svg"><img src="icons/cortado.svg" width="20" height="20" align="top" alt=""></picture> [Cortado](https://github.com/vburojevic/bb-plugin-cortado) <a href="https://github.com/vburojevic/bb-plugin-cortado/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-cortado?style=flat-square&label=&color=57606a" alt="Latest Cortado release" align="top"></a>

A bb theme in neutral graphite with warm orange and amber, in light and dark.

<span></span>

</td>
</tr>
</tbody>
<tbody>
<tr>
<td width="50%" valign="top">

```sh
bb plugin install ayu
```

<details>
<summary>More about Ayu</summary>

Adds the three ayu themes (Light, Dark and Mirage) and a settings panel that switches between them and copies any colour from the palette.

<sub>themes · appearance · colors · syntax-highlighting · interface · ayu</sub>
</details>

</td>
<td width="50%" valign="top">

```sh
bb plugin install cortado
```

<details>
<summary>More about Cortado</summary>

Neutral graphite with warm orange and amber, in light and dark. Three palettes: one that follows bb's light or dark mode, and fixed dark and light versions. Recolors the app, the syntax colors in chat, diffs and file previews, and the terminal.

<sub>themes · appearance · colors · dark-theme · light-theme · graphite</sub>
</details>

</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr>
<td width="50%" align="center" valign="middle">

<a id="pets"></a><a href="https://github.com/vburojevic/bb-plugin-pets"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vburojevic/bb-plugin-pets/HEAD/docs/media/hero-dark.gif"><img src="https://raw.githubusercontent.com/vburojevic/bb-plugin-pets/HEAD/docs/media/hero.gif" width="100%" alt="The pet walks along the top of the composer, hops down, crosses to the sidebar and calls out the thread that just failed"></picture></a>

</td>
<td width="50%" valign="middle">

### <picture><source media="(prefers-color-scheme: dark)" srcset="icons/pets-dark.svg"><img src="icons/pets.svg" width="20" height="20" align="top" alt=""></picture> [Pets](https://github.com/vburojevic/bb-plugin-pets) <a href="https://github.com/vburojevic/bb-plugin-pets/releases/latest"><img src="https://img.shields.io/github/v/release/vburojevic/bb-plugin-pets?style=flat-square&label=&color=57606a" alt="Latest Pets release" align="top"></a>

An AI-hatched pixel companion that lives in your bb window, reacts to your agents, and levels up from real work.

```sh
bb plugin install pets
```

<details>
<summary>More about Pets</summary>

Adds a pixel companion to the BB window that mirrors your fleet, walks to threads waiting on you, and earns XP from finished turns.

<sub>companion · interface · pixel-art · threads · ai-art</sub>
</details>

</td>
</tr>
</tbody>
</table>

## Install

Every plugin here is listed in the [BB Community marketplace](https://github.com/get-bb/marketplace), so bb installs it by name:

```sh
bb plugin install <name>
```

> [!TIP]
> Or browse them inside bb under **Settings → Plugins**. Updates arrive the same way.

## About this page

Generated from the marketplace catalog bb itself reads, so the names, descriptions, tags and icons here are the same ones you see in the store. Each one-liner comes from the plugin repo's GitHub description, and each screenshot from that repo.

```sh
npm run build
```

<p align="center"><sub>Plugins by <a href="https://github.com/vburojevic">Vedran Burojević</a> · MIT</sub></p>
