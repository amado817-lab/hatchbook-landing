import type { Faq } from '../config/faqs';
import { site } from '../config/site';

const u = (path: string) => new URL(path, site.url).href;
const org = { '@id': u('/#organization') };

export const organization = () => ({ '@type': 'Organization', ...org, name: site.name, url: u('/'), logo: u('/apple-touch-icon.png'), description: site.description });
export const website = () => ({ '@type': 'WebSite', '@id': u('/#website'), name: site.name, url: u('/'), publisher: org });
export const app = (name: string, path: string, description: string) => ({
  '@type': 'WebApplication', '@id': u(path) + '#app', name, url: u(path), description, publisher: org,
  applicationCategory: 'BusinessApplication', operatingSystem: 'Any (web browser)',
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
});
export const faqPage = (list: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
});
