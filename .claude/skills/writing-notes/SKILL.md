---
name: writing-notes
description: Use when writing, rewriting or reviewing a note for the site's Notes section (src/notes.ts), or any short reflective post in Jacky's voice — project lessons, coffee chat takeaways, AI learning diary entries. Covers structure, bilingual en/zh drafting, desensitizing people and companies, and the anti-slop pass before publishing.
---

# Writing notes in Jacky's voice

Notes are short first-person essays (500–900 English words) that show how Jacky thinks: one idea, the evidence for it, what it cost, what changed. A recruiter should finish a note knowing one concrete thing Jacky can do and one mistake Jacky learned from.

The two oldest notes in `src/notes.ts` (`score-by-cost-of-error`, `test-the-scorer`) are the reference for tone and length. Read one before writing.

## 1. Pick one claim

Write the title as the claim itself, an instruction or a finding, not a topic.

- Good: "Score AI extraction by what a mistake costs", "Ship the skeleton before the spec"
- Weak: "Thoughts on evaluation", "My coffee chat learnings"

The summary (one or two sentences) states the surprise or the turn: what I believed, what happened, what I do now. If you cannot write that sentence, the note is not ready.

## 2. Structure

Use 3–5 short `h` sections. Common shapes:

| Kind | Sections |
| --- | --- |
| Project lesson | What I was building → what went wrong or surprised me → what I changed → what the numbers said → what I would still change |
| Conversation takeaways | What I went in asking → what they asked back → the one idea that changed my plan → where I disagree or am unsure → what I am doing differently |
| Learning diary | What I tried → what I expected → what happened → what I now believe, and how sure I am |

Always end with a limit: what is not proven yet, what I would do differently, or the next thing to earn. A note that only reports wins reads as marketing.

## 3. Evidence rules

- Every number needs its denominator and scope: "8 of 249 critical values", not "60% fewer errors" on its own.
- Say how it was checked (same outputs re-scored, fresh run, real browser, CI).
- Separate what happened, what someone else said, and what I infer. Mark inference: "I think", "my guess".
- Only facts from the source (repo, Notion page, transcript). Never upgrade a claim: "supported" stays "supported", a target missed stays missed.
- If the source flags a reflection as drafted by an assistant and not yet confirmed by Jacky, keep it in the draft and list it in the PR for Jacky to confirm or rewrite.

## 4. Desensitize anything about other people

For coffee chats, interviews, teammates, classes:

- No names, initials, companies, schools, teams, titles specific enough to identify someone, cities, dates of the meeting, or numbers they shared (salaries, funding, headcount).
- Describe people by role class only: "a PM at a large consumer app", "a founder who had raised several rounds", "an AI PM who works with researchers".
- Merge several conversations into one note when a single one would be recognizable. Say so: "from several conversations this autumn".
- Do not paraphrase their personal stories in detail; keep only the transferable idea.
- Jacky's own employers and course codes: leave out unless the note needs them; prefer "my e-commerce strategy internship", "a class team project".
- Never include anything that sounds like a promise, referral or feedback on a specific application.

## 5. Voice

From the two reference notes, plus the editing rules in blader/humanizer and hardikpandya/stop-slop (both MIT), which follow Wikipedia's "Signs of AI writing":

- Plain words, active voice, first person. Name who did the action.
- Short paragraphs. Mix sentence lengths. Use as many list items as the meaning needs, not three by habit.
- Concrete over abstract: a field, a test, a page, a question someone asked.
- No em dashes; use a period, colon, comma or parentheses.
- Cut: "not X, but Y" setups that add no claim, one-line dramatic closers, "Let's dive in", "Here's the thing", "At its core", "In conclusion", "testament", "landscape", "pivotal", "crucial", "delve", "showcase", stacked hedges, decorative bold, emoji headings, title case headings.
- No inflated endings ("the future looks bright"). End on a limit or a next step.
- Read it aloud. Rewrite any sentence you would not say to a friend.

## 6. Bilingual

Every block is `{ en, zh }`. Write the Chinese as Chinese, not a translation: shorter sentences, 中文标点（，。：“”）, Arabic numerals, keep product names in English where the site already does (Dayweave, TouTouLe = 投投乐). Use the same facts and numbers in both. The build fails if a language is missing.

## 7. Wiring a note into the site

1. Add the object to `NOTES` in `src/notes.ts` (newest first). `project` is optional; a note without one sets `topic`.
2. Add `/notes/<slug>` to `src/meta.json` with a one-line description.
3. Set `credit` when the draft was substantially written with an AI tool, naming the tool and that it was done at Jacky's direction.
4. `npm run build` (checks both languages and types). Open `/notes/<slug>` in both languages at desktop and phone width.

## 8. Final pass checklist

- [ ] Title is a claim; summary states the turn
- [ ] One idea; 3–5 sections; ends on a limit or next step
- [ ] Every number has a denominator and a source
- [ ] Nobody else is identifiable; no company, name, date or figure from a conversation
- [ ] No em dashes or stock AI phrases (search `—`, "not just", "testament", "landscape", "crucial")
- [ ] English and Chinese say the same thing
- [ ] Reflections Jacky has not confirmed are listed in the PR for review
