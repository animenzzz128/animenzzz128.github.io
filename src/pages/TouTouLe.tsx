import { Link } from 'react-router-dom';
import { Brief, Reflection } from '../components/Brief';
import ProjectPage from '../components/ProjectPage';

// Facts from the toutoule repo, main aae0e2a (2026-12-02): README, CHANGELOG [Unreleased] (D-016, D-017, D-018),
// docs/01_PRD.md, docs/eval/*; on 2026-12-02 `uv run pytest`: 497 passed, 1 skipped, and the web app's Vitest: 10 passed.
// Screenshots: the live web app at animenzzz128.github.io/toutoule, 1280×800 at 1.5×, 2026-12-02.
// README: daily discovery is not built yet.
// Fact-checked 2026-12-02: manual field-finding is the measured 5 min median (docs/eval/baseline.md, retro M1); the
// PRD's 15–20 min triage figure was never measured. Labels model-drafted, 22/25 blind agreement, 3 owner errors (D-008).
// Code by Claude Code, plus Codex from D-014 (#81).
export default function TouTouLe() {
  return (
    <ProjectPage id="toutoule">
      <article className="case" id="toutoule">
        <div className="case-meta">
          <strong>投投乐 TouTouLe</strong>
          <span><span className="en">Product, evals &amp; launch, solo; code written by AI agents</span><span className="zh">产品、评测与上线（独立完成），代码由 AI 编程代理编写</span></span>
          <span>2026.09 —</span>
          <span>Python · Claude API · Pydantic · SQLite · React · TypeScript</span>
        </div>
        <div className="case-body">
          <div>
            <h1><span className="en">An AI tool that triages job postings with evidence</span><span className="zh">带原文证据的 AI 岗位筛选工具</span></h1>
            <p className="case-sub"><span className="en">Check deadlines, eligibility and application limits against the original posting. The demo replays saved examples with fictional résumés.</span><span className="zh">核对截止日期、求职资格和投递名额。公开演示回放虚构简历的预存结果，不实时调用模型。</span></p>
          </div>
          <Brief items={[
            { label: { en: 'My role', zh: '我的职责' }, text: { en: 'I defined the screening rules and evaluation criteria, reviewed labels and released the tool.', zh: '我定义筛选规则和评测标准，审核标注并负责上线。' } },
            { label: { en: 'Risk', zh: '出错的代价' }, text: { en: 'An invented graduation requirement could cost someone an application. Every extracted condition needs a source quote. Rules flag eligibility and the applicant decides.', zh: '一条编造的毕业时间限制就可能让人放弃申请。每项条件都要有原文依据，规则标记资格风险，最终由求职者决定。' } },
            { label: { en: 'Trade-off', zh: '评测取舍' }, text: { en: 'Against a plain prompt on the same model and 50 development postings, unsupported critical fields fell from 20/249 to 8/249 in a rerun. Misses rose from 5/67 to 6/67. Four of five targets remained unmet.', zh: '在调试用的 50 条 JD 上复跑，与同模型普通提示词相比，关键字段幻觉从 20/249 降到 8/249，漏检从 5/67 增至 6/67。五项目标仍有四项未达标。' } },
          ]} />
          <div className="links">
            <a className="btn primary" href="https://animenzzz128.github.io/toutoule/" target="_blank" rel="noopener"><span className="en">Replay a saved example</span><span className="zh">回放一次资格判断</span> ↗</a>
            <Link to="/notes/score-by-cost-of-error"><span className="en">How I score errors</span><span className="zh">如何按错误代价打分</span> →</Link>
          </div>
          <figure className="shot">
            <img src="/img/toutoule.jpg" srcSet="/img/toutoule-960.jpg 960w, /img/toutoule.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="1200" alt="TouTouLe web app: choose a posting, then key facts stated, best résumé fit and rule flags, with the Decide panel on the right" />
            <figcaption><span className="en">The web app in three steps: choose a posting (input), read the result (output), decide (your call). It replays saved runs on fictional sample résumés and never calls a model.</span><span className="zh">网页应用分三步：选职位（输入）、看结果（输出）、做决定（你来定）。它回放用虚构示例简历跑好的结果，从不调用模型。</span></figcaption>
          </figure>
          <dl className="prm">
            <div><dt><span className="en">Problem</span><span className="zh">问题</span></dt><dd><span className="en">Finding eligibility, application caps, deadline and required materials in a posting by hand took a median of 5 minutes (5 postings timed), and in a blind check I got 3 of 25 critical fields wrong, on exactly the fields where an error costs an application.</span><span className="zh">人工在一条 JD 里找出资格、投递上限、截止日期和材料要求，实测中位数 5 分钟（计时 5 条）；盲测中我在 25 个关键字段里错了 3 个，而这些恰恰是一旦弄错就会浪费投递机会的字段。</span></dd></div>
            <div><dt><span className="en">My role</span><span className="zh">我的角色</span></dt><dd><span className="en">Solo owner: PRD, decision log, eval design, label review and launch. Another model drafted the eval labels; I labeled 5 postings blind as a check, read through the rest, and checked every critical-field disagreement against the posting. AI coding agents (Claude Code and Codex) wrote the code under my direction.</span><span className="zh">独立负责 PRD、决策日志、评测设计、标注审核和上线。评测标注由另一个模型起草；我先盲标 5 条 JD 做对照，通读其余标注，并把每一处关键字段分歧都对照原文核查；代码由 AI 编程代理（Claude Code 和 Codex）按我的方向编写。</span></dd></div>
            <div><dt><span className="en">Outcome</span><span className="zh">结果</span></dt><dd><span className="en">A bilingual web app is live on GitHub Pages, with English and Chinese postings. In a fresh run, critical hallucinations fell from 20 to 8 of 249 (−60%) vs. a same-model baseline; critical misses 6 of 67.</span><span className="zh">中英双语网页应用已在 GitHub Pages 上线，含中文和英文 JD。复跑中关键字段幻觉由 20/249 降至 8/249（相对同模型基线下降 60%），关键字段漏检为 6/67。</span></dd></div>
          </dl>
          <figure className="shot">
            <img src="/img/toutoule-evidence-zh.jpg" srcSet="/img/toutoule-evidence-zh-960.jpg 960w, /img/toutoule-evidence-zh.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="1200" alt="The Chinese interface on an Alibaba AI product manager posting: tapping the application-cap field highlights its verified quote in the posting, beside the fit score for each résumé version" loading="lazy" />
            <figcaption><span className="en">The Chinese interface on an Alibaba posting: tap a field and its verified quote lights up in the posting.</span><span className="zh">中文界面，阿里巴巴的 JD：点一个字段，它经过核验的原文引用就会在 JD 里高亮。</span></figcaption>
          </figure>
          <div className="split">
            <ul className="decisions">
              <li><span className="en"><b>Evidence or nothing.</b> Every extracted value carries a verbatim quote, and code checks it against the posting. A field that fails becomes “Not stated”.</span><span className="zh"><b>没有证据就不算数。</b>每个抽取值都附原文引用，由代码逐字比对原文；校验失败的字段直接记为“未说明”。</span></li>
              <li><span className="en"><b>Rules decide eligibility, not the model.</b> Six deterministic rules flag visa, graduation window, degree, deadline and cap problems.</span><span className="zh"><b>资格由规则判断，而不是模型。</b>六条确定性规则检查签证、毕业时间、学位、截止日期和投递上限。</span></li>
              <li><span className="en"><b>Evals tiered by the cost of an error.</b> 50 labeled postings, 3 iterations, and a written hypothesis before each run.</span><span className="zh"><b>按错误代价分层评测。</b>50 条标注 JD，3 轮迭代，每轮先写下假设再运行。</span></li>
              <li><span className="en"><b>The public app replays, it never calls.</b> The web app shows saved runs, so no API key sits on a public page and the demo can’t run out of budget.</span><span className="zh"><b>公开应用只回放、不调用。</b>网页应用展示已保存的运行结果，所以公开页面上没有 API Key，Demo 也不会因预算耗尽而失效。</span></li>
              <li><span className="en"><b>Say what it doesn’t do.</b> The README lists the targets it missed and why.</span><span className="zh"><b>写清楚它做不到什么。</b>README 列出了没达标的指标和原因。</span></li>
            </ul>
            <aside className="proof" aria-label="Example of TouTouLe extracting fields with evidence">
              <div className="proof-head"><span>toutoule · extract</span><span>v0.1</span></div>
              <p className="jd">“…Candidates must <mark className="hl">graduate between Dec 2026 and Aug 2027</mark>. <mark className="hl">Each candidate may apply to at most 2 positions</mark>. Applications close <mark className="hl">November 15, 2026</mark>…”</p>
              <ul className="fields">
                <li><span className="k">grad_window</span><span>2026-12 → 2027-08</span><span className="tag ok">quote ✓</span></li>
                <li><span className="k">application_cap</span><span>2</span><span className="tag ok">quote ✓</span></li>
                <li><span className="k">deadline</span><span>2026-11-15</span><span className="tag ok">quote ✓</span></li>
                <li><span className="k">visa_sponsorship</span><span>Not stated</span><span className="tag na">no quote</span></li>
              </ul>
              <p className="proof-foot"><span className="en">Illustrative posting. Every value must quote the source, and code checks the quote word for word.</span><span className="zh">示意 JD。每个字段都必须引用原文，并由代码逐字校验。</span></p>
            </aside>
          </div>
          <div>
            <div className="table-scroll">
              <table>
                <thead><tr><th><span className="en">Metric (50 postings)</span><span className="zh">指标（50 条 JD）</span></th><th><span className="en">Target</span><span className="zh">目标</span></th><th><span className="en">Plain prompt</span><span className="zh">普通提示词</span></th><th><span className="en">Shipped v4</span><span className="zh">上线版 v4</span></th></tr></thead>
                <tbody>
                  <tr><td><span className="en">Critical hallucination</span><span className="zh">关键字段幻觉</span></td><td>0 / 249</td><td>20 / 249</td><td className="win">6–8 / 249</td></tr>
                  <tr><td><span className="en">Critical false negative</span><span className="zh">关键字段漏检</span></td><td>≤ 10%</td><td>5 / 67</td><td className="win">5–6 / 67 ✓</td></tr>
                  <tr><td><span className="en">Critical accuracy</span><span className="zh">关键字段准确率</span></td><td>≥ 95%</td><td>94.7%</td><td>88.7–94.7%</td></tr>
                  <tr><td><span className="en">Important accuracy</span><span className="zh">重要字段准确率</span></td><td>≥ 90%</td><td>45.9%</td><td>33.1–38.9%</td></tr>
                  <tr><td><span className="en">Reference recall</span><span className="zh">参考答案召回率</span></td><td>≥ 80%</td><td>63.9%</td><td>45.3–46.4%</td></tr>
                </tbody>
              </table>
            </div>
            <p className="caption"><span className="en">Ranges are the derived and fresh v4 runs. Prompts were tuned on the same 50 postings, so there is no held-out set yet. Part of the drop in the last two rows is a scoring artifact: the labels are in English, so a correct Chinese answer counts as a miss.</span><span className="zh">区间为 v4 的两次运行结果。提示词是在同一批 50 条 JD 上调的，目前还没有独立测试集。最后两行的下降有一部分来自评分方式：标注是英文的，正确的中文答案也会被算成没答对。</span></p>
          </div>
          <Reflection items={[
            { en: 'Hold out a test set before tuning. The prompts were tuned on the same 50 postings they were scored on.', zh: '调提示词之前先留出独立测试集。这次的提示词是在用来评分的同一批 50 条 JD 上调的。' },
            { en: 'Label in both languages. English-only labels counted correct Chinese answers as misses.', zh: '标注要中英文都覆盖。只用英文标注，导致正确的中文答案被算成错误。' },
            { en: 'Decide what a hand score measures before collecting it. Mine measured priority, while the scorer rated résumé fit.', zh: '收集人工打分之前先定义清楚它衡量什么。我的打分衡量的是优先级，而模型评的是简历匹配度。' },
          ]} />
          <div className="links">
            <a href="https://github.com/animenzzz128/toutoule" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="https://github.com/animenzzz128/toutoule/blob/main/docs/01_PRD.md" target="_blank" rel="noopener">PRD ↗</a>
            <a href="https://github.com/animenzzz128/toutoule/blob/main/docs/06_DECISION_LOG.md" target="_blank" rel="noopener"><span className="en">Decision log</span><span className="zh">决策日志</span> ↗</a>
          </div>
        </div>
      </article>
    </ProjectPage>
  );
}
