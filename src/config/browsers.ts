/** Steps for each phone browser, checked December 2026 against Apple, Google, Mozilla and other current guides. */
export interface Browser { id: string; name: string; steps: string[]; note?: string }

export const browsers: Browser[] = [
  { id: 'ios-safari', name: 'Safari on iPhone or iPad', steps: [
    'Tap the <strong>Share</strong> button, a square with an arrow pointing up. If you don’t see it, tap the button with three dots or three lines by the address bar, then tap <strong>Share</strong>.',
    'Scroll down and tap <strong>Add to Home Screen</strong>.',
    'If you see <strong>Open as Web App</strong>, leave it on.',
    'Tap <strong>Add</strong>.',
  ], note: 'No “Add to Home Screen” in the list? Scroll to the bottom, tap Edit Actions and add it.' },
  { id: 'ios-chrome', name: 'Chrome on iPhone or iPad', steps: [
    'Tap the <strong>Share</strong> button on the right side of the address bar.',
    'Tap <strong>Add to Home Screen</strong>. You may need to scroll down.',
    'Tap <strong>Add</strong>.',
  ] },
  { id: 'ios-other', name: 'Firefox or Edge on iPhone or iPad', steps: [
    'Tap the <strong>Share</strong> button. In Firefox it’s in the address bar. In Edge, look in the menu if you don’t see it.',
    'Tap <strong>Add to Home Screen</strong>. You may need to scroll down.',
    'Tap <strong>Add</strong>.',
  ] },
  { id: 'android-chrome', name: 'Chrome on Android', steps: [
    'Tap the three dots by the address bar.',
    'Tap <strong>Install and create shortcut</strong>, then <strong>Install</strong>. Older versions say <strong>Add to Home screen</strong> or <strong>Install app</strong>.',
    'Follow the message on your screen to finish.',
  ] },
  { id: 'android-samsung', name: 'Samsung Internet on Galaxy phones', steps: [
    'Tap the three lines at the bottom right.',
    'Tap <strong>Add page to</strong>, then <strong>Home screen</strong>.',
    'Tap <strong>Add</strong>.',
  ] },
  { id: 'android-firefox', name: 'Firefox on Android', steps: [
    'Tap the three dots to open the menu.',
    'Tap <strong>Install</strong> or <strong>Add to Home screen</strong>, whichever you see.',
    'Tap <strong>Add</strong> to confirm.',
  ] },
  { id: 'android-edge', name: 'Edge on Android', steps: [
    'Tap the menu button at the bottom of the screen.',
    'Tap <strong>Add to phone</strong>. Older versions say <strong>Add to Home screen</strong>.',
    'Follow the message on your screen to finish.',
  ] },
];
