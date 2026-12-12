/* ===== SECTION 1: CONFIG (js/config.js) — START ======================================
   ALL editable text and links live in CONFIG. Page is Persian/RTL only (no switcher).
   To use English text, put it in the same fields and change <html lang dir> at the top. */
const CONFIG = {
  intro: ["سلام عزیز من ،","هرچند که از هم دوریم","اما همیشه به یادتم . از دلتنگیت دارم آب میشم ","کاش کنار هم بودیم . برای تو ساختم اینو ،","امیدوارم خوشت بیاد."],   // 4–5 lines typed in Stage 1
  cueText: "بکش بالا",
  typeSpeedMs: 55,                 // ms per character
  linePauseMs: 450,                // pause between intro lines
  title: "سلام خانوم لوبیا",
  topLines: ["دلم میخواست بوشهر باشم ، دلم میخواست جایی باشم که تو هستی ، ","به این فکر میکنم که الان کجایی و چیکار میکنی ، هر روز . "," امیدوارم حالت خوب باشه .","دلم برای حرف زدن و گوش کردن بهت تنگ شده ."," شاید یه روز باز همو دیدیم و خوشحال میشم دوباره کنارت راه برم ."],  // one string = one sentence/line revealed in turn
  topLineGapMs: 1100,              // delay between sentences
  videoSrc: "media/Talkingtogod.mp4",   // "media/video.mp4" OR direct cloud/Cloudinary URL
  videoPoster: "",
  videoHint: "انیمیشن حرف زدن با خدا", videoDownloadLabel: "دانلود ویدیو",
  spotifyUrl: "https://open.spotify.com/playlist/48jvSmPgTYUcE7mpBkQyvI?si=1qfxgaG4RX2pibETaRAmQg",                                                // paste playlist link
  spotifyTitle: "YELLOW", spotifySub: "یه پلی لیست دیگه توی اسپاتیفای", spotifyButton: "باز کردن در اسپاتیفای",
  audioSrc: "media/Fall.mp3", // "media/dry-road.mp3" OR direct URL
  audioTitle: "Lose you ", audioSub: "یک آهنگ دیگر", audioDownloadLabel: "دانلود آهنگ",
  bottomNote: "مراقب خودت باش - بیشتر بخند .      * یادت نره ",   // SECTION 8: small text at the bottom (use "" to hide)
};
/* ===== SECTION 1: CONFIG (js/config.js) — END ======================================== */
