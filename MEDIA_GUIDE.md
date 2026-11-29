# MEDIA_GUIDE — قرار دادن ویدیو و MP3

Where things go: **everything is set in `js/config.js`** (SECTION 1). Nothing else needs editing.

```js
videoSrc:  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
videoPoster: "",
audioSrc:  "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3",
```
These are public placeholders. Replace the text between the quotes.

## Option A — local file (inside the project)
1. Create a `media/` folder next to `index.html` (it already exists).
2. Copy your files in, with **simple names: lowercase English letters, digits, `-`, no spaces** (`video.mp4`, `dry-road.mp3`). Persian or spaced names break links.
3. In `js/config.js`:
   ```js
   videoSrc: "media/video.mp4",
   audioSrc: "media/dry-road.mp3",
   ```
   Paths are relative to `index.html`, written exactly like this (no leading `/`, no `../`). Names are case-sensitive on Vercel: `Video.MP4` ≠ `video.mp4`.
4. Upload to GitHub (below). 

**Limits:** GitHub's web upload accepts files up to 25 MB, and git up to 100 MB. For anything over ~25 MB, use Option B. Vercel's free plan is fine for a page with a few small files; heavy video traffic is better on a media host.

**Pros:** Fewest moving parts; downloads work everywhere. **Cons:** large files; every change is a new commit.

## Option B — direct cloud URL (Cloudinary or any direct link)
1. Upload the file to Cloudinary (Media Library → Upload). Open the asset and copy its **delivery URL**; it must end in the file itself, e.g.
   `https://res.cloudinary.com/<your-cloud>/video/upload/v123/lastone.mp4`
   (audio is also under `/video/upload/…mp3` in Cloudinary).
2. Paste it between the quotes in `videoSrc` or `audioSrc`.
3. Test the link by pasting it alone in a new browser tab: the browser must **play the file directly**. If you see a web page with buttons, it is not a direct link.

**Do NOT use** Google Drive, Dropbox "share" pages, WhatsApp/Telegram links, YouTube or Instagram links: they are web pages, not media files, and will not play (or will show as broken).
Prefer **https** links; an `http` link is blocked on an https site.

## Formats that work on iPhone and everywhere
| | Use | Avoid |
|---|---|---|
| Video | **MP4, H.264 video + AAC audio**, 720p or 1080p, ~2–5 Mbps | `.mov` from some editors, HEVC/H.265, `.webm`, `.avi`, `.mkv` |
| Audio | **MP3** (128–192 kbps) | `.wma`, `.ogg`, `.flac` |

Tips:
- Export with "web optimized / fast start" (HandBrake: check **Web Optimized**; ffmpeg: `-movflags +faststart`). The video then starts playing before it has fully downloaded.
- iPhone videos are often HEVC; re-encode to H.264 before uploading (HandBrake preset "Fast 1080p30").
- Keep a 1-minute video under ~25 MB for quick loading on mobile data.
- Optional poster (still frame): put `media/poster.jpg` and set `videoPoster: "media/poster.jpg"`; iOS then shows an image before play.
- The page already uses `playsinline`, so the video plays inside the page on iPhone instead of jumping to full screen. iOS plays sound only after a tap, so the first swipe/tap on the page "unlocks" audio and the play button then works.

## Download buttons
- **Local files:** the button downloads the file directly.
- **Cloud URL:** the page first tries to fetch and save it. If the host blocks that (CORS), the button opens the file in a new tab, and the visitor can use Share / Save from there. In Cloudinary you can force a download by adding `fl_attachment` after `/upload/`, e.g. `…/video/upload/fl_attachment/v123/lastone.mp4`; use that URL in a separate setting if you want a forced download.
- On iPhone Safari, downloads go to the Files app (Downloads); this is normal behavior.

## Avoiding broken links and streaming problems
- Open the page in a private tab after each change and press play.
- If the video shows black with no controls, the URL is wrong or the format is unsupported.
- If a cloud video plays on desktop but not iPhone, it is almost always HEVC/VP9/webm: re-encode as H.264 MP4.
- Cloud hosts must send the file with the correct type and allow range requests (Cloudinary does); avoid hosts that block hotlinking.
- Don't rename a published file; if you replace it, keep the same name or update the config.

## Update on GitHub + Vercel (URL stays the same)
1. GitHub → your `lastone` repo → `media/` → **Add file → Upload files** → drag your files → **Commit changes**.
2. Open `js/config.js` → pencil icon → change `videoSrc` / `audioSrc` → **Commit changes**.
3. Vercel redeploys automatically in ~30 seconds. The URL (`lastone.vercel.app` or the one shown in Project → Domains) does not change.
4. If a visitor still sees the old file, hard-refresh (iPhone: close the tab and reopen).
