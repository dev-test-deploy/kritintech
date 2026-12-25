import React from 'react';

export function EvalHarnessDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-labelledby="diag-harness-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-harness-title">Deterministic AI Evaluation Harness Architecture</title>
      <defs>
        <linearGradient id="kt-grad-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="kt-grad-emerald" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Subtle architectural frame */}
      <rect x="8" y="8" width="624" height="264" rx="20" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-white/10" strokeWidth="1.5" />

      {/* Stage 1: Inputs */}
      <rect x="34" y="56" width="128" height="168" rx="14" className="fill-white stroke-slate-200 dark:fill-slate-800/80 dark:stroke-white/10" strokeWidth="1.5" />
      <text x="50" y="82" className="fill-slate-400" fontSize="10" fontWeight="600" letterSpacing="1.2">INPUTS</text>
      <rect x="48" y="96" width="100" height="30" rx="8" className="fill-slate-100 dark:fill-slate-700/60" />
      <text x="98" y="115" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11" fontWeight="600">Prompts &amp; Models</text>
      <rect x="48" y="136" width="100" height="30" rx="8" className="fill-slate-100 dark:fill-slate-700/60" />
      <text x="98" y="155" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11" fontWeight="600">Golden Datasets</text>
      <rect x="48" y="176" width="100" height="30" rx="8" className="fill-slate-100 dark:fill-slate-700/60" />
      <text x="98" y="195" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11" fontWeight="600">Tool Contracts</text>

      {/* Connectors 1 -> 2 */}
      <path d="M162 111 H196 M162 151 H196 M162 191 H196" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="196" cy="151" r="4" fill="#2563EB" />

      {/* Stage 2: Eval Harness Sandbox */}
      <rect x="200" y="42" width="212" height="196" rx="16" className="fill-white stroke-blue-500/40 dark:fill-slate-900 dark:stroke-sky-400/40" strokeWidth="2" />
      <rect x="200" y="42" width="212" height="34" rx="16" fill="url(#kt-grad-blue)" />
      <rect x="200" y="60" width="212" height="16" fill="url(#kt-grad-blue)" />
      <text x="306" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" letterSpacing="0.8">EVALUATION HARNESS</text>

      <rect x="220" y="92" width="172" height="34" rx="8" className="fill-blue-50 stroke-blue-200 dark:fill-blue-950/50 dark:stroke-blue-400/30" />
      <text x="306" y="113" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11.5" fontWeight="600">Isolated Tool-Call Sandbox</text>

      <rect x="220" y="136" width="172" height="34" rx="8" className="fill-sky-50 stroke-sky-200 dark:fill-sky-950/40 dark:stroke-sky-400/30" />
      <text x="306" y="157" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11.5" fontWeight="600">Trajectory Replay &amp; Diffing</text>

      <rect x="220" y="180" width="172" height="34" rx="8" className="fill-emerald-50 stroke-emerald-200 dark:fill-emerald-950/40 dark:stroke-emerald-400/30" />
      <text x="306" y="201" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11.5" fontWeight="600">Policy &amp; Red-Team Gates</text>

      {/* Connector 2 -> 3 */}
      <path d="M412 140 H450" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M444 134 L452 140 L444 146" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Stage 3: Certified Release */}
      <rect x="456" y="64" width="150" height="152" rx="14" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
      <circle cx="531" cy="110" r="22" fill="rgba(16,185,129,0.16)" stroke="#10B981" strokeWidth="2" />
      <path d="M522 110 L528 116 L541 103" stroke="#10B981" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="531" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Certified Release</text>
      <text x="531" y="174" textAnchor="middle" fill="#94A3B8" fontSize="10.5">CI/CD Gate Passed</text>
      <text x="531" y="191" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="600">Audit Trace Archived</text>
    </svg>
  );
}

