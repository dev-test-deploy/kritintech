import {
  Tv,
  Cpu,
  Globe,
  Code2,
  Smartphone,
  Cloud,
  Shield,
  Bot,
  Workflow,
  Eye,
  Gauge,
} from 'lucide-react';

export const servicesData = [
  {
    slug: 'test-automation',
    iconName: 'Code2',
    Icon: Code2,
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
    title: 'Test Automation',
    shortDesc:
      'Bespoke test automation frameworks that integrate into your CI/CD pipeline to accelerate delivery without compromising reliability.',
    description:
      'Advanced test automation frameworks built on modern tools and AI-driven self-healing methodologies for maximum engineering velocity.',
    features: ['Playwright & Cypress', 'Selenium WebDriver', 'API & Contract Testing', 'CI/CD Pipeline Integration'],
    details:
      'Accelerate your software delivery lifecycle and eliminate regression bottlenecks with our enterprise test automation solutions. We architect, build, and maintain modular automation frameworks that integrate directly into GitHub Actions, GitLab CI, Jenkins, and Azure DevOps—combining deterministic end-to-end validation with AI-powered self-healing locators.',
    inHouseProduct: {
      name: 'AutoMagiQ™',
      slug: 'automagiq',
      description:
        'Kritin Tech’s intelligent test automation accelerator. AutoMagiQ™ provides a pre-engineered, self-healing foundation for Web, Mobile, and API test automation.',
      features: [
        'Codeless & code-first test creation',
        'AI-powered self-healing for dynamic DOM locators',
        'Zero-touch CI/CD pipeline execution',
        'Unified real-time reporting and flake analytics dashboard',
      ],
    },
  },
  {
    slug: 'mobile-testing',
    iconName: 'Smartphone',
    Icon: Smartphone,
    image: 'https://images.unsplash.com/photo-1603969409447-ba86143a03f6',
    title: 'Mobile Testing',
    shortDesc:
      'Comprehensive iOS and Android testing on real devices, covering functionality, performance, and user experience.',
    description:
      'Comprehensive mobile app testing across iOS and Android platforms backed by a private real-device cloud.',
    features: ['Native iOS & Android Apps', 'React Native & Flutter', 'Real Device Cloud Execution', 'Battery & Thermal Profiling'],
    details:
      'With mobile serving as the primary customer channel, a single crash or layout defect impacts brand trust and App Store ratings. Our Mobile Testing Center of Excellence (CoE) validates functional journeys, network throttling resilience, biometric authentication, battery drain, and OS fragmentation across hundreds of physical smartphones and tablets.',
    inHouseProduct: {
      name: 'AppSure™',
      slug: 'automagiq',
      description:
        'A mobile-focused testing suite combining real-device cloud access with AI-driven telemetry. AppSure™ automates UI validation, gesture simulation, and resource profiling.',
      features: [
        'Real-device CPU, memory, and battery telemetry',
        'Automated visual regression across screen densities',
        '3G/4G/5G and packet-loss network simulation',
        'Biometric, deep-link, and push notification automation',
      ],
    },
  },
  {
    slug: 'cloud-testing',
    iconName: 'Cloud',
    Icon: Cloud,
    image: 'https://images.unsplash.com/photo-1516383274235-5f42d6c6426d',
    title: 'Cloud Testing',
    shortDesc:
      'Scalable cloud architecture validation, performance, and resilience testing for cloud-native applications.',
    description:
      'Scalable cloud-based testing solutions for modern microservices, serverless, and multi-cloud architectures.',
    features: ['AWS, Azure & GCP Validation', 'Kubernetes & Docker Resilience', 'Chaos Engineering', 'Cloud Cost & Auto-Scaling Audits'],
    details:
      'As enterprises scale microservices across AWS, Azure, and Google Cloud, testing strategies must validate both application logic and underlying infrastructure elasticity. Our cloud testing engineers verify auto-scaling policies, multi-region failover, service-mesh latency, and zero-downtime deployments.',
    inHouseProduct: {
      name: 'CloudScale™',
      slug: 'perfscale',
      description:
        'A performance and resilience platform engineered for cloud-native architectures. CloudScale™ orchestrates geo-distributed load generation and chaos experiments.',
      features: [
        'Multi-region distributed load generation',
        'Automated Kubernetes pod & node fault injection',
        'Real-time APM and infrastructure telemetry correlation',
        'Cloud compute cost-efficiency recommendations',
      ],
    },
  },
  {
    slug: 'ott-testing',
    iconName: 'Tv',
    Icon: Tv,
    image: 'https://images.unsplash.com/photo-1572982408141-5444f29ca3ca',
    title: 'OTT Testing',
    shortDesc:
      'Specialized streaming platform testing ensuring flawless video delivery across smart TVs, mobile, and web.',
    description:
      'Ensure seamless playback, low latency, and high QoE for Over-The-Top (OTT) streaming applications across all living-room and mobile devices.',
    features: ['Video & Audio Quality (VQA)', 'Smart TV & Console Matrix', 'ABR & CDN Validation', 'DRM & Ad-Insertion (SSAI/CSAI)'],
    details:
      'In today’s competitive streaming landscape, buffering or audio desynchronization during a live broadcast leads to immediate subscriber churn. Our OTT testing practice validates HLS/DASH adaptive bitrate switching, Widevine/FairPlay/PlayReady DRM, server-side ad insertion, and UI navigation across Apple TV, Roku, Fire TV, Android TV, Tizen, and webOS.',
    inHouseProduct: {
      name: 'StreamAssure™',
      slug: 'streamassure',
      description:
        'Our proprietary AI-powered platform for end-to-end OTT validation. StreamAssure™ automates video stream analysis, detects frame drops, and benchmarks QoE across real living-room hardware.',
      features: [
        'Automated perceptual Video Quality Analysis (VMAF/PSNR)',
        'Real Smart TV, STB, and gaming console device lab',
        'Live event concurrency and CDN edge load simulation',
        'Comprehensive QoE/QoS real-time executive dashboard',
      ],
    },
  },
  {
    slug: 'device-testing',
    iconName: 'Cpu',
    Icon: Cpu,
    image: 'https://images.unsplash.com/photo-1518349619113-03114f06ac3a',
    title: 'Device Testing (App & Firmware)',
    shortDesc:
      'Comprehensive testing for companion applications, embedded firmware, smart hardware, and IoT ecosystems.',
    description:
      'End-to-end validation for applications and embedded firmware across physical and virtual connected devices.',
    features: ['IoT & Edge Hardware', 'OTA Firmware Updates', 'BLE, Wi-Fi, Matter & Zigbee', 'Companion App Sync'],
    details:
      'Connected hardware ecosystems demand rigorous synchronization between embedded firmware, cloud telemetry brokers, and mobile companion apps. We provide automated hardware-in-the-loop (HIL) testing, Over-The-Air (OTA) firmware rollback verification, protocol fuzzing, and RF interference testing across 2,000+ physical devices.',
    inHouseProduct: {
      name: 'DeviceMatrix™',
      slug: 'automagiq',
      description:
        'Kritin Tech’s private device cloud and hardware-in-the-loop automation grid offering remote access to physical mobile, wearable, and IoT devices.',
      features: [
        'Remote access to 2,000+ physical mobile and IoT endpoints',
        'Automated OTA firmware upgrade and recovery testing',
        'BLE, Wi-Fi, and MQTT edge-to-cloud telemetry validation',
        'Packet-level hardware debugging and serial log capture',
      ],
    },
  },
  {
    slug: 'digital-services-testing',
    iconName: 'Globe',
    Icon: Globe,
    image: 'https://images.unsplash.com/photo-1489506020498-e6c1cc350f10',
    title: 'Digital Services Testing',
    shortDesc:
      'End-to-end quality engineering for enterprise web portals, omnichannel e-commerce, and SaaS platforms.',
    description:
      'Quality assurance for all digital customer touchpoints, ensuring resilient, accessible, and high-converting online experiences.',
    features: ['Enterprise Web Portals', 'Omnichannel E-Commerce', 'Cross-Browser Visual QA', 'Payment & ERP Integrations'],
    details:
      'Your digital touchpoints are your brand’s primary revenue engine. Our Digital Services Testing covers end-to-end customer journeys across web applications, checkout flows, CRM/ERP integrations, and progressive web apps—combining functional precision with visual regression and Core Web Vitals optimization.',
    inHouseProduct: {
      name: 'WebPerfect™',
      slug: 'qacentral',
      description:
        'An integrated suite for digital web experience validation combining functional automation, pixel-level visual regression, and synthetic user monitoring.',
      features: [
        'AI-powered DOM and visual regression comparison',
        'Cross-browser validation across Chrome, Safari, Firefox, and Edge',
        'End-to-end checkout and payment gateway sandbox testing',
        'Continuous Core Web Vitals (LCP, INP, CLS) synthetic monitoring',
      ],
    },
  },
  {
    slug: 'ai-security-testing',
    aliases: ['ai-testing'],
    iconName: 'Shield',
    Icon: Shield,
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498',
    title: 'AI & Security Testing',
    shortDesc:
      'AI model validation, adversarial red-teaming, security audits, and compliance testing for regulated enterprises.',
    description:
      'Specialized validation for Artificial Intelligence models paired with enterprise application security testing (AppSec) and compliance audits.',
    features: ['LLM Red-Teaming & Prompt Injection', 'OWASP Top 10 & API Security', 'Model Bias & Drift Detection', 'SOC2, HIPAA & PCI-DSS Compliance'],
    details:
      'Modern enterprises face dual security challenges: traditional application vulnerabilities and emerging AI/LLM threat vectors such as prompt injection, training data poisoning, and PII leakage. Our AI & Security Testing practice combines automated DAST/SAST penetration testing with rigorous ML model evaluation.',
    inHouseProduct: {
      name: 'AIEval™ & AgentGuard™',
      slug: 'agentguard',
      description:
        'Kritin Tech’s security and AI evaluation suite providing automated adversarial red-teaming, hallucination benchmarking, and vulnerability scanning.',
      features: [
        'Automated OWASP Top 10 for LLM & Web API scanning',
        'Prompt injection, jailbreak, and PII leakage defense verification',
        'Demographic bias, fairness, and model drift benchmarking',
        'Audit-ready compliance reporting for HIPAA, PCI-DSS, and SOC 2',
      ],
    },
  },
  {
    slug: 'agentic-ai-testing',
    iconName: 'Bot',
    Icon: Bot,
    image: 'https://images.unsplash.com/photo-1692607431199-411383a6f9a0',
    title: 'Agentic AI Testing',
    shortDesc:
      'Validation, guardrail verification, and multi-agent simulation for autonomous AI agents and LLM workflows.',
    description:
      'Ensuring the reliability, deterministic safety boundaries, and ethical compliance of autonomous and multi-agent AI systems.',
    features: ['Autonomous Tool-Call Validation', 'Hallucination & Guardrail Audits', 'Multi-Agent Scenario Simulation', 'RAG Groundedness Benchmarking'],
    details:
      'Autonomous AI agents that execute API calls, query databases, and orchestrate multi-step workflows cannot be validated with static unit tests. We specialize in evaluating non-deterministic Agentic AI systems—simulating thousands of adversarial user personas, verifying tool-use permissions, and measuring RAG retrieval precision.',
    inHouseProduct: {
      name: 'AgentGuard™',
      slug: 'agentguard',
      description:
        'A specialized simulation and safety validation platform for Agentic AI systems. AgentGuard™ stress-tests autonomous decision-making before production deployment.',
      features: [
        'Multi-agent sandbox simulation environment',
        'Real-time hallucination, toxicity, and policy guardrail scoring',
        'Tool-call authorization and infinite-loop prevention checks',
        'Token latency and cost-per-task optimization benchmarks',
      ],
    },
  },
  {
    slug: 'ai-agentic-workflows',
    iconName: 'Workflow',
    Icon: Workflow,
    image: 'https://images.unsplash.com/photo-1625296276703-3fbc924f07b5',
    title: 'AI Workflows & Agentic Workflows',
    shortDesc:
      'Custom AI workflows and autonomous agent orchestration engineered to automate complex enterprise operations.',
    description:
      'Kritin Tech architects, builds, and validates custom AI workflows and multi-agent systems that automate end-to-end business processes.',
    features: ['Multi-Agent Orchestration', 'Enterprise ERP/CRM Integration', 'Human-in-the-Loop Governance', 'Real-Time Telemetry & ROI Tracking'],
    details:
      'Move beyond simple chatbots to autonomous enterprise execution. Kritin Tech designs and deploys production-grade agentic workflows using LangGraph, AutoGen, CrewAI, and custom LLM pipelines—connecting securely to your existing databases, ticketing systems, and cloud infrastructure.',
    ctaText: 'Schedule Architecture Consultation',
    ctaLink: '/contact',
    inHouseProduct: {
      name: 'AgenticFlow™',
      slug: 'agentguard',
      description:
        'An enterprise orchestration and governance framework to design, deploy, and monitor autonomous AI workflows integrated with your business systems.',
      features: [
        'Stateful multi-agent workflow orchestration',
        'Role-based access control and human-in-the-loop approval gates',
        'Pre-built connectors for Salesforce, Jira, ServiceNow, and SQL/NoSQL',
        'Built-in AgentGuard™ observability and audit logging',
      ],
    },
  },
  {
    slug: 'accessibility-testing',
    iconName: 'Eye',
    Icon: Eye,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2',
    title: 'Accessibility Testing (WCAG & ADA)',
    shortDesc:
      'Comprehensive WCAG 2.1/2.2 AA & AAA, ADA, and Section 508 compliance audits combining automated scanning with assistive technology testing.',
    description:
      'Ensure your digital products are inclusive for all users and fully compliant with global accessibility regulations (WCAG 2.2, ADA, Section 508, EAA).',
    features: ['WCAG 2.1 / 2.2 AA & AAA Audits', 'Screen Reader Validation (NVDA, JAWS, VoiceOver)', 'Keyboard-Only & Focus Trap Testing', 'VPAT / ACR Documentation'],
    details:
      'Digital accessibility is both an ethical imperative and a legal requirement for enterprise software. Automated tools alone catch fewer than 40% of accessibility barriers. Our certified accessibility specialists combine automated axe-core CI checks with manual assistive technology audits across NVDA, JAWS, VoiceOver, and TalkBack.',
    inHouseProduct: {
      name: 'QACentral™ A11y Suite',
      slug: 'qacentral',
      description:
        'Integrated accessibility compliance tracking within QACentral™, providing continuous WCAG regression monitoring and remediation guidance.',
      features: [
        'Automated DOM contrast, ARIA role, and semantic heading validation',
        'Manual screen-reader audit checklists and video evidence capture',
        'Component-level remediation snippets for React, Angular, and Vue',
        'Exportable VPAT 2.5 and executive compliance scorecards',
      ],
    },
  },
  {
    slug: 'performance-testing',
    iconName: 'Gauge',
    Icon: Gauge,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    title: 'Performance & Load Testing',
    shortDesc:
      'High-scale load, stress, endurance, and spike testing engineered to guarantee sub-second response times under millions of concurrent users.',
    description:
      'Validate system scalability, throughput, and resilience under extreme traffic loads before mission-critical launches.',
    features: ['Distributed Load & Stress Testing', 'Endurance & Soak Testing', 'Database & API Bottleneck Profiling', 'Core Web Vitals & Frontend Speed'],
    details:
      'Whether preparing for a major product launch, Black Friday retail surge, or high-frequency financial trading, performance bottlenecks cost revenue and reputation. We engineer realistic workload models using k6, JMeter, Gatling, and PerfScale™ to pinpoint CPU, memory, connection-pool, and database query bottlenecks.',
    inHouseProduct: {
      name: 'PerfScale™',
      slug: 'perfscale',
      description:
        'Kritin Tech’s real-time performance engineering and distributed load testing platform for high-concurrency enterprise applications.',
      features: [
        'Simulate up to 10M+ concurrent virtual users across global regions',
        'Deep APM correlation with Datadog, New Relic, Prometheus, and Grafana',
        'Automated SLA threshold gates in CI/CD pipelines',
        'Database slow-query and microservice latency flamegraphs',
      ],
    },
  },
];

export const findServiceBySlug = (slug) => {
  if (!slug) return null;
  return (
    servicesData.find(
      (s) => s.slug === slug || (Array.isArray(s.aliases) && s.aliases.includes(slug))
    ) || null
  );
};
