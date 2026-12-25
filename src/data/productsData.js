export const productsData = {
  automagiq: {
    slug: 'automagiq',
    title: 'AutoMagiQ™',
    badge: 'Flagship AI Automation Platform',
    hero: 'AutoMagiQ™ — Intelligent Test Automation Platform by Kritin Tech',
    tagline: 'AI-powered self-healing test automation that learns and adapts to every release',
    shortDesc:
      'Self-healing AI test automation platform that eliminates flaky locators, generates tests from user journeys, and cuts maintenance by 70%.',
    description:
      'AutoMagiQ™ is an enterprise-grade intelligent test automation platform designed to eliminate test maintenance overhead. Utilizing computer vision and DOM-graph machine learning, it automatically detects UI changes, heals broken selectors in real time, and keeps your Web, Mobile, and API test suites green without manual intervention.',
    image: 'https://images.unsplash.com/photo-1686061592689-312bbfb5c055',
    secondaryImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb',
    features: [
      {
        name: 'Self-Healing Locators (99.4% Accuracy)',
        desc: 'Automatically adapts to DOM refactors and attribute changes without breaking CI/CD builds.',
      },
      {
        name: 'Generative AI Test Authoring',
        desc: 'Convert plain-English user stories, Jira tickets, or production session telemetry into executable Playwright & Cypress specs.',
      },
      {
        name: 'Unified Web, Mobile & API Execution',
        desc: 'Run cross-browser, native mobile, and REST/GraphQL contract tests from a single orchestrated control plane.',
      },
      {
        name: 'Flake Detection & Root-Cause AI',
        desc: 'Automatically classifies failures into environment, network, or regression defects with stack-trace remediation hints.',
      },
    ],
    useCases: [
      'Rapid CI/CD regression automation for agile SaaS teams',
      'Migrating legacy Selenium suites to modern self-healing frameworks',
      'Cross-platform Web + iOS + Android end-to-end validation',
    ],
    comparison:
      'Unlike traditional script-heavy frameworks that break on minor UI tweaks, AutoMagiQ™ employs multi-attribute neural locators and autonomous healing, reducing test maintenance effort by up to 70%.',
    testimonial: {
      quote:
        'AutoMagiQ™ reduced our regression release cycle from 2 weeks to 3 days. The self-healing engine eliminated 80% of our false-positive build failures.',
      author: 'VP of Engineering, Global FinTech Enterprise',
    },
    pricing: [
      {
        tier: 'Starter',
        price: '$499/mo',
        features: [
          'Up to 250 automated test cases',
          '5 parallel execution workers',
          'AI self-healing locators',
          'GitHub / GitLab CI integration',
          'Standard email & Slack support',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Professional',
        price: '$1,499/mo',
        recommended: true,
        features: [
          'Up to 1,500 automated test cases',
          '20 parallel execution workers',
          'Generative AI test creation from Jira',
          'Root-cause failure analytics',
          'Priority 24/5 engineering support',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        features: [
          'Unlimited test cases & parallel runners',
          'Private cloud or on-premise VPC deployment',
          'Custom SSO / SAML & RBAC governance',
          'Dedicated Technical Account Manager',
          '99.99% SLA guarantee',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
  streamassure: {
    slug: 'streamassure',
    title: 'StreamAssure™',
    badge: 'OTT & Media Quality Suite',
    hero: 'StreamAssure™ — OTT & Streaming Platform Testing by Kritin Tech',
    tagline: 'Ensure zero-buffering, broadcast-grade streaming experiences across every screen',
    shortDesc:
      'End-to-end OTT streaming validation across Smart TVs, consoles, and mobile with automated ABR, DRM, and perceptual video quality scoring.',
    description:
      'StreamAssure™ is a specialized Quality of Experience (QoE) validation platform built exclusively for OTT, live sports, and digital media broadcasters. It continuously validates adaptive bitrate (ABR) ladders, DRM license handshakes, ad-insertion markers, and audio-video synchronization across physical Smart TVs, set-top boxes, gaming consoles, and mobile devices.',
    image: 'https://images.unsplash.com/photo-1572982408141-5444f29ca3ca',
    secondaryImage: 'https://images.unsplash.com/photo-1625296276703-3fbc924f07b5',
    features: [
      {
        name: 'Multi-Device Living-Room Lab',
        desc: 'Automated execution on real Samsung Tizen, LG webOS, Roku, Apple TV, Fire TV, PlayStation, and Xbox hardware.',
      },
      {
        name: 'Perceptual Video & Audio Quality (VMAF)',
        desc: 'Computer-vision detection of macro-blocking, black frames, freeze frames, and audio lip-sync drift.',
      },
      {
        name: 'ABR & Network Impairment Simulation',
        desc: 'Validate HLS/DASH manifest switching under simulated packet loss, bandwidth throttling, and CDN edge failover.',
      },
      {
        name: 'SSAI / CSAI Ad-Insertion & DRM Audits',
        desc: 'Verify SCTE-35 ad markers, Widevine/FairPlay/PlayReady license rotation, and geo-blocking compliance.',
      },
    ],
    useCases: [
      'Global OTT subscription and AVOD/FAST streaming platforms',
      'High-concurrency live sports & pay-per-view broadcasts',
      'Smart TV app certification and firmware regression testing',
    ],
    comparison:
      'Manual living-room testing is slow and blind to frame-level degradation. StreamAssure™ provides automated, camera-assisted, and packet-level QoE telemetry across 100+ real device models.',
    testimonial: {
      quote:
        'Thanks to StreamAssure™, our championship live stream experienced zero buffering incidents across 20 million concurrent viewers.',
      author: 'CTO, Global Sports Broadcasting Network',
    },
    pricing: [
      {
        tier: 'Starter',
        price: '$799/mo',
        features: [
          '10 concurrent physical stream probes',
          '5 Smart TV / mobile device families',
          'HLS & DASH manifest validation',
          'Real-time buffering & startup alerts',
          'Email & Slack support',
        ],
        cta: 'Request Demo',
      },
      {
        tier: 'Professional',
        price: '$2,499/mo',
        recommended: true,
        features: [
          '50 concurrent physical stream probes',
          '50+ global Smart TV, STB & mobile devices',
          'VMAF perceptual video & lip-sync scoring',
          'SSAI ad-insertion & DRM validation',
          '24/7 live-event priority support',
        ],
        cta: 'Request Demo',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        features: [
          'Unlimited concurrent stream probes',
          'Dedicated private Smart TV hardware rack',
          'Multi-CDN global edge synthetic monitoring',
          'Custom telemetry webhooks & Grafana export',
          'Dedicated OTT Solutions Architect',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
  agentguard: {
    slug: 'agentguard',
    title: 'AgentGuard™',
    badge: 'Agentic AI Safety & Evaluation',
    hero: 'AgentGuard™ — AI Agent & Autonomous System Testing by Kritin Tech',
    tagline: 'Continuous red-teaming, hallucination detection, and guardrail verification for enterprise AI agents',
    shortDesc:
      'Simulation and safety validation platform for autonomous AI agents, RAG pipelines, and multi-agent workflows.',
    description:
      'As enterprises deploy autonomous AI agents that execute tools, query sensitive databases, and interact with customers, deterministic safety is mission-critical. AgentGuard™ provides an adversarial simulation sandbox to benchmark RAG groundedness, block prompt injections, validate tool-call schemas, and enforce compliance guardrails before and during production.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
    secondaryImage: 'https://images.unsplash.com/photo-1692607431199-411383a6f9a0',
    features: [
      {
        name: 'Autonomous Agent Trajectory Validation',
        desc: 'Verify that single and multi-agent systems select authorized tools, respect parameter constraints, and avoid infinite loops.',
      },
      {
        name: 'Hallucination & RAG Groundedness Scoring',
        desc: 'Measure faithfulness, context recall, and factual accuracy against your enterprise knowledge base.',
      },
      {
        name: 'Automated Adversarial Red-Teaming',
        desc: 'Continuously probe your LLM endpoints with 5,000+ jailbreak, prompt-injection, and PII extraction attack vectors.',
      },
      {
        name: 'Regulatory & Ethical AI Compliance',
        desc: 'Generate audit-ready reports aligned with the EU AI Act, NIST AI RMF, SOC 2, and HIPAA privacy mandates.',
      },
    ],
    useCases: [
      'Enterprise customer-support and financial-advisory AI agents',
      'Multi-agent orchestration workflows (LangGraph, CrewAI, AutoGen)',
      'Enterprise RAG search and clinical/legal copilot verification',
    ],
    comparison:
      'Traditional assertion-based QA tools fail on non-deterministic LLM outputs. AgentGuard™ combines LLM-as-a-Judge semantic evaluators with deterministic guardrail policies purpose-built for generative AI.',
    testimonial: {
      quote:
        'AgentGuard™ gave our risk and engineering teams the empirical proof needed to deploy our autonomous banking assistant to 2 million customers safely.',
      author: 'Head of AI Platform, Tier-1 Retail Bank',
    },
    pricing: [
      {
        tier: 'Starter',
        price: '$1,999/mo',
        features: [
          'Up to 5 production AI agents',
          '10,000 automated evaluation runs / mo',
          'Hallucination & RAG faithfulness scoring',
          'OWASP LLM Top-10 red-team suite',
          'Standard engineering support',
        ],
        cta: 'Request Demo',
      },
      {
        tier: 'Professional',
        price: '$4,999/mo',
        recommended: true,
        features: [
          'Up to 25 production AI agents',
          '100,000 automated evaluation runs / mo',
          'Multi-agent trajectory & tool-call sandbox',
          'Real-time runtime guardrail firewall',
          'NIST AI RMF & EU AI Act compliance reports',
        ],
        cta: 'Request Demo',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        features: [
          'Unlimited AI agents & evaluation volume',
          'Air-gapped / VPC self-hosted deployment',
          'Custom domain-specific evaluator fine-tuning',
          'Dedicated AI Safety & QE Architect',
          'Custom enterprise SLA',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
  perfscale: {
    slug: 'perfscale',
    title: 'PerfScale™',
    badge: 'Cloud Load & Chaos Engineering',
    hero: 'PerfScale™ — Real-Time Performance & Resilience Platform by Kritin Tech',
    tagline: 'Geo-distributed load testing and automated chaos engineering for mission-critical scale',
    shortDesc:
      'Simulate millions of concurrent users across global cloud regions and inject controlled chaos to eliminate bottlenecks.',
    description:
      'PerfScale™ empowers engineering organizations to validate application scalability and infrastructure resilience under extreme real-world traffic spikes. By combining distributed load generation with automated Kubernetes chaos experiments and APM telemetry correlation, PerfScale™ pinpoints exact latency bottlenecks before your customers ever experience slowdowns.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    secondaryImage: 'https://images.unsplash.com/photo-1516383274235-5f42d6c6426d',
    features: [
      {
        name: 'Geo-Distributed Load Generation',
        desc: 'Spin up millones of virtual users across 24 AWS, GCP, and Azure global regions in under 60 seconds.',
      },
      {
        name: 'Automated Chaos Engineering',
        desc: 'Safely inject pod termination, network latency, DNS failure, and region failover during live load tests.',
      },
      {
        name: 'Deep APM & Database Telemetry',
        desc: 'Correlate p95/p99 response times directly with CPU flamegraphs, JVM/Node heap snapshots, and SQL lock waits.',
      },
      {
        name: 'CI/CD Performance Quality Gates',
        desc: 'Automatically block pull requests that degrade API throughput, memory footprint, or Core Web Vitals.',
      },
    ],
    useCases: [
      'Black Friday & flash-sale readiness for high-volume E-commerce',
      'High-frequency FinTech payment & trading API benchmarking',
      'Multi-region cloud migration and auto-scaling verification',
    ],
    comparison:
      'Unlike legacy load generators that only output raw HTTP error counts, PerfScale™ unifies traffic synthesis, chaos fault injection, and deep infrastructure observability in one platform.',
    testimonial: {
      quote:
        'PerfScale™ uncovered a critical database connection-pool deadlock two weeks before Black Friday, saving us from a multi-million-dollar outage.',
      author: 'VP of Infrastructure, Global E-Commerce Marketplace',
    },
    pricing: [
      {
        tier: 'Starter',
        price: '$599/mo',
        features: [
          'Up to 50,000 concurrent virtual users',
          '5 global cloud load regions',
          'k6 & JMeter script compatibility',
          'Real-time p95/p99 latency dashboards',
          'Email support',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Professional',
        price: '$999/mo',
        recommended: true,
        features: [
          'Up to 500,000 concurrent virtual users',
          'All 24 global cloud load regions',
          'Automated Kubernetes chaos experiments',
          'Datadog, New Relic & Prometheus sync',
          'Priority performance engineering support',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        features: [
          '10M+ concurrent virtual users',
          'Private VPC load generators behind firewall',
          'Custom protocol & gRPC/WebSocket engines',
          'Dedicated Performance Architect for peak events',
          'Custom enterprise SLA',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
  qacentral: {
    slug: 'qacentral',
    title: 'QACentral™',
    badge: 'Unified QE Intelligence Hub',
    hero: 'QACentral™ — Unified Quality Engineering Intelligence Platform by Kritin Tech',
    tagline: 'Single-pane-of-glass visibility across all test suites, release gates, and defect metrics',
    shortDesc:
      'Unified quality intelligence platform aggregating test telemetry, defect trends, and release readiness scores across every team.',
    description:
      'QACentral™ eliminates fragmented QA spreadsheets and siloed CI logs by centralizing your entire quality engineering ecosystem. It ingests real-time execution data from Playwright, Cypress, Selenium, Appium, JUnit, Postman, and AgentGuard™—delivering predictive release-readiness scores and bi-directional defect synchronization with Jira, Linear, and Azure Boards.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    secondaryImage: 'https://images.unsplash.com/photo-1602052577122-f73b9710adba',
    features: [
      {
        name: 'Cross-Framework Test Aggregation',
        desc: 'Ingest results from Playwright, Cypress, Selenium, Appium, JMeter, k6, and security scanners in one unified schema.',
      },
      {
        name: 'Executive Release Readiness Scorecards',
        desc: 'Automated go/no-go release gating based on code coverage, critical defect density, and SLA compliance.',
      },
      {
        name: 'Bi-Directional Jira, Linear & GitHub Sync',
        desc: 'One-click defect creation complete with DOM snapshots, HAR network logs, video replays, and console traces.',
      },
      {
        name: 'Predictive Defect & Flaky Test Analytics',
        desc: 'Identify high-risk microservices and quarantine flaky tests before they slow down developer velocity.',
      },
    ],
    useCases: [
      'Enterprise QA Director & CTO visibility across 10+ engineering squads',
      'Audit trail and traceability matrices for regulated industries (FDA, SOC 2, ISO)',
      'Consolidating manual test management and automated CI telemetry',
    ],
    comparison:
      'QACentral™ replaces legacy manual test-case repositories with an AI-augmented quality intelligence hub built for modern continuous deployment.',
    testimonial: {
      quote:
        'QACentral™ gave our executive leadership real-time visibility into release health across 40 microservices, cutting sign-off meetings from hours to minutes.',
      author: 'Director of Quality Engineering, Enterprise SaaS Leader',
    },
    pricing: [
      {
        tier: 'Starter',
        price: '$399/mo',
        features: [
          'Up to 15 team members',
          '10 connected repositories / projects',
          'Unified CI/CD test result ingestion',
          'Jira & GitHub Issues integration',
          'Email support',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Professional',
        price: '$699/mo',
        recommended: true,
        features: [
          'Up to 50 team members',
          'Unlimited projects & test runs',
          'Predictive release readiness scorecards',
          'Automated flaky-test quarantine',
          'Priority support & Slack alerts',
        ],
        cta: 'Start Free Trial',
      },
      {
        tier: 'Enterprise',
        price: 'Custom',
        features: [
          'Unlimited users & enterprise squads',
          'SAML SSO, SCIM & audit-log compliance',
          'Custom BI exports (Snowflake, BigQuery)',
          'On-premise / private cloud option',
          'Dedicated Customer Success Manager',
        ],
        cta: 'Contact Sales',
      },
    ],
  },
};

export const productsList = Object.values(productsData);
