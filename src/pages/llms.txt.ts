import { links, site } from '../config/site';
export const GET = () => new Response(`# ${site.name}

> ${site.description} Two web apps: Chicken Math 101 for backyard keepers and Hatchbook for breeders.

- [Compare the two apps](${site.url}/)
- [Chicken Math 101](${site.url}/chicken-math-101): free egg, sales and expense tracker for backyard flocks. Free, and staying free.
- [Hatchbook](${site.url}/breeders): bird, pen, pedigree and incubation records for poultry breeders. Free during beta. Works in the browser on phones and computers.
- [How to add the apps to a phone](${site.url}/add-to-phone): steps for each phone browser.

## Sign up

- [Chicken Math 101](${links.cm101SignUp})
- [Hatchbook beta](${links.hatchbookSignUp})
`);
