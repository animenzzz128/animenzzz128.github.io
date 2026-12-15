import { Link } from 'react-router-dom';
import T from '../components/T';
import ReadEnd from '../components/ReadEnd';

export default function TikTok() {
  return (
    <div className="wrap page">
      <p className="crumbs"><Link to="/experience">← <T en="Experience" zh="工作经历" /></Link></p>
      <article className="case">
        <div className="case-meta">
          <strong>TikTok Shop</strong>
          <T en="Strategy Operations Intern" zh="战略运营实习生" />
          <T en="May–Aug 2025 · Shanghai" zh="2025.05–08 · 上海" />
        </div>
        <div className="case-body">
          <div>
            <h1><T en="Was campaign setup worth automating?" zh="人工配置资源包，值得做自动化吗？" /></h1>
            <p className="case-sub"><T en="At TikTok Shop, manual setup limited how widely the team could roll out Monetized Business Packages (MBP) in Southeast Asia. I worked on the business case for investing in automation." zh="在 TikTok Shop 东南亚业务里，商业化资源包（MBP）有一个环节需要人工配置，限制了推广规模。我负责测算收益，帮助团队判断是否值得投入数据科学和工程资源。" /></p>
          </div>
          <section className="brief">
            <div className="eyebrow"><T en="01 · Investment decision" zh="01 · 评估投入" /></div>
            <p><T en="I analyzed historical performance and estimated the value of extending the program. My contribution was the investment analysis. Building the system was an engineering responsibility." zh="我从历史表现出发，估算扩大覆盖范围的预期价值，把业务需求转成投入决策的依据。我负责分析和商业论证，系统实现由工程团队负责。" /></p>
            <p><T en="Across Southeast Asia, MBP’s share of GMV rose by 1.5 percentage points. This is a regional outcome. The data does not isolate the effect of automation." zh="东南亚 MBP 的 GMV 渗透率提升了 1.5 个百分点。这是区域业务结果，现有数据无法单独衡量自动化的贡献。" /></p>
          </section>
          <div className="eyebrow"><T en="02 · Campaign operations across six markets" zh="02 · 六国活动运营" /></div>
          <dl className="prm">
            <div><dt><T en="Selection" zh="筛选对象" /></dt><dd><T en="I screened over 5,000 sellers and creators across six markets." zh="我在东南亚六国累计筛选了 5,000 余名商家与达人。" /></dd></div>
            <div><dt><T en="Coordination" zh="跨市场协作" /></dt><dd><T en="I coordinated campaigns with more than 30 local market contacts." zh="与 30 余名当地市场对接人协调活动执行。" /></dd></div>
            <div><dt><T en="Monitoring" zh="监测表现" /></dt><dd><T en="I chose campaign metrics and built over 50 dashboards covering about 200,000 data points." zh="选取监测指标，搭建 50 余份看板，分析约 20 万个累计数据点，定位表现差异。" /></dd></div>
          </dl>
          <p><T en="Among the targeted groups, ad revenue as a share of GMV rose 0.5–0.8 percentage points. The ratio of incremental ad revenue to incremental GMV rose 0.2–0.6 points." zh="在活动目标群体中，广告收入占 GMV 的比重提升 0.5–0.8 个百分点，增量广告收入与增量 GMV 的比值提升 0.2–0.6 个百分点。" /></p>
          <div className="links">
            <Link to="/notes/work-a-reader-can-check"><T en="How I describe my role on a team" zh="我如何解释团队里的个人贡献" /> →</Link>
            <Link to="/projects/compass"><T en="Next · Admit Compass" zh="继续看择校罗盘" /> →</Link>
          </div>
        </div>
      </article>
      <p className="caption"><T en="Drafted by Codex under Jacky Yao’s direction." zh="本页由 Codex 按姚嘉骐的指导起草。" /></p>
      <ReadEnd name="tiktok" />
    </div>
  );
}
