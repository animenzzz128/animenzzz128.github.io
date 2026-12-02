---
name: writing-notes
description: Use when writing, rewriting or reviewing a note for the Notes section of Jacky's site (src/notes.ts), or any short reflective post in Jacky's voice, such as a project lesson, coffee chat takeaways or an AI learning diary entry. Covers gathering material, picking a claim, depth, evidence and hedging, desensitizing people and companies, English and Chinese voice rules, testing on a fresh reader, and wiring the note into the site.
---

# Writing notes in Jacky's voice (v2)

Notes are short first-person essays (500–900 English words) that show how Jacky thinks: one idea, the evidence for it, what it cost, what changed. Write for one reader: a hiring manager for an AI product or strategy role who is not an engineer. After one note they should know one concrete thing Jacky can do and one mistake he learned from.

Read one of the two oldest notes in `src/notes.ts` (`score-by-cost-of-error`, `test-the-scorer`) before writing. They set tone and length.

## 1. Gather the material first

- List the real material from the source (repo, Notion page, transcript, chat) before drafting: numbers, artifacts, Jacky's own words, events. If it won't give roughly three concrete facts per section across 500 words, write a shorter note or ask Jacky for more. Never pad.
- Never invent scenes, feelings or motives. No time of day, setting, gesture, feeling ("late one night", "I was frustrated") or reason ("because I wanted…") that the source does not contain.
- Sentences that give an opinion or a feeling use Jacky's wording from the source. Where it is missing, leave a bracketed question in the draft (`[Jacky: why did you pick X?]`) and list it in the PR. Do the same for any reflection the source marks as assistant-drafted and not yet confirmed.

## 2. Pick one claim and sharpen it

- The title is the claim itself, an instruction or a finding. Good: "Score AI extraction by what a mistake costs", "Ship the skeleton before the spec". Weak: "Thoughts on evaluation", "My coffee chat learnings".
- A competent PM should be able to disagree with the title. If nobody would ("Evaluation matters"), name the trade-off chosen and what it cost. Make the claim as strong as the evidence allows and no stronger, and don't add controversy the evidence can't carry.
- The summary (one or two sentences) states the turn: what I believed, what happened, what I do now. If you cannot write it, the note is not ready.
- Each `h` heading is a claim or finding too, so a recruiter who reads only the title, summary and headings gets the argument. The note and each section open on the scene, the number or the event, and the first sentence never restates the heading. Explanation comes after the example.
- One idea per note. If a second idea stands on its own, it is a second note.

## 3. Depth: a lesson, not a list of tips

A tip list says what to do. A deep note shows why Jacky believes it and what it took to learn. Check the draft for these; the first three are required.

1. **A reversal.** What I believed or did before, and the event that changed it ("I described my projects by their features, until an AI PM's account of the job showed me that the evaluation is what a hiring manager can judge"). Without a before, there is no lesson.
2. **A cost paid.** What the old way cost, in units: most of a plan rewritten in the first week of building, three correct outputs scored as failures, stacked PRs that took longer to untangle than the change itself. A lesson that cost nothing reads as advice copied from someone else.
3. **The mechanism.** Why the lesson works, one causal step below the rule. "Deploy in week one" is a tip. "Deploy problems found in week one are isolated; found later, they mix with feature bugs and can't be told apart" is the reason, and it tells the reader when the rule stops applying.
4. **A rejected alternative.** What else I could have done and what it would have cost ("changing the prompt would have taught the model to satisfy a broken rule"). It shows judgment and answers "why didn't you just…" before an interviewer asks.
5. **A changed behaviour, with evidence it held.** What I do now and a sign it works: the same outputs re-scored, a test that fails when the config is reverted, the next project. A "what I do now" list with no evidence is a resolution, not a lesson.
6. **A limit.** Where it has not been tested, named as missing evidence (see §5).

Hide the story and read only the takeaways. If they would fit any blog post on the topic, attach each one to the event that taught it, or cut it. Then name the question each paragraph answers, and cut a paragraph that answers none or repeats another. If two paragraphs could swap places without loss, the note is not moving forward; reorder it as what happened → what it showed → what I changed.

