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
  ShieldCheck,
  Terminal,
  Layers,
  Network,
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
    faqs: [
      {
        q: 'How does AI-powered test automation reduce maintenance?',
        a: 'Self-healing locators combine DOM graph structure, ARIA roles, and visual anchors so minor UI refactors no longer break nightly CI/CD regression suites, typically cutting selector maintenance effort by up to 70%.',
      },
      {
        q: 'Which test automation frameworks do you support?',
        a: 'We engineer and migrate enterprise suites across Playwright, Cypress, Selenium WebDriver, Appium 2.0, Postman, and Pact contract testing with native GitHub Actions, GitLab CI, and Jenkins gates.',
      },
      {
        q: 'Can you integrate AI testing into our existing CI/CD pipeline?',
        a: 'Yes. We embed parallel smoke, regression, API contract, and AI eval suites directly into pull requests with automated flake triage and release readiness thresholds.',
      },
    ],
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
    faqs: [
      {
        q: 'Why is Agentic AI testing different from traditional QA?',
        a: 'Autonomous agents produce non-deterministic, multi-step trajectories across external tools and APIs. Traditional exact-match assertions fail; testing requires semantic trajectory scoring, RAG groundedness checks, and adversarial red-teaming.',
      },
      {
        q: 'How do you prevent prompt injection and unsafe tool calls?',
        a: 'We combine deterministic JSON-schema and RBAC permission gates before every tool execution with automated adversarial simulations covering indirect prompt injection, PII exfiltration, and policy bypass attacks.',
      },
      {
        q: 'Can Agentic AI tests run on every pull request?',
        a: 'Yes. We package golden datasets and LLM-as-judge evaluators into deterministic CI/CD harnesses so prompt, model, or retrieval regressions block merges automatically.',
      },
    ],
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
  {
    slug: 'ai-assurance',
    iconName: 'ShieldCheck',
    Icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    title: 'AI Assurance & Governance',
    shortDesc:
      'End-to-end AI Assurance combining continuous evaluation, bias and hallucination auditing, red-teaming, and ISO/IEC 42001 / EU AI Act readiness.',
    description:
      'Prove that every model, RAG pipeline, and autonomous AI agent in your enterprise is safe, grounded, compliant, and continuously monitored in production.',
    features: [
      'ISO/IEC 42001 & EU AI Act Readiness',
      'NIST AI RMF & Risk Classification',
      'Continuous Hallucination & Bias Auditing',
      'Production Guardrails & Audit Trails',
    ],
    details:
      'Shipping enterprise AI without independent assurance exposes organizations to silent hallucinations, regulatory penalties, and brand risk. Kritin Tech delivers a practical AI Assurance program that translates governance policies into executable technical controls—covering model cards, golden-set risk scoring, OWASP LLM Top 10 red-teaming, and real-time production observability.',
    inHouseProduct: {
      name: 'AgentGuard™ Assurance',
      slug: 'agentguard',
      description:
        'Automated AI Assurance control plane generating audit-ready evidence across safety, groundedness, fairness, and regulatory compliance.',
      features: [
        'Continuous policy compliance dashboards mapped to NIST AI RMF & ISO 42001',
        'Automated red-team campaigns for prompt injection, toxicity, and PII leakage',
        'Versioned evaluation snapshots for every model, prompt, and RAG index release',
        'Executive risk scorecards and exportable regulatory audit packets',
      ],
    },
    faqs: [
      {
        q: 'What is enterprise AI Assurance?',
        a: 'AI Assurance is the continuous practice of verifying, validating, and auditing AI systems against technical safety, accuracy, fairness, security, and regulatory requirements—from pre-deployment testing through live production monitoring.',
      },
      {
        q: 'Which standards and frameworks do your AI Assurance audits cover?',
        a: 'We align technical controls and audit documentation with ISO/IEC 42001, the EU AI Act, NIST AI RMF, OWASP Top 10 for LLM Applications, SOC 2 Type II, HIPAA, and PCI-DSS 4.0.',
      },
      {
        q: 'How long does an initial AI Assurance readiness audit take?',
        a: 'A focused baseline assurance audit covering architecture risk mapping, golden dataset design, adversarial red-teaming, and a prioritized remediation roadmap typically completes in 2 to 4 weeks.',
      },
      {
        q: 'How is AI Assurance different from traditional software QA?',
        a: 'Traditional QA verifies deterministic code paths against fixed assertions. AI Assurance evaluates probabilistic model behavior, retrieval groundedness, multi-step tool safety, drift over time, and regulatory explainability.',
      },
    ],
  },
  {
    slug: 'harness-engineering',
    iconName: 'Terminal',
    Icon: Terminal,
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
    title: 'Harness Engineering',
    shortDesc:
      'Build deterministic evaluation harnesses, trajectory replay sandboxes, golden datasets, and automated CI/CD release gates for AI and coding agents.',
    description:
      'Replace ad-hoc prompt tweaking with reproducible Harness Engineering—isolated execution sandboxes, tool mocks, trace assertions, and regression gates built for production AI.',
    features: [
      'Deterministic Agent Eval Harnesses',
      'Tool-Call Mocks & Replay Sandboxes',
      'Curated Golden Dataset Engineering',
      'CI/CD Model & Prompt Regression Gates',
    ],
    details:
      'The difference between an impressive AI demo and a reliable production agent is the harness around it. Kritin Tech architects custom evaluation and execution harnesses that capture full agent trajectories, stub non-deterministic external APIs, score reasoning and output quality across hundreds of curated edge cases, and block regressions before any prompt, context, or model upgrade reaches users.',
    inHouseProduct: {
      name: 'AgentGuard™ Harness',
      slug: 'agentguard',
      description:
        'Reproducible CI/CD evaluation harness engineered for multi-agent workflows, RAG systems, and enterprise coding assistants.',
      features: [
        'Zero-flake sandbox replay for external APIs, databases, and MCP tools',
        'Multi-metric rubric scoring combining deterministic checks and calibrated LLM judges',
        'Side-by-side model upgrade diffs (latency, cost per task, accuracy, failure modes)',
        'Native GitHub Actions, GitLab CI, and OpenTelemetry trace integration',
      ],
    },
    faqs: [
      {
        q: 'What is Harness Engineering for AI agents?',
        a: 'Harness Engineering is the discipline of designing the execution environment, tool interfaces, mock sandboxes, retry policies, and automated evaluation suites surrounding an AI model so its behavior is reproducible, observable, and safe to ship.',
      },
      {
        q: 'Why do teams need a custom eval harness instead of manual spot-checks?',
        a: 'Manual vibe-checking misses silent regressions when prompts, retrieved documents, or model weights change. A harness runs hundreds of realistic trajectories in CI/CD so you get objective pass/fail quality gates before deploying.',
      },
      {
        q: 'Which frameworks and models do your harnesses support?',
        a: 'We build framework-agnostic harnesses compatible with LangGraph, AutoGen, CrewAI, Vercel AI SDK, MCP servers, OpenAI, Anthropic Claude, Google Gemini, and self-hosted open-weight models.',
      },
      {
        q: 'Can you build a harness around an existing agent in production?',
        a: 'Yes. We turn sanitized production traces and failed edge cases into versioned regression scenarios, immediately closing coverage gaps without rewriting your core agent logic.',
      },
    ],
  },
  {
    slug: 'context-engineering',
    iconName: 'Layers',
    Icon: Layers,
    image: 'https://images.unsplash.com/photo-1678995635432-d9e89c7a8fc5',
    title: 'Context Engineering',
    shortDesc:
      'Design high-precision dynamic context assembly, enterprise RAG pipelines, semantic memory, and MCP tool schemas that maximize agent accuracy.',
    description:
      'Move beyond fragile prompt templates with principled Context Engineering—delivering the exact right facts, rules, tools, and memory into every model call.',
    features: [
      'Dynamic Context Window Architecture',
      'Hybrid RAG (BM25 + Dense + Reranking)',
      'MCP Tool & Schema Engineering',
      'Short- & Long-Term Agent Memory',
    ],
    details:
      'Most AI hallucinations are not model failures—they are context failures caused by noisy retrieval, bloated prompts, ambiguous tool schemas, or missing domain rules. Kritin Tech designs end-to-end Context Engineering architectures covering intelligent chunking, metadata-filtered hybrid retrieval, reranking, progressive tool disclosure, context compression, and automated groundedness testing.',
    inHouseProduct: {
      name: 'AgentGuard™ Context Lab',
      slug: 'agentguard',
      description:
        'Benchmarking and optimization toolkit measuring context precision, recall, token efficiency, and faithfulness across every RAG and agent step.',
      features: [
        'Automated retrieval recall@k, MRR, and context-noise diagnostics',
        'Token budget optimization cutting inference spend without accuracy loss',
        'RBAC-enforced retrieval trimming so agents only see authorized enterprise data',
        'Continuous drift alerts when source documents or embeddings go stale',
      ],
    },
    faqs: [
      {
        q: 'How is Context Engineering different from prompt engineering?',
        a: 'Prompt engineering focuses on wording a single instruction. Context Engineering architects the entire runtime information system fed to the model—system rules, dynamic RAG retrieval, memory, tool definitions, permissions, and compaction across multi-turn workflows.',
      },
      {
        q: 'How does Context Engineering reduce hallucinations and costs?',
        a: 'By filtering irrelevant chunks, ranking authoritative sources first, and defining unambiguous tool contracts, models receive concise high-signal context—simultaneously improving groundedness and lowering token usage.',
      },
      {
        q: 'Do you enforce enterprise data permissions inside RAG context?',
        a: 'Yes. We enforce document-level ACLs and RBAC filtering at retrieval time so autonomous agents and copilots never surface unauthorized records in a user’s context window.',
      },
      {
        q: 'Can you audit and improve our existing RAG pipeline?',
        a: 'Absolutely. We profile chunking strategies, embedding quality, hybrid reranking, and context assembly against a curated evaluation set to deliver measurable accuracy and latency improvements.',
      },
    ],
  },
  {
    slug: 'ontology-engineering',
    iconName: 'Network',
    Icon: Network,
    image: 'https://images.unsplash.com/photo-1625296276703-3fbc924f07b5',
    title: 'Ontology Creation & Knowledge Graphs',
    shortDesc:
      'Model domain entities, relationships, taxonomies, and business rules into enterprise ontologies and knowledge graphs that ground Agentic AI reasoning.',
    description:
      'Give your AI agents a shared, unambiguous source of truth with enterprise Ontology Creation, semantic modeling, and GraphRAG knowledge architectures.',
    features: [
      'Domain Ontology & Taxonomy Design',
      'RDF / OWL / SHACL & Neo4j Graphs',
      'GraphRAG for Multi-Hop Reasoning',
      'Business-Rule & Policy Grounding',
    ],
    details:
      'Vector search alone struggles with structured business relationships, temporal rules, hierarchies, and regulatory constraints. Kritin Tech partners with your domain experts to design clean enterprise ontologies—linking entities, attributes, ownership, and invariants inside Neo4j, RDF/OWL, or property graphs—so AI agents execute reliable multi-hop reasoning and policy-compliant decisions.',
    inHouseProduct: {
      name: 'AgentGuard™ Semantic Layer',
      slug: 'agentguard',
      description:
        'Ontology validation and GraphRAG verification suite ensuring entity integrity, constraint compliance, and accurate multi-hop agent grounding.',
      features: [
        'Automated SHACL / schema constraint validation on ingested enterprise data',
        'Entity resolution and deduplication pipelines across ERP, CRM, and docs',
        'Side-by-side accuracy benchmarking: vector-only RAG vs. ontology-backed GraphRAG',
        'Lineage and provenance tracking for auditable enterprise AI answers',
      ],
    },
    faqs: [
      {
        q: 'Why do AI agents need an enterprise ontology?',
        a: 'An ontology explicitly defines what business terms mean, how entities relate, and which rules govern valid actions. Without it, LLMs guess relationships between siloed systems, causing inconsistent metrics and incorrect tool decisions.',
      },
      {
        q: 'How does Ontology Creation improve RAG accuracy?',
        a: 'Pairing an ontology with vector retrieval (GraphRAG) lets agents answer multi-hop, aggregation, and policy questions accurately—connecting contracts, products, permissions, and exceptions that flat text chunks miss.',
      },
      {
        q: 'Which graph and ontology standards do you work with?',
        a: 'We model with RDF/OWL, SKOS, SHACL, JSON-LD, Neo4j (Cypher), Amazon Neptune, and hybrid PostgreSQL + graph semantic layers depending on your team’s stack and scale.',
      },
      {
        q: 'How do we start without boiling the ocean?',
        a: 'We recommend a thin-slice domain ontology covering one high-value workflow (20–50 core entities and rules) in 3–4 weeks, proving accuracy lift with an eval harness before expanding across departments.',
      },
    ],
  },
  {
    slug: 'durable-ai-agents',
    iconName: 'Bot',
    Icon: Bot,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485',
    title: 'Scalable & Durable AI Agents',
    shortDesc:
      'Build secure, scalable, crash-safe AI agents engineered for complex, long-running enterprise business processes across ERP, CRM, and cloud systems.',
    description:
      'Architect and ship production-grade, durable AI agents that orchestrate complex multi-step business processes with checkpointed state, human-in-the-loop approvals, and zero-trust security.',
    features: [
      'Crash-Safe Durable Execution & Replay',
      'Zero-Trust Tool Sandboxes & RBAC',
      'Human-in-the-Loop Pause & Resume',
      'Multi-Region Scale & Token Cost SLAs',
    ],
    details:
      'Demo agents fail when an API times out, a process spans days waiting on finance approval, or concurrency spikes 100x. Kritin Tech builds durable, enterprise-ready AI agents on stateful execution engines (Temporal, LangGraph, and durable queues) with idempotent retries, crash-safe checkpoints, typed MCP tool contracts, RBAC-scoped credentials, OWASP LLM defenses, and continuous AgentGuard™ verification—turning complex business processes like underwriting, claims, order-to-cash, and incident remediation into reliable autonomous operations.',
    inHouseProduct: {
      name: 'AgentGuard™ Durable Runtime',
      slug: 'agentguard',
      description:
        'Production evaluation, trajectory replay, and guardrail verification layer ensuring durable multi-step AI agents execute safely under load and failure.',
      features: [
        'Deterministic replay of multi-step trajectories across retries and state resumes',
        'Zero-trust tool-call policy enforcement, PII redaction, and RBAC validation',
        'Chaos and fault-injection testing for external API timeouts and model fallbacks',
        'End-to-end audit trails, token budgets, and p95 latency SLA dashboards',
      ],
    },
    faqs: [
      {
        q: 'What makes an AI agent “durable” for complex business processes?',
        a: 'A durable agent persists its execution state at every step. If an upstream ERP times out, a worker restarts, or a workflow pauses for 48 hours awaiting human approval, the agent resumes cleanly from the exact checkpoint without duplicating actions or losing context.',
      },
      {
        q: 'How do you keep autonomous enterprise agents secure?',
        a: 'We isolate every tool invocation inside zero-trust sandboxes with least-privilege RBAC credentials, typed MCP schemas, automated PII redaction, prompt-injection defenses, and immutable audit logs mapped to ISO 42001 and OWASP LLM Top 10.',
      },
      {
        q: 'How do these agents scale to thousands of concurrent business workflows?',
        a: 'We pair event-driven durable queues, horizontal worker pools, multi-model routing with automatic fallbacks, and strict token/latency budgets—validated under peak load with PerfScale™ before production cutover.',
      },
      {
        q: 'Which complex business processes are best suited for durable agents?',
        a: 'High-value multi-system workflows such as financial underwriting, KYC/AML reviews, insurance claims adjudication, order-to-cash exception handling, supply chain reconciliation, and Tier-2/Tier-3 IT incident remediation.',
      },
    ],
  },
  {
    slug: 'software-development',
    iconName: 'Code2',
    Icon: Code2,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    title: 'Custom Software & Cloud Development',
    shortDesc:
      'Full-stack enterprise web, cloud-native microservices, high-throughput APIs, and AI-native application development—built with automated QA and security from day one.',
    description:
      'Ship resilient enterprise software faster. Our principal engineers design and build modern web platforms, cloud APIs, data pipelines, and AI-native products with quality and security engineered in.',
    features: [
      'Full-Stack Web & Cloud Platforms',
      'Event-Driven Microservices & APIs',
      'AI-Native Product Engineering',
      'Legacy Modernization & DevSecOps',
    ],
    details:
      'Velocity without reliability creates expensive technical debt. Kritin Tech embeds senior full-stack, backend, and cloud engineers directly alongside your product leads to architect and ship mission-critical applications in TypeScript/React/Next.js, Python, Go, Java, and cloud-native AWS/Azure/GCP stacks—with CI/CD automation, contract testing, observability, and security scanning built into every pull request.',
    inHouseProduct: {
      name: 'AutoMagiQ™ CI/CD Suite',
      slug: 'automagiq',
      description:
        'Embedded automated testing, contract verification, and release-readiness telemetry shipped alongside every custom software engagement.',
      features: [
        'Self-healing Playwright, API contract, and regression gates on every PR',
        'Infrastructure-as-Code templates with built-in observability and SAST/DAST',
        'Zero-downtime blue/green and canary deployment pipelines',
        '100% client IP ownership with clean architecture docs and team handover',
      ],
    },
    faqs: [
      {
        q: 'What technology stacks do your software development teams specialize in?',
        a: 'Our pods ship production systems in TypeScript, React, Next.js, Node.js, Python (FastAPI), Go, Java/Spring Boot, PostgreSQL, Neo4j, Redis, Kafka, Kubernetes, and AWS/Azure/GCP cloud-native architectures.',
      },
      {
        q: 'Can you build AI-native features directly into our existing software?',
        a: 'Yes. We combine full-stack product engineering with Context Engineering, MCP tool integrations, and durable agent backends so AI capabilities live natively inside your existing SaaS, ERP, or customer portal.',
      },
      {
        q: 'How is Kritin Tech different from traditional software development agencies?',
        a: 'Every development pod ships with our AI Assurance, security red-teaming, and self-healing QA accelerators embedded from sprint one—eliminating the post-build stabilization bottleneck.',
      },
      {
        q: 'Do we retain full ownership of the source code and architecture?',
        a: '100%. All code, infrastructure templates, tests, and documentation are committed directly inside your repositories under mutual NDA with zero vendor lock-in.',
      },
    ],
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
