import React from 'react';

export function EvalHarnessDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 264"
      role="img"
      aria-labelledby="diag-harness-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-harness-title">Deterministic AI Evaluation Harness Schematic</title>
      <rect
        x="1"
        y="1"
        width="638"
        height="262"
        rx="4"
        className="fill-[#F6F6F4] stroke-slate-300 dark:fill-[#11141B] dark:stroke-white/15"
        strokeWidth="1"
      />

      {/* [01] Inputs */}
      <rect x="28" y="40" width="136" height="184" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="42" y="64" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">[01] INPUTS</text>
      <line x1="28" y1="76" x2="164" y2="76" className="stroke-slate-200 dark:stroke-white/10" strokeWidth="1" />
      {['Prompts & Models', 'Golden Datasets', 'Tool Contracts'].map((label, i) => (
        <g key={label}>
          <rect x="42" y={92 + i * 40} width="108" height="28" rx="3" className="fill-[#F6F6F4] stroke-slate-200 dark:fill-white/5 dark:stroke-white/10" strokeWidth="1" />
          <text x="96" y={110 + i * 40} textAnchor="middle" className="fill-[#111317] dark:fill-slate-200" fontSize="10.5" fontWeight="500">{label}</text>
        </g>
      ))}

      {/* Connectors */}
      <path d="M164 106 H204 M164 146 H204 M164 186 H204" stroke="#2563EB" strokeWidth="1.5" />
      <circle cx="204" cy="146" r="3" fill="#2563EB" />

      {/* [02] Eval Harness */}
      <rect x="208" y="28" width="212" height="208" rx="4" className="fill-white stroke-[#111317] dark:fill-[#0A0C10] dark:stroke-white/30" strokeWidth="1.2" />
      <rect x="208" y="28" width="212" height="32" rx="4" className="fill-[#F6F6F4] dark:fill-white/5" />
      <line x1="208" y1="60" x2="420" y2="60" className="stroke-slate-300 dark:stroke-white/15" strokeWidth="1" />
      <text x="224" y="48" className="fill-[#111317] dark:fill-white" fontSize="10" fontWeight="600" fontFamily="ui-monospace, SFMono-Regular, monospace">[02] EVALUATION HARNESS</text>

      {['Isolated Tool-Call Sandbox', 'Trajectory Replay & Diffing', 'Policy & Red-Team Gates'].map((step, i) => (
        <g key={step}>
          <rect x="224" y={80 + i * 46} width="180" height="34" rx="3" className="fill-[#F6F6F4] stroke-slate-300 dark:fill-white/5 dark:stroke-white/15" strokeWidth="1" />
          <text x="314" y={101 + i * 46} textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="11" fontWeight="500">{step}</text>
        </g>
      ))}

      {/* Output arrow */}
      <path d="M420 132 H460" stroke="#059669" strokeWidth="1.8" />
      <path d="M454 126 L461 132 L454 138" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* [03] Gate Result (theme-reactive!) */}
      <rect x="466" y="54" width="146" height="156" rx="4" className="fill-white stroke-emerald-700/40 dark:fill-[#0A0C10] dark:stroke-emerald-400/40" strokeWidth="1.2" />
      <text x="480" y="76" className="fill-emerald-700 dark:fill-emerald-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">[03] RELEASE GATE</text>
      <line x1="466" y1="88" x2="612" y2="88" className="stroke-slate-200 dark:stroke-white/10" strokeWidth="1" />
      <circle cx="539" cy="122" r="18" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.5" />
      <path d="M532 122 L537 127 L547 116" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="539" y="160" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="12" fontWeight="600">Certified Release</text>
      <text x="539" y="178" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="10">CI/CD Gate Passed</text>
      <text x="539" y="194" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">TRACE ARCHIVED</text>
    </svg>
  );
}