## 4. Structure

Use 3–5 short `h` sections and end on a limit or a next step. A note that only reports wins reads as marketing.

| Kind | Sections |
| --- | --- |
| Project lesson | What I was building → what went wrong or surprised me, and what it cost → why it happened → what I changed, and the option I rejected → what the numbers said → what is still unproven |
| Conversation takeaways | What I went in asking → what they asked back → the one idea that changed my plan → where I disagree or am unsure → what I do differently now |
| Learning diary | What I tried → what I expected → what happened, and why → what I now believe, and how sure I am |

These are shapes. The `h` text itself is still a claim (§2).

## 5. Evidence and hedging

- Every number has a denominator and scope ("8 of 249 critical values", not "60% fewer errors" alone) and says how it was checked (same outputs re-scored, fresh run, real browser, CI).
- Put the number where the adjective was. When the source has a figure, it replaces "significantly", "much faster", "most" or "nearly all"; don't lead with the adjective and add the number after. With no number, drop the comparative and say what changed. Write changes as from → to ("from 20 to 8 of 249"), never "N times fewer".
- Name the artifact behind each claim (the eval table, the failing test, the acceptance checklist, the PR template) so an interviewer can ask to see it. Never mention an artifact the source doesn't show.
- Separate what happened, what someone else said, and what I infer.
- Attribution follows the record. When a log or issue records a choice without saying who made it, write what the record shows ("the agent compared the two options the acceptance criteria named and chose X; I approved it at merge"). Don't upgrade that to "I decided", and don't shrink the role the record does show into a closing disclaimer. State the split of work once, near the top, in active voice.
- A gap someone named is not something I did. "They saw no cross-team leadership on the page" never becomes "my cross-team work did not show".
- Check the order of events and who said what against the source's timestamps. A transcript often shows the person asked about bullets first and mentioned titles later, or meant one internship, not "one experience after another".
- Hedge once, by naming the missing evidence: "I have only tried this on solo projects", "one run, not repeated". State verified results flatly. Cut "in some cases", "to some extent", "arguably" and stacked hedges. When confidence must be graded, use one fixed scale (certain, likely, possible, unlikely). Write advice as what I do now and where it held, not as a universal "you should".
- Say failures plainly: "it broke", "the target was missed", not "challenges came up".
- Never change a claim's strength in drafting, translating or editing. Keep negation, scope, conditions, attribution and certainty: "supported" stays "supported", a plan never becomes done, a guess or a unit conversion never becomes fact. Flag a missing source to Jacky outside the text instead of filling the gap.
- If a later run changes a published number or claim, update both languages and add a dated line at the end (`Updated <Mon YYYY>: <what was re-run>, <old> → <new>`). Never swap numbers quietly.

## 6. Desensitize anything about other people

For coffee chats, interviews, teammates and classes:

- No names, initials, companies, schools, teams, titles specific enough to identify someone, cities, meeting dates, or numbers they shared (salaries, funding, headcount).
- Describe people by role class only: "a PM", "an AI PM", "a founder", "a strategy analyst". Leave out employer type, team focus and funding history too; combined with Jacky's school on the site, they can identify a classmate or an alum.
- Merge several conversations into one note when a single one would be recognizable, and say so ("from several conversations this autumn"). Keep the transferable idea, not their personal story.
- Leave out Jacky's employers and course codes unless the note needs them; prefer "my e-commerce strategy internship", "a class team project".
- Never include anything that sounds like a promise, a referral or feedback on a specific application.

## 7. Voice (both languages)

