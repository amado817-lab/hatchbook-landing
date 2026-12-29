/** Shown on the pages and repeated in their structured data. Answers may contain links. */
export interface Faq { q: string; a: string }

const birds: Faq = { q: 'Which birds can I track?', a: 'Chickens, ducks, quail, turkeys, geese and pigeons. There is also an “Other” choice for anything else you keep.' };

export const homeFaqs: Faq[] = [
  { q: 'What is the difference between Chicken Math 101 and Hatchbook?', a: 'Chicken Math 101 tracks a flock as a whole: eggs, sales, expenses and bird counts. Hatchbook tracks each bird, plus pens, pedigrees, incubation and health.' },
  { q: 'Are the apps free?', a: 'Chicken Math 101 is free and will stay free. Hatchbook is free during its beta, and its pricing will be announced before the public launch.' },
  { q: 'Can I start with one and move to the other?', a: 'Yes. Start with Chicken Math 101 and move to Hatchbook when you begin breeding. Save a move file in Chicken Math 101’s Settings, then import it in Hatchbook. Your eggs, sales and expenses carry over. Hatchbook tracks each bird, so a flock count becomes a note on a new pen, and you add your birds when you’re ready.' },
  birds,
  { q: 'Do I need to install anything?', a: 'No. Both apps run in your web browser. You can also <a href="/add-to-phone">add them to your phone’s home screen</a>.' },
];

export const cm101Faqs: Faq[] = [
  { q: 'Is Chicken Math 101 free?', a: 'Yes. Chicken Math 101 is free, and it will stay free.' },
  birds,
  { q: 'Can I use it on my phone?', a: 'Yes. It runs in your phone’s web browser, and you can <a href="/add-to-phone">add it to your home screen</a> like an app.' },
  { q: 'What if I start breeding or hatching?', a: 'Look at <a href="/breeders">Hatchbook</a>. It keeps a record for each bird and adds pens, pedigrees and incubation. You can bring your eggs, sales and expenses with you: save a move file in Settings, then import it in Hatchbook. A flock count becomes a note on a new pen, not a list of birds.' },
];

export const breederFaqs: Faq[] = [
  { q: 'Does Hatchbook work on my phone?', a: 'Yes. It runs in your phone’s web browser, and you can <a href="/add-to-phone">add it to your home screen</a> like an app. Your records are the same on your phone and computer.' },
  { q: 'How do I calculate hatch rate?', a: 'Divide the chicks hatched by the eggs set, then multiply by 100. For example, 30 chicks from 42 eggs is a 71% hatch rate. Hatchbook works it out for each batch and pen.' },
  { q: 'Is Hatchbook free?', a: 'Yes, during the beta, with every feature included and no credit card needed. Pricing will be announced before the public launch, and beta users get advance notice and a discount.' },
  { q: 'Can I import and export records?', a: 'You can import your bird list from a CSV or Excel file. You can export birds, eggs, sales, health records and reports to CSV. You can also import a move file from Chicken Math 101 with your eggs, sales and expenses. A flock count becomes a note on a new pen, not a list of birds.' },
  birds,
];
