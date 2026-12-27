(function () {
  'use strict';

  const I18N = {
    en: {
      brandName: '340 Days',
      navDemo: 'Memory Demo',
      navArch: 'Build & Tech',
      navMilestones: 'Roadmap',
      navPrivacy: 'Privacy & Contact',
      statusText: 'Steam Desktop Prototype · Playable Full-Story Slice (zh-CN / en-US)',
      heroTitle: '340 days in Ward 7—and he remembers more than you think.',
      heroLead: '340 Days (三百四十天, repo: XingyuSteam) is an independent narrative desktop game centered on a single lead character, Li Zhiyu. Version 1.0 launches with a full hand-authored story and three endings, backed by an isolated AI memory & relationship research backend for future optional interactive modes.',
      ctaArch: 'Explore build & architecture',
      ctaContact: 'Official contact',
      factClientLabel: '1.0 Release Form',
      factClientVal: 'Unity Desktop + Free Demo',
      factEngineLabel: 'Story Scope',
      factEngineVal: 'Prologue + 5 Chapters · 3 Endings',
      factStageLabel: 'Optional AI Lab',
      factStageVal: 'Memory CRUD · Emotion Decay',
      demoEyebrow: 'AI Memory Lab · Synthetic Regression Case',
      demoTitle: 'Revised Promise Recall Test',
      step1Btn: '1. Initial plan',
      step2Btn: '2. Player revises',
      step3Btn: '3. Next chapter recall',
      demoNote: 'Scripted example with fictional dialogue. No live AI requests.',
      archTitle: 'Narrative craftsmanship paired with a verifiable memory backend',
      archSub: 'The 1.0 Steam experience prioritizes authored pacing and tactile first-person interactions, while the isolated server stack benchmarks long-term AI memory continuity for upcoming optional modes.',
      arch1Title: 'Unity Single-Client Story Slice',
      arch1Desc: 'Playable end-to-end skeleton covering Prologue + Chapters 1–5 + Endings A/B/C (704 authored beats), save/load, dialogue history, reduced-motion accessibility, and three tactile first-person hold interactions.',
      arch2Title: 'Consent-First Memory & Emotion Engine',
      arch2Desc: 'Retained FastAPI + Node Gateway modules implement structured Memory CRUD with explicit player consent switches, multi-stage Relationship tracking, and time-aware Emotion decay for future optional AI companion modes.',
      arch3Title: 'Steam Isolation & Model Benchmarks',
      arch3Desc: 'The prototype includes Steam ticket validation code. We plan to use fictional conversations to compare recall, contradictions, response time and cost.',
      mileTitle: 'Development roadmap',
      mileSub: 'The game is in development. Release artwork and Steam integration are still in progress.',
      statusDone: 'Implemented',
      statusActive: 'Active Development',
      statusPlanned: 'Planned',
      m3Title: 'Unity Stage, Full Story Skeleton & 3 Endings',
      m3Desc: '704-beat playable slice (Prologue + Ch1–Ch5 + A/B/C endings), three first-person hold interactions, save/history/settings, and Steam ticket auth code.',
      m5Title: 'Isolated Gateway, Moderation & Character Profile',
      m5Desc: 'Tauri/Node Gateway security hardening, JWT refresh flow, Li Zhiyu character bible, and OpenAI-compatible LLM proxy reserved for optional AI modes.',
      m6Title: 'Artwork and memory test design',
      m6Desc: 'Preparing release artwork and designing tests for an optional memory mode. The first release uses scripted dialogue.',
      m7Title: 'Global Bilingual Free Demo & Steam Store Launch',
      m7Desc: 'Simultaneous Simplified Chinese and English launch on Steam (Prologue + Ch1 free demo alongside full 1.0 release).',
      privTitle: 'Privacy & Asset Integrity',
      priv1: 'Release builds enforce automated scanning so internal AI placeholder art is never shipped in public store packages.',
      priv2: 'Optional AI memory benchmarks run strictly on synthetic dialogues — never private user chats or unauthorized third-party materials.',
      priv3: 'Explicit player consent controls govern any stored narrative memory, with clear labeling whenever AI features are enabled.',
      contactTitle: 'Official Domain & Contact',
      contactDesc: 'Official project site for 340 Days (XingyuSteam), developed independently by Hesper AI Builder. For technical verification, press, or collaboration:',
      labelDomain: 'Official Website',
      labelEmail: 'Project Email',
      labelBuilder: 'Developer Updates',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      footerNote: 'Independent Steam project in active development · zh-CN / en-US'
    },
    zh: {
      brandName: '三百四十天',
      navDemo: '记忆演示',
      navArch: '架构与实装',
      navMilestones: '研发路线',
      navPrivacy: '隐私与联系',
      statusText: 'Steam 桌面端原型 · 序章至五章及三结局全流程骨架可玩（中英双语）',
      heroTitle: '他被关了三百四十天，只肯见你——可他记得的，比你以为的多得多。',
      heroLead: '《三百四十天》（英文 340 Days，工程仓库 XingyuSteam）是一款围绕单男主李知屿展开的独立叙事桌面游戏。首发 1.0 主打高质感手写剧情与第一人称触感互动，同时保留独立的 AI 长期记忆与情绪后端用于后续可选交互模式实验。',
      ctaArch: '查看实装与技术架构',
      ctaContact: '官方联系方式',
      factClientLabel: '1.0 首发形态',
      factClientVal: 'Unity 单客户端 + 免费试玩',
      factEngineLabel: '剧情体量',
      factEngineVal: '序章 + 5 章 · A/B/C 三结局',
      factStageLabel: '可选 AI 记忆实验',
      factStageVal: '长期记忆授权 · 情绪衰减',
      demoEyebrow: 'AI 记忆实验室 · 虚构回归测试样例',
      demoTitle: '约定修改记忆召回演示',
      step1Btn: '1. 初始约定',
      step2Btn: '2. 玩家改期',
      step3Btn: '3. 新章召回',
      demoNote: '虚构对话演示，按预设脚本播放，不调用在线模型。',
      archTitle: '手写叙事质感与可验证记忆后端的双重打磨',
      archSub: '1.0 Steam 首发专注强情感叙事节奏与三处第一人称按住互动；独立保留的后端管线则用于验证后续可选 AI 模式的跨章节长期记忆一致性。',
      arch1Title: 'Unity 单客户端全流程骨架',
      arch1Desc: '已完成序章 + 第 1–5 章 + A/B/C 三结局（704 beat）可玩骨架，含存档/对话历史/自动/快进/减少动态无障碍选项，以及贴脸、换药、隔窗贴手三处第一人称按住互动。',
      arch2Title: '玩家授权优先的记忆与情绪引擎',
      arch2Desc: '独立保留的 FastAPI + Node Gateway 模块实现了结构化 Memory CRUD（含显式玩家授权开关）、多阶段 Relationship 演进与时间感知 Emotion 衰减，为后续可选 AI 互动打底。',
      arch3Title: 'Steam 平台隔离与模型回归评测',
      arch3Desc: '原型已包含 Steam 票据校验代码。后续计划用虚构对话比较记忆召回、前后矛盾、响应时间与费用。',
      mileTitle: '真实研发路线图',
      mileSub: '游戏尚在开发中，正式美术和 Steam 联调仍在准备。',
      statusDone: '已实现',
      statusActive: '当前推进中',
      statusPlanned: '规划中',
      m3Title: 'Unity 舞台、704 Beat 全流程骨架与三结局',
      m3Desc: '完成序章至第五章与 A/B/C 三结局可玩切片、三处第一人称按住互动、存档设置与 Steam 真实票据代码。',
      m5Title: '独立网关安全加固、内容审核与角色设定',
      m5Desc: '完成 P0 安全加固、JWT 刷新流、李知屿核心故事圣经 v3 及预留的 OpenAI 兼容 AI 路由层。',
      m6Title: '正式美术与记忆测试设计',
      m6Desc: '准备正式美术，为后续可选记忆模式设计测试。首发采用手写对白，不含实时 AI 聊天。',
      m7Title: 'Steam 全球中英双语同步免费试玩与 1.0 首发',
      m7Desc: '以简体中文与英文全球同步上店，提供“序章 + 第 1 章”免费试玩与完整 1.0 版本。',
      privTitle: '隐私保护与素材合规声明',
      priv1: '公开构建接入自动化扫描门禁，确保内部测试占位图绝不流入正式商店包。',
      priv2: '可选 AI 记忆回归评测严格使用虚构合成对话，绝不采用真实用户私聊或未授权第三方素材。',
      priv3: '所有叙事记忆存储均受玩家显式授权控制，且在启用 AI 功能时提供清晰标识。',
      contactTitle: '官方域名与项目联系',
      contactDesc: '《三百四十天》（XingyuSteam）官方独立项目站，由 Hesper AI Builder 独立开发。如需项目核验、试玩交流或合作请联系：',
      labelDomain: '官方网址',
      labelEmail: '项目邮箱',
      labelBuilder: '开发者动态',
      copyBtn: '复制',
      copiedBtn: '已复制',
      footerNote: '独立 Steam 项目积极研发中 · 简中 / 英文同步规划'
    }
  };

  const DEMO_STEPS = {
    en: {
      1: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">Player · Chapter 2</span>“Let's meet by the coast next weekend if the weather clears up.”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">Li Zhiyu (Character)</span>“Deal. Bring a light coat — the sea breeze turns cool after sunset.”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = "coast" &nbsp;|&nbsp; <span class="k">consent</span> = true &nbsp;|&nbsp; <span class="k">chapter</span> = 2`,
        next: 'Advance to revision →'
      },
      2: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">Player · 4 turns later</span>“Actually, rain is in the forecast — let's switch to the old bookshop instead.”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">Li Zhiyu (Character)</span>“Good call. The corner table upstairs stays quiet on rainy afternoons.”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = <span class="v-ok">"old bookshop"</span> (supersedes "coast") &nbsp;|&nbsp; <span class="k">contradictions</span> = 0`,
        next: 'Jump to next chapter →'
      },
      3: {
        body: `
          <div class="compare-box">
            <div class="cmp-card cmp-fail">
              <span class="cmp-tag">Stateless baseline (fails recall)</span>
              “Still ready for the coast tomorrow? Don't forget sunglasses!”
            </div>
            <div class="cmp-card cmp-pass">
              <span class="cmp-tag">Xingyu Memory Engine (consistent in-character recall)</span>
              “Rain just started outside. I reserved our quiet upstairs table at the old bookshop—and kept the paperback you mentioned.”
            </div>
          </div>
        `,
        ledger: `<span class="k">eval.recall</span> = <span class="v-ok">PASS</span> &nbsp;|&nbsp; <span class="k">eval.persona_tone</span> = <span class="v-ok">CONSISTENT</span> &nbsp;|&nbsp; <span class="k">eval.contradictions</span> = 0`,
        next: 'Replay from Step 1'
      }
    },
    zh: {
      1: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">玩家 · 第二章</span>“下周末如果放晴的话，我们去海边走走吧。”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">李知屿（角色）</span>“一言为定。记得多带件薄外套，日落后的海风会有点凉。”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = "海边" &nbsp;|&nbsp; <span class="k">consent</span> = true &nbsp;|&nbsp; <span class="k">chapter</span> = 2`,
        next: '进入第 2 步：玩家改主意 →'
      },
      2: {
        body: `
          <div class="dialogue-line"><span class="dialogue-speaker">玩家 · 隔几轮对话后</span>“看预报周末可能下雨，要不我们改成去旧书店吧。”</div>
          <div class="dialogue-line"><span class="dialogue-speaker">李知屿（角色）</span>“好主意。下雨天二楼靠窗那张旧木桌最安静，刚好适合慢慢挑书。”</div>
        `,
        ledger: `<span class="k">memory.plan_location</span> = <span class="v-ok">"旧书店"</span>（覆写“海边”） &nbsp;|&nbsp; <span class="k">contradictions</span> = 0`,
        next: '进入第 3 步：跨章记忆召回 →'
      },
      3: {
        body: `
          <div class="compare-box">
            <div class="cmp-card cmp-fail">
              <span class="cmp-tag">无状态基线对比（遗忘修改 · 出现矛盾）</span>
              “明天去海边准备好了吗？别忘了带墨镜！”
            </div>
            <div class="cmp-card cmp-pass">
              <span class="cmp-tag">星屿记忆引擎（准确召回最新约定 + 保持语境人设）</span>
              “外面刚开始飘小雨了。我已经提前留好了旧书店二楼靠窗的位子，还顺手把你上次念叨的那本书放在桌上。”
            </div>
          </div>
        `,
        ledger: `<span class="k">eval.recall</span> = <span class="v-ok">通过</span> &nbsp;|&nbsp; <span class="k">eval.persona_tone</span> = <span class="v-ok">人设一致</span> &nbsp;|&nbsp; <span class="k">eval.contradictions</span> = 0`,
        next: '从第 1 步重新演示'
      }
    }
  };

  let lang = 'en';
  let currentStep = 1;

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById('lang-toggle').textContent = lang === 'en' ? '中文' : 'EN';
    renderDemo();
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

  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'zh' : 'en';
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

  const canvas = document.getElementById('starfield');
  const ctx = canvas && canvas.getContext('2d');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = [];

  function initStars() {
    if (!canvas || !ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars.length = 0;
    const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 16000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0006 + Math.random() * 0.0012
      });
    }
  }

  function drawStars(t) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(232, 206, 158, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(drawStars);
  }

  window.addEventListener('resize', initStars);
  initStars();
  drawStars(0);
  applyLang();
})();
