import { article } from "../markdown";
import type { Post } from "../posts";

export const propertyMaintenance: Post = {
  slug: "ai-for-property-management-maintenance-requests",
  title: "AI for property management maintenance requests: triage, tradies and tenant updates",
  summary: "Maintenance requests arrive by phone, email and app, and some are emergencies. Here’s how AI can log and sort them, what Queensland’s repair rules mean, and where a manager decides.",
  published: "2027-06-10",
  updated: "2026-12-26",
  service: { label: "Our AI voice receptionist", href: "/services/ai-voice-receptionist" },
  ...article(`
AI for property management maintenance requests can log requests from calls, emails and messages, ask for the address, photos and access details, sort them into emergency and routine, and draft updates to tenants, owners and tradies. A property manager still approves work and spending. With us, a phone set-up costs $249 for a demo or $1,999 for one line, once, including GST. Call charges are extra.

## Maintenance is a stream of small messages

A property manager looks after many tenancies, and each one can raise repairs. Requests come in by phone, email, tenant apps and texts, often with missing details: no photos, no access times, or no clear description.

The risk is a genuine emergency sitting in a queue behind routine jobs. Sorting requests quickly and consistently matters more than answering them nicely.

## Emergency and routine repairs in Queensland

The [Residential Tenancies Authority](https://www.rta.qld.gov.au/during-a-tenancy/repairs) explains that Queensland tenancy law has two types of repairs, emergency and routine. Its [emergency repairs](https://www.rta.qld.gov.au/during-a-tenancy/repairs/emergency-repairs) page lists emergency repairs, including a burst water service, a blocked or broken toilet, a gas leak, a dangerous electrical fault, a serious roof leak and a failed hot water service.

The RTA also says the tenancy agreement must include the name and phone number of the nominated repairer, and whether the property manager, owner or nominated repairer is the first point of contact for emergency repairs. An AI phone line should follow what’s written in each agreement, not a single rule for every property.

If a tenant can’t reach the emergency contact within a reasonable time, the RTA says the tenant can arrange repairs up to a maximum value of four weeks’ rent. So a missed emergency call can become a cost and a dispute. This is general information, not legal advice.

## How triage can work

| Request | What AI does | Who decides |
|---|---|---|
| Burst pipe, gas leak, serious roof leak or dangerous electrical fault | Marks it emergency, contacts the emergency contact straight away | Property manager or nominated repairer |
| No hot water | Marks it emergency and alerts the manager, because a failed hot water service is on the RTA’s list | Property manager or nominated repairer |
| Dripping tap or broken cupboard door | Logs it as routine, asks for photos and access times | Property manager approves the work order |
| Request missing details | Asks the tenant for photos, access and a description | Nobody yet |
| Tenant asking for an update | Shares the status from the job record | Nobody, if the status is current |
| Dispute about who pays | Takes a message and passes it on | Property manager |

The AI should never promise a repair time or approve spending. It logs, sorts and passes on.

## Keeping tenants informed

Tenants often chase updates because they haven’t heard anything. Automation can draft a short update when a job is logged, booked or completed, for the manager to approve. Keep messages factual and don’t share one tenant’s details with anyone else.

Tenant details are personal information. The [OAIC’s small business guidance](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business) explains when the Privacy Act applies. Larger agencies are more likely to be covered, so check your position.

## Do the sum before you buy

Count maintenance requests and chasing for a month. Say your team handles 150 requests, and each takes 12 minutes of logging, chasing details and updating people. That’s 30 hours a month. If automation halves the admin on each request, you save 15 hours. At $40 an hour, that’s $600 a month, and a $1,999 set-up pays for itself in about three and a half months. Those figures are made up.

## Where it connects

Our [AI voice receptionist](/services/ai-voice-receptionist) can answer maintenance calls, collect details and pass emergencies to the right contact. Requests from email and forms can be logged and sorted with [workflow automation](/services/workflow-automation). If you use property management software, tell us what you use and we’ll check how it connects before you pay.

## What it costs

The $249 demo answers as your agency and collects maintenance details. The $1,999 set-up answers one line, logs requests, sorts emergencies and alerts the right contact. The $10,000 build covers several lines and connects your property management software. Sorting requests from email and forms is a separate set-up. All prices are one-off and include GST. See [all prices](/pricing).

## Who it suits

It suits an agency with a large rent roll, a steady flow of maintenance requests and a manager who can approve work orders each day. That’s the $1,999 set-up for one line. An agency with several offices or lines, or one that wants its property management software connected, would need the $10,000 build.

## When to skip it

Skip it if you manage a small number of properties and requests are rare. Skip it too if your emergency contacts and nominated repairers aren’t recorded properly, because the AI can only follow the contacts you give it.

## Before you switch it on

- Check each tenancy agreement for the nominated repairer and emergency contact
- Write the list of requests that count as emergencies, based on the RTA list
- Decide who is alerted for emergencies, and the back-up if they don’t respond
- Agree what updates tenants can receive automatically
- Test with a burst pipe call, a routine repair and a request with missing photos

## Frequently asked questions

### Can AI decide if a repair is an emergency?
It can sort requests using rules based on the RTA’s list, but a property manager should review urgent cases.

### Can it send tradies to a property?
It can draft a work order, but a property manager should approve work and spending.

### Does it work with property management software?
Sometimes. It depends on the software and what access it allows. We check before you pay.

### Can tenants still speak to a person?
Yes. A caller can ask for a person, and emergencies are passed to the right contact.
`),
};