export function ContextPipelineDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 264"
      role="img"
      aria-labelledby="diag-context-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-context-title">Enterprise Context Engineering and Hybrid RAG Schematic</title>
      <rect x="1" y="1" width="638" height="262" rx="4" className="fill-[#F6F6F4] stroke-slate-300 dark:fill-[#11141B] dark:stroke-white/15" strokeWidth="1" />

      {/* Sources */}
      {['Enterprise Docs', 'APIs & Databases', 'Session State'].map((label, i) => (
        <g key={label}>
          <rect x="28" y={42 + i * 64} width="124" height="48" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
          <text x="90" y={70 + i * 64} textAnchor="middle" className="fill-[#111317] dark:fill-slate-200" fontSize="11" fontWeight="500">{label}</text>
        </g>
      ))}
      <path d="M152 66 H184 V130 H202 M152 130 H202 M152 194 H184 V130" stroke="#2563EB" strokeWidth="1.5" />

      {/* Retrieve & Trim */}
      <rect x="202" y="48" width="144" height="164" rx="4" className="fill-white stroke-[#111317] dark:fill-[#0A0C10] dark:stroke-white/30" strokeWidth="1.2" />
      <text x="216" y="70" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">[01] RETRIEVE</text>
      <line x1="202" y1="80" x2="346" y2="80" className="stroke-slate-200 dark:stroke-white/10" strokeWidth="1" />
      {['BM25 + Vectors', 'RBAC Filtering', 'Rerank & Trim'].map((s, i) => (
        <g key={s}>
          <rect x="216" y={94 + i * 36} width="116" height="26" rx="3" className="fill-[#F6F6F4] stroke-slate-200 dark:fill-white/5 dark:stroke-white/10" strokeWidth="1" />
          <text x="274" y={111 + i * 36} textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="10.5" fontWeight="500">{s}</text>
        </g>
      ))}

      <path d="M346 130 H374" stroke="#2563EB" strokeWidth="1.6" />

      {/* MCP */}
      <rect x="374" y="80" width="110" height="100" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="429" y="104" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">[02] MCP</text>
      <text x="429" y="132" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="12.5" fontWeight="600">Typed Tools</text>
      <text x="429" y="152" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="10">JSON Schemas</text>

      <path d="M484 130 H508" stroke="#059669" strokeWidth="1.8" />
      <path d="M502 124 L509 130 L502 136" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Grounded output (theme-reactive!) */}
      <rect x="512" y="58" width="102" height="144" rx="4" className="fill-white stroke-emerald-700/40 dark:fill-[#0A0C10] dark:stroke-emerald-400/40" strokeWidth="1.2" />
      <rect x="526" y="78" width="74" height="8" rx="2" fill="#2563EB" />
      <rect x="526" y="94" width="54" height="7" rx="2" className="fill-slate-300 dark:fill-slate-600" />
      <rect x="526" y="108" width="68" height="7" rx="2" className="fill-slate-400 dark:fill-slate-500" />
      <rect x="526" y="122" width="60" height="7" rx="2" fill="#059669" />
      <text x="563" y="160" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="11" fontWeight="600">Grounded</text>
      <text x="563" y="176" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">CONTEXT READY</text>
    </svg>
  );
}

export function OntologyGraphDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 264"
      role="img"
      aria-labelledby="diag-ontology-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-ontology-title">Enterprise Ontology and Semantic Knowledge Graph Schematic</title>
      <rect x="1" y="1" width="638" height="262" rx="4" className="fill-[#F6F6F4] stroke-slate-300 dark:fill-[#11141B] dark:stroke-white/15" strokeWidth="1" />

      <g className="stroke-slate-300 dark:stroke-white/20" strokeWidth="1.2">
        <line x1="168" y1="84" x2="250" y2="132" />
        <line x1="168" y1="180" x2="250" y2="132" />
        <line x1="340" y1="132" x2="376" y2="74" />
        <line x1="340" y1="132" x2="376" y2="190" />
        <line x1="488" y1="74" x2="508" y2="132" />
        <line x1="488" y1="190" x2="508" y2="132" />
      </g>
      <line x1="168" y1="84" x2="376" y2="74" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="4 4" />

      <rect x="34" y="60" width="134" height="48" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="101" y="88" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="11" fontWeight="500">Domain Entities</text>

      <rect x="34" y="156" width="134" height="48" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="101" y="184" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="11" fontWeight="500">Policy / SHACL</text>

      {/* Center Hub (theme-reactive!) */}
      <rect x="242" y="92" width="106" height="80" rx="4" className="fill-white stroke-[#111317] dark:fill-[#0A0C10] dark:stroke-white/40" strokeWidth="1.5" />
      <text x="295" y="126" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="11.5" fontWeight="600">Knowledge</text>
      <text x="295" y="143" textAnchor="middle" fill="#2563EB" fontSize="11.5" fontWeight="600">Graph</text>

      <rect x="376" y="50" width="112" height="48" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="432" y="78" textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="10.5" fontWeight="500">RDF / OWL</text>

      <rect x="376" y="166" width="112" height="48" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
      <text x="432" y="194" textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="10.5" fontWeight="500">Neo4j GraphRAG</text>

      <rect x="506" y="102" width="106" height="60" rx="4" className="fill-emerald-50 stroke-emerald-700/50 dark:fill-emerald-950/40 dark:stroke-emerald-400/50" strokeWidth="1.2" />
      <text x="559" y="129" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="11" fontWeight="600">Multi-Hop</text>
      <text x="559" y="146" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">VERIFIED</text>
    </svg>
  );
}

