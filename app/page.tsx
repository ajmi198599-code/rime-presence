'use client';

import { useEffect, useState } from 'react';

type Language = 'en' | 'ar';
type ActionMode = 'idle' | 'ask' | 'workflow' | 'speak';

const copy = {
  en: {
    nav: ['Platform', 'How it works', 'Experience', 'Trust'],
    system: 'System online',
    kicker: 'Presence you can act on.',
    title: 'Intelligence that connects leadership to the frontline.',
    body: 'See every branch. Understand what is happening. Act before a small drift becomes an expensive problem.',
    experience: 'Experience RIME',
    demo: 'Book a demo',
    camera: 'CAM 07 · RIYADH NORTH',
    detected: 'Queue forming',
    detail: '11 people · 2 counters active',
    action: 'Action ready',
    scroll: 'Scroll to enter',
    live: 'Live operations',
    branches: 'Branches online',
    latency: 'Response latency',
    trusted: 'Trusted on the frontline',
    platformLabel: '01 — Presence',
    platformTitle: 'See it. Understand it. Act on it.',
    platformBody: 'RIME turns the systems already inside your branches into one living operational layer—ready to observe, explain, and respond.',
    chapters: [
      { no: '01', tag: 'SEE', title: 'Every floor, live.', body: 'Watch and hear every location from one clear operational view.' },
      { no: '02', tag: 'UNDERSTAND', title: 'Context, not footage.', body: 'Agents read the scene and surface the incident that actually matters.' },
      { no: '03', tag: 'ACT', title: 'Close the loop.', body: 'Speak, trigger a checklist, or run a workflow while the moment is still recoverable.' },
    ],
    howLabel: '02 — How it works',
    howTitle: 'Presence in three steps.',
    steps: [
      { title: 'Connect your branch', body: 'Cameras, motion, contact, and temperature sensors come alive as RIME senses.' },
      { title: 'Set your commands', body: 'Choose what matters. RIME learns the rules, workflows, and standards for your operation.' },
      { title: 'Run the floor from anywhere', body: 'See it, hear it, act on it, and keep a searchable memory of every shift.' },
    ],
    simulatorLabel: '03 — Live simulation',
    simulatorTitle: 'Your turn. Try RIME.',
    simulatorBody: 'Select an operational feed. Investigate the incident, then decide how RIME should respond.',
    feeds: 'Live feeds',
    analysis: 'Incident intelligence',
    confidence: 'Confidence',
    threshold: 'Threshold',
    ask: 'Ask RIME',
    workflow: 'Run workflow',
    speak: 'Speak to branch',
    ready: 'Select a response',
    askResult: 'RIME analysis',
    workflowResult: 'Workflow completed',
    speakResult: 'Live channel connected',
    actionAnswers: {
      ask: 'Counter 02 has been inactive for 12 minutes while customer arrivals increased 34%. Opening the counter is the fastest corrective action.',
      workflow: 'Branch manager notified. Queue response checklist sent. Counter 02 activation requested.',
      speak: 'Two-way audio is open with the branch floor. The duty manager is listening.',
    },
    scaleLabel: '04 — Operational proof',
    scaleTitle: 'Be in every branch at once.',
    scaleBody: "You can't stand in fifty branches. RIME can. One view, one standard, one searchable operational memory.",
    metrics: ['Active cameras', 'Solvers', 'Workflows', 'Saved per branch / first month'],
    impactQuote: 'The cost of not being there is measured in minutes. RIME gives those minutes back.',
    trustLabel: '05 — Trust by design',
    trustTitle: 'Intelligence without surrendering control.',
    trustBody: 'Built for enterprise operations in the Kingdom, with governed access, traceable oversight, and deployment options that respect where your data lives.',
    trustItems: ['Saudi-hosted options', 'Role-based access', 'Traceable oversight', 'Existing cameras supported'],
    ctaLabel: 'Ready when your floor is.',
    ctaTitle: 'Stop flying blind.',
    ctaBody: 'See how RIME can connect leadership to every frontline in your operation.',
    contact: 'Start the conversation',
    footer: 'Operational intelligence for every frontline.',
  },
  ar: {
    nav: ['المنصة', 'كيف يعمل', 'جرّب رايم', 'الثقة'],
    system: 'النظام متصل',
    kicker: 'حضور يمكنك التصرف من خلاله.',
    title: 'ذكاء يختصر المسافة بين الإدارة والعمليات التشغيلية في الفروع.',
    body: 'شاهد كل فرع، وافهم ما يجري، وتصرّف قبل أن يتحول الانحراف البسيط إلى خسارة مكلفة.',
    experience: 'جرّب رايم',
    demo: 'احجز عرضاً',
    camera: 'كاميرا ٠٧ · شمال الرياض',
    detected: 'طابور يتشكّل',
    detail: '١١ عميلاً · منصتا خدمة تعملان',
    action: 'الإجراء جاهز',
    scroll: 'مرّر للدخول',
    live: 'عمليات مباشرة',
    branches: 'الفروع المتصلة',
    latency: 'زمن الاستجابة',
    trusted: 'يثق بنا رواد الميدان',
    platformLabel: '٠١ — الحضور',
    platformTitle: 'شاهد. افهم. تصرّف.',
    platformBody: 'يحوّل رايم الأنظمة الموجودة أصلاً داخل فروعك إلى طبقة تشغيلية حيّة—تراقب وتفسّر وتستجيب.',
    chapters: [
      { no: '٠١', tag: 'شاهد', title: 'كل ميدان، لحظياً.', body: 'شاهد كل موقع واسمعه من مشهد تشغيلي واحد وواضح.' },
      { no: '٠٢', tag: 'افهم', title: 'سياق، لا تسجيلات.', body: 'يقرأ الوكلاء المشهد ويظهرون الحدث الذي يستحق انتباهك فعلاً.' },
      { no: '٠٣', tag: 'تصرّف', title: 'أغلق دائرة الحدث.', body: 'تحدّث أو أرسل قائمة مهام أو شغّل إجراءً قبل فوات اللحظة.' },
    ],
    howLabel: '٠٢ — كيف يعمل',
    howTitle: 'الحضور في ثلاث خطوات.',
    steps: [
      { title: 'اربط فرعك', body: 'تنشط الكاميرات وحساسات الحركة والتلامس والحرارة كحواس لرايم.' },
      { title: 'اضبط أوامرك', body: 'حدّد ما يهمك ليتعلم رايم القواعد والإجراءات والمعايير التشغيلية.' },
      { title: 'أدِر الميدان من أي مكان', body: 'ترى وتسمع وتتصرّف، مع ذاكرة قابلة للبحث لكل وردية.' },
    ],
    simulatorLabel: '٠٣ — محاكاة مباشرة',
    simulatorTitle: 'دورك الآن. جرّب رايم.',
    simulatorBody: 'اختر بثاً تشغيلياً، راجع الحدث، ثم قرر كيف يجب على رايم الاستجابة.',
    feeds: 'البث المباشر',
    analysis: 'ذكاء الحدث',
    confidence: 'درجة الثقة',
    threshold: 'حد التنبيه',
    ask: 'اسأل رايم',
    workflow: 'شغّل الإجراء',
    speak: 'تحدث مع الفرع',
    ready: 'اختر الاستجابة',
    askResult: 'تحليل رايم',
    workflowResult: 'اكتمل الإجراء',
    speakResult: 'تم الاتصال بالميدان',
    actionAnswers: {
      ask: 'منصة الخدمة ٠٢ متوقفة منذ ١٢ دقيقة، بينما ارتفع تدفق العملاء ٣٤٪. فتح المنصة هو أسرع إجراء تصحيحي.',
      workflow: 'تم إشعار مدير الفرع وإرسال قائمة استجابة الطابور وطلب تفعيل منصة الخدمة ٠٢.',
      speak: 'تم فتح قناة صوتية ثنائية الاتجاه مع الميدان. مدير الوردية يستمع الآن.',
    },
    scaleLabel: '٠٤ — أثر تشغيلي',
    scaleTitle: 'كن في كل فرع في آنٍ واحد.',
    scaleBody: 'لا يمكنك الوقوف في خمسين فرعاً، لكن رايم يستطيع. مشهد واحد، ومعيار واحد، وذاكرة تشغيلية قابلة للبحث.',
    metrics: ['كاميرا متصلة', 'نموذج ذكي', 'عملية مؤتمتة', 'توفير للفرع في الشهر الأول'],
    impactQuote: 'ثمن ألا تكون هناك يُقاس بالدقائق. رايم يعيد تلك الدقائق إلى عملياتك.',
    trustLabel: '٠٥ — الثقة منذ التصميم',
    trustTitle: 'ذكاء لا ينتزع منك السيطرة.',
    trustBody: 'مصمم لعمليات المؤسسات في المملكة، بصلاحيات محكومة ورقابة قابلة للتتبع وخيارات نشر تحترم موقع بياناتك.',
    trustItems: ['خيارات استضافة داخل المملكة', 'صلاحيات حسب الدور', 'رقابة قابلة للتتبع', 'يدعم الكاميرات الحالية'],
    ctaLabel: 'جاهز حين يكون ميدانك جاهزاً.',
    ctaTitle: 'توقف عن العمل دون رؤية.',
    ctaBody: 'اكتشف كيف يربط رايم الإدارة بكل ميدان في عملياتك.',
    contact: 'ابدأ المحادثة',
    footer: 'ذكاء تشغيلي لكل ميدان.',
  },
} as const;

