import { Brief, Reflection } from '../components/Brief';
import ProjectPage from '../components/ProjectPage';
import T from '../components/T';

// Facts from the project-five-guys repo at main 2644385 (2026-12-03): README, DEPLOY.md, docs/mgt656/technical.md
// (items 1–10 and "Hybrid Ask AI", incl. the live evaluation of 2026-12-03), docs/mgt656/sprints/sprint-1..3.md,
// ai/rag.py, ai/hybrid.py, ai/embeddings.py. "About 490 tests" = 493 test functions counted at that commit.
// Semantic retrieval is merged but off by default and has no index or quality score yet: keep it under "in development".
// Screenshots: a local run of main with the full Scorecard import and a made-up demo account. The one-sentence search
// and the two Ask AI answers are real outputs from the staging site (2026-12-03, demo account), replayed locally to render.
export default function Compass() {
  return (
    <ProjectPage id="compass">
      <article className="case" id="compass">
        <div className="case-meta">
          <strong>择校罗盘 Admit Compass</strong>
          <span><T en="Team of five" zh="5 人团队" /></span>
          <span><T en="Nov 2026 – present · three sprints shipped" zh="2026.11 至今 · 已交付三个 Sprint" /></span>
          <span>Django · PostgreSQL + pgvector · OpenRouter · Render · GitHub Actions</span>
        </div>
        <div className="case-body">
          <div>
            <h1><T en="College numbers you can trace to their source" zh="选校的每个数字，都查得到出处" /></h1>
            <p className="case-sub"><T
              en="College research is scattered across rankings, forums and school websites, and a general AI chat will state figures nobody can check. Admit Compass is built on the U.S. Department of Education's College Scorecard: 2,462 bachelor's-granting schools and 67,992 federal fields of study. The AI only understands the question and phrases the answer; schools and figures come from the database."
              zh="选校信息散在排名、论坛和各校官网里，直接问 AI 又常常得到编出来的数字。Admit Compass 用美国教育部 College Scorecard 的数据做底：2,462 所授予学士学位的学校、67,992 条联邦专业记录。AI 只负责听懂问题和组织语言，学校和数字都来自数据库。" /></p>
          </div>
          <figure className="shot">
            <img src="/img/compass.jpg" srcSet="/img/compass-960.jpg 960w, /img/compass.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="960" alt="Admit Compass compare page: Yale, UCLA and Williams drawn on one five-axis chart for admission, earnings, graduation, size and cost" />
            <figcaption><T en="The compare page: three schools on one chart, drawn from their own federal figures." zh="对比页：三所学校画在同一张图上，数据来自各自的联邦数据。" /></figcaption>
          </figure>
          <Brief items={[
            { label: { en: 'What:', zh: '做了什么：' }, text: { en: 'A college search site: describe what you want in one sentence (English or Chinese), find similar schools, save, rank and compare a shortlist, and ask questions in Ask AI, where every answer carries citations.', zh: '一个选校网站：用一句话（中英文都行）搜学校，找相似学校，收藏、排序、并排对比，并向 Ask AI 提问，每个答案都带引用。' } },
            { label: { en: 'Key decision:', zh: '关键决定：' }, text: { en: 'The model never touches the facts. Schools, figures and IDs are fetched from the database by the server; the model only understands the question and phrases the answer, and the server then checks its citations and numbers.', zh: '模型不碰事实。学校、数字、ID 都由服务器从数据库取；模型只理解问题、组织语言，输出的引用和数字再由服务器核对一遍。' } },
            { label: { en: 'Result:', zh: '结果：' }, text: { en: 'With the real model, the Ask AI set went from 87% to 98% (17 questions), one-sentence search from 0.70 to 0.85 (20 sentences) and web search scored 6 of 6; median Ask AI response 2.3 s. Three sprints are merged, with about 490 automated tests.', zh: '真实模型评测里，问答集从 87% 提到 98%（17 题），一句话搜索从 0.70 提到 0.85（20 句），联网搜索 6/6；问答响应时间中位数 2.3 秒。三个 Sprint 的功能都已合并，约 490 项自动化测试。' } },
          ]} />
          <dl className="prm">
            <div><dt><T en="Problem" zh="问题" /></dt><dd><T en="Students ask things like “which of these two is cheaper” or “which school on my list has the highest graduation rate”. A general AI answers with confident figures that cannot be checked, and choosing a college is a costly decision to get wrong." zh="学生想问的是“这两所哪个便宜”“我收藏的学校里哪个毕业率最高”。通用 AI 会给出看起来很确定的数字，却没法核对；选校是高代价决定，错一个数字就可能错一个选择。" /></dd></div>
            <div><dt><T en="My role" zh="我的角色" /></dt><dd><T en="A team of five, split by module, with every pull request reviewed by a teammate. I owned the project skeleton and the delivery pipeline, and led the design and evaluation of Ask AI (RAG). Built with Claude Code." zh="5 人团队，按模块分工、PR 互审。我负责项目框架和交付流水线，并主导 AI 问答（RAG）的设计与评测；使用 Claude Code 辅助开发。" /></dd></div>
            <div><dt><T en="Outcome" zh="结果" /></dt><dd><T en="Three sprints delivered four lines of work: data, search, comparison and Ask AI. Every pull request needs green tests and a teammate's approval; staging deploys automatically once CI passes, and production is promoted by hand and can be rolled back." zh="三个 Sprint 交付了数据、搜索、对比和 AI 问答四条线；每个 PR 都要过测试和一位队友的批准才能合并；staging 在 CI 通过后自动部署，production 手动晋级、可回滚。" /></dd></div>
          </dl>

          <div className="eyebrow"><T en="How Ask AI answers one question" zh="Ask AI 怎么回答一个问题" /></div>
          <div className="flow n4" aria-label="Route, retrieve, answer, verify">
            <div><small><T en="1 · Route" zh="1 · 判断" /></small><p><T en="The model outputs only the question type (one school, compare, find schools, my list, my profile, a concept, out of scope) and the school names mentioned. It never supplies an ID or a figure." zh="模型只输出问题类型（查一所学校、对比、找学校、我的收藏、我的档案、概念解释、超出范围）和提到的校名，不提供任何 ID 或数字。" /></p></div>
            <div><small><T en="2 · Retrieve" zh="2 · 检索" /></small><p><T en="Each type takes its own path: SQL for school facts, the one-sentence search and ranking for “find me schools”, server-side counts, extremes and rankings over the shortlist, catalog text for programs, and cited web summaries when needed. Each hit becomes a numbered source." zh="按类型走不同的路：学校事实走 SQL；“帮我找学校”复用一句话搜索和排序；收藏列表上的计数、最大最小、排序由服务器直接算；专业问题检索专业目录文本；需要时再加带来源的联网摘要。每条命中变成带编号的资料。" /></p></div>
            <div><small><T en="3 · Answer" zh="3 · 作答" /></small><p><T en="The model sees those sources and nothing else, and must put a citation after every fact: [S1] a school card, [D1] a note, [P] the student's own profile." zh="模型只看到这些资料，每个事实后面必须带引用：[S1] 学校卡片、[D1] 笔记、[P] 学生自己的档案。" /></p></div>
            <div><small><T en="4 · Verify" zh="4 · 核对" /></small><p><T en="The server drops any citation to a source it did not send and checks each number against the cited school and field. A failed check gets one retry with the reason; a second failure shows the sources marked “could not verify”." zh="服务器删掉所有指向“没发给模型的资料”的引用，并把每个数字和被引用的学校、字段对一遍。对不上先带原因重试一次，再不行就只展示资料并注明“无法核实”。" /></p></div>
          </div>
          <p className="caption"><T en="Every model call in one question shares a 60-second budget, and optional steps such as web search run only when enough time and allowance remain for the answer. When a name matches several schools (“Michigan”), the chat lists the candidates instead of guessing." zh="每个问题的全部模型调用共用 60 秒预算，联网搜索这类可选步骤只在还够时间和额度作答时才运行。校名对应多所学校时（“Michigan”），直接列出候选让学生选，不替用户猜。" /></p>

          <figure className="shot">
            <img src="/img/compass-chat.jpg" srcSet="/img/compass-chat-960.jpg 960w, /img/compass-chat.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="960" loading="lazy" alt="Ask AI answering which of UCLA and UC San Diego is cheaper, with [S1] and [S2] citations linking to each school, then ranking a shortlist by graduation rate in Chinese" />
            <figcaption><T en="Two real Ask AI answers: every figure carries a citation to the school record it came from; the shortlist ranking is computed by the server." zh="两条真实的 Ask AI 回答：每个数字后面都带引用，指向它出自的学校记录；收藏列表的排序由服务器计算。" /></figcaption>
          </figure>

          <div className="eyebrow"><T en="What is in the product" zh="产品里有什么" /></div>
          <ul className="decisions">
            <li><span className="en"><b>One-sentence search.</b> One model call splits a sentence such as “a mid-sized private school in the northeast under $60k where grads earn well” into hard requirements, soft preferences and majors. Server rules do the rest: regions become states, numbers are clamped, a major must exist in the federal data. Requirements filter, preferences rank, each result says why it matches, and anything unsearchable is listed under “Can't filter by”.</span><span className="zh"><b>一句话搜索。</b>一次模型调用把“东北部中等规模的私立学校，一年 6 万美元以内，毕业生收入高”拆成硬性要求、软性偏好和专业。之后全是服务器规则：地区换成州，数字限幅，专业必须在联邦数据里存在。硬性要求用来筛选，软性偏好用来排序，每条结果说明为什么匹配，搜不了的条件单独列在“无法筛选”下。</span></li>
            <li><span className="en"><b>Web search as a fallback.</b> A wish like “great dining food” has no data column. A web-search model looks it up, but a school is kept only if it resolves to exactly one row in our data (website domain first, then exact name, never fuzzy), its source URL is one the model really retrieved, and it still meets the other filters. Exact-name matching resolved 6 of 15 names in the prototype; domain-first resolved 51 of 52. The web decides which schools; every figure still comes from the federal data.</span><span className="zh"><b>联网搜索兜底。</b>“食堂好吃”这类愿望没有数据列可筛。系统交给联网搜索模型去查，但一所学校只有同时满足三条才保留：能唯一对应到库里的一所学校（先比官网域名，再比精确校名，不做模糊匹配），来源链接是模型真实检索到的，并且仍然符合其他筛选条件。原型里按校名精确匹配只对上 15 个中的 6 个，改成域名优先后对上 52 个中的 51 个。网络只决定“哪些学校”，页面上的数字仍来自联邦数据。</span></li>
            <li><span className="en"><b>Find similar.</b> No LLM. Each school becomes an 18-number vector in pgvector built from size, cost, admission rate, graduation rate, earnings, ownership and region. Missing values are tracked in a bitmask, so two schools are compared only on what both report. The 1,000 nearest are re-ranked exactly and shown with reasons that quote both schools' figures.</span><span className="zh"><b>相似学校。</b>不用 LLM。每所学校由规模、费用、录取率、毕业率、收入、公私立和地区生成一个 18 维向量存进 pgvector。缺失值用位掩码单独记录，比较时只用两所学校都有的指标。先取最近的 1,000 所再精确重排，并给出带双方真实数字的理由。</span></li>
            <li><span className="en"><b>Data import.</b> The federal snapshot is committed with the code and the import can be re-run safely: schools are upserted by federal ID and a missing value is stored as NULL, never 0. An offline collector that respects robots rules finds official program pages on school websites, and its output is reviewed before it is committed: 1,548 program records at 288 schools carry a verified official link.</span><span className="zh"><b>数据导入。</b>联邦数据快照随代码提交，导入可重复执行：学校按联邦 ID 更新，缺失值存为 NULL，绝不当成 0。另有遵守 robots 规则的离线采集器从各校官网找专业目录页，结果人工复核后才入库：288 所学校的 1,548 条专业记录有经过核实的官方链接。</span></li>
            <li><span className="en"><b>Redesign.</b> Sprint 3 rebuilt every page: each figure is first placed among all schools in plain words, then given as a number; each school gets a five-point shape drawn from its own data; “Can I get in?” answers reach, target or likely from the student's own SAT or ACT. Real-browser tests and accessibility checks (axe) run in CI and block a merge on serious problems.</span><span className="zh"><b>界面改版。</b>第三个 Sprint 重做了全站：每个数字先用白话说明它在所有学校里的位置，再给数值；每所学校有一个由自身数据画出的五角图形；“我能进吗”按学生自己的 SAT/ACT 给出冲刺、匹配或保底。真实浏览器端到端测试和无障碍检查（axe）在 CI 里跑，出现严重问题直接挡住合并。</span></li>
            <li><span className="en"><b>Ask AI with hybrid retrieval.</b> The four steps above: structured SQL, server-side computation over the shortlist, catalog text and cited web summaries feed one answer, and the answer is checked before it is shown.</span><span className="zh"><b>Ask AI 与混合检索。</b>就是上面的四步：结构化 SQL、收藏列表上的服务器计算、专业目录文本和带来源的联网摘要汇成一个答案，展示前先核对。</span></li>
            <li><span className="en"><b>Guardrails shared by every AI feature.</b> All model calls go through one client: output must pass a JSON Schema, a failure gets one retry with the error, each student has a daily allowance (30 calls, 60 for chat), and any AI failure degrades to the plain feature instead of an error page.</span><span className="zh"><b>所有 AI 功能共用的护栏。</b>全部模型调用走同一个客户端：输出必须通过 JSON Schema 校验，失败带原因重试一次；每人每天有调用上限（30 次，聊天 60 次）；任何 AI 故障都降级成普通功能，不会出错误页。</span></li>
          </ul>
          <figure className="shot">
            <img src="/img/compass-search.jpg" srcSet="/img/compass-search-960.jpg 960w, /img/compass-search.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="960" loading="lazy" alt="One-sentence search in Chinese turned into chips: California, Public, Major: computer science, Prefers: lower cost, Prefers: higher earnings, above 30 matching colleges" />
            <figcaption><T en="One sentence in Chinese becomes filters and preferences; each chip can be removed on its own." zh="一句中文变成筛选条件和偏好；每个标签都可以单独去掉。" /></figcaption>
          </figure>
          <figure className="shot">
            <img src="/img/compass-similar.jpg" srcSet="/img/compass-similar-960.jpg 960w, /img/compass-similar.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="960" loading="lazy" alt="Find similar for Yale University: Harvard and Dartmouth listed with reasons that quote both schools' admission rate, graduation rate, size and cost" />
            <figcaption><T en="Find similar: each reason quotes both schools' real figures." zh="相似学校：每条理由都同时给出两所学校的真实数字。" /></figcaption>
          </figure>

          <section className="reflect">
            <h2><T en="In development: semantic retrieval, and why it is still switched off" zh="开发中：语义检索，为什么先关着" /></h2>
            <ul>
              <li><T en="What it is for: keyword search misses a question worded differently from the catalog. A student asks for “a hands-on, project-based CS program”; the catalog says “capstone” and “studio course”." zh="要解决什么：关键词检索找不到换了说法的问题。学生问“有没有偏动手做项目的计算机专业”，目录里写的是“capstone”和“studio course”。" /></li>
              <li><T en="Why hybrid, not vectors alone: exact terms such as course codes and degree names are found better by keywords, paraphrases by vectors. Each path ranks on its own and reciprocal rank fusion merges the two, with no score weights to tune." zh="为什么是混合，不是纯向量：课程编号、学位名称这类精确词，关键词更准；换说法的问题，向量更准。两路各自排名，再用倒数排名融合（RRF）合并，不需要调两种分数的权重。" /></li>
              <li><T en="Where the boundary is: only public catalog text is indexed, never a student's profile or notes, and a search stays inside the schools the question is about. Vectors live in pgvector beside the app's data, so there is no new service to run." zh="边界怎么定：只索引公开的专业目录文本，学生的档案和笔记永远不进索引；检索范围限定在问题涉及的学校内。向量用 pgvector 存，和业务数据同库，不引入新的服务。" /></li>
              <li><T en="How it stays fresh: each record stores a content hash and is re-embedded only when its text changes; the index is built by an explicit maintenance command, never during a student's question." zh="怎么保持新鲜：每条记录存内容哈希，文本变了才重新生成向量；索引由一条维护命令显式构建，不在用户提问时构建。" /></li>
              <li><T en="Why it is off: it has no quality score yet. One-sentence search, web search and Ask AI each had an evaluation set before they shipped, and this needs the same gate: a retrieval set comparing keyword-only with hybrid. If the index or the provider fails, retrieval falls back to keywords." zh="为什么默认关闭：现在没有它的质量分数。一句话搜索、联网搜索和问答上线前都有评测集，语义检索也要先过同样的门槛：一套检索评测，对比“只用关键词”和“混合”的命中率。索引或服务出问题时自动退回关键词检索。" /></li>
              <li><T en="A lesson already paid for: the team tried an embedding-similarity cache for web search, and “the worst campus dining food” scored 0.867 against “the best”, higher than every true paraphrase, so no threshold worked and the idea was dropped. Embeddings do not separate negation or opposites, so here they only recall candidates; the final answer still passes the citation and number checks." zh="一个已经踩过的坑：团队试过用向量相似度给联网搜索做缓存，结果“最差的食堂”和“最好的食堂”相似度是 0.867，比所有真正的同义改写都高，找不到可用的阈值，方案被否掉了。结论是向量分不清否定和反义，所以它只用来召回候选，最终答案仍要经过引用和数字核对。" /></li>
            </ul>
          </section>

          <div>
            <div className="table-scroll">
              <table>
                <thead><tr><th><T en="Check" zh="检查" /></th><th><T en="Result" zh="结果" /></th></tr></thead>
                <tbody>
                  <tr><td><T en="Ask AI evaluation, real model, 17 questions" zh="Ask AI 问答评测，真实模型，17 题" /></td><td className="win"><T en="First run 39 of 45 checks (87%); after fixes 42 of 43 (98%)" zh="首轮 39/45 项检查通过（87%），修复后 42/43（98%）" /></td></tr>
                  <tr><td><T en="Ask AI shortlist evaluation, 4 questions" zh="Ask AI 收藏列表评测，4 题" /></td><td><T en="18 of 20 (90%); two questions were routed as “rank” instead of “max”, and the server-computed answer was still correct" zh="18/20（90%）；两题的问题类型判成“排序”而不是“最大值”，服务器算出的答案仍然正确" /></td></tr>
                  <tr><td><T en="One-sentence search evaluation, 20 sentences" zh="一句话搜索评测，20 句" /></td><td><T en="First run 0.70; after fixes 0.85 (17 of 20). The same sentence can pass on one run and fail on the next, which is why it is a score and not a unit test" zh="首轮 0.70，修复后 0.85（17/20）；同一句话在不同次运行里可能一过一不过，所以它是分数，不是单元测试" /></td></tr>
                  <tr><td><T en="Web search evaluation, 6 wishes" zh="联网搜索评测，6 题" /></td><td><T en="6 of 6" zh="6/6" /></td></tr>
                  <tr><td><T en="Find similar against an exhaustive scan, 150 random lookups" zh="相似学校与穷举对比，150 次随机查询" /></td><td><T en="149 matched; about 10 ms per lookup locally" zh="149 次一致；本地单次约 10 毫秒" /></td></tr>
                  <tr><td><T en="Ask AI response time, 21 questions" zh="问答响应时间，21 个问题" /></td><td><T en="Median 2.3 s, mean 3.4 s, max 8.4 s; 1 to 4 model calls per question" zh="中位数 2.3 秒，平均 3.4 秒，最长 8.4 秒；每题 1 到 4 次模型调用" /></td></tr>
                  <tr><td><T en="Review that reads answers against the retrieved records" zh="评审对照检索记录读答案" /></td><td><T en="Found that a sentence with a valid citation could still carry an unsupported number, which green CI had missed; the number check came from this" zh="发现引用编号有效的句子里，数字仍可能没有依据，CI 全绿也没拦住；数字核对由此加上" /></td></tr>
                </tbody>
              </table>
            </div>
            <p className="caption"><T en="Evaluations run the real model over the full 2,462-school data; unit tests never call a model. The sets are small: these are scores, not guarantees." zh="评测都用真实模型和完整的 2,462 所学校数据运行，单元测试则从不调用模型。评测集很小，这些是分数，不是保证。" /></p>
          </div>

          <div className="eyebrow"><T en="How the team iterates" zh="团队怎么迭代" /></div>
          <ul className="decisions">
            <li><span className="en"><b>Let five people start at once.</b> The first commit registered every module with its own routes, so each person edits only their own folder and never the global settings; new dependencies and settings go through a pull request.</span><span className="zh"><b>先让 5 个人能同时开工。</b>第一个提交就把各模块注册好、各有自己的路由，每人只改自己的文件夹，不用碰全局设置；新依赖和新设置走 PR。</span></li>
            <li><span className="en"><b>Pipeline before features.</b> Sprint 1 shipped no product feature, only the repository, database, CI and a public staging site. Error tracking came next, scrubbed so that request bodies, query strings, cookies and email-shaped text never leave the server.</span><span className="zh"><b>流水线先于功能。</b>第一个 Sprint 不做产品功能，只打通仓库、数据库、CI 和公开的 staging。之后加上错误监控，并做了清洗：请求体、查询串、Cookie 和邮箱形状的文本都不会离开服务器。</span></li>
            <li><span className="en"><b>Review against the data, not only the tests.</b> The number check first rejected correct answers written differently (“36,125 美元”, “about $38.5k”). Once loosened, the live evaluation showed a 1% tolerance letting a neighbouring school's figure through ($41,664 for $41,373). The final rule: only a rounded figure may differ from the source, by at most half its rounding unit.</span><span className="zh"><b>评审对照数据，不只看测试。</b>数字核对一开始把写法不同的正确答案也拒掉了（“36,125 美元”“约 $38.5k”）；放宽后，真实评测又发现 1% 的容差让隔壁学校的数字混过去（$41,664 对 $41,373）。最终规则：只有取整写法可以和原值不同，且不超过取整单位的一半。</span></li>
            <li><span className="en"><b>Tests mock the model; evaluations do not.</b> Unit tests use scripted replies, so CI needs no API key and costs nothing. Whether the model understands students is answered by evaluation sets run on demand, and the command fails below a score of 0.8.</span><span className="zh"><b>测试不调用模型，评测才调用。</b>单元测试用脚本化的假回复，CI 不需要密钥也不花钱。模型到底懂不懂学生，由按需运行的评测集回答，低于 0.8 分时命令失败。</span></li>
            <li><span className="en"><b>One report per sprint.</b> Each says what shipped, what was verified on staging, what carries over, and which new problems testing found.</span><span className="zh"><b>每个 Sprint 一份报告。</b>写明交付了什么、staging 上验证了什么、哪些顺延，以及测试中新发现的问题。</span></li>
          </ul>

          <Reflection title={{ en: 'Possible next steps', zh: '可能的下一步' }} items={[
            { en: 'Build an evaluation set and a staging index for semantic retrieval, and switch it on only once it clears the bar.', zh: '给语义检索建评测集和 staging 索引，过线后再打开。' },
            { en: 'Grow the Ask AI evaluation beyond 21 questions.', zh: '把问答评测集从 21 题扩大。' },
            { en: 'Speed up the college list page on staging.', zh: '解决 staging 上学校列表页偏慢的问题。' },
          ]} />
          <div className="links">
            <a className="btn primary" href="https://noble-shape-staging.onrender.com" target="_blank" rel="noopener"><T en="Open the staging site" zh="打开 staging 站点" /> ↗</a>
            <a href="https://github.com/animenzzz128/project-five-guys" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="https://github.com/animenzzz128/project-five-guys/blob/main/docs/mgt656/technical.md" target="_blank" rel="noopener"><T en="Technical notes" zh="技术文档" /> ↗</a>
          </div>
          <p className="caption"><T en="Staging runs on a free plan: the first request after idle takes about a minute, and the AI features need a free account." zh="staging 是免费版托管：闲置后首次打开约需 1 分钟，AI 功能需要注册一个免费账号。" /></p>
        </div>
      </article>
    </ProjectPage>
  );
}
