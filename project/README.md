# humanloop.com.au

The Humanloop website. Next.js, in this `project/` folder.

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things are

| To change | Edit |
| --- | --- |
| Menu, phone, email, address | `lib/site.ts` |
| Services | `lib/services.ts` |
| Industries | `lib/industries.ts` |
| Prices | `lib/pricing.ts` |
| Worked examples and the homepage demo | `lib/examples.ts` |
| Common questions | `lib/faqs.ts` |
| Articles | `lib/posts.ts` |
| Privacy, terms, cookies, GDPR | `content/legal/` |
| The hero | `components/site/first-screen.tsx`, `app/components/code.demo.tsx`. Leave as is unless asked |
| Look and tone | `BRAND.md` |

A service, industry or article added to its file gets its own page and sitemap entry. Services and
industries also need a line in `lib/site.ts` to show in the menu.

## Contact form

Enquiries are emailed through [Resend](https://resend.com). Copy the names in `.env.example` into the
hosting settings. Until `RESEND_API_KEY` and `CONTACT_FROM` are set, the form tells visitors it didn't send
and offers an email link and phone number.

## Deploying

The live site is the Vercel project `humanloop-agency-v4`, which was last deployed by hand from the
command line and isn't connected to this repository. To connect it, set the root directory to `project`.
