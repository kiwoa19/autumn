# شناسنامه جامع پروژه — Page 1 (`lastone`)

## هدف / Purpose
A private one-page experience reached from a permanent URL written on paper: a typed greeting, a plain "بکش بالا" cue, a circular reveal into a pastel-blue view with a sentence-by-sentence message, a video, a Spotify playlist, one song and a small editable note. Pre-launch (working placeholders); final copy and media follow in 3–4 days at the same URL.

| Item | Value |
|---|---|
| Slug / ID | `lastone` |
| Hosting | GitHub repo `lastone` → Vercel (permanent URL) |
| Language | Persian only, `lang="fa" dir="rtl"`, no switcher |
| Stack | HTML + CSS + vanilla JavaScript in separate files, no build, no dependencies |

## Tech & library choice
Freedom was allowed; none was needed. Zero dependencies means nothing to install or break, instant deploys from a GitHub upload, and full control of the typing, clip-path circle and swipe-follow motion. Code is split by role (`index.html`, `css/styles.css`, `js/config.js`, `js/main.js`) and into labeled sections. A load guard shows a clear message if a file is missing. A library can be added later with a single `<script>` tag.

## Design system
- Stage 1: cream `#FBF8F3`, ink `#1F2A37`, muted `#44566B`.
- Stage 2/3: **pastel blue `#CFE8FF`** (also `theme-color`), accent `#2F6FA8`, Spotify green `#14532D`.
- Cards: translucent white, 22px radius, soft blue shadow. Buttons: 44px+ pills.
- Hover/focus depth (lift 4px + deeper shadow, transform only) applies to the video, Spotify and audio cards and to buttons. The swipe cue is plain text: no box, no shadow, only a slight colour change on hover.

## Fonts
Local files in `fonts/`: **Shazde Bold** (intro greeting, title) and **Peyda Medium** (top text, buttons, cards, note). Declared in `css/styles.css`; roles map to `--font-greeting`, `--font-title`, `--font-top`, `--font-ui`. Fallbacks: the other font, then Tahoma.

## Motion
1. **Typed intro:** 4–5 lines typed character by character (55 ms) with a caret; the cue is there from the start.
2. **Swipe / circular reveal:** drag up and a blue circle grows from the cue with the finger; release past 110px (or a flick) completes it in 1.2s, otherwise it shrinks back. Tap/click grows it from the click point; wheel down and Enter/Space/↓ also work.
3. **Top text:** hidden, then each sentence wipes in right-to-left, 1.1s apart.
4. **Bottom note:** small muted text at the end of the blue view. No ticker anywhere.
5. `prefers-reduced-motion` removes delays.

## Section map
1 FONT & CONFIG · 2 INTRO SCREEN · 3 CIRCULAR REVEAL TRANSITION · 4 TOP TEXT REVEAL · 5 VIDEO & DOWNLOAD · 6 SPOTIFY PLAYLIST · 7 AUDIO PLAYER · 8 BOTTOM NOTE. Files: `index.html`, `css/styles.css`, `js/config.js`, `js/main.js`.

## Configuration points (`js/config.js`)
`intro`, `cueText`, typing speeds, `title`, `topLines`, `topLineGapMs`, `videoSrc`, `videoPoster`, Spotify URL and labels, `audioSrc`, `audioTitle`, `bottomNote`. Fonts: `@font-face` and variables in `css/styles.css`.

## Open items
Final Persian copy (intro, top lines, bottom note), video, playlist link, MP3 ("Dry Road"), Persian title placeholder (`آخرین‌یکی`).

## Spotify & media
Spotify icon and button both open `https://open.spotify.com/playlist/48jvSmPgTYUcE7mpBkQyvI?si=1qfxgaG4RX2pibETaRAmQg` (`target="_blank"`, `rel="noopener noreferrer"`); the icon artwork is unchanged. Video/MP3 hosting rules are in `MEDIA_GUIDE.md`.

## iOS polish
`100dvh` and safe-area insets, `overscroll-behavior:none` plus a non-passive touchmove on the intro (no pull-to-refresh), `playsinline` video, silent audio unlock on the first gesture, one media playing at a time, narrow-screen (≤360px) sizing. Verified: no horizontal overflow at 320, 375, 390, 412, 430px.
