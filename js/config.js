/* ===== SECTION 1: CONFIG (js/config.js) — START ======================================
   ALL editable text and links live in CONFIG. Page is Persian/RTL only (no switcher).
   To use English text, put it in the same fields and change <html lang dir> at the top. */
const CONFIG = {
  intro: ["سلام.","این صفحه فقط برای تو ساخته شده،","کمی‌کمی و با دقت،","با چند چیز کوچک درونش.","هر وقت آماده بودی، بکش بالا."],   // 4–5 lines typed in Stage 1
  cueText: "بکش بالا",
  typeSpeedMs: 55,                 // ms per character
  linePauseMs: 450,                // pause between intro lines
  title: "آخرین‌یکی",
  topLines: ["این‌جا متن اصلی قرار می‌گیرد؛ جمله‌ی اول نمونه.","جمله‌ی دوم نمونه، به‌زودی جایگزین می‌شود.","جمله‌ی سوم نمونه.","جمله‌ی چهارم نمونه.","جمله‌ی پنجم نمونه."],  // one string = one sentence/line revealed in turn
  topLineGapMs: 1100,              // delay between sentences
  videoSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",   // "media/video.mp4" OR direct cloud/Cloudinary URL
  videoPoster: "",
  videoHint: "همین‌جا ببین یا نسخه‌اش را نگه دار.", videoDownloadLabel: "دانلود ویدیو",
  spotifyUrl: "https://open.spotify.com/playlist/48jvSmPgTYUcE7mpBkQyvI?si=1qfxgaG4RX2pibETaRAmQg",                                                // paste playlist link
  spotifyTitle: "نام پلی‌لیست (نمونه)", spotifySub: "پلی‌لیست در اسپاتیفای", spotifyButton: "باز کردن در اسپاتیفای",
  audioSrc: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3", // "media/dry-road.mp3" OR direct URL
  audioTitle: "Dry Road (نمونه)", audioSub: "یک آهنگ", audioDownloadLabel: "دانلود MP3",
  bottomNote: "یادداشت کوچک پایین صفحه — هر وقت خواستی عوضش کن.",   // SECTION 8: small text at the bottom (use "" to hide)
};
/* ===== SECTION 1: CONFIG (js/config.js) — END ======================================== */
