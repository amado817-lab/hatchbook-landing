/** Counts sign-up clicks: which app, and which button. No cookies or personal details. See worker/index.ts. */
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-signup]');
  if (link) navigator.sendBeacon('/api/click', JSON.stringify({ app: link.dataset.signup, button: link.dataset.place }));
});
export {};
