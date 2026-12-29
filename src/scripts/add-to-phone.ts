/** Opens the steps for the visitor's own browser and moves them to the top. Without this script, every browser is still listed. */
const ua = navigator.userAgent;
// iPads say they are Macs, but Macs have no touch screen
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const android = /Android/.test(ua);

let found = 'computer';
if ((ios || android) && /FBAN|FBAV|Instagram|TikTok|musical_ly|; wv\)/.test(ua)) found = 'in-app';
else if (ios) found = /CriOS/.test(ua) ? 'ios-chrome' : /FxiOS|EdgiOS/.test(ua) ? 'ios-other' : 'ios-safari';
else if (android) found = /SamsungBrowser/.test(ua) ? 'android-samsung' : /EdgA/.test(ua) ? 'android-edge' : /Firefox/.test(ua) ? 'android-firefox' : 'android-chrome';

const guide = document.querySelector<HTMLDetailsElement>(`details[data-browser="${found}"]`);
if (guide) {
  guide.open = true;
  guide.querySelector<HTMLElement>('.yours')!.hidden = false;
  guide.parentElement!.prepend(guide);
} else document.querySelector<HTMLElement>(`[data-notice="${found}"]`)!.hidden = false;
export {};
