# Humanloop brand sheet

**Who it's for:** owners and managers of small Australian businesses who want jobs taken off their plate but don't trust software to act alone.
**How it should feel:** calm, exact, accountable.
**Story in one line:** the agent does the work, and a person signs it off.
**World it lives in:** the job docket. Typed by a machine, signed in pen.

## The one rule

Black is the machine. **Sage is the human.**
Anything on a sage background is a person's part: a decision, an approval, a visitor's own numbers, the contact phone. Don't use sage as decoration, or the idea stops working.

## Palette

| Name | Hex | Use |
|---|---|---|
| Black | `#000000` | Ground. Carries straight on from the hero. |
| Sage | `#C3D2A8` | The human's part only. Taken from the banner that used to sit under the hero. |
| Paper | `#F2F3EC` | One lighter section per page, for reading. Every second folder in the homepage deck. |
| Ink | `#161714` | The dark folders in the homepage deck, so they show against the black page. |
| Beam | `#0EA5E9` | The hero's light beam. Hairlines and the moving dot. Never a fill. |

Grey text is white or black at 60 to 75% opacity, not a separate colour.

## Type

| Face | Voice | Where |
|---|---|---|
| Inter | Body | The typed line in the hero, paragraphs, forms |
| Bricolage Grotesque | Us, talking | Headlines, big numbers |
| DM Mono | The machine | Run sheets and logs only |
| Nanum Pen Script | The human | Sign-offs only. A few words at most. |

## Signature elements

1. **The run sheet.** A typed log on black that stops at a sage sheet and waits for a person.
2. **The pen.** Hand-drawn rings, ticks and underlines, in `components/site/pen.tsx`. Only on something a person has decided.
3. **The loop.** One continuous line, half white (agent) and half sage (you). It comes from the logo.

4. **The folder deck.** The homepage is a pile of job folders. Each slides up, lands a little crooked and straightens, and its tab stays in view. Scrolling always comes to rest on a whole folder. One idea per folder: a picture first, one headline, one link. In `components/home/`.

Every folder explains itself with a small film: a headline, one line, and a picture that acts out the idea (a phone that answers a call, wasted ad money getting crossed out). If a card needs a second paragraph, the picture isn't doing its job. Films run three times, then stop on the frame that tells the whole story. The agent is always the loop, people are always sage.

No cartoons: no little houses, people, vans or coins. Build each picture from what the brand already has: black, the beam's light, the loop, big type, solid blocks and real-looking screens.

After a few seconds the next folder hops up with an arrow, so it's clear there's more.

The drink bottle and its bright scenes are pretend client work. Those colours only appear inside pictures of videos and photos.

5. **The lamp.** A glass bar with a white pill and a glow above it, from the hero. The top menu is the same glass: one floating piece that blurs what's behind it, never a filled strip. It turns to light glass with black words over light sections, and on the homepage the lamp follows the folder you're reading.

## Logo

Use `public/images/infinity-loop.gif` as it is, with the word Humanloop beside it. Don't redraw or recolour it.

## Words

Plain and specific. Say what the agent does and who signs it off.
No client names, quotes or results unless the client has agreed in writing and the number can be shown. Made-up details are labelled as examples.
Outside studies can back up a claim. Read the number at its source, name who ran it, and put its limits on the research page (`proofs` in `lib/research.ts`). Never let one look like our own result.
