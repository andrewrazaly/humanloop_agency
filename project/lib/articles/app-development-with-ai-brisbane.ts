import { article } from "../markdown";
import type { Post } from "../posts";

export const appDevelopment: Post = {
  slug: "app-development-with-ai-brisbane",
  title: "App development in Brisbane: when a spreadsheet can’t hold the job any more",
  summary: "Some jobs outgrow spreadsheets and shared inboxes. Here’s when a small internal app makes sense, what AI can add, and how to scope it before you spend.",
  published: "2027-05-18",
  updated: "2026-12-26",
  service: { label: "Our app development", href: "/services/app-development" },
  ...article(`
App development in Brisbane for a small business usually starts with an internal tool: a simple app that replaces a spreadsheet several people edit, or a form-and-approval process spread across email. AI can add features such as reading documents or drafting notes, but the app has to fix the core job first. With us, a clickable sketch costs $249 and a small internal tool that does one job costs $1,999, once, including GST.

## Signs the spreadsheet has run out

Spreadsheets are fine until several people edit them at once, versions multiply, and nobody knows which copy is current. Other signs include jobs tracked in someone’s inbox, approvals given by reply-all, and reports rebuilt by hand every Friday.

An app helps when the problem is the process, not the data. If the spreadsheet works and only one person uses it, leave it alone.

## Try the tools you already pay for first

Before building anything, check whether your current software can do the job. Many accounting, job management and CRM tools have forms, approvals and simple workflows built in. A setting you haven’t turned on is cheaper than an app.

If the job needs to connect systems that don’t talk to each other, [workflow automation](/services/workflow-automation) may be enough without building an app at all.

## What to build, and what to leave out

| Need | Small internal tool | Full app |
|---|---|---|
| One team tracks jobs or requests | Yes | Not needed |
| Approvals with a record of who approved | Yes | Not needed |
| Customers log in and pay | Sometimes | Often |
| Works offline in the field | Sometimes | Often |
| Listed on the App Store or Google Play | Rarely needed | Yes |
| Several user types and permissions | Limited | Yes |

Most small businesses need the left column. A web app that staff open in a browser is often enough, and it avoids app store reviews and updates.

## Where AI fits in an app

AI is useful inside an app when it removes reading or typing: pulling details from a photo of a form, summarising notes from a site visit, or suggesting a category for a request. It should suggest, and a person should confirm, especially where money or safety is involved.

The [OAIC’s guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) is worth reading before an app sends personal information to an AI service. If the app stores customer details, the [OAIC’s small business page](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains when the Privacy Act applies. The [business.gov.au guidance on protecting customer information](https://business.gov.au/online-and-digital/cyber-security/protect-your-customers-information) is a useful checklist for securing accounts and access. This is general information, not legal advice.

## Do the sum before you buy

Count the hours lost to the current process. Say three staff each lose two hours a week chasing versions, re-entering data and rebuilding reports. That’s six hours a week. At $45 an hour, that’s $270 a week, or about $14,000 a year. A $1,999 tool pays for itself quickly if it removes most of that, but only if staff actually use it. Those figures are made up.

Ask any developer, including us, what happens after launch: hosting costs, fixes, and who makes changes when your process changes.

## Scoping before you spend

Write down who will use the app, the one job it must do, and what “done” looks like. Sketch the screens on paper. List the systems it must connect to. A clickable sketch lets you test the flow with staff before paying for a build.

Our [app development](/services/app-development) service starts with that sketch. See [examples](/examples) of how we map a job step by step.

## What it costs

The $249 option is a clickable sketch of your idea. The $1,999 option is a small internal tool that does one job. The $10,000 option is a first full version for staff or customers. All prices are one-off and include GST. Hosting and software are paid to those providers. See [all prices](/pricing).

## Keep the first version small

The first version should do one job well. It’s tempting to add dashboards, notifications and reports before anyone has used the core screens. Extra features add cost and make testing harder.

Ask the staff who do the job to use the sketch, then the first version, on real work for a week or two. Their complaints will show what matters. Once the core job works, decide which extra features are worth adding, and which can stay in the tools you already use.

## Who it suits

It suits a Brisbane business where several people share a process that has outgrown spreadsheets and email, and where existing software can’t fill the gap. A small internal tool at $1,999 fits one job for one team. A customer-facing app with logins and payments would need the $10,000 build.

## When to skip it

Skip a custom app if your current software can do the job with a setting or add-on, or if only one person uses the spreadsheet. Skip it too if the process changes every few weeks, because the app will be out of date before it’s finished.

## Before you switch it on

- Write down the one job the app must do, and who will use it
- Check whether your current software already has the feature
- Sketch the screens and test the flow with the staff who’ll use it
- List the systems it must connect to, and who controls access
- Agree who maintains it after launch, and what hosting costs

## Frequently asked questions

### Do we need an app in the App Store?
Usually not for internal tools. A web app that staff open in a browser is often enough and easier to update.

### Can you add AI to an existing app?
Sometimes. It depends on the app and what access it allows. We check before you pay for anything.

### How long does a small internal tool take?
It depends on the job and the systems involved. A clear scope and a tested sketch keep it shorter.

### Who owns the app?
We’ll set out ownership in writing before work starts. Ask any developer the same question.
`),
};