- Plain words, active voice, first person, positive form. Name who acted, and where the agent and I both acted, say which did what. Turn nominalizations back into verbs: "made a decision to run an evaluation" → "I decided to test"; "drive alignment" → who agreed to what.
- Gloss every technical term (CSRF, squash-merge, SDK, sampling, staging) in plain words in the same sentence on first use, or cut it. If you can't define it in one clause, remove it.
- One topic per paragraph, short paragraphs. Put the word that matters at the end of the sentence. Split English sentences over about 30 words unless the split breaks the logic.
- No em dashes in English and no 破折号 (——) in Chinese. Use a period, a comma or parentheses instead.
- A colon only introduces a list or example the sentence has promised. No reveal colons ("The rule:", "taught me this the expensive way:", "Here is what I kept:") and no stub sentence before a list ("A few things stood out:"); state the content. Lists under four items usually become one sentence.
- "Not X, but Y" (不是…而是) only when correcting a belief someone actually held, and the note says who held it. Otherwise say Y.
- Filler: search "actually", "really", "just", "very" and "truly", and keep one only where it contrasts with a belief stated in the note.
- Cut stock phrases ("Let's dive in", "Here's the thing", "At its core", "In conclusion", "testament", "landscape", "pivotal", "crucial", "delve", "showcase"), decorative bold, emoji headings and title-case headings.
- No fake vulnerability arcs, biography padding, one-line dramatic closers, inflated endings ("the future looks bright") or closing questions that invite comments.
- Don't try to sound human by adding things. No inserted colloquialisms (说白了, 吧, 呢), typos, synonym rotation or word swaps from a list. Don't delete rhetorical questions or metaphors, and don't chop sentences into uneven lengths for rhythm; neither separated human from AI text in the measured corpus.
- Read it aloud. Rewrite any sentence you would not say to a friend.

## 8. Chinese

Every block is `{ en, zh }` with the same facts, numbers and hedges. Write the Chinese as Chinese, not a translation, and keep product names as the site does (Dayweave; TouTouLe = 投投乐).

- 排版: a half-width space between Chinese and Latin letters or Arabic numerals ("AI 编程 agent", "249 个"); none between a number and % or °, and none beside full-width punctuation ("MacBook Air。"). Official casing (GitHub, TypeScript, Next.js). This must print nothing: `rg -o "zh: '[^']*'" src/notes.ts | rg "[一-鿿][A-Za-z0-9]|[A-Za-z0-9][一-鿿]"`.
- 标点: full-width （，。：；“”）. 顿号 between list items even when they are English ("PRD、技术规格和评测规格"), with 和 before the last. No ！ and no repeated punctuation. Ellipsis is ……. A sentence-final 。 goes after the closing ）. No 。，；： at the end of a title or heading. Clock times use a half-width colon (8:00).
- 数字: 增加到 gives the new value and 增加了 the increment. Never 降低 N 倍 or 减少 N 倍; write "从 9 降到 2" or "降低了 78%". Units on both ends of a range ("9 个～12 个" or "9 到 12 个"), and thousands separators from 1,000 up (3,600).
- 翻案腔: 这不仅是…更是, 与其说…不如说, 看似…实则, 说到底 and "问题不只在于 A，更在于 B" are the same move as 不是…而是 (§7). Say B directly.
- A paragraph after the first must not open with a comment that points at nothing (关键在于, 更重要的是, 值得注意的是, 真正的问题是, 有意思的是). Add 这 or 那 to tie it back, or merge it into the end of the previous paragraph. Delete 说白了, 说穿了 and 先说结论; trading one opener for another keeps the tic.
- Prompt colons ("我定下的规则是：", "它最核心的承诺是：", "核心是：", "一句话总结：", "以下几点：") become a direct sentence ("我定下的规则是先只换通道"). This is the most frequent tell in Claude's Chinese. Check the new note's zh strings for `是：|总结：|几点：`.
- 翻译腔, fixed when two or more stack up in one paragraph: split long 的 chains before a noun; turn "当…时" into "…的时候" or "要是…"; drop "对于…来说" shells; drop sentence-initial 此外, 然而, 因此 used as signposts (keep 但 or 所以 for real turns); merge "这意味着" or "这表明" when it restates the previous sentence; drop a repeated 我 unless it separates what I did from what the agent did.
- 黑话 and empty elevation: replace 赋能, 抓手, 闭环, 底层逻辑, 顶层设计, 颗粒度, 拉通, 对齐 (as a vague verb), 沉淀, 打造, 助力, 心智, 链路 and 落地 (when it hides what shipped) with the concrete action, keeping precise technical senses (闭环控制). Delete 标志着, 彰显, 意义深远, 里程碑, 综上所述, 总而言之, 未来可期, 让我们拭目以待. "扮演着…角色" and "发挥着…作用" become 是, 负责 or 能; "进行测试" becomes "测试".
- 句长: keep each comma segment to about 20 characters, split sentences over about 60 characters, and never run a whole paragraph as one comma chain (一逗到底). 其, 该, 此 and 这 each point to exactly one thing.
- Term map, one name per thing: eval → 评测, scorer → 评分器, validator → 校验器, acceptance criteria → 验收标准, extraction → 抽取, hallucination → 幻觉, false negative → 漏报. Keep agent, PR, review, staging and coffee chat in English. Don't rotate 评测, 评估 and 测评 within a note. Gloss an English term a Chinese recruiter may not know once, on first use ("staging（预发布）环境"), then use it bare.

