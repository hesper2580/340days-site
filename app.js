(function () {
  'use strict';

  const I18N = {
    zh: {
      brandName: '三百四十天',
      brandSub: '340 DAYS',
      navWorld: '世界背景',
      navChar: '李知屿 · S-07',
      navGallery: '第一人称互动',
      navMemory: '记忆回调',
      navContact: '进度与联系',
      alarmOff: '舱内照明：常态',
      alarmOn: '舱内照明：红色警戒',
      heroBadge: 'Steam 单机叙事 · 序章 + 五章 + 三结局（中英双语）',
      heroTitle: '他被关了三百四十天，只肯见你。',
      heroLead: '你是唯一能与战斗型同频体李知屿稳定共振的观察员。十七次探视，你每一次都停在玻璃门外；今天你口袋里揣着隔离舱钥匙，也揣着一份限期 72 小时签字抹掉他的终止工单——可他记得的，比你以为的多得多。',
      patchTitle: '耳后同频贴片 · 实时心率共振',
      ctaCharacter: '查看李知屿档案',
      ctaGallery: '四幕第一人称互动',
      spec1Label: '首发形态',
      spec1Val: 'Unity 单客户端 1.0 + 免费试玩',
      spec2Label: '剧本规模',
      spec2Val: '6–8 万字 · 704 叙事节拍',
      spec3Label: '核心抉择',
      spec3Val: '72 小时限期 · 三种结局',
      speakerName: '李知屿 · S-07',
      ringStatus: '腕部约束环：受控',
      exprCalm: '平静',
      exprSoft: '柔和',
      exprBlush: '微怔',
      exprSerious: '戒备',
      worldTitle: '地下七层、耳后贴片，与那份没签字的工单',
      worldLead: '不靠冗长的设定说明书开场——刷开工牌、按住发烫的耳后贴片，第一分钟就能抓到他嘴硬背后的真实心跳。',
      w1Title: '裂隙污染区与 S 系列作战体',
      w1Desc: '近未来都市依旧有热气腾腾的食堂、B 栋员工宿舍和保温杯，但城市外围已出现踏入即神经错乱的“裂隙污染区”。防务公司秘密制造了拥有人类躯体与独立意识的特种作战体，李知屿是最强、也最危险的 S-07。',
      w2Title: '同频观察员与“说谎嗡鸣”',
      w2Desc: '同频不是读心术。佩戴耳后神经贴片后，你的平静是拉住他狂躁失控的唯一锚点，也能感知彼此的心跳、体温与情绪起伏——一旦谁嘴上说的狠话和真实心意剧烈相悖，耳后贴片便会发烫嗡鸣。在你们之间，普通谎言毫无用处。',
      w3Title: '十七次停在门口，与空白的十一个月',
      w3Desc: '一次封存的失控事故后，他被关进第七隔离区整整三百四十天，而你自己的员工档案里却横着十一个月的空白。前十七次来访你都停在走廊玻璃外；第十八次，公司只给你 72 小时签署终止文件——你把工单折起来塞进了口袋，推开了那扇门。',
      slipTitle: '同频关系终止与记忆清空执行单',
      slipStamp: '剩余 72 小时',
      slipK1: '收容对象',
      slipV1: 'S-07（李知屿）· 隔离第 340 天',
      slipK2: '评估结论',
      slipV2: '高危 · 拒绝再校准 · 建议永久终止同频',
      slipK3: '指派观察员',
      slipV3: '唯一稳定共振个体（累计探视记录：17 次未入舱）',
      slipK4: '主管批注',
      slipV4: '“签字只是程序，不签明晚零点也会照常执行。你签字，只是让它体面一点。”',
      slipSigLabel: '观察员签字确认栏',
      slipSigVal: '［ 未签署 —— 已折起塞入外套口袋 ］',
      tagCollar: '领口：被刮掉的 S-07 编号',
      tagEyes: '浅灰眼眸 · 星屿吊坠',
      charName: '李知屿',
      charSubtitle: 'LI ZHIYU · 战斗型同频体（旧编号 S-07）',
      charDateLabel: '首次同频纪念日',
      charSummary: '11 月 7 日是你们首次稳定同频的日期——他嘴上从不承认这是生日，却清楚记得你那天比规定时间早到了多久。外在冷静带刺、爱用短句反问逗你；内里却把试探伪装成玩笑，只求你在看清全部风险与真相后，依然出于本心走向他，而不是因为愧疚。',
      trait1Title: '锋芒与克制',
      trait1Desc: '有随时破舱的力量，却绝不在你点头前强行动手；允许危险感与直球占有欲，但每一次靠近都给你留好可以撤回的选择。',
      trait2Title: '藏在细节里的记忆',
      trait2Desc: '不说空泛的情话，却能准确叫出你咬笔帽、左手压纸角的小习惯，数清你迟到的分钟数和站在门口的每一次犹豫。',
      schedTitle: '第七隔离舱 · 他的日常记录',
      schedT1: '白天',
      schedD1: '隔离区体能维持与同频稳定性自主训练',
      schedT2: '傍晚',
      schedD2: '贴近观察窗记录走廊脚步声，分辨今天是不是你来了',
      schedT3: '夜晚',
      schedD3: '腕部约束环短暂解除时翻阅旧记录，默数离下一次会面还差几个小时',
      galTitle: '四幕第一人称“按住”互动：靠近与松开都算数',
      galLead: '告别纯看字的视觉小说站桩。在关键情绪节点，你需要亲自按住、放轻或抽回手——你的停留时长与动作选择，会被写进每章末尾《他的记录》。',
      protoBadge: '研发原型概念画面 · 点击任意画面放大查看',
      cg1Tag: '第 1 章 · 第十八次',
      cg1Title: '按住手腕换药',
      cg1Desc: '第一次真正走进隔离舱。红灯闪烁的约束环磨破了他的手腕，你按住纱布放轻力道时，听见他屏住的一声吸气：“这次手没那么凉了。”',
      cg2Tag: '第 2 章 · 别人的天气',
      cg2Title: '失控边缘的依靠',
      cg2Desc: '走廊外的威胁让他逼近失控临界点，却在最后一秒硬生生收住力道。他把滚烫的额头抵在你肩上平复呼吸，留给你留下或后退的选择。',
      cg3Tag: '第 3 章 · 玻璃另一边',
      cg3Title: '隔着观察窗贴合的掌心',
      cg3Desc: '冷雾弥漫的防爆玻璃两侧，两只手第一次同时按在同一处。“我不想你是因为欠我，才走进来。”',
      cg4Tag: '第 4 章 · 七十二小时',
      cg4Title: '零点前的额头相抵',
      cg4Desc: '强制终止倒计时只剩最后一夜。额头相贴进入最高强度的深度同频——带他离开、公开真相，还是把他的记忆接进你的脑海？',
      memTitle: '“他记得你”：跨章节回调与长期记忆实验',
      memLead: '1.0 首发版本通过精密的手写剧本旗标实现每章至少 3 次具体动作与原话回调（精确到你序章找的借口和按过的按钮）；同时工程仓库独立保留了玩家授权优先的 AI 长期记忆后端，用于后续可选互动模式的跨章节一致性评测。',
      endBName: '结局 B · 《初次见面》',
      endBDesc: '先刀后糖的一周目遗憾重击——他忘了你是谁，却还记得在舱里等你。',
      endAName: '结局 A · 《明天见》',
      endADesc: '高同频度揭开整年真相后的双向奔赴——这一次，换他在你家门外等你。',
      endCName: '结局 C · 《来信》',
      endCDesc: '一封他偷练了三百四十天笔迹的信，写满了他替两个人记住的一切。',
      demoSub: '跨章节记忆回归演示 · 虚构对白样例',
      demoTitle: '约定修改后的跨章召回测试',
      step1Btn: '1. 初始约定',
      step2Btn: '2. 临时改约',
      step3Btn: '3. 隔章召回',
      demoNote: '纯本地预设脚本演示，不发起在线模型请求',
      stDone1: '已完成',
      stDone2: '已完成',
      stActive: '推进中',
      stPlan: '规划中',
      rm1Title: 'Unity 舞台与 704 节拍全流程可玩骨架',
      rm1Desc: '序章 + 第 1–5 章 + A/B/C 三结局实装，含三处按住互动、存档/回看/减少动态无障碍与 Steam 票据校验代码。',
      rm2Title: '独立记忆网关、安全加固与故事圣经 v3',
      rm2Desc: '完成李知屿故事圣经 v3 定稿、网关安全审计及预留给可选 AI 模式的长期记忆 CRUD 与情绪衰减模块。',
      rm3Title: '正式手绘分层立绘打磨与记忆回归评测',
      rm3Desc: '与合作画师推进 12 表情全手绘分层立绘与商店胶囊图替换，并基于虚构语料开展跨章节记忆一致性评测。',
      rm4Title: 'Steam 简英双语免费试玩与 1.0 正式版',
      rm4Desc: '提供“序章 + 第 1 章”免费 Demo 试玩与完整单机 1.0 全球双语同步上店。',
      privTitle: '美术透明声明与数据合规',
      priv1: '本官网当前展示的角色立绘与场景画面为早期研发阶段原型概念视觉（Prototype Concept Visuals）；Steam 正式发售版与商店页将全面替换为合作画师人工手绘作品（保留分层源文件与绘制过程记录），并严格执行公开构建自动扫描门禁。',
      priv2: '可选 AI 记忆回归测试仅使用虚构合成剧本对白，绝不采集真实用户私聊或未授权第三方素材。',
      priv3: '所有叙事记忆存储均由玩家显式开关控制，与旧项目及外部服务保持 100% 物理隔离。',
      contactTitle: '官方域名与项目联系',
      contactDesc: '《三百四十天》（340 Days / XingyuSteam）由 Hesper AI Builder 独立研发。技术核验、画师合作、媒体试玩或商务交流请联系：',
      labelDomain: '官方网站',
      labelEmail: '官方工作邮箱',
      labelBuilder: '开发者动态',
      copyBtn: '复制',
      copiedBtn: '已复制',
      footerNote: '原型概念视觉展示版 · 正式版全手绘美术制作中 · zh-CN / en-US',
      closeBtn: '关闭画面'
    },
    en: {
      brandName: '340 Days',
      brandSub: '三百四十天',
      navWorld: 'World & Lore',
      navChar: 'Li Zhiyu · S-07',
      navGallery: 'First-Person Moments',
      navMemory: 'Memory Lab',
      navContact: 'Roadmap & Contact',
      alarmOff: 'Cell Lighting: Normal',
      alarmOn: 'Cell Lighting: Lockdown',
      heroBadge: 'Steam Single-Player Narrative · Prologue + 5 Chapters + 3 Endings (EN / ZH)',
      heroTitle: '340 days in Sublevel\u00A07—and he refuses to see anyone else.',
      heroLead: 'You are the only observer capable of stabilizing combat-class resonant subject Li Zhiyu. Seventeen times you visited and stopped outside the glass; today you carry both the cell key and a 72-hour termination order—yet he remembers far more than you realize.',
      patchTitle: 'Neural Resonance Patch · Live Pulse Sync',
      ctaCharacter: 'Meet Li Zhiyu (S-07)',
      ctaGallery: 'First-Person Scenes',
      spec1Label: '1.0 Release Form',
      spec1Val: 'Unity Single-Client + Free Demo',
      spec2Label: 'Script Volume',
      spec2Val: '704 Authored Beats · 4–6h Playtime',
      spec3Label: 'Core Decision',
      spec3Val: '72h Limit · Endings A / B / C',
      speakerName: 'Li Zhiyu · S-07',
      ringStatus: 'Wrist Restraint: Active',
      exprCalm: 'Calm',
      exprSoft: 'Soft',
      exprBlush: 'Flustered',
      exprSerious: 'Guarded',
      worldTitle: 'Sublevel 7, the neural patch behind your ear, and an unsigned order',
      worldLead: 'No exposition dumps—swipe your badge, feel the patch heat behind your ear, and catch his first bluff within sixty seconds.',
      w1Title: 'Rift Zones & S-Series Subjects',
      w1Desc: 'Outside an ordinary near-future city of staff cafeterias, Dorm B, and insulated thermoses lie Rift contamination zones that fracture human minds on contact. A defense contractor secretly engineered human-bodied, self-aware S-Series combat subjects. Li Zhiyu is S-07—their strongest and most volatile.',
      w2Title: 'Resonance Observers & the Lie-Hum',
      w2Desc: 'Resonance is not telepathy. Through a neural patch behind the ear, your calm anchors him against overload while sharing pulse, warmth, and emotional surges—whenever spoken words clash violently with true feeling, the patch burns hot with a sharp hum. Ordinary lies fail between you.',
      w3Title: 'Seventeen Stops at the Door & an Eleven-Month Blank',
      w3Desc: 'After a sealed containment incident, he was locked in Sublevel 7 for 340 days—while your own personnel file holds an unexplained eleven-month gap. Seventeen visits ended outside the glass. On the eighteenth, handed 72 hours to sign his termination, you folded the slip into your coat pocket and stepped inside.',
      slipTitle: 'Resonance Termination & Memory Wipe Order',
      slipStamp: '72H REMAINING',
      slipK1: 'Subject',
      slipV1: 'S-07 (Li Zhiyu) · Day 340 of Isolation',
      slipK2: 'Assessment',
      slipV2: 'High Risk · Refused Recalibration · Permanent Termination Recommended',
      slipK3: 'Assigned Observer',
      slipV3: 'Sole Compatible Resonant (17 prior visits, 0 cell entries)',
      slipK4: 'Director Note',
      slipV4: '“Your signature is a formality. Midnight tomorrow it runs either way—signing just makes it look clean.”',
      slipSigLabel: 'Observer Authorization Signature',
      slipSigVal: '[ UNSIGNED — FOLDED IN COAT POCKET ]',
      tagCollar: 'Collar: Scraped-off S-07 Tag',
      tagEyes: 'Pale Gray Eyes · Star-Island Pendant',
      charName: 'Li Zhiyu',
      charSubtitle: 'COMBAT RESONANT · FORMER DESIGNATION S-07',
      charDateLabel: 'First Sync Date',
      charSummary: 'November 7 marks your first stable resonance—he refuses to call it a birthday, yet remembers to the minute how early you arrived. Sharp-tongued and teasing on the surface, guardedly tender underneath: he disguises vulnerability as banter because he wants you to choose him with full knowledge of the truth, never out of guilt.',
      trait1Title: 'Edge Paired with Restraint',
      trait1Desc: 'Strong enough to breach the cell himself, yet refuses to force his way out without your word; every intense advance leaves an explicit choice to step back.',
      trait2Title: 'Memory in Concrete Details',
      trait2Desc: 'Skips hollow flattery, yet recalls how you chew pen caps, hold paper corners with your left hand, and how many minutes late you stood outside.',
      schedTitle: 'Sublevel 7 · Daily Containment Log',
      schedT1: 'Daytime',
      schedD1: 'Physical conditioning and solo resonance-stability drills inside the cell',
      schedT2: 'Evening',
      schedD2: 'Listening to corridor footsteps by the glass to tell whether today is you',
      schedT3: 'Night',
      schedD3: 'Rereading old logs during brief restraint release, counting hours until the next visit',
      galTitle: 'Four First-Person Hold Interactions: Touch and Release Both Count',
      galLead: 'Beyond static visual-novel sprites: at pivotal moments you press, ease up, or pull back first-hand—and how long you stay is written into His Record at chapter’s end.',
      protoBadge: 'Prototype Concept Visuals · Click any scene to enlarge',
      cg1Tag: 'Chapter 1 · The Eighteenth Visit',
      cg1Title: 'Bandaging His Wrist',
      cg1Desc: 'Your first time stepping inside. The red-lit restraint ring has chafed his wrist raw; as you lighten your grip on the gauze, he draws a quiet breath: “Your hands aren’t as cold this time.”',
      cg2Tag: 'Chapter 2 · Someone Else’s Weather',
      cg2Title: 'Steadying at the Brink',
      cg2Desc: 'A threat in the corridor pushes him to the edge of overload before he halts himself at the last second—resting a fever-warm forehead against your shoulder while leaving you free to stay or step back.',
      cg3Tag: 'Chapter 3 · Across the Glass',
      cg3Title: 'Palms Pressed Through Cold Fog',
      cg3Desc: 'On opposite sides of rain-misted blast glass, two hands press to the exact same spot for the first time. “I didn’t want you walking in out of debt.”',
      cg4Tag: 'Chapter 4 · Seventy-Two Hours',
      cg4Title: 'Forehead-to-Forehead Deep Sync',
      cg4Desc: 'One night left before forced wipe. Foreheads touch in maximum-depth resonance—break him out, expose the program, or carry his memories inside your own mind?',
      memTitle: '“He Remembers You”: Authored Callbacks & Memory Continuity Lab',
      memLead: 'Release 1.0 uses hand-authored story flags to deliver 3+ concrete choice callbacks per chapter; in parallel, an isolated consent-first AI memory backend benchmarks cross-chapter recall for future optional modes.',
      endBName: 'Ending B · First Meeting',
      endBDesc: 'Bittersweet first-playthrough gut punch—his memory is wiped, yet he still knows he was waiting for you.',
      endAName: 'Ending A · See You Tomorrow',
      endADesc: 'True ending unlocked by full resonance and the 365-day truth—three months later, he is the one waiting at your door.',
      endCName: 'Ending C · The Letter',
      endCDesc: 'A crooked handwritten letter practiced across 340 days in isolation, holding everything he remembered for both of you.',
      demoSub: 'AI Memory Lab · Synthetic Regression Case',
      demoTitle: 'Revised Promise Cross-Chapter Recall',
      step1Btn: '1. Initial plan',
      step2Btn: '2. Player revises',
      step3Btn: '3. Next chapter recall',
      demoNote: 'Local scripted example with fictional dialogue. Zero live API calls.',
      stDone1: 'Implemented',
      stDone2: 'Implemented',
      stActive: 'In Progress',
      stPlan: 'Planned',
      rm1Title: 'Unity Stage & 704-Beat Playable Story Slice',
      rm1Desc: 'Prologue + Chapters 1–5 + Endings A/B/C playable end-to-end with hold interactions, save/history/reduced-motion, and Steam ticket auth code.',
      rm2Title: 'Isolated Memory Gateway, Hardening & Story Bible v3',
      rm2Desc: 'Locked Story Bible v3, P0 gateway security hardening, and consent-first Memory CRUD + emotion decay reserved for optional AI modes.',
      rm3Title: 'Hand-Drawn Layered Art & Memory Benchmarks',
      rm3Desc: 'Commissioned 12-expression hand-drawn layered sprites & store capsules underway, paired with synthetic cross-chapter recall benchmarks.',
      rm4Title: 'Simultaneous EN / ZH Free Demo & Steam 1.0',
      rm4Desc: 'Global bilingual Prologue + Chapter 1 free playable demo alongside the complete 1.0 desktop release on Steam.',
      privTitle: 'Artwork Transparency & Data Integrity',
      priv1: 'Character sprites and scenes shown on this website are early development prototype concept visuals. Public Steam store capsules and the 1.0 release are being replaced with commissioned hand-drawn artwork (with layered PSDs and process recordings) enforced by automated build scans.',
      priv2: 'Optional AI memory benchmarks run strictly on fictional synthetic dialogues—never private user chats or unauthorized third-party works.',
      priv3: 'Explicit player consent governs any stored narrative memory, operating in 100% isolation from legacy services.',
      contactTitle: 'Official Domain & Contact',
      contactDesc: '340 Days (三百四十天 / XingyuSteam) is developed independently by Hesper AI Builder. For technical verification, artist collaboration, press, or inquiries:',
      labelDomain: 'Official Website',
      labelEmail: 'Project Work Email',
      labelBuilder: 'Developer Updates',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      footerNote: 'Prototype Concept Visual Edition · Hand-drawn release art in production · zh-CN / en-US',
      closeBtn: 'Close'
    }
  };

  const EXPRESSIONS = {
    calm: {
      src: './assets/char-calm.webp',
      zhQuote: '“三百四十天。你迟到了三个小时。”',
      enQuote: '“Three hundred and forty days. You’re three hours late.”',
      zhBpm: '64 BPM · 平稳同频',
      enBpm: '64 BPM · Steady Sync'
    },
    soft: {
      src: './assets/char-soft.webp',
      zhQuote: '“你一道歉，我就想原谅你。太便宜你了。”',
      enQuote: '“The second you apologize, I want to forgive you. Too easy for you.”',
      zhBpm: '76 BPM · 共振升温',
      enBpm: '76 BPM · Warm Resonance'
    },
    blush: {
      src: './assets/char-blush.webp',
      zhQuote: '“……手这么凉，在走廊玻璃外站了多久？”',
      enQuote: '“...Your hands are freezing. How long did you stand outside the glass?”',
      zhBpm: '92 BPM · 耳后贴片微烫',
      enBpm: '92 BPM · Patch Warming'
    },
    serious: {
      src: './assets/char-serious.webp',
      zhQuote: '“你来过十七次，每一次都站在门口。今天，进来。”',
      enQuote: '“Seventeen visits, and every time you stopped at the door. Today—come inside.”',
      zhBpm: '104 BPM · 频率错位嗡鸣',
      enBpm: '104 BPM · Lie-Hum Alert'
    }
  };

  const DEMO_STEPS = {
    zh: {
      1: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">玩家 · 第二章</span>“下周末如果放晴的话，我们去海边走走吧。”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">李知屿</span>“一言为定。记得多带件薄外套，日落后的海风会有点凉。”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = "海边" &nbsp;|&nbsp; <span class="k">consent</span> = true &nbsp;|&nbsp; <span class="k">chapter</span> = 2`,
        next: '推进到第 2 步：玩家改主意'
      },
      2: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">玩家 · 隔几轮对话后</span>“看预报周末可能下雨，要不我们改成去旧书店吧。”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">李知屿</span>“好主意。下雨天二楼靠窗那张旧木桌最安静，刚好适合慢慢挑书。”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = <span class="v-ok">"旧书店"</span>（覆写“海边”） &nbsp;|&nbsp; <span class="k">contradictions</span> = 0`,
        next: '推进到第 3 步：跨章记忆召回'
      },
      3: {
        body: `
          <div class="compare-box">
            <div class="cmp-card cmp-fail">
              <span class="cmp-tag">无状态基线对比（遗忘修改 · 前后矛盾）</span>
              “明天去海边准备好了吗？别忘了带墨镜！”
            </div>
            <div class="cmp-card cmp-pass">
              <span class="cmp-tag">星屿记忆引擎（准确召回最新约定 + 保持人设语气）</span>
              “外面刚开始飘雨。我已经留好了旧书店二楼靠窗的位子，顺手把你上次念叨的那本书放在桌上了。”
            </div>
          </div>
        `,
        ledger: `<span class="k">eval.recall</span> = <span class="v-ok">通过</span> &nbsp;|&nbsp; <span class="k">eval.persona_tone</span> = <span class="v-ok">人设一致</span> &nbsp;|&nbsp; <span class="k">eval.contradictions</span> = 0`,
        next: '回到第 1 步重新演示'
      }
    },
    en: {
      1: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">Player · Chapter 2</span>“Let’s meet by the coast next weekend if the weather clears up.”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">Li Zhiyu</span>“Deal. Bring a light coat—the sea breeze turns cool after sunset.”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = "coast" &nbsp;|&nbsp; <span class="k">consent</span> = true &nbsp;|&nbsp; <span class="k">chapter</span> = 2`,
        next: 'Advance to Step 2: Player revises'
      },
      2: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">Player · 4 turns later</span>“Rain is in the forecast—let’s switch to the old bookshop instead.”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">Li Zhiyu</span>“Good call. The corner table upstairs stays quiet on rainy afternoons.”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = <span class="v-ok">"old bookshop"</span> (supersedes "coast") &nbsp;|&nbsp; <span class="k">contradictions</span> = 0`,
        next: 'Advance to Step 3: Next-chapter recall'
      },
      3: {
        body: `
          <div class="compare-box">
            <div class="cmp-card cmp-fail">
              <span class="cmp-tag">Stateless baseline (fails recall)</span>
              “Still ready for the coast tomorrow? Don’t forget sunglasses!”
            </div>
            <div class="cmp-card cmp-pass">
              <span class="cmp-tag">Xingyu Memory Engine (consistent in-character recall)</span>
              “Rain just started outside. I saved our quiet upstairs table at the old bookshop—and kept the paperback you mentioned.”
            </div>
          </div>
        `,
        ledger: `<span class="k">eval.recall</span> = <span class="v-ok">PASS</span> &nbsp;|&nbsp; <span class="k">eval.persona_tone</span> = <span class="v-ok">CONSISTENT</span> &nbsp;|&nbsp; <span class="k">eval.contradictions</span> = 0`,
        next: 'Replay from Step 1'
      }
    }
  };

  let lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  let currentExpr = 'calm';
  let activeLayer = 'a';
  let isAlarm = false;
  let currentStep = 1;

  const spriteA = document.getElementById('hero-sprite-a');
  const spriteB = document.getElementById('hero-sprite-b');
  const heroQuote = document.getElementById('hero-quote');
  const patchBpm = document.getElementById('patch-bpm');
  const alarmBtn = document.getElementById('alarm-toggle');
  const alarmLabel = document.getElementById('alarm-label');

  // Preload expression images for instant crossfade
  Object.keys(EXPRESSIONS).forEach((k) => {
    const img = new Image();
    img.src = EXPRESSIONS[k].src;
  });

  function updateCharacterText() {
    const item = EXPRESSIONS[currentExpr];
    heroQuote.textContent = lang === 'zh' ? item.zhQuote : item.enQuote;
    if (isAlarm) {
      patchBpm.textContent = lang === 'zh' ? '116 BPM · 舱内红色警戒' : '116 BPM · Lockdown Alert';
    } else {
      patchBpm.textContent = lang === 'zh' ? item.zhBpm : item.enBpm;
    }
  }

  function setExpression(exprKey) {
    if (!EXPRESSIONS[exprKey]) return;
    if (exprKey !== currentExpr) {
      currentExpr = exprKey;
      const nextSrc = EXPRESSIONS[exprKey].src;
      const incoming = activeLayer === 'a' ? spriteB : spriteA;
      const outgoing = activeLayer === 'a' ? spriteA : spriteB;
      incoming.src = nextSrc;
      incoming.classList.add('is-visible');
      outgoing.classList.remove('is-visible');
      activeLayer = activeLayer === 'a' ? 'b' : 'a';
    }
    document.querySelectorAll('.expr-btn').forEach((btn) => {
      const active = btn.dataset.expr === exprKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    updateCharacterText();
  }

  function renderDemo() {
    const stepData = DEMO_STEPS[lang][currentStep];
    document.getElementById('demo-body').innerHTML = stepData.body;
    document.getElementById('demo-ledger').innerHTML = stepData.ledger;
    document.getElementById('btn-demo-next').textContent = stepData.next;
    document.querySelectorAll('.step-tab').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.step) === currentStep);
    });
  }

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    alarmLabel.textContent = isAlarm ? dict.alarmOn : dict.alarmOff;
    document.getElementById('lang-toggle').textContent = lang === 'zh' ? 'EN' : '中文';
    updateCharacterText();
    renderDemo();
  }

  document.querySelectorAll('.expr-btn').forEach((btn) => {
    btn.addEventListener('click', () => setExpression(btn.dataset.expr));
  });

  alarmBtn.addEventListener('click', () => {
    isAlarm = !isAlarm;
    document.body.classList.toggle('is-alarm', isAlarm);
    alarmBtn.setAttribute('aria-pressed', isAlarm ? 'true' : 'false');
    alarmLabel.textContent = isAlarm ? I18N[lang].alarmOn : I18N[lang].alarmOff;
    if (isAlarm && currentExpr === 'calm') {
      setExpression('serious');
    } else {
      updateCharacterText();
    }
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    applyLang();
  });

  document.querySelectorAll('.step-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStep = Number(btn.dataset.step);
      renderDemo();
    });
  });

  document.getElementById('btn-demo-next').addEventListener('click', () => {
    currentStep = currentStep >= 3 ? 1 : currentStep + 1;
    renderDemo();
  });

  document.getElementById('btn-copy-email').addEventListener('click', () => {
    const email = document.getElementById('project-email').textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    const btn = document.getElementById('btn-copy-email');
    btn.textContent = I18N[lang].copiedBtn;
    setTimeout(() => { btn.textContent = I18N[lang].copyBtn; }, 1600);
  });

  // CG Lightbox
  const lightbox = document.getElementById('cg-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');

  function openLightbox(src, captionKey) {
    lightboxImg.src = src;
    lightboxCap.textContent = I18N[lang][captionKey] || '';
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  document.querySelectorAll('.cg-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(card.dataset.cg, card.dataset.captionKey));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card.dataset.cg, card.dataset.captionKey);
      }
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-close-bg').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // Subtle rain condensation on Sublevel 7 observation glass
  const canvas = document.getElementById('rain-glass');
  const ctx = canvas && canvas.getContext('2d');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const drops = [];

  function initRain() {
    if (!canvas || !ctx || reduceMotion) return;
    canvas.width = canvas.clientWidth || window.innerWidth;
    canvas.height = canvas.clientHeight || 820;
    drops.length = 0;
    const count = Math.min(54, Math.floor(canvas.width / 26));
    for (let i = 0; i < count; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: 14 + Math.random() * 28,
        speed: 0.35 + Math.random() * 0.75,
        alpha: 0.08 + Math.random() * 0.16
      });
    }
  }

  function drawRain() {
    if (!ctx || reduceMotion) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1.1;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      ctx.strokeStyle = isAlarm
        ? `rgba(255, 165, 165, ${d.alpha})`
        : `rgba(214, 228, 245, ${d.alpha})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 0.6, d.y + d.len);
      ctx.stroke();
      d.y += d.speed;
      if (d.y > canvas.height) {
        d.y = -d.len;
        d.x = Math.random() * canvas.width;
      }
    }
    requestAnimationFrame(drawRain);
  }

  window.addEventListener('resize', initRain);
  initRain();
  if (!reduceMotion) requestAnimationFrame(drawRain);
  applyLang();
})();
