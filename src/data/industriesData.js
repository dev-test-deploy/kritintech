export const industriesData = {
  fintech: {
    slug: 'fintech',
    name: 'FinTech & Banking',
    shortName: 'FinTech',
    hero: 'Quality Engineering for FinTech & Digital Banking Platforms',
    description:
      'Secure, compliant, and high-throughput Quality Engineering for payment gateways, neo-banks, wealth management, and blockchain platforms.',
    image: 'https://images.unsplash.com/photo-1659542758827-b5266a56f174',
    challenges: [
      'Stringent regulatory and compliance mandates (PCI-DSS 4.0, SOC 2 Type II, GDPR, Open Banking)',
      'Zero tolerance for ledger, settlement, or multi-currency transactional inaccuracies',
      'Sophisticated cybersecurity, API abuse, and AI-driven financial fraud threats',
      'Strict 99.999% availability and sub-100ms latency SLAs during peak market volatility',
    ],
    solutions: [
      'AI & Security Testing Frameworks (SAST, DAST & API Fuzzing)',
      'AgentGuard™ Validation for Autonomous Financial Advisors & Fraud Bots',
      'High-Concurrency Payment & Ledger Load Testing via PerfScale™',
      'Automated End-to-End Reconciliation & ISO 20022 Compliance Suites',
    ],
    caseStudy:
      'Securing and scaling a global neo-bank core platform to process 10,000+ transactions per second with 100% PCI-DSS compliance and zero production security incidents.',
    caseStudySlug: 'fintech-security-testing',
  },
  healthcare: {
    slug: 'healthcare',
    name: 'Healthcare & Life Sciences',
    shortName: 'Healthcare',
    hero: 'Quality Engineering for Healthcare IT & Digital Health Systems',
    description:
      'HIPAA-compliant, interoperable, and accessible QA engineering for telehealth platforms, EHR/EMR integrations, and connected medical devices.',
    image: 'https://images.unsplash.com/photo-1545184568-45f348aeb40b',
    challenges: [
      'Strict HIPAA, HITECH, and FDA 21 CFR Part 11 patient data privacy and auditability',
      'Complex HL7 / FHIR interoperability between legacy EHR systems and modern telehealth apps',
      'Mission-critical clinical reliability where software downtime directly impacts patient care',
      'Mandatory WCAG 2.1/2.2 AA accessibility compliance for diverse and elderly patient populations',
    ],
    solutions: [
      'HIPAA Security & PHI Data Anonymization Testing',
      'Comprehensive WCAG 2.2 AA Accessibility & Assistive Tech Audits',
      'HL7 / FHIR API Interoperability & Connected Medical Device Validation',
      'Clinical AI Copilot Hallucination & Safety Verification',
    ],
    caseStudy:
      'Modernizing a national telehealth platform’s QE pipeline—achieving 99.99% uptime, full WCAG 2.1 AA certification, and reducing critical production defects by 70%.',
    caseStudySlug: 'healthcare-system-reliability',
  },
  ecommerce: {
    slug: 'ecommerce',
    name: 'E-Commerce & Retail',
    shortName: 'E-Commerce',
    hero: 'Quality Engineering for Omnichannel E-Commerce & Retail',
    description:
      'High-conversion, spike-resilient quality assurance for global marketplaces, headless commerce storefronts, and POS ecosystems.',
    image: 'https://images.unsplash.com/photo-1649424219328-a61c36cc7892',
    challenges: [
      'Surviving 50x traffic spikes during Black Friday, Cyber Monday, and flash drops without checkout latency',
      'Cross-browser and mobile device fragmentation impacting cart conversion rates',
      'Multi-provider payment gateway, BNPL, tax, and shipping carrier integration reliability',
      'Real-time ERP, warehouse inventory, and omnichannel order-management synchronization',
    ],
    solutions: [
      'Geo-Distributed Peak Traffic & Flash-Sale Load Testing (PerfScale™)',
      'Self-Healing Checkout & Cart Journey Automation (AutoMagiQ™)',
      'Payment Gateway, Apple Pay, Google Pay & 3DS2 Sandbox Validation',
      'AI Shopping Assistant & Recommendation Engine Accuracy Testing',
    ],
    caseStudy:
      'Guaranteeing 100% checkout uptime and sub-second page loads for a Fortune 500 retailer during Black Friday across 5M+ concurrent shoppers.',
    caseStudySlug: 'enterprise-automation-transformation',
  },
  saas: {
    slug: 'saas',
    name: 'Enterprise SaaS & Cloud',
    shortName: 'SaaS & Cloud',
    hero: 'Quality Engineering for Enterprise SaaS & Cloud Platforms',
    description:
      'Continuous, shift-left test automation and multi-tenant security verification built to support daily CI/CD deployments at scale.',
    image: 'https://images.unsplash.com/photo-1630514969818-94aefc42ec47',
    challenges: [
      'Sustaining multiple daily CI/CD production deployments without regression escapes',
      'Strict multi-tenant data isolation, RBAC, and SSO/SAML security boundaries',
      'Maintaining backward compatibility across public REST, GraphQL, and webhook APIs',
      'Scaling microservices and distributed databases across multi-region cloud clusters',
    ],
    solutions: [
      'Zero-Touch CI/CD Self-Healing Automation Pipelines (AutoMagiQ™)',
      'Multi-Tenant Security, RBAC & API Contract Testing',
      'Kubernetes Chaos Engineering & Cloud Resilience Profiling',
      'Unified Release Readiness & Flake Intelligence (QACentral™)',
    ],
    caseStudy:
      'Accelerating an enterprise B2B SaaS release cadence from bi-weekly manual sign-offs to confident daily deployments while cutting QA costs by 60%.',
    caseStudySlug: 'enterprise-automation-transformation',
  },
  mobile: {
    slug: 'mobile',
    name: 'Mobile Apps & Super-Apps',
    shortName: 'Mobile Apps',
    hero: 'Quality Engineering for Native & Cross-Platform Mobile Applications',
    description:
      'Real-device compatibility, battery profiling, and gesture automation for consumer super-apps and enterprise mobile workforces.',
    image: 'https://images.unsplash.com/photo-1648134859182-98df6e93ef58',
    challenges: [
      'Severe OS version, chipset, and screen-density fragmentation across iOS and Android OEMs',
      'Battery drain, thermal throttling, and unstable cellular/Wi-Fi handoff conditions',
      'Strict Apple App Store and Google Play Store privacy and review guidelines',
      'Complex biometric auth, offline-first sync, deep linking, and push notification flows',
    ],
    solutions: [
      'Private Real-Device Cloud Execution Across 1,000+ iOS & Android Handsets',
      'Automated CPU, Memory, Battery & Network Throttling Telemetry',
      'Native (Swift/Kotlin) & Cross-Platform (Flutter/React Native) UI Automation',
      'Pre-Submission App Store Crash & ANR Elimination Audits',
    ],
    caseStudy:
      'Raising a flagship consumer app’s rating from 3.2 to 4.8 stars by eliminating ANRs and crash rates across 1,000+ physical Android and iOS device configurations.',
    caseStudySlug: 'iot-device-ecosystem-testing',
  },
  'ott-media': {
    slug: 'ott-media',
    name: 'OTT & Media Streaming',
    shortName: 'OTT & Media',
    hero: 'Quality Engineering for OTT, Live Sports & Streaming Media',
    description:
      'Broadcast-grade video quality analysis, Smart TV certification, and multi-million viewer live event load testing.',
    image: 'https://images.unsplash.com/photo-1572982408141-5444f29ca3ca',
    challenges: [
      'Extreme device fragmentation across Samsung Tizen, LG webOS, Roku, Apple TV, Fire TV, and consoles',
      'Zero-buffer expectations and ultra-low latency requirements during live sports broadcasts',
      'Complex Adaptive Bitrate (ABR) ladder switching under fluctuating home broadband and 5G networks',
      'Seamless Server-Side Ad Insertion (SSAI) and multi-DRM (Widevine, FairPlay, PlayReady) enforcement',
    ],
    solutions: [
      'StreamAssure™ Automated Perceptual Video & Audio Quality (VMAF) Platform',
      'Physical Living-Room Smart TV, STB & Gaming Console Testing Matrix',
      '20M+ Concurrent Viewer Live Event & Multi-CDN Edge Load Simulation',
      'Automated SCTE-35 Ad-Stitching & Multi-DRM License Verification',
    ],
    caseStudy:
      'Delivering a 60% faster release cycle and 40% reduction in rebuffering for a Global Sports Network streaming live to 20M+ concurrent viewers.',
    caseStudySlug: 'ott-platform-optimization',
  },
  'iot-devices': {
    slug: 'iot-devices',
    name: 'IoT & Connected Devices',
    shortName: 'IoT & Devices',
    hero: 'Quality Engineering for IoT, Smart Hardware & Edge Ecosystems',
    description:
      'Hardware-in-the-loop firmware validation, wireless protocol testing, and edge-to-cloud telemetry verification.',
    image: 'https://images.unsplash.com/photo-1518349619113-03114f06ac3a',
    challenges: [
      'Fragmented embedded hardware revisions, RTOS builds, and microcontroller constraints',
      'Intermittent BLE, Wi-Fi, Matter, Zigbee, and cellular NB-IoT connectivity in the field',
      'High-stakes Over-The-Air (OTA) firmware updates where a failed flash bricks customer hardware',
      'End-to-end synchronization between physical sensors, MQTT cloud brokers, and mobile companion apps',
    ],
    solutions: [
      'Hardware-in-the-Loop (HIL) & 2,000+ Real Device Lab Validation',
      'Automated OTA Firmware Upgrade, Power-Loss & Rollback Resilience Testing',
      'Edge-to-Cloud MQTT/CoAP Telemetry & Digital Twin Load Simulation',
      'Embedded Device Penetration Testing & IoT Security Compliance',
    ],
    caseStudy:
      'Validating a smart IoT ecosystem across 2,000+ device variants—cutting field failure rates by 45% and accelerating hardware-software release velocity by 80%.',
    caseStudySlug: 'iot-device-ecosystem-testing',
  },
};

export const industriesList = Object.values(industriesData);