export function QualityLabDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 264"
      role="img"
      aria-labelledby="diag-qa-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-qa-title">Enterprise Quality Engineering and Real-Device Lab Schematic</title>
      <rect x="1" y="1" width="638" height="262" rx="4" className="fill-[#F6F6F4] stroke-slate-300 dark:fill-[#11141B] dark:stroke-white/15" strokeWidth="1" />

      {['Web & APIs', 'iOS & Android', 'Smart TV / OTT', 'IoT Firmware'].map((label, i) => (
        <g key={label}>
          <rect x="30" y={34 + i * 52} width="132" height="38" rx="4" className="fill-white stroke-slate-300 dark:fill-[#0A0C10] dark:stroke-white/15" strokeWidth="1" />
          <text x="96" y={57 + i * 52} textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="10.5" fontWeight="500">{label}</text>
          <path d={`M162 ${53 + i * 52} H208`} stroke="#2563EB" strokeWidth="1.4" />
        </g>
      ))}

      <rect x="208" y="34" width="212" height="196" rx="4" className="fill-white stroke-[#111317] dark:fill-[#0A0C10] dark:stroke-white/30" strokeWidth="1.2" />
      <text x="224" y="56" className="fill-slate-500 dark:fill-slate-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">[01] VERIFICATION ENGINE</text>
      <line x1="208" y1="68" x2="420" y2="68" className="stroke-slate-200 dark:stroke-white/10" strokeWidth="1" />
      {['Self-Healing Automation', '2,000+ Physical Devices', 'Load, Chaos & VMAF QoE', 'Security & WCAG 2.2 AA'].map((step, i) => (
        <g key={step}>
          <rect x="224" y={82 + i * 34} width="180" height="26" rx="3" className="fill-[#F6F6F4] stroke-slate-200 dark:fill-white/5 dark:stroke-white/10" strokeWidth="1" />
          <text x="314" y={99 + i * 34} textAnchor="middle" className="fill-[#111317] dark:fill-slate-100" fontSize="10.5" fontWeight="500">{step}</text>
        </g>
      ))}

      <path d="M420 132 H460" stroke="#059669" strokeWidth="1.8" />
      <path d="M454 126 L461 132 L454 138" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="466" y="64" width="144" height="136" rx="4" className="fill-white stroke-emerald-700/40 dark:fill-[#0A0C10] dark:stroke-emerald-400/40" strokeWidth="1.2" />
      <text x="538" y="110" textAnchor="middle" className="fill-[#111317] dark:fill-white" fontSize="24" fontWeight="700">99.99%</text>
      <text x="538" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" fontSize="11.5" fontWeight="600">Release Confidence</text>
      <text x="538" y="156" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400" fontSize="9.5" fontFamily="ui-monospace, SFMono-Regular, monospace">ZERO-DEFECT GATES</text>
    </svg>
  );
}

export function ServiceDiagram({ slug = '', className = '' }) {
  const s = slug.toLowerCase();
  if (s.includes('context') || s.includes('rag') || s.includes('integration')) {
    return <ContextPipelineDiagram className={className} />;
  }
  if (s.includes('ontology') || s.includes('graph') || s.includes('knowledge')) {
    return <OntologyGraphDiagram className={className} />;
  }
  if (s.includes('harness') || s.includes('assurance') || s.includes('agent') || s.includes('workflow')) {
    return <EvalHarnessDiagram className={className} />;
  }
  return <QualityLabDiagram className={className} />;
}