const scenarios = {
  en: [
    { code: 'CAM 07', place: 'Riyadh North', event: 'Queue threshold exceeded', detail: '11 guests · 08:42 wait', metric: '+41%', severity: 'HIGH', time: '02:14:32' },
    { code: 'CAM 12', place: 'Jeddah Corniche', event: 'Cash drawer left open', detail: 'Register 03 · 03:18 open', metric: '03:18', severity: 'REVIEW', time: '02:12:08' },
    { code: 'SENSOR 04', place: 'Dammam Industrial', event: 'After-hours energy use', detail: 'AC zone B · site closed', metric: '+18%', severity: 'DRIFT', time: '02:09:44' },
    { code: 'CAM 19', place: 'Khobar Showroom', event: 'Service bay idle', detail: 'Bay 04 · vehicle waiting', metric: '12m', severity: 'SLA', time: '02:07:16' },
  ],
  ar: [
    { code: 'كاميرا ٠٧', place: 'شمال الرياض', event: 'تجاوز حد الطابور', detail: '١١ عميلاً · انتظار ٠٨:٤٢', metric: '+٤١٪', severity: 'عالٍ', time: '٠٢:١٤:٣٢' },
    { code: 'كاميرا ١٢', place: 'كورنيش جدة', event: 'درج نقدي مفتوح', detail: 'صندوق ٠٣ · مفتوح ٠٣:١٨', metric: '٠٣:١٨', severity: 'مراجعة', time: '٠٢:١٢:٠٨' },
    { code: 'حساس ٠٤', place: 'صناعية الدمام', event: 'طاقة خارج ساعات العمل', detail: 'تكييف المنطقة ب · الموقع مغلق', metric: '+١٨٪', severity: 'انحراف', time: '٠٢:٠٩:٤٤' },
    { code: 'كاميرا ١٩', place: 'معرض الخبر', event: 'مسار خدمة متوقف', detail: 'المسار ٠٤ · مركبة تنتظر', metric: '١٢د', severity: 'الخدمة', time: '٠٢:٠٧:١٦' },
  ],
} as const;

