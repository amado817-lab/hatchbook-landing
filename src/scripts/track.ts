/** Counts sign-up clicks in Vercel Web Analytics: which app, and which button. No cookies or personal details. */
declare global { interface Window { va?: (...args: unknown[]) => void; vaq?: unknown[][] } }

window.va ??= (...args) => { (window.vaq ??= []).push(args); };

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-signup]');
  if (link) window.va!('event', { name: 'Sign-up click', data: { app: link.dataset.signup, button: link.dataset.place } });
});
export {};