## 9. Test before publishing

**Reader test.** Give a fresh subagent only the note text (English, then Chinese in a separate run), with no repo, summary or other context. Ask it to:

1. State the claim in one sentence.
2. Name one thing Jacky can do and one mistake he learned from.
3. List every term it could not define.
4. Name any person, company, school or date it could identify, other than Jacky and his own projects.
5. List what a hiring manager would still ask.
6. Quote sentences that undersell or oversell Jacky, and say which.

Revise and retest if (1) or (2) doesn't match the summary, or if (3) or (4) is not empty. Use (5) to find hidden prerequisites, the most common failure, and add the missing point or qualification. Use (6) to balance the note: a stack of caveats reads as a weak candidate, and a claim without its scope reads as a strong one who can't be trusted.

**Fact check.** Give a third fresh subagent the draft and the sources (repo, issues and PRs, transcripts, Notion pages). Ask it to check every claim for strength, scope, attribution and order, and both languages for the same hedges. Run it again after each revision: in December 2026 every revision round of the first two notes turned up new overstatements that the previous round had introduced.

**Copyedit pass.** Give another fresh subagent the draft and §§5–8 of this skill. Ask for flags only: rule violations, overused passive voice, repeated phrasing, filler, sentences over the length limits, paragraphs in the wrong order, and sentences that carry no weight. Take its flags, never its rewrites, and ignore any praise.

## 10. Wiring a note into the site

1. Add the object to `NOTES` in `src/notes.ts` (newest first). `project` is optional; a note without one sets `topic`.
2. Add `/notes/<slug>` to `src/meta.json` with a one-line description.
3. Do not add a `credit` line to notes. Jacky handles AI drafting attribution separately, in another form.
4. Run `npm run build` (checks both languages and types). Open `/notes/<slug>` in both languages at desktop and phone width.

## 11. Final checklist

- [ ] Material listed first; nothing invented; unconfirmed opinions bracketed and listed in the PR
- [ ] Title is a claim someone could disagree with; summary states the turn; headings read alone as the argument
- [ ] Reversal, cost and mechanism present; one rejected alternative; ends on a limit or next step
- [ ] Every number has a denominator, a check and an artifact; no adjective where a number exists
- [ ] Hedges name the missing evidence; failures stated plainly; no claim upgraded
- [ ] Nobody else is identifiable; no company, name, date or figure from a conversation
- [ ] No `—`, `——`, reveal colons, stub sentences, stock phrases or filler (search for them)
- [ ] zh spacing check prints nothing; terms follow the map; no 翻案腔, 黑话 or prompt colons
- [ ] Reader test passed in both languages; copyedit flags resolved
- [ ] English and Chinese say the same thing, with the same hedges

## Sources

All ideas are paraphrased. Nothing is copied from sources that are copyrighted or carry no license.