export function ContextPipelineDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-labelledby="diag-context-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-context-title">Enterprise Context Engineering and Hybrid RAG Pipeline</title>
      <defs>
        <linearGradient id="kt-ctx-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="624" height="264" rx="20" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-white/10" strokeWidth="1.5" />

      {/* Sources */}
      <g>
        <rect x="34" y="44" width="124" height="50" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-800/80 dark:stroke-white/10" strokeWidth="1.5" />
        <text x="96" y="73" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11.5" fontWeight="600">Enterprise Docs</text>

        <rect x="34" y="115" width="124" height="50" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-800/80 dark:stroke-white/10" strokeWidth="1.5" />
        <text x="96" y="144" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11.5" fontWeight="600">APIs &amp; Databases</text>

        <rect x="34" y="186" width="124" height="50" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-800/80 dark:stroke-white/10" strokeWidth="1.5" />
        <text x="96" y="215" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11.5" fontWeight="600">User Session State</text>
      </g>

      <path d="M158 69 H192 V140 H208 M158 140 H208 M158 211 H192 V140" stroke="#2563EB" strokeWidth="1.8" />

      {/* Hybrid Retrieval + RBAC */}
      <rect x="208" y="64" width="136" height="152" rx="14" className="fill-white stroke-blue-500/40 dark:fill-slate-900 dark:stroke-sky-400/40" strokeWidth="2" />
      <text x="276" y="90" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="700" letterSpacing="1">RETRIEVE &amp; TRIM</text>
      <rect x="224" y="104" width="104" height="28" rx="7" className="fill-blue-50 dark:fill-blue-950/50" />
      <text x="276" y="122" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="10.5" fontWeight="600">BM25 + Vectors</text>
      <rect x="224" y="140" width="104" height="28" rx="7" className="fill-sky-50 dark:fill-sky-950/40" />
      <text x="276" y="158" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="10.5" fontWeight="600">RBAC Filtering</text>
      <rect x="224" y="176" width="104" height="28" rx="7" className="fill-emerald-50 dark:fill-emerald-950/40" />
      <text x="276" y="194" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="10.5" fontWeight="600">Rerank &amp; Compress</text>

      <path d="M344 140 H374" stroke="#0EA5E9" strokeWidth="2.2" />

      {/* MCP Schema */}
      <rect x="374" y="92" width="108" height="96" rx="14" className="fill-white stroke-sky-500/40 dark:fill-slate-800/80 dark:stroke-sky-400/30" strokeWidth="1.5" />
      <text x="428" y="124" textAnchor="middle" fill="#0EA5E9" fontSize="10" fontWeight="700" letterSpacing="1">PROTOCOL</text>
      <text x="428" y="146" textAnchor="middle" className="fill-slate-950 dark:fill-white" fontSize="13" fontWeight="700">MCP Tools</text>
      <text x="428" y="166" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" fontSize="10">Typed Schemas</text>

      <path d="M482 140 H508" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />

      {/* Grounded Window */}
      <rect x="508" y="72" width="102" height="136" rx="14" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
      <rect x="522" y="92" width="74" height="10" rx="5" fill="#2563EB" />
      <rect x="522" y="110" width="56" height="8" rx="4" fill="#334155" />
      <rect x="522" y="126" width="70" height="8" rx="4" fill="#0EA5E9" />
      <rect x="522" y="142" width="62" height="8" rx="4" fill="#10B981" />
      <text x="559" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Grounded</text>
      <text x="559" y="191" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="600">Agent Context</text>
    </svg>
  );
}

