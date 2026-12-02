import { Brief, Reflection } from '../components/Brief';
import ProjectPage from '../components/ProjectPage';

// Facts from the level-0-survive repo at 47faf00 plus the Pages deploy (PR #3), 2026-11-18: src/game,
// the PR #1/#2 descriptions and git history; tsc and build, all 10,000 seeds generated headlessly,
// headless entity and director runs, and a headless-Chrome start on the live page.
// Updated from main f3b3d2f (2026-11-29, PRs #4–#16): README, CREDITS, AGENTS.md, PR descriptions; `npm test`
// (8 suites) passed on 2026-12-02. Screenshots: the live page on 2026-12-02, in-game view via __BACKROOMS_DEBUG__.
// Models: Blender scripts; the three monsters start from Hunyuan3D-2mv meshes of AI-made concept art (CREDITS.md).
// The setting and most entity names come from the Backrooms community wikis (CC BY-SA); say so, never "original world".
export default function Level0() {
  return (
    <ProjectPage id="level0">
      <article className="case" id="level0">
        <div className="case-meta">
          <strong>Level 0: Threshold</strong>
          <span><span className="en">Gameplay direction &amp; acceptance, solo; built with Google AI Studio and Claude Code</span><span className="zh">玩法方向与验收（独立完成），使用 Google AI Studio 和 Claude Code 开发</span></span>
          <span><span className="en">Nov 2026 · live</span><span className="zh">2026.11 · 已上线</span></span>
          <span>TypeScript · React · three.js · Blender · Web Audio · GitHub Pages</span>
        </div>
        <div className="case-body">
          <div>
            <h1><span className="en">Every tape you take wakes the Backrooms a little more</span><span className="zh">每拿到一盘录像带，后室就醒来一点</span></h1>
            <p className="case-sub"><span className="en">A first-person survival-horror shooter set in the Backrooms’ Level 0, the endless yellow office from internet folklore. It runs in a desktop browser. The level’s textures and all sound are generated in code, and the monsters, pistol and props are 3D models built by Blender scripts.</span><span className="zh">一款第一人称生存恐怖射击游戏，场景是网络怪谈“后室”里无尽的黄色办公室 Level 0。它在电脑浏览器里运行；关卡贴图和所有声音由代码生成，怪物、手枪和道具是用 Blender 脚本构建的 3D 模型。</span></p>
          </div>
          <figure className="shot">
            <img src="/img/level0.jpg" srcSet="/img/level0-960.jpg 960w, /img/level0.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="1080" alt="Level 0 title screen with layout (new every run or daily), difficulty and settings, over a yellow office corridor" />
            <figcaption><span className="en">The title screen, over a live 3D corridor: a new layout every run or the daily one, two difficulties, settings and credits.</span><span className="zh">标题画面，背景是实时渲染的 3D 走廊：每局随机或每日固定布局、两档难度、设置和致谢（游戏界面为英文）。</span></figcaption>
          </figure>
          <Brief items={[
            { label: { en: 'What:', zh: '做了什么：' }, text: { en: 'A browser game for keyboard and mouse: search a seeded maze for four VHS tapes, then reach the exit, with scarce ammo, a flashlight that never recharges and three entities that each need a different answer.', zh: '一款键鼠操作的浏览器游戏：在按种子生成的迷宫里找齐四盘录像带，再走到出口；弹药稀缺、手电电池不回充，三类敌人各要用不同办法对付。' } },
            { label: { en: 'Key decision:', zh: '关键决定：' }, text: { en: 'Make each enemy a different problem, not a bigger health bar: one hunts by sound, one ignores bullets and fears light, one hides as a supply pickup.', zh: '让每种敌人成为不同的难题，而不是更厚的血条：一个靠声音追踪，一个不怕子弹只怕光，一个伪装成补给。' } },
            { label: { en: 'Result:', zh: '结果：' }, text: { en: 'Live on GitHub Pages since 18 Nov 2026, and reworked through 13 more merged pull requests since (16 in all): Blender-built monsters, pistol and props, monster footsteps you hear coming, death scenes, random and daily layouts, a new-player briefing and full settings. A tested maze generator keeps every pickup and the exit reachable.', zh: '2026-11-18 上线 GitHub Pages，此后又合并 13 个 PR（共 16 个）：Blender 构建的怪物、手枪和道具，听得见逼近的怪物脚步声，死亡特写，随机与每日布局，新手简报和完整设置。迷宫生成器有自动测试，保证补给和出口都可达。' } },
          ]} />
          <figure className="shot">
            <img src="/img/level0-smiler.jpg" srcSet="/img/level0-smiler-960.jpg 960w, /img/level0-smiler.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="1080" alt="The Smiler, a thin black figure with a white grin, stands among the pillars of an open office hall; a tip explains how to banish it, and the HUD shows tapes 0 of 4, vitality, stamina, light and a suppressed pistol" loading="lazy" />
            <figcaption><span className="en">A Smiler: bullets do nothing; hold the flashlight on it to banish it.</span><span className="zh">Smiler：子弹无效，要用手电持续照射才能驱散。</span></figcaption>
          </figure>
          <dl className="prm">
            <div><dt><span className="en">Problem</span><span className="zh">问题</span></dt><dd><span className="en">In the AI-generated first version, enemies went straight from patrol to chase (on sight, within 7.5 m or after a gunshot within 26 m); there was no crouching, hiding or doors; ammo was plentiful (60 in reserve plus six +24 crates) and the flashlight recharged on its own.</span><span className="zh">AI 生成的初版里，敌人只会从巡逻直接转为追击（看见玩家、进入 7.5 米内或 26 米内响起枪声）；没有蹲伏、躲藏和门；弹药充足（备弹 60 发，另有 6 箱各 +24），手电还会自己回电。</span></dd></div>
            <div><dt><span className="en">My role</span><span className="zh">我的角色</span></dt><dd><span className="en">Gameplay and art direction, and acceptance. Google AI Studio generated the first version and one early update; Claude Code wrote all 16 pull requests and the Blender build scripts under my direction. The monster concept art is AI-generated, and Hunyuan3D-2mv turned it into the starting meshes.</span><span className="zh">负责玩法与美术方向和验收。初版和一次早期更新由 Google AI Studio 生成；全部 16 个 PR 和 Blender 构建脚本由 Claude Code 按我的方向编写。怪物概念图由 AI 生成，再用 Hunyuan3D-2mv 转成初始网格。</span></dd></div>
            <div><dt><span className="en">Outcome</span><span className="zh">结果</span></dt><dd><span className="en">Live, and redeployed by GitHub Actions on every push to main. I played the first Blender-model build myself for about 15 minutes; the later v2 models and the compression have not been playtested, and no new players have played it yet.</span><span className="zh">已上线，每次推送到 main 由 GitHub Actions 自动重新部署。第一版 Blender 模型的构建由我自己试玩约 15 分钟；之后的 v2 模型和压缩还没有试玩，也还没有请新玩家试玩。</span></dd></div>
          </dl>
          <div className="flow" aria-label="Search, survive, escape">
            <div><small><span className="en">1 · Search</span><span className="zh">1 · 搜寻</span></small><p><span className="en">A seeded 23×23 maze with open office halls; four tapes sit on tables.</span><span className="zh">按种子生成的 23×23 迷宫，带开放的办公大厅；四盘录像带放在桌上。</span></p></div>
            <div><small><span className="en">2 · Survive</span><span className="zh">2 · 求生</span></small><p><span className="en">Each tape makes some lights flicker or die, spawns an entity and deepens the drone; the fourth tells every active entity where you are, even the deaf Smiler.</span><span className="zh">每拿一盘，部分灯光闪烁或熄灭、刷出一个实体、低频声加重；第四盘会让所有活动中的实体知道你的位置，连听不见声音的 Smiler 也一样。</span></p></div>
            <div><small><span className="en">3 · Escape</span><span className="zh">3 · 逃出</span></small><p><span className="en">With all four, the exit beacon turns green; reach the door to win.</span><span className="zh">集齐四盘后出口信标变绿，走到门口即获胜。</span></p></div>
          </div>
          <ul className="decisions">
            <li><span className="en"><b>Three entities, three answers.</b> The Howler is nearly blind but hears 1.6× the normal range, so a gunshot reaches it from about 42 m, and it charges any sound within 10 m; the Smiler ignores bullets and is banished by 1.6 s of flashlight; the Skin-Stealer looks like an Almond Water bottle until you are close.</span><span className="zh"><b>三种敌人，三种解法。</b>Howler 几乎失明，但听觉范围是常规的 1.6 倍：约 42 米外就能听见枪声，10 米内有动静会直接扑过来；Smiler 不怕子弹，用手电照 1.6 秒才能驱散；Skin-Stealer 伪装成杏仁水，走近才现形。</span></li>
            <li><span className="en"><b>Perception, not just pursuit.</b> Entities move between nine states (patrol, investigate, chase, search and more), follow you to your last known spot and give up after a search; closed doors block their sight and paths until they batter through.</span><span className="zh"><b>会“感知”，不只是追。</b>敌人在巡逻、调查、追击、搜索等九种状态间切换，会追到你最后出现的位置并搜索一阵；关上的门挡住视线和寻路，直到被撞开。</span></li>
            <li><span className="en"><b>Scarcity makes the choices.</b> Batteries never recharge, ammo is limited and killed entities return out of sight, so crouching past, closing a door or hiding under a desk is often better than shooting.</span><span className="zh"><b>稀缺才有取舍。</b>电池不回充、弹药有限，被消灭的敌人还会在视线外重生，所以蹲着绕过、关门或躲到桌下，常常比开枪更好。</span></li>
            <li><span className="en"><b>Sound is information.</b> Every entity has its own 3D voice that is muffled through walls, so you can hear where a threat is before you see it.</span><span className="zh"><b>声音就是信息。</b>每个实体都有自己的 3D 声源，隔墙会变闷，看到之前就能听出威胁在哪儿。</span></li>
            <li><span className="en"><b>Models are an upgrade, never a dependency.</b> Each Blender model is optional: if it fails to load, the procedural placeholder stays, and <code>?models=0</code> turns them all off for slow machines. Compressing them with Meshopt and WebP cut the download from 9.8 MB to 4.1 MB.</span><span className="zh"><b>模型是升级，不是依赖。</b>每个 Blender 模型都可选：加载失败就保留程序生成的占位模型，低配电脑可以用 <code>?models=0</code> 全部关掉。用 Meshopt 和 WebP 压缩后，模型下载量从 9.8 MB 降到 4.1 MB。</span></li>
          </ul>
          <figure className="shot">
            <img src="/img/level0-tape.jpg" srcSet="/img/level0-tape-960.jpg 960w, /img/level0-tape.jpg 1920w" sizes="(max-width: 720px) 100vw, 880px" width="1920" height="1080" alt="A VHS tape on a small table in an open office hall with pillars and a traffic cone" loading="lazy" />
            <figcaption><span className="en">A tape on its table in one of the open halls.</span><span className="zh">开放大厅里放着录像带的桌子。</span></figcaption>
          </figure>
          <div>
            <div className="table-scroll">
              <table>
                <thead><tr><th><span className="en">Check</span><span className="zh">检查</span></th><th><span className="en">Result</span><span className="zh">结果</span></th></tr></thead>
                <tbody>
                  <tr><td><span className="en">Generate 10,000 seeds headlessly (every seed the game used on 18 Nov)</span><span className="zh">无界面批量生成 1 万个种子（11 月 18 日版本用到的全部种子）</span></td><td className="win"><span className="en">Every pickup and the exit reachable in every level</span><span className="zh">每一关的补给和出口都可达</span></td></tr>
                  <tr><td><span className="en">Entity and director simulation</span><span className="zh">敌人与威胁导演模拟</span></td><td><span className="en">Each counter works as designed; the four-tape escalation runs in order</span><span className="zh">每种克制方式按设计生效，四盘录像带的升级按顺序触发</span></td></tr>
                  <tr><td><span className="en">Automated tests (<code>npm test</code>)</span><span className="zh">自动化测试（<code>npm test</code>）</span></td><td className="win"><span className="en">8 suites pass: maze over 300 seeds, combat, saves, entities, monster sounds, performance, pacing, key bindings</span><span className="zh">8 组全部通过：300 个种子的迷宫、战斗、存档、敌人、怪物声音、性能、节奏导演、按键绑定</span></td></tr>
                  <tr><td><span className="en">Players</span><span className="zh">玩家</span></td><td><span className="en">Me, about 15 minutes on the first model build; no new players yet</span><span className="zh">我本人试玩第一版模型构建约 15 分钟；还没有新玩家</span></td></tr>
                </tbody>
              </table>
            </div>
            <p className="caption"><span className="en">The seed sweep and simulations ran on 2026-11-18; the test suites were added later and re-run on 2026-12-02.</span><span className="zh">种子批量生成和模拟于 2026-11-18 进行；自动化测试是之后加入的，2026-12-02 复跑通过。</span></p>
          </div>
          <Reflection title={{ en: 'Next', zh: '下一步' }} items={[
            { en: 'A silent playtest with new players, to tune scarcity and the escalation by feel, not by script.', zh: '请新玩家在无人提示的情况下试玩，按真实手感而不是脚本来调稀缺度和升级节奏。' },
            { en: 'Turn the playtest gate back on, so no change to the game merges without a person playing it.', zh: '重新打开试玩关卡：游戏改动必须有人实际玩过才能合并。' },
            { en: 'Keep the debug tools out of the public build.', zh: '把调试工具从公开版本里拿掉。' },
          ]} />
          <div className="links">
            <a className="btn primary" href="https://animenzzz128.github.io/level-0-survive/" target="_blank" rel="noopener"><span className="en">Play in the browser</span><span className="zh">在线试玩</span> ↗</a>
            <a href="https://github.com/animenzzz128/level-0-survive" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
      </article>
    </ProjectPage>
  );
}
