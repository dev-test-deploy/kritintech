export const resourcesData = [
  {
    slug: 'qe-maturity-assessment',
    title: 'Interactive QE Maturity Assessment (Level 1–5)',
    description:
      'Take our 2-minute interactive engineering diagnostic to benchmark your Quality Engineering maturity across Test Automation, CI/CD Integration, Environment Resilience, and Agentic AI Readiness.',
    type: 'Interactive Quiz',
    badge: '2-Min Diagnostic + Custom Roadmap',
    image: 'https://images.unsplash.com/photo-1522750981542-76886c8b29c8',
    highlights: [
      'Instant Level 1 (Ad-Hoc) to Level 5 (Autonomous AI QE) maturity score',
      'Dimension-by-dimension benchmark against top-decile enterprise teams',
      'Tailored 90-day automation & AI transformation action plan',
      'Optional executive PDF summary delivered to your inbox',
    ],
    questions: [
      {
        id: 'automation_coverage',
        question: '1. What percentage of your core end-to-end & API regression suite is currently automated?',
        options: [
          { label: 'Under 20% — Mostly manual test execution before releases', score: 1 },
          { label: '20% to 45% — Basic happy-path UI scripts exist, but require frequent maintenance', score: 2 },
          { label: '45% to 70% — Solid UI & API coverage, run nightly or pre-release', score: 3 },
          { label: '70% to 85% — High parallel coverage across Web, Mobile & API layers', score: 4 },
          { label: '85%+ — Self-healing AI automation with predictive test selection', score: 5 },
        ],
      },
      {
        id: 'cicd_integration',
        question: '2. How are automated quality checks integrated into your CI/CD deployment pipeline?',
        options: [
          { label: 'Tests are triggered manually on local machines or shared staging servers', score: 1 },
          { label: 'Scheduled nightly builds run, but do not gate pull requests', score: 2 },
          { label: 'Smoke tests gate PR merges; full regression runs before staging sign-off', score: 3 },
          { label: 'Parallelized UI, API, and security scans gate every PR in under 15 minutes', score: 4 },
          { label: 'Zero-touch continuous deployment with automated canary & release readiness gates', score: 5 },
        ],
      },
      {
        id: 'flake_maintenance',
        question: '3. How much engineering time is spent triaging flaky tests and fixing broken locators?',
        options: [
          { label: 'Over 40% of QA capacity is spent maintaining brittle scripts or re-running builds', score: 1 },
          { label: '25% to 40% — UI changes frequently break regression builds', score: 2 },
          { label: '15% to 25% — Dedicated effort required each sprint to keep suites green', score: 3 },
          { label: '5% to 15% — Automated flake quarantine and structured page-object patterns', score: 4 },
          { label: 'Under 5% — AI self-healing locators and automated root-cause failure classification', score: 5 },
        ],
      },
      {
        id: 'non_functional',
        question: '4. How do you validate Performance, Security (AppSec), and Accessibility (WCAG)?',
        options: [
          { label: 'Reactive — Only investigated after production incidents or customer escalations', score: 1 },
          { label: 'Ad-hoc — Manual audits conducted once a year or before major launches', score: 2 },
          { label: 'Milestone-based — Dedicated performance and security testing prior to major releases', score: 3 },
          { label: 'Shift-Left — Automated DAST/SAST, load, and axe-core checks in every sprint', score: 4 },
          { label: 'Continuous — Distributed chaos engineering, LLM red-teaming & WCAG compliance gates', score: 5 },
        ],
      },
      {
        id: 'ai_readiness',
        question: '5. How is your organization leveraging AI in Quality Engineering or testing AI features?',
        options: [
          { label: 'No AI usage in QA yet, and no structured framework for testing AI outputs', score: 1 },
          { label: 'Individual engineers use coding assistants to write test snippets manually', score: 2 },
          { label: 'Piloting AI test generation or basic prompt evaluation on select projects', score: 3 },
          { label: 'Production AI self-healing automation + automated RAG/LLM accuracy benchmarks', score: 4 },
          { label: 'Autonomous multi-agent QE workflows + continuous AgentGuard™ safety guardrails', score: 5 },
        ],
      },
    ],
    maturityLevels: [
      {
        level: 1,
        name: 'Level 1: Ad-Hoc & Manual Dependent',
        range: [5, 8],
        summary:
          'Your release velocity is heavily constrained by manual regression bottlenecks and reactive bug fixing.',
        recommendations: [
          'Establish a modular Playwright or Cypress + API automation foundation using AutoMagiQ™.',
          'Automate your top 25 business-critical smoke journeys to gate every pull request.',
          'Eliminate shared-staging data collisions with isolated API test-data seeding.',
        ],
      },
      {
        level: 2,
        name: 'Level 2: Foundational Automation',
        range: [9, 13],
        summary:
          'You have initial automation scripts in place, but script maintenance overhead and flaky builds limit trust in CI results.',
        recommendations: [
          'Deploy AI self-healing locators (AutoMagiQ™) to cut script maintenance effort by up to 70%.',
          'Shift API contract and integration testing left so UI suites focus on critical end-to-end journeys.',
          'Centralize test reporting and flaky-test quarantine in QACentral™.',
        ],
      },
      {
        level: 3,
        name: 'Level 3: Integrated Continuous Quality',
        range: [14, 18],
        summary:
          'Your automation is integrated into CI/CD, and you are ready to scale parallel execution and shift-left non-functional testing.',
        recommendations: [
          'Implement containerized parallel sharding to bring full regression feedback under 12 minutes.',
          'Embed automated PerfScale™ load gates and WCAG 2.2 accessibility checks into sprint pipelines.',
          'Introduce synthetic test data factories and real-device cloud matrices.',
        ],
      },
      {
        level: 4,
        name: 'Level 4: Predictive & High-Velocity QE',
        range: [19, 22],
        summary:
          'Your organization operates a mature, high-velocity QE pipeline and is primed for autonomous AI test generation and chaos resilience.',
        recommendations: [
          'Roll out Generative AI test authoring from Jira/OpenAPI specs to reach 90%+ coverage.',
          'Adopt automated Kubernetes chaos engineering and multi-region failover validation.',
          'Implement AgentGuard™ red-teaming and RAG groundedness scoring for all AI features.',
        ],
      },
      {
        level: 5,
        name: 'Level 5: Autonomous Agentic QE Leader',
        range: [23, 25],
        summary:
          'You operate in the top 5% of enterprise engineering organizations with self-healing, predictive, and AI-governed quality engineering.',
        recommendations: [
          'Scale multi-agent autonomous exploratory testing swarms across new product lines.',
          'Benchmark continuous runtime AI guardrails against NIST AI RMF and EU AI Act standards.',
          'Partner with Kritin Tech Principal Architects on custom domain-tuned evaluator models.',
        ],
      },
    ],
  },
  {
    slug: 'ott-testing-checklist',
    title: 'OTT Streaming QA Checklist (25-Point Production Guide)',
    description:
      'Comprehensive pre-launch and live-event Quality Assurance checklist covering Smart TV device matrices,HLS/DASH ABR switching, Multi-DRM, SSAI ad-stitching, and VMAF QoE targets.',
    type: 'PDF & Interactive Checklist',
    badge: '25-Point Broadcast QA Standard',
    image: 'https://images.unsplash.com/photo-1572982408141-5444f29ca3ca',
    highlights: [
      'Living-room Smart TV, STB, console & mobile hardware certification matrix',
      'Adaptive Bitrate (ABR) & network impairment simulation thresholds',
      'Widevine, FairPlay & PlayReady Multi-DRM license verification',
      'Server-Side Ad Insertion (SSAI / SCTE-35) & live-event concurrency checks',
    ],
    checklistCategories: [
      {
        category: '1. Playback & Adaptive Bitrate (ABR) Performance',
        items: [
          'Time to First Frame (TTFF) < 1.5s on broadband Wi-Fi and < 2.5s on 4G/5G cellular',
          'Smooth HLS / MPEG-DASH rendition ramp-up from 720p to 1080p/4K within 6 seconds',
          'Zero playback stalls during simulated bandwidth drop from 25 Mbps to 1.2 Mbps',
          'Packet loss resilience verified at 2% and 5% UDP/TCP loss with 120ms jitter',
          'Accurate Trick-Play (fast-forward, rewind, thumbnail scrubbing) without audio desync',
          'Perceptual Video Quality (VMAF) score ≥ 85 verified on flagship living-room displays',
          'Audio-video lip-sync drift remains within -45ms to +90ms over a 4-hour soak test',
        ],
      },
      {
        category: '2. Living-Room Smart TV & Device Matrix',
        items: [
          'Samsung Tizen (current + 4 prior model years) D-pad focus & memory ceiling validated',
          'LG webOS (Magic Remote pointer + D-pad navigation) verified across 4K/FHD sets',
          'Apple TV (tvOS), Roku OS, and Amazon Fire TV (Fire OS) cold-start time < 3.5 seconds',
          'PlayStation 5 & Xbox Series X/S controller navigation and HDR10/Dolby Vision handshake',
          'iOS (iPhone/iPad) & Android Picture-in-Picture (PiP), AirPlay 2, and Google Cast handoff',
          'Graceful recovery from HDMI CEC / HDCP 2.2 hot-unplug and TV sleep/wake cycles',
        ],
      },
      {
        category: '3. Content Protection (Multi-DRM) & Entitlements',
        items: [
          'Google Widevine (L1 hardware & L3 fallback), Apple FairPlay, and Microsoft PlayReady verified',
          'DRM license rotation and token expiration handled seamlessly during long live broadcasts',
          'Concurrent stream limit enforcement tested across simultaneous household devices',
          'Geo-fencing, VPN detection, and regional sports blackout rules verified at CDN edge',
          'Offline download encryption, playback without network, and license expiry purge validated',
        ],
      },
      {
        category: '4. Monetization (SSAI / CSAI) & Live Event Scale',
        items: [
          'SCTE-35 splice markers trigger frame-accurate Server-Side Ad Insertion (SSAI) transitions',
          'Zero audio loudness spikes (CALM Act / EBU R128 compliance) between program and ad pods',
          'VAST / VMAP ad tracking beacons (impression, quartiles, completion) fire with 99.5%+ accuracy',
          'Multi-CDN mid-stream origin failover completes without visible viewer rebuffering',
          'Authentication & token service load-tested for 10x sudden login spike 5 minutes before kickoff',
          'Closed Captions (CEA-608/708, WebVTT) and multi-language audio tracks switch instantaneously',
          'WCAG 2.1 AA screen-reader accessibility verified on web, mobile, and connected TV apps',
        ],
      },
    ],
  },
];