export function OntologyGraphDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-labelledby="diag-ontology-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-ontology-title">Enterprise Ontology and Semantic Knowledge Graph</title>
      <rect x="8" y="8" width="624" height="264" rx="20" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-white/10" strokeWidth="1.5" />

      {/* Connecting graph edges */}
      <g stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="1.6">
        <line x1="145" y1="90" x2="295" y2="140" />
        <line x1="145" y1="196" x2="295" y2="140" />
        <line x1="295" y1="140" x2="430" y2="78" />
        <line x1="295" y1="140" x2="430" y2="202" />
        <line x1="430" y1="78" x2="536" y2="140" />
        <line x1="430" y1="202" x2="536" y2="140" />
        <line x1="145" y1="90" x2="430" y2="78" strokeDasharray="4 4" stroke="#2563EB" />
      </g>

      {/* Nodes */}
      <rect x="44" y="64" width="124" height="50" rx="25" className="fill-white stroke-slate-200 dark:fill-slate-800 dark:stroke-white/15" strokeWidth="1.5" />
      <text x="106" y="93" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11.5" fontWeight="600">Domain Entities</text>

      <rect x="44" y="170" width="124" height="50" rx="25" className="fill-white stroke-slate-200 dark:fill-slate-800 dark:stroke-white/15" strokeWidth="1.5" />
      <text x="106" y="199" textAnchor="middle" className="fill-slate-900 dark:fill-white" fontSize="11.5" fontWeight="600">Policy / SHACL</text>

      {/* Center hub */}
      <circle cx="295" cy="140" r="46" fill="#090E1A" stroke="#2563EB" strokeWidth="3" />
      <text x="295" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">Knowledge</text>
      <text x="295" y="151" textAnchor="middle" fill="#38BDF8" fontSize="11.5" fontWeight="700">Graph</text>

      <rect x="372" y="52" width="116" height="50" rx="14" className="fill-blue-50 stroke-blue-300 dark:fill-blue-950/60 dark:stroke-blue-400/40" strokeWidth="1.5" />
      <text x="430" y="81" textAnchor="middle" className="fill-blue-900 dark:fill-sky-200" fontSize="11.5" fontWeight="600">RDF / OWL Schema</text>

      <rect x="372" y="176" width="116" height="50" rx="14" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/50 dark:stroke-sky-400/40" strokeWidth="1.5" />
      <text x="430" y="205" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200" fontSize="11.5" fontWeight="600">Neo4j GraphRAG</text>

      <rect x="492" y="110" width="118" height="60" rx="14" fill="#10B981" />
      <text x="551" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">Multi-Hop</text>
      <text x="551" y="153" textAnchor="middle" fill="#ECFDF5" fontSize="10.5" fontWeight="600">Verified Reasoning</text>
    </svg>
  );
}

export function QualityLabDiagram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-labelledby="diag-qa-title"
      className={`w-full h-auto ${className}`}
      fill="none"
    >
      <title id="diag-qa-title">Enterprise Quality Engineering and Real-Device Lab Pipeline</title>
      <rect x="8" y="8" width="624" height="264" rx="20" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900/70 dark:stroke-white/10" strokeWidth="1.5" />

      {/* Surfaces */}
      <g>
        {['Web & APIs', 'iOS & Android', 'Smart TV / OTT', 'IoT Firmware'].map((label, i) => (
          <g key={label}>
            <rect
              x="36"
              y={36 + i * 54}
              width="132"
              height="40"
              rx="10"
              className="fill-white stroke-slate-200 dark:fill-slate-800/80 dark:stroke-white/10"
              strokeWidth="1.5"
            />
            <text x="102" y={60 + i * 54} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="11" fontWeight="600">
              {label}
            </text>
            <path d={`M168 ${56 + i * 54} H216`} stroke="#2563EB" strokeWidth="1.6" strokeDasharray="3 3" />
          </g>
        ))}
      </g>

      {/* Engine */}
      <rect x="216" y="42" width="204" height="196" rx="16" className="fill-white stroke-blue-500/40 dark:fill-slate-900 dark:stroke-sky-400/40" strokeWidth="2" />
      <text x="318" y="72" textAnchor="middle" fill="#2563EB" fontSize="10" fontWeight="700" letterSpacing="1.2">
        VERIFICATION ENGINE
      </text>
      {['Self-Healing Automation', '2,000+ Real-Device Matrix', 'Load, Chaos & VMAF QoE', 'Security & WCAG 2.2 AA'].map(
        (step, i) => (
          <g key={step}>
            <rect x="234" y={88 + i * 34} width="168" height="26" rx="7" className="fill-slate-100 dark:fill-slate-800" />
            <text x="318" y={105 + i * 34} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100" fontSize="10.5" fontWeight="600">
              {step}
            </text>
          </g>
        )
      )}

      <path d="M420 140 H458" stroke="#10B981" strokeWidth="2.4" />

      {/* Output */}
      <rect x="458" y="70" width="146" height="140" rx="14" className="fill-slate-950 stroke-slate-800" strokeWidth="1.5" />
      <text x="531" y="114" textAnchor="middle" fill="#34D399" fontSize="26" fontWeight="800">
        99.99%
      </text>
      <text x="531" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
        Release Confidence
      </text>
      <text x="531" y="158" textAnchor="middle" fill="#94A3B8" fontSize="10">
        Unified CI/CD Telemetry
      </text>
      <text x="531" y="176" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="600">
        Zero-Defect Gates
      </text>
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
