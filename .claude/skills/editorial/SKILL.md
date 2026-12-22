---
name: editorial
description: House style for the Vertical3D books. Use before writing or revising any prose here (topics, captions, chapter openings, panels, outlines, docs), and as a final pass over finished text. Covers American English and how to avoid prose that reads as AI-written.
---

# Editorial style

Write like a person who uses the program every day and is showing it to a colleague. The reader has the
editor open and wants to get something done.

## American English

- Use American spelling and Chicago-style punctuation: center, color, gray, modeling, labeled, license.
- Put a comma before the last item of a list: "a cube, a plane, and a cone".
- Double quotation marks, with periods and commas inside them.
- A label in the editor keeps the editor's spelling, even where it is British. Set it with `menu()` or
  `ui()`, so the check skips it.

## What makes prose read as AI-written

Any one of these can be fine. Several on a page give it away.

| Habit | Instead |
|---|---|
| **Matched fragments.** "Three arrows. Three rings. Three boxes." | Say something different about each one |
| **Groups of three by reflex**, in lists, adjectives, and clauses | Use as many as there are. Two is often right |
| **Contrast for effect.** "It's not a tool, it's a workflow." "Not just X, but Y." | State the point. Keep a contrast only when the reader would really have assumed the other thing |
| **A colon or dash that sets up a reveal.** "One thing decides this: the mask." | "The mask decides this." |
| **Aphorisms and tidy closing lines** that restate the paragraph | Stop when the information stops |
| **Every sentence the same short length** | Vary it. Join ideas that belong together with "because", "so", "which", or "while" |
| **Announcing.** "In this section we will look at", "It's worth noting that" | Start with the thing itself |
| **Praise and stock words**, such as `powerful`, `seamless`, `effortless`, `robust`, `delve`, `leverage`, `unlock` | Say what it does and let the reader judge |
| **Questions the writer answers.** "The result? A cleaner mesh." | "This gives you a cleaner mesh." |
| **A bold lead-in on every bullet or paragraph** | Use plain paragraphs. Bold is for captions and terms |
| **Hedging everything**, or balancing each point with its opposite | Recommend one way. Mention the other if someone will need it |
| **Tools with feelings.** "The mask cares about", "moya wants" | "The mask selects", "moya needs" |
| **Em dashes** | A comma, a period, or parentheses |

The cure for one habit should not become the next one. Text cut into short flat statements reads as
mechanical too.

## What to do

- **Be specific.** Name the part, the key, the number, and what the reader will see. "The upper end
  swings into the body" beats "the result may be unexpected".
- **Give the reason when it helps**, in the same sentence as the instruction.
- **Say what goes wrong**, and how to get out of it. Practical trouble is what a manual written by a user
  has and a generated one lacks.
- **Talk to the reader** as "you". Use contractions where you would say them aloud.
- **Give an opinion** where the book has one, such as which of two tools to reach for first.
- **Let topics differ.** Do not give every spread the same rhythm, the same panel, or the same opening
  sentence.
- **Never invent experience.** Do not write "in my years of production" or make up an anecdote, a quote,
  or a measurement. Every claim about the program has to be true of the pinned release.

## Example

Before:

> Three tools place everything in a scene. Each one draws handles on what you have selected, and you
> drag a handle to make the change. A handle's color names its axis: red for X, green for Y, and blue
> for Z.

After:

> Pick one of these tools and it draws handles on whatever you have selected. Drag a handle to make the
> change. The colors tell you which axis you are about to use: red is X, green is Y, and blue is Z.

## The final pass

1. Read the text aloud, or as if aloud. Rewrite any sentence you would not say to someone beside you.
2. Read only the first sentence of each paragraph and caption. If they share a shape, change some.
3. Cut the last sentence of each paragraph if it repeats the paragraph.
4. Check each instruction and claim against the pinned release's manual.
5. Run `npm run check`, then build and look at the page. New wording changes the fit.

For repository documents such as the README, the same rules apply, but tables and terse bullets are fine.
