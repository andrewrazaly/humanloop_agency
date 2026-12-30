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
| Phone, email, address, Industries and Research menus | `lib/site.ts` |
| Menu order | `lib/nav.ts` |
| Page titles and descriptions in Google | `lib/seo.ts` |
| Facts for search engines (schema) | `lib/schema.ts` |
| The summary AI tools read | `lib/llms.ts` |
| Newer articles, in Markdown | `lib/articles/`, listed at the top of `lib/posts.ts` |
| Services | `lib/services/`, one file per group. `index.ts` sets the order |
| Research page results and our own tests | `lib/research.ts` |
| Industries | `lib/industries.ts` |
| The $249, $1,999 and $10,000 prices | `lib/services/levels.ts` |
| What each service gets at each price | `lib/services/packages.ts` |
| Homepage cards: order, tabs and colours | `app/page.tsx` |
| Homepage cards: words and pictures | `components/home/` |
| How the little films on the cards work | `components/home/story.tsx` |
| How the homepage snaps when you scroll | `components/home/snap.ts` |
| Worked examples and the homepage demo | `lib/examples.ts` |
| Common questions | `lib/faqs.ts`, with one drawing each in `components/site/faq-pictures.tsx` |
| The phone in the contact section | `components/site/text-us.tsx` |
| Articles | `lib/posts.ts` |
| Privacy, terms, cookies, GDPR | `content/legal/` |
| The hero | `components/site/first-screen.tsx`, `app/components/code.demo.tsx`. Leave the beam, sparkles and typing as they are |
| Look and tone | `BRAND.md` |

A service, industry or article added to its file gets its own page and sitemap entry. A new service also
goes in the order list in `lib/services/index.ts`, which puts it in the menu, and needs its three packages in
`lib/services/packages.ts`. A new industry needs a line in
`lib/site.ts`. Every new page also needs a title and description in `lib/seo.ts` (the build stops without one)
and a line in `lib/llms.ts` (articles add themselves).

An article with a future `published` date stays hidden, and so do links to it. Pages refresh every hour, so it
appears on that date (Brisbane time) without a deploy. To hold one back, move its date. The build stops if an
article still has a [VERIFY] note in it.

In articles, industry pages and the extra parts of service pages, write a link as `[words](/address)`.

## Google

The sitemap is `/sitemap.xml`. It lists three others, for core pages, services and articles, built from the files
above by `lib/sitemap.ts`. Each entry carries the date its words last changed.
Google ignores those dates if they aren't accurate, so update `updated` (or the list in `lib/sitemap.ts`) when
you edit a page, and leave it alone when you don't.

After the site is live, add it in [Search Console](https://search.google.com/search-console) and submit
`https://www.humanloop.com.au/sitemap.xml`. To verify with an HTML tag, put its code in
`GOOGLE_SITE_VERIFICATION`. DNS verification needs nothing here.

Taps on phone, text and email links are sent to Google Analytics as `contact_call`, `contact_text` and
`contact_email`. Mark them as key events there to count them as leads.

The author’s name, title and profile links are in `lib/site.ts`. Their page is `/authors/andrew-razaly`.

Still to add once the owner confirms them: the postcode in `lib/schema.ts`, official profile links in `lib/site.ts`, and first publish dates for the three oldest articles in `lib/posts.ts`.

## Contact form

Enquiries are emailed through [Resend](https://resend.com). Copy the names in `.env.example` into the
hosting settings and redeploy. `RESEND_API_KEY` and `CONTACT_FROM` turn on the form on the ad pages. The contact
page and homepage keep the phone that writes a text or email, unless `CONTACT_FORM` is also `on`.

## Ad pages

`/get/ai-receptionist` is only for ads. It is hidden from Google and left out of the sitemap, menus and `llms.txt`
on purpose. Its form asks for a name, business, phone and missed calls. The email that arrives also says which ad the
person came from, if the ad link carries `utm_` tags or a Google or Facebook click id.

Each form that sends counts as `generate_lead` in Google Analytics. Mark it as a key event there.

## Deploying

The live site is the Vercel project `humanloop-agency-v4`, which was last deployed by hand from the
command line and isn't connected to this repository. To connect it, set the root directory to `project`.