const clients = ['AL FALEH', 'AANI & DANI', 'ALMAJID OUD', 'THEEB', 'PATCHI', 'ABYAT', 'PETROGEN'];
const chapterImages = [
  '/operations/retail-queue.webp',
  '/operations/cash-drawer.webp',
  '/operations/service-bay.webp',
] as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeed, setActiveFeed] = useState(0);
  const [actionMode, setActionMode] = useState<ActionMode>('idle');
  const t = copy[language];
  const rtl = language === 'ar';
  const activeScenario = scenarios[language][activeFeed];
  const actionResponse = actionMode === 'ask'
    ? (rtl
      ? `أكد رايم حدث «${activeScenario.event}» في ${activeScenario.place}. تجاوزت الحالة الحد التشغيلي وتحتاج إلى مراجعة المسؤول.`
      : `RIME confirmed “${activeScenario.event}” at ${activeScenario.place}. The condition exceeded its operating threshold and needs owner review.`)
    : actionMode === 'workflow'
      ? (rtl
        ? `تم تشغيل إجراء «${activeScenario.event}» في ${activeScenario.place}. أُشعر المسؤول وطُلب تأكيد إغلاق الحالة.`
        : `The “${activeScenario.event}” workflow was issued to ${activeScenario.place}. The owner was notified and acknowledgement requested.`)
      : actionMode === 'speak'
        ? (rtl
          ? `تم فتح قناة صوتية ثنائية الاتجاه مع ${activeScenario.place}. مدير الوردية يستمع الآن.`
          : `Two-way audio is open with ${activeScenario.place}. The duty manager is listening now.`)
        : '';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  }, [language, rtl]);

  const moveScanner = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--scan-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--scan-y', `${event.clientY - rect.top}px`);
  };

  const chooseFeed = (index: number) => {
    setActiveFeed(index);
    setActionMode('idle');
  };

  return (
    <main className="site-shell" dir={rtl ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="RIME home">
          <img className="official-logo-mark" src="https://www.google.com/s2/favicons?domain=rime.sa&sz=128" alt="" />
          <span className="brand-word">RIME</span>
        </a>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          {t.nav.map((item, index) => (
            <a key={item} href={['#platform', '#how', '#experience', '#trust'][index]} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>{item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="language-toggle" type="button" onClick={() => setLanguage(rtl ? 'en' : 'ar')} aria-label="Switch language">
            {rtl ? 'EN' : 'عربي'}
          </button>
          <a className="header-cta" href="#contact">{t.demo}<span aria-hidden="true">↗</span></a>
          <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </header>

      <section id="top" className="hero" onPointerMove={moveScanner}>
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="intelligence-reveal" aria-hidden="true">
          <div className="target target-one"><span>PERSON · 98%</span></div>
          <div className="target target-two"><span>QUEUE · 91%</span></div>
          <div className="target target-three"><span>COUNTER 02</span></div>
        </div>
        <div className="scanner" aria-hidden="true"><span /><i /></div>
        <div className="hero-rail" aria-hidden="true">
          <span>{t.camera}</span><span>24°42&apos;N&nbsp;&nbsp;46°41&apos;E</span><span>REC&nbsp;&nbsp;●</span>
        </div>
        <div className="hero-content">
          <p className="system-status"><span />{t.system}</p>
          <p className="hero-kicker">{t.kicker}</p>
          <h1>{t.title}</h1>
          <p className="hero-body">{t.body}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#platform">{t.experience}<span aria-hidden="true">↓</span></a>
            <a className="text-button" href="#contact">{t.demo}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside className="incident-peek" aria-label="Live incident preview">
          <div className="incident-topline"><span className="alert-dot" />{t.detected}<b>02:14:32</b></div>
          <strong>{t.camera}</strong><p>{t.detail}</p>
          <div className="incident-action"><span>{t.action}</span><i>→</i></div>
        </aside>
        <div className="telemetry" aria-label={t.live}>
          <div><span>{t.branches}</span><strong>187</strong></div>
          <div><span>{t.latency}</span><strong>0.8s</strong></div>
          <div><span>{t.live}</span><strong>99.98%</strong></div>
        </div>
        <a className="scroll-cue" href="#platform"><span>{t.scroll}</span><i /></a>
      </section>

      <section className="client-strip" aria-label={t.trusted}>
        <span className="client-label">{t.trusted}</span>
        <div className="client-track">{clients.map((client) => <b key={client}>{client}</b>)}</div>
      </section>

      <section id="platform" className="platform-section content-section">
        <div className="section-heading">
          <p className="section-label">{t.platformLabel}</p>
          <h2>{t.platformTitle}</h2>
          <p>{t.platformBody}</p>
        </div>
        <div className="chapter-grid">
          {t.chapters.map((chapter, index) => (
            <article className={`chapter-card chapter-${index + 1}`} key={chapter.tag}>
              <div className="chapter-visual" aria-hidden="true">
                <img src={chapterImages[index]} alt="" />
                <span className="chapter-code">{chapter.no} / {chapter.tag}</span>
                <div className="chapter-signal">{index === 0 ? '187 / LIVE' : index === 1 ? 'ANALYSIS / 91%' : 'ACTION / READY'}</div>
              </div>
              <p>{chapter.no} — {chapter.tag}</p>
              <h3>{chapter.title}</h3>
              <span>{chapter.body}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="how-section content-section">
        <div className="section-heading compact-heading">
          <p className="section-label">{t.howLabel}</p>
          <h2>{t.howTitle}</h2>
        </div>
        <div className="steps-list">
          {t.steps.map((step, index) => (
            <article className="step-row" key={step.title}>
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <i aria-hidden="true">↘</i>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="simulator-section">
        <div className="simulator-intro">
          <p className="section-label">{t.simulatorLabel}</p>
          <h2>{t.simulatorTitle}</h2>
          <p>{t.simulatorBody}</p>
        </div>
        <div className="operations-console">
          <div className="console-bar"><span><i />RIME / OPERATIONS</span><b>ALL SYSTEMS ONLINE</b><em>{activeScenario.time}</em></div>
          <div className="feed-column">
            <div className="console-heading"><span>{t.feeds}</span><b>04</b></div>
            <div className="feed-grid">
              {scenarios[language].map((scenario, index) => (
                <button className={activeFeed === index ? 'feed-card is-active' : 'feed-card'} key={scenario.code} type="button" onClick={() => chooseFeed(index)} aria-pressed={activeFeed === index}>
                  <div className={`feed-scene scene-${index + 1}`} aria-hidden="true"><span className="feed-rec">● DEMO / REC</span><i /><i /><i /></div>
                  <div className="feed-meta"><span>{scenario.code}</span><b>{scenario.metric}</b></div>
                  <strong>{scenario.place}</strong>
                  <p>{scenario.event}</p>
                </button>
              ))}
            </div>
          </div>
          <aside className="intelligence-panel" aria-live="polite">
            <div className="console-heading"><span>{t.analysis}</span><b>AI / LIVE</b></div>
            <div className="severity-line"><span className="alert-dot" />{activeScenario.severity}<b>{activeScenario.time}</b></div>
            <p className="incident-location">{activeScenario.code} · {activeScenario.place}</p>
            <h3>{activeScenario.event}</h3>
            <p className="incident-description">{activeScenario.detail}</p>
            <div className="analysis-meter">
              <div><span>{t.confidence}</span><b>91%</b></div><i><span /></i>
            </div>
            <div className="analysis-meter secondary-meter">
              <div><span>{t.threshold}</span><b>78%</b></div><i><span /></i>
            </div>
            <div className="response-state">
              <span>{actionMode === 'idle' ? t.ready : actionMode === 'ask' ? t.askResult : actionMode === 'workflow' ? t.workflowResult : t.speakResult}</span>
              {actionMode !== 'idle' && <p>{actionResponse}</p>}
            </div>
            <div className="response-actions">
              <button type="button" className={actionMode === 'ask' ? 'is-selected' : ''} onClick={() => setActionMode('ask')}><span>◎</span>{t.ask}</button>
              <button type="button" className={actionMode === 'workflow' ? 'is-selected' : ''} onClick={() => setActionMode('workflow')}><span>↯</span>{t.workflow}</button>
              <button type="button" className={actionMode === 'speak' ? 'is-selected' : ''} onClick={() => setActionMode('speak')}><span>◖</span>{t.speak}</button>
            </div>
          </aside>
        </div>
      </section>

      <section id="impact" className="scale-section content-section">
        <div className="scale-copy">
          <p className="section-label">{t.scaleLabel}</p>
          <h2>{t.scaleTitle}</h2>
          <p>{t.scaleBody}</p>
        </div>
        <div className="metrics-grid">
          {['6,024+', '45+', '910+', '3,000 SAR'].map((metric, index) => (
            <article key={metric}><strong>{metric}</strong><span>{t.metrics[index]}</span></article>
          ))}
        </div>
        <blockquote>{t.impactQuote}</blockquote>
      </section>

      <section id="trust" className="trust-section content-section">
        <div className="trust-visual" aria-hidden="true">
          <div className="trust-ring ring-one" /><div className="trust-ring ring-two" /><div className="trust-core"><span>RIME</span><i>GOVERNED</i></div>
          <span className="trust-coordinate coordinate-one">24°42&apos;N</span><span className="trust-coordinate coordinate-two">ACCESS / CONTROLLED</span><span className="trust-coordinate coordinate-three">AUDIT / READY</span>
        </div>
        <div className="trust-copy">
          <p className="section-label">{t.trustLabel}</p>
          <h2>{t.trustTitle}</h2>
          <p>{t.trustBody}</p>
          <ul>{t.trustItems.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
          <div className="compliance-row"><span>NDGP</span><span>SDAIA</span><span>ZATCA</span><span>PDPL</span></div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="cta-mark" aria-hidden="true"><i /><span /></div>
        <p>{t.ctaLabel}</p>
        <h2>{t.ctaTitle}</h2>
        <span>{t.ctaBody}</span>
        <a className="cta-button" href="mailto:info@rime.sa">{t.contact}<b>↗</b></a>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><img className="official-logo-mark" src="https://www.google.com/s2/favicons?domain=rime.sa&sz=128" alt="" /><b>RIME</b><p>{t.footer}</p></div>
        <div><a href="mailto:info@rime.sa">info@rime.sa</a><a href="tel:8001111406">800 111 1406</a></div>
        <div><a href="#platform">{t.nav[0]}</a><a href="#experience">{t.nav[2]}</a><a href="#trust">{t.nav[3]}</a></div>
        <p>© 2026 RIME · RIYADH, SA</p>
      </footer>
    </main>
  );
}