- blader/humanizer, https://github.com/blader/humanizer (MIT): AI-writing tells behind §7.
- hardikpandya/stop-slop, https://github.com/hardikpandya/stop-slop (MIT): stock phrases and structures behind §7.
- Wikipedia, Signs of AI writing, https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing (CC BY-SA 4.0): the catalogue both of the above follow.
- anthropics/skills doc-coauthoring, https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring (repo README says Apache-2.0; the folder has no LICENSE file, so unconfirmed): reader test, hidden prerequisites, every sentence carries weight.
- anthropics/skills internal-comms, https://github.com/anthropics/skills/tree/main/skills/internal-comms (Apache-2.0, per-skill LICENSE.txt): metrics-first already covered; discernment-nudge does not apply.
- obra/superpowers writing-skills, https://github.com/obra/superpowers/tree/main/skills/writing-skills (MIT): test on the intended reader; one strong example.
- obra/the-elements-of-style, https://github.com/obra/the-elements-of-style (no LICENSE file; the Strunk 1918 text is public domain): positive form, one topic per paragraph, emphasis at the end, subagent copyedit.
- affaan-m/ECC article-writing, https://github.com/affaan-m/ECC/tree/main/skills/article-writing (MIT): lead with the concrete, proof over adjectives, banned arcs and closers, every section adds something.
- jbaruch/blog-writer tone guide, https://tessl.io/registry/jbaruch/blog-writer/1.1.4/files/references/tone-guide.md (no license file; all rights reserved): don't soften failures; replace adjectives with facts; no invented experience.
- dhruvbaldawa/ccconfigs blog-writing and richtabor/agent-skills technical-writing, https://github.com/dhruvbaldawa/ccconfigs (no license files; all rights reserved): draft from listed material; anti-patterns outrank style.
- op7418/Humanizer-zh, https://github.com/op7418/Humanizer-zh (MIT): keep negation, scope and certainty; Chinese stock-phrase checks.
- tangwenwen-md/chinese-de-ai-writing, https://github.com/tangwenwen-md/chinese-de-ai-writing (MIT; small repo, evidence from a corpus that is not public): measured Chinese tells, changes not to make, material-first drafting.
- sparanoid/chinese-copywriting-guidelines, https://github.com/sparanoid/chinese-copywriting-guidelines (MIT): spacing, punctuation, casing.
- ruanyf/document-style-guide, https://github.com/ruanyf/document-style-guide (public domain): sentence length, 顿号, numbers, pronoun reference, term glosses.
- Paul Graham, How to Write Usefully; Write Simply; Putting Ideas into Words, http://paulgraham.com/useful.html (copyrighted): claims as strong as true, the neutral-stranger reread.
- Julia Evans, Patterns in confusing explanations and related posts, https://jvns.ca/blog/confusing-explanations/ (copyrighted): one reader, defined terms, plain uncertainty, rejected alternatives.
- Simon Willison, AI writing policy, https://simonwillison.net/2026/Mar/1/ai-writing/ (copyrighted): "I" sentences are the author's own; show what was built.
- Thomas Ptacek, How to Write With an LLM, via https://simonwillison.net/2026/Sep/17/how-to-write-with-an-llm/ (copyrighted; original not fetched): the LLM as a flag-only copyeditor.
- Dan Luu, Writing non-advice, https://danluu.com/writing-non-advice/ (copyrighted): evidence with its caveats; split standalone ideas.
- Gwern, About, https://gwern.net/about (license not verified): a fixed scale of estimative words; dated meaningful updates.
- Amazon narrative memo rules, secondhand at https://swipefile.com/amazons-internal-writing-advice (copyrighted; provenance unverified): sentences under 30 words, data over adjectives, the "so what?" test.
- Wes Kao, Spiky point of view, https://www.weskao.com/blog/spiky-point-of-view-lets-get-a-little-controversial (copyrighted): a claim competent people could disagree with.
- Shreyas Doshi, concise-writing thread, https://threadreaderapp.com/thread/1349090912891150337 (copyrighted): the single most important thing first.
- Joseph M. Williams, Style: Lessons in Clarity and Grace (book; copyrighted; no URL): nominalizations back into verbs.
