# lastone — Page 1

Plain HTML + CSS + JavaScript, split into small files. **No build step, no packages, no libraries.** Persian (RTL) only; no language switcher. Tested for clean rendering and swipe behavior on iPhone-sized screens (SE, 13, 12 Pro Max sizes) and Android/desktop emulation; see the notes at the end.

```
lastone/
├─ index.html          page skeleton (markup for sections 2–8)
├─ css/styles.css      all styles (sections 1–8)
├─ js/config.js        EVERYTHING you edit: texts, links, speeds (section 1)
├─ js/main.js          behavior (sections 2–8)
├─ fonts/              Shazde-Bold.woff, PeydaWeb-Medium.woff
├─ media/              video.mp4, dry-road.mp3 (see MEDIA_GUIDE.md)
├─ README.md  MEDIA_GUIDE.md  DOSSIER.md
```
**Keep this exact folder structure** (`css/`, `js/`, `fonts/` next to `index.html`). If a file is missing, the page shows a clear Persian message instead of a broken layout. With Live Server, open the `lastone` folder itself in VS Code (File → Open Folder).

## Section map
Search `SECTION n` in the files. Each part has `— START` / `— END` markers.

| # | Section | Where |
|---|---|---|
| 1 | FONT & CONFIG | `css/styles.css` (@font-face, variables) + `js/config.js` |
| 2 | INTRO SCREEN | CSS, `index.html`, `main.js` |
| 3 | CIRCULAR REVEAL TRANSITION | CSS, `index.html`, `main.js` |
| 4 | TOP TEXT REVEAL | CSS, `index.html`, `main.js` |
| 5 | VIDEO & DOWNLOAD | CSS, `index.html`, `main.js` |
| 6 | SPOTIFY PLAYLIST | CSS, `index.html`, `main.js` |
| 7 | AUDIO PLAYER | CSS, `index.html`, `main.js` |
| 8 | BOTTOM NOTE | CSS, `index.html`, `main.js` |

## 1. Deploy (GitHub + Vercel) — do this now
1. Create a GitHub repo named `lastone`.
2. Upload `index.html`, `css`, `js`, `fonts`, `media` and the .md files, keeping the folders (drag & drop on github.com works).
3. vercel.com → **Add New → Project** → import the repo. Framework preset: **Other**; leave build command and output directory empty. Deploy.
4. **Project → Settings → Domains** shows your permanent URL (`lastone.vercel.app` if free, otherwise `lastone-xxxx.vercel.app`). Write that on paper. It never changes.
5. Update later: edit a file on GitHub → **Commit** → Vercel redeploys in about 30 seconds, same URL.

`…/#open` skips the intro.

## 2. Fonts (SECTION 1, `css/styles.css`)
Your two attached files are already wired:
- **Shazde Bold** → typed greeting and the title (`--font-greeting`, `--font-title`)
- **Peyda Medium** → top text, buttons, cards, bottom note (`--font-top`, `--font-ui`)

To swap a font: put the new file in `fonts/`, change the `url(...)` filename in the matching `@font-face` block (paths are relative to the CSS file, hence `../fonts/`). To use a different font for one role, edit that role's variable in `:root` (the first name in the list wins; the others are fallbacks). `.woff2` is smaller and faster than `.woff`; if you convert, list it first in `src`. Both fonts have one weight each, so the page uses weight 700 for Shazde and 500 for Peyda; a different weight gets faked by the browser.
Check each font's licence before publishing the files in a public repo.

## 3. Edit texts (`js/config.js`)
- `intro` — 4–5 lines typed in Stage 1 (`typeSpeedMs`, `linePauseMs` for speed). `cueText` is the plain "بکش بالا" label.
- `title`, `topLines` — heading and 4–5 sentences revealed one by one (`topLineGapMs`).
- `bottomNote` — the small note at the bottom of the blue view. Edit any time; `""` hides it.
- Labels for the video, Spotify and audio cards are in the same file.

## 4. Video (SECTION 5) — full details in MEDIA_GUIDE.md
`videoSrc`: `"media/video.mp4"` or a direct cloud URL (Cloudinary: `https://res.cloudinary.com/<cloud>/video/upload/<file>.mp4`). Optional `videoPoster`. GitHub's file limit is 100 MB; use cloud for big files.

## 5. Spotify (SECTION 6)
`spotifyUrl` is already set to your playlist; the icon and the button both open it in a new tab. To change it: Spotify → playlist → Share → Copy link. Names: `spotifyTitle`, `spotifySub`, `spotifyButton`.

## 6. MP3 (SECTION 7) — see MEDIA_GUIDE.md
`audioSrc`: `"media/dry-road.mp3"` or a direct `.mp3` URL; `audioTitle` for the name.

## 7. Add, change or improve a section
- **Change:** edit between its `START`/`END` markers in the CSS, HTML and JS files.
- **Add a block** (e.g. photo card): copy SECTION 6 or 7 inside `#content` in `index.html`, give new ids, add CSS and JS parts, label them `SECTION 9: …`. Fields go in `config.js`.
- **Hover lift:** add class `lift` to a card or `btn` to a button. The swipe cue is deliberately plain text (no box or shadow); its look is `#cue` in SECTION 2.
- **Want a library later** (e.g. GSAP)? Add one `<script>` tag before `js/main.js` and use it inside the relevant section; nothing else needs to change.

## Notes
- Video/MP3 are public placeholder samples and the Spotify button opens spotify.com; replace before the final send.
- Cloud links must be direct file links. If the host blocks cross-origin download, the button opens the file in a new tab.
- Hover lift only shows with a mouse; on touch it shows on press/focus.

## iPhone / iOS notes
- Layout uses `100dvh` and `env(safe-area-inset-*)`, so nothing hides behind the notch or home bar; no horizontal overflow down to 320px wide.
- Swiping up on the intro does not trigger pull-to-refresh; the blue stage scrolls on its own without bouncing the page.
- Video is `playsinline`. The first swipe/tap unlocks audio so the MP3 play button works on iOS.
- **Test status:** automated tests ran in Chromium with iPhone SE, Pixel 7 and desktop emulation. Real Safari (WebKit) was not available in the test environment, so do one final check on your own iPhone using your Vercel URL.
