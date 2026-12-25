export const caseStudiesData = [
  {
    slug: 'ott-platform-optimization',
    title: 'OTT Platform Optimization: 60% Faster Releases',
    client: 'Global Sports Network',
    industry: 'OTT & Media',
    serviceCategory: 'OTT & Device Testing',
    duration: '16 Weeks',
    challenge:
      'Slow manual living-room testing cycles and severe Smart TV / console compatibility issues were causing frame drops, rebuffering spikes, and a 15% viewer churn rate during flagship live sports broadcasts.',
    solution:
      'Deployed Kritin Tech’s StreamAssure™ platform alongside our physical Smart TV & device lab (Tizen, webOS, Roku, Apple TV, Fire TV, iOS, Android) to automate perceptual VMAF video quality scoring, ABR ladder switching, and SSAI ad-insertion checks.',
    results:
      'Achieved 95%+ cross-device compatibility, reduced live-event buffering ratios by 40%, boosted subscriber retention by 12%, and accelerated release certification cycles by 60%.',
    image: 'https://images.unsplash.com/photo-1572982408141-5444f29ca3ca',
    metrics: [
      { label: 'QA Acceleration', value: '60%' },
      { label: 'Buffering Reduction', value: '40%' },
      { label: 'Device Compatibility', value: '95%' },
    ],
    technologies: ['StreamAssure™', 'HLS / DASH ABR', 'Appium TV', 'Widevine / FairPlay DRM', 'k6 CDN Load'],
    testimonial: {
      quote:
        'StreamAssure™ reduced our living-room device certification time by 60%. We now handle 20M+ concurrent live viewers with broadcast-grade confidence.',
      author: 'VP of Quality Engineering (NDA)',
      title: 'VP of Quality Engineering, Global Sports Network',
    },
  },
  {
    slug: 'fintech-security-testing',
    title: 'FinTech App Security: 100% Compliance & Zero Breaches',
    client: 'Enterprise FinTech Platform',
    industry: 'FinTech',
    serviceCategory: 'AI & Security Testing',
    duration: '12 Weeks',
    challenge:
      'Rapid microservice expansion created critical API security blind spots, PCI-DSS 4.0 compliance bottlenecks, and multi-week manual security sign-off delays that stalled product launches.',
    solution:
      'Integrated Kritin Tech’s AI & Security Testing framework with AgentGuard™ for continuous automated DAST/SAST scanning, API fuzzing, ledger reconciliation verification, and LLM fraud-assistant red-teaming.',
    results:
      'Achieved 100% critical vulnerability detection prior to production, passed PCI-DSS 4.0 and SOC 2 Type II audits with zero findings, and accelerated release velocity by 50%.',
    image: 'https://images.unsplash.com/photo-1659542758827-b5266a56f174',
    metrics: [
      { label: 'Vulnerability Detection', value: '100%' },
      { label: 'Cycle Acceleration', value: '50%' },
      { label: 'Security Incidents', value: '0' },
    ],
    technologies: ['AgentGuard™', 'OWASP ZAP', 'Playwright API', 'Burp Suite Enterprise', 'GitHub Actions'],
    testimonial: {
      quote:
        'Kritin Tech’s AI security testing identified subtle business-logic and API vulnerabilities that manual penetration audits missed. We achieved compliance effortlessly.',
      author: 'Chief Technology Officer (NDA)',
      title: 'CTO, Enterprise FinTech Platform',
    },
  },
  {
    slug: 'healthcare-system-reliability',
    title: 'Healthcare Reliability: 99.99% Uptime & WCAG 2.1 AA',
    client: 'Major Healthcare Provider',
    industry: 'Healthcare',
    serviceCategory: 'Accessibility & Performance QA',
    duration: '14 Weeks',
    challenge:
      'Peak-hour patient portal outages, HL7/FHIR EHR synchronization delays, and WCAG accessibility gaps prevented patients from reliably booking telehealth consultations.',
    solution:
      'Implemented distributed PerfScale™ load testing for telehealth video/API endpoints, automated HL7/FHIR contract testing, and a full manual + automated WCAG 2.1 AA assistive-technology audit.',
    results:
      'Attained 99.99% patient portal uptime, zero PHI security incidents, full WCAG 2.1 AA certification across web and mobile, and a 70% reduction in production defects.',
    image: 'https://images.unsplash.com/photo-1545184568-45f348aeb40b',
    metrics: [
      { label: 'System Uptime', value: '99.99%' },
      { label: 'Bug Reduction', value: '70%' },
      { label: 'Compliance', value: 'WCAG 2.1 AA' },
    ],
    technologies: ['PerfScale™', 'QACentral™', 'axe-core / NVDA / VoiceOver', 'FHIR API Suite', 'Playwright'],
    testimonial: {
      quote:
        'Kritin Tech made our complex national telehealth platform 99.99% reliable and fully WCAG 2.1 AA certified in record time.',
      author: 'VP of Digital Health Product (NDA)',
      title: 'VP of Digital Health Product',
    },
  },
  {
    slug: 'iot-device-ecosystem-testing',
    title: 'IoT Ecosystem Testing: 2,000+ Devices Verified',
    client: 'Global Smart Hardware Manufacturer',
    industry: 'IoT & Devices',
    serviceCategory: 'Device & Firmware Testing',
    duration: '20 Weeks',
    challenge:
      'Massive Android/iOS companion app fragmentation, OTA firmware rollback failures, and intermittent BLE/Wi-Fi edge connectivity caused high customer return rates.',
    solution:
      'Leveraged Kritin Tech’s DeviceMatrix™ hardware-in-the-loop lab, automated OTA firmware stress suites, and cloud MQTT telemetry simulators to validate end-to-end hardware-to-app interactions.',
    results:
      'Verified over 2,000 device and firmware permutations, reaching 99.5% field compatibility, reducing hardware RMA/field failures by 45%, and accelerating time-to-market by 80%.',
    image: 'https://images.unsplash.com/photo-1518349619113-03114f06ac3a',
    metrics: [
      { label: 'Devices Tested', value: '2000+' },
      { label: 'Field Failure Reduction', value: '45%' },
      { label: 'Time-to-Market', value: '80% Faster' },
    ],
    technologies: ['DeviceMatrix™', 'Appium', 'Python HIL', 'MQTT / BLE Fuzzing', 'AWS IoT Core'],
    testimonial: {
      quote:
        'Testing across 2,000+ physical IoT and mobile permutations seemed impossible until we partnered with Kritin Tech’s automated device lab.',
      author: 'VP of Hardware & Firmware (NDA)',
      title: 'VP of Hardware & Firmware Engineering',
    },
  },
  {
    slug: 'enterprise-automation-transformation',
    title: 'Enterprise Transformation: 70% Faster QA & 60% Cost Savings',
    client: 'Fortune 500 Technology Enterprise',
    industry: 'Enterprise Software',
    serviceCategory: 'Test Automation',
    duration: '18 Weeks',
    challenge:
      'Brittle legacy Selenium scripts and heavy manual regression cycles resulted in 6-month release bottlenecks and unsustainable QA maintenance overhead across 35 engineering squads.',
    solution:
      'Rolled out AutoMagiQ™ with AI self-healing locators and QACentral™ release-readiness dashboards, migrating 4,500+ end-to-end and API tests into parallelized CI/CD pipelines.',
    results:
      'Cut regression execution time by 70%, accelerated release velocity 3x, delivered 60% annual QA cost savings, and achieved 95% automated regression coverage.',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
    metrics: [
      { label: 'Testing Time', value: '-70%' },
      { label: 'Cost Savings', value: '60%' },
      { label: 'Automation Coverage', value: '95%' },
    ],
    technologies: ['AutoMagiQ™', 'QACentral™', 'Playwright', 'GitLab CI/CD', 'Docker & Kubernetes'],
    testimonial: {
      quote:
        'AutoMagiQ™ self-healing tests reduced our script maintenance overhead by an astonishing 80% while giving leadership real-time release visibility.',
      author: 'Director of Enterprise Quality (NDA)',
      title: 'Enterprise QA Director',
    },
  },
  {
    slug: 'ai-agent-development-testing',
    title: 'AI Agent Validation: 99.2% Hallucination Detection & 100% Safety',
    client: 'Enterprise AI/ML SaaS Platform',
    industry: 'Artificial Intelligence',
    serviceCategory: 'Agentic AI Testing',
    duration: '10 Weeks',
    challenge:
      'Difficulty evaluating non-deterministic multi-agent workflows, preventing prompt-injection tool abuse, and eliminating hallucinations in autonomous customer operations.',
    solution:
      'Implemented AgentGuard™ and our Agentic AI Testing framework to simulate 10,000+ adversarial user personas, benchmark RAG groundedness, and enforce deterministic tool-call guardrails.',
    results:
      'Attained 99.2% hallucination detection accuracy, 100% safety guardrail enforcement against OWASP LLM Top-10 attacks, and accelerated agent production deployment by 50%.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    metrics: [
      { label: 'Hallucination Detection', value: '99.2%' },
      { label: 'Safety Validation', value: '100%' },
      { label: 'Dev Acceleration', value: '50%' },
    ],
    technologies: ['AgentGuard™', 'LangGraph', 'OpenAI / Claude Evaluators', 'RAG Triad Benchmarks', 'Python'],
    testimonial: {
      quote:
        'AgentGuard™ gave us the empirical safety benchmarks required to deploy our autonomous support and billing agents to enterprise customers.',
      author: 'Chief AI Officer (NDA)',
      title: 'Founder & Chief AI Officer',
    },
  },
];
