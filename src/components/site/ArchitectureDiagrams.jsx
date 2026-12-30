import React, { useId } from 'react';

/**
 * Apple-inspired precision schematic primitives.
 * Every SVG uses a unique React useId() prefix so rendering multiple diagrams
 * on the same page (e.g. /products) never collides on <defs> IDs.
 */

function DiagramStage({
  titleId,
  ariaTitle,
  headerLabel,
  badgeText,
  badgeTone = 'emerald',
  specs = [],
  className = '',
  children,
}) {
  const uid = useId().replace(/:/g, '');
  const ids = {
    dots: `kt-dots-${uid}`,
    shadow: `kt-shadow-${uid}`,
    coreGrad: `kt-core-${uid}`,
    gateGrad: `kt-gate-${uid}`,
  };

  const pillClasses =
    badgeTone === 'blue'
      ? {
          bg: 'fill-[#0071E3]/[0.08] dark:fill-[#2997FF]/[0.14]',
          stroke: 'stroke-[#0071E3]/30 dark:stroke-[#2997FF]/35',
          dot: '#0071E3',
          text: 'fill-[#0066CC] dark:fill-[#2997FF]',
        }
      : {
          bg: 'fill-emerald-600/[0.08] dark:fill-emerald-400/[0.12]',
          stroke: 'stroke-emerald-600/30 dark:stroke-emerald-400/35',
          dot: '#059669',
          text: 'fill-emerald-700 dark:fill-emerald-400',
        };

  return (
    <svg
      viewBox="0 0 760 368"
      role="img"
      aria-labelledby={titleId}
      className={`w-full h-auto block ${className}`}
      fill="none"
    >
      <title id={titleId}>{ariaTitle}</title>
      <defs>
        <pattern id={ids.dots} x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.85" className="fill-slate-400/25 dark:fill-white/[0.07]" />
        </pattern>
        <filter id={ids.shadow} x="-12%" y="-14%" width="124%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.06" />
        </filter>
        <linearGradient id={ids.coreGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0071E3" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#0071E3" stopOpacity="0.01" />
        </linearGradient>
        <linearGradient id={ids.gateGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#059669" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Outer precision stage */}
      <rect
        x="1"
        y="1"
        width="758"
        height="366"
        rx="18"
        className="fill-[#F5F5F7] stroke-black/[0.08] dark:fill-[#121215] dark:stroke-white/[0.12]"
        strokeWidth="1"
      />
      {/* Subtle dot-matrix background strictly inside main canvas */}
      <rect x="2" y="46" width="756" height="276" fill={`url(#${ids.dots})`} />

      {/* Top chrome header */}
      <line x1="1" y1="46" x2="759" y2="46" className="stroke-black/[0.06] dark:stroke-white/[0.08]" strokeWidth="1" />
      <circle cx="24" cy="23.5" r="3.5" fill={pillClasses.dot} />
      <text
        x="36"
        y="27"
        className="fill-[#6E6E73] dark:fill-[#A1A1A6]"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.09em"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {headerLabel}
      </text>

      {/* Status pill */}
      <g>
        <rect
          x="604"
          y="12"
          width="134"
          height="23"
          rx="11.5"
          className={`${pillClasses.bg} ${pillClasses.stroke}`}
          strokeWidth="1"
        />
        <text
          x="671"
          y="27"
          textAnchor="middle"
          className={pillClasses.text}
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="0.06em"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {`● ${badgeText}`}
        </text>
      </g>

      {/* Main diagram content */}
      {typeof children === 'function' ? children(ids) : children}

      {/* Bottom hardware-style spec strip */}
      <line x1="1" y1="322" x2="759" y2="322" className="stroke-black/[0.06] dark:stroke-white/[0.08]" strokeWidth="1" />
      {specs.slice(0, 3).map((spec, i) => {
        const cx = 127 + i * 253;
        return (
          <g key={spec.label}>
            {i > 0 && (
              <line
                x1={i * 253}
                y1="333"
                x2={i * 253}
                y2="357"
                className="stroke-black/[0.06] dark:stroke-white/[0.08]"
                strokeWidth="1"
              />
            )}
            <text
              x={cx}
              y="340"
              textAnchor="middle"
              className="fill-[#6E6E73] dark:fill-[#A1A1A6]"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.08em"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {spec.label}
            </text>
            <text
              x={cx}
              y="355"
              textAnchor="middle"
              className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
              fontSize="11"
              fontWeight="600"
            >
              {spec.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BezierFlow({ d, color = '#0071E3', slow = false, start, end, arrowEnd = false }) {
  return (
    <g>
      <path d={d} className="stroke-slate-300/90 dark:stroke-white/15" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d={d}
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        className={slow ? 'signal-flow-slow' : 'signal-flow'}
      />
      {start && (
        <circle
          cx={start[0]}
          cy={start[1]}
          r="3.2"
          className="fill-white dark:fill-[#1C1C21]"
          stroke={color}
          strokeWidth="1.5"
        />
      )}
      {end && !arrowEnd && (
        <circle cx={end[0]} cy={end[1]} r="3.2" fill={color} />
      )}
      {end && arrowEnd && (
        <path
          d={`M ${end[0] - 6} ${end[1] - 4.5} L ${end[0]} ${end[1]} L ${end[0] - 6} ${end[1] + 4.5}`}
          stroke={color}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

function NodeCard({ x, y, w, h, title, subtitle, accent = '#0071E3', filterId }) {
  return (
    <g filter={filterId ? `url(#${filterId})` : undefined}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="12"
        className="fill-white stroke-black/[0.08] dark:fill-[#1D1D1F] dark:stroke-white/[0.12]"
        strokeWidth="1"
      />
      <circle cx={x + 15} cy={y + (subtitle ? h / 2 - 7 : h / 2)} r="2.8" fill={accent} />
      <text
        x={x + 25}
        y={y + (subtitle ? h / 2 - 3 : h / 2 + 4)}
        className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
        fontSize="11.5"
        fontWeight="600"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + 15}
          y={y + h / 2 + 13}
          className="fill-[#6E6E73] dark:fill-[#A1A1A6]"
          fontSize="9.2"
          fontWeight="500"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

function CoreDie({ x, y, w, h, tag, title, subtitle, chips = [], filterId, gradId }) {
  const chipStartY = y + 84;
  const chipGap = chips.length === 4 ? 32 : chips.length === 3 ? 40 : 42;
  const chipHeight = chips.length === 4 ? 26 : 30;

  return (
    <g filter={filterId ? `url(#${filterId})` : undefined}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="14"
        className="fill-white stroke-[#1D1D1F]/20 dark:fill-[#1C1C21] dark:stroke-white/25"
        strokeWidth="1.25"
      />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="13" fill={`url(#${gradId})`} />

      {/* Top tag */}
      <text
        x={x + w / 2}
        y={y + 24}
        textAnchor="middle"
        className="fill-[#0066CC] dark:fill-[#2997FF]"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.1em"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {tag}
      </text>

      {/* Main title */}
      <text
        x={x + w / 2}
        y={y + 47}
        textAnchor="middle"
        className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        {title}
      </text>

      {/* Subtitle */}
      <text
        x={x + w / 2}
        y={y + 64}
        textAnchor="middle"
        className="fill-[#6E6E73] dark:fill-[#A1A1A6]"
        fontSize="9.6"
        fontWeight="500"
      >
        {subtitle}
      </text>

      <line
        x1={x + 18}
        y1={y + 74}
        x2={x + w - 18}
        y2={y + 74}
        className="stroke-black/[0.06] dark:stroke-white/[0.10]"
        strokeWidth="1"
      />

      {/* Inner subsystem chips */}
      {chips.map((chip, i) => (
        <g key={chip}>
          <rect
            x={x + 16}
            y={chipStartY + i * chipGap}
            width={w - 32}
            height={chipHeight}
            rx="8"
            className="fill-[#F5F5F7] stroke-black/[0.06] dark:fill-white/[0.05] dark:stroke-white/[0.10]"
            strokeWidth="1"
          />
          <circle
            cx={x + 28}
            cy={chipStartY + i * chipGap + chipHeight / 2}
            r="2.4"
            fill="#0071E3"
            fillOpacity="0.85"
          />
          <text
            x={x + 38}
            y={chipStartY + i * chipGap + chipHeight / 2 + 3.5}
            className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
            fontSize="10.4"
            fontWeight="500"
          >
            {chip}
          </text>
        </g>
      ))}
    </g>
  );
}

function GateCard({ x, y, w, h, tag, metric, title, subtitle, badge, showCheck = false, filterId, gradId }) {
  const cx = x + w / 2;
  return (
    <g filter={filterId ? `url(#${filterId})` : undefined}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="14"
        className="fill-white stroke-emerald-600/35 dark:fill-[#161E1A] dark:stroke-emerald-400/40"
        strokeWidth="1.25"
      />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="13" fill={`url(#${gradId})`} />

      <text
        x={cx}
        y={y + 26}
        textAnchor="middle"
        className="fill-emerald-700 dark:fill-emerald-400"
        fontSize="8.8"
        fontWeight="600"
        letterSpacing="0.1em"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {tag}
      </text>

      {showCheck ? (
        <g>
          <circle
            cx={cx}
            cy={y + 62}
            r="20"
            className="fill-emerald-500/15 stroke-emerald-600/45 dark:fill-emerald-400/15 dark:stroke-emerald-400/50"
            strokeWidth="1.4"
          />
          <path
            d={`M ${cx - 8} ${y + 62} L ${cx - 2.5} ${y + 67.5} L ${cx + 9} ${y + 56}`}
            stroke="#059669"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <text
          x={cx}
          y={y + 72}
          textAnchor="middle"
          className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
          fontSize={metric && metric.length > 7 ? '20' : '26'}
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          {metric}
        </text>
      )}

      <text
        x={cx}
        y={y + (showCheck ? 104 : 98)}
        textAnchor="middle"
        className="fill-[#1D1D1F] dark:fill-[#F5F5F7]"
        fontSize="12.5"
        fontWeight="600"
      >
        {title}
      </text>

      {subtitle && (
        <text
          x={cx}
          y={y + (showCheck ? 120 : 115)}
          textAnchor="middle"
          className="fill-[#6E6E73] dark:fill-[#A1A1A6]"
          fontSize="9.5"
          fontWeight="500"
        >
          {subtitle}
        </text>
      )}

      <rect
        x={cx - 48}
        y={y + h - 30}
        width="96"
        height="18"
        rx="9"
        className="fill-emerald-600/12 dark:fill-emerald-400/15"
      />
      <text
        x={cx}
        y={y + h - 18}
        textAnchor="middle"
        className="fill-emerald-700 dark:fill-emerald-400"
        fontSize="8.3"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {badge}
      </text>
    </g>
  );
}

/* =====================================================================
 * 1. OntologyGraphDiagram (4-column smooth Bézier semantic architecture)
 * ===================================================================== */
export function OntologyGraphDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-ontology-title"
      ariaTitle="Enterprise Ontology and Semantic Knowledge Graph Schematic"
      headerLabel="ONTOLOGY ENGINE  ·  SEMANTIC ARCHITECTURE"
      badgeText="SHACL VALIDATED"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'SUBGRAPH LATENCY', value: '< 45ms p95' },
        { label: 'SCHEMA STANDARD', value: 'RDF / OWL · SHACL' },
        { label: 'GROUNDING GATE', value: '100% Cited Hops' },
      ]}
    >
      {(ids) => (
        <>
          {/* Col 1 -> Col 2 smooth Bézier */}
          <BezierFlow d="M 164 138 C 184 138, 184 166, 204 166" start={[164, 138]} end={[204, 166]} />
          <BezierFlow d="M 164 230 C 184 230, 184 202, 204 202" start={[164, 230]} end={[204, 202]} />

          {/* Col 2 -> Col 3 smooth Bézier */}
          <BezierFlow d="M 376 166 C 396 166, 396 138, 416 138" start={[376, 166]} end={[416, 138]} />
          <BezierFlow d="M 376 202 C 396 202, 396 230, 416 230" start={[376, 202]} end={[416, 230]} />

          {/* Col 3 -> Col 4 smooth emerald Bézier */}
          <BezierFlow d="M 556 138 C 576 138, 576 170, 594 170" color="#059669" slow start={[556, 138]} end={[596, 170]} arrowEnd />
          <BezierFlow d="M 556 230 C 576 230, 576 198, 594 198" color="#059669" slow start={[556, 230]} end={[596, 198]} arrowEnd />

          {/* Column 1: Inputs */}
          <NodeCard x={28} y={108} w={136} h={60} title="Domain Entities" subtitle="Actors · Assets · Rules" filterId={ids.shadow} />
          <NodeCard x={28} y={200} w={136} h={60} title="Policy / SHACL" subtitle="Invariants & Controls" filterId={ids.shadow} />

          {/* Column 2: Central Knowledge Graph Die */}
          <CoreDie
            x={204}
            y={94}
            w={172}
            h={180}
            tag="SEMANTIC CORE"
            title="Knowledge Graph"
            subtitle="Typed Relations & Lineage"
            chips={['Entity Resolution', 'Constraint Validator']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          {/* Column 3: Formal Reasoning */}
          <NodeCard x={416} y={108} w={140} h={60} title="RDF / OWL" subtitle="Formal Taxonomy" filterId={ids.shadow} />
          <NodeCard x={416} y={200} w={140} h={60} title="Neo4j GraphRAG" subtitle="Multi-Hop Retrieval" filterId={ids.shadow} />

          {/* Column 4: Verified Gate */}
          <GateCard
            x={596}
            y={104}
            w={136}
            h={160}
            tag="OUTPUT GATE"
            showCheck
            title="Multi-Hop"
            subtitle="Policy Compliant"
            badge="VERIFIED"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 2. EvalHarnessDiagram (Deterministic AI Evaluation Harness)
 * ===================================================================== */
export function EvalHarnessDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-harness-title"
      ariaTitle="Deterministic AI Evaluation Harness Schematic"
      headerLabel="EVAL HARNESS  ·  CI/CD RELEASE PIPELINE"
      badgeText="GATE ENFORCED"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'REPLAY MODE', value: 'Deterministic Trace' },
        { label: 'ISOLATION', value: 'Sandboxed Tool Calls' },
        { label: 'CI/CD GATE', value: 'Auto-Blocking PRs' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="Prompts & Models" subtitle="Versioned weights & configs" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="Golden Datasets" subtitle="Curated edge & regression cases" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="Tool Contracts" subtitle="Strict JSON input/output specs" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · EVALUATION HARNESS"
            title="Verification Runtime"
            subtitle="Repeatable scoring before deploy"
            chips={['Isolated Tool-Call Sandbox', 'Trajectory Replay & Diffing', 'Policy & Red-Team Gates']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · RELEASE GATE"
            showCheck
            title="Certified Release"
            subtitle="Zero Policy Regressions"
            badge="TRACE ARCHIVED"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 3. ContextPipelineDiagram (Hybrid RAG & MCP Context Assembly)
 * ===================================================================== */
export function ContextPipelineDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-context-title"
      ariaTitle="Enterprise Context Engineering and Hybrid RAG Schematic"
      headerLabel="CONTEXT ENGINE  ·  HYBRID RAG & MCP"
      badgeText="RBAC ENFORCED"
      badgeTone="blue"
      className={className}
      specs={[
        { label: 'RETRIEVAL', value: 'Hybrid BM25 + Dense' },
        { label: 'ACCESS CONTROL', value: 'Live RBAC Trimming' },
        { label: 'TOOL PROTOCOL', value: 'Typed MCP Schemas' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 162 114 C 184 114, 184 150, 204 150" start={[162, 114]} end={[204, 150]} />
          <BezierFlow d="M 162 184 C 184 184, 184 184, 204 184" start={[162, 184]} end={[204, 184]} />
          <BezierFlow d="M 162 254 C 184 254, 184 218, 204 218" start={[162, 254]} end={[204, 218]} />
          <BezierFlow d="M 384 184 L 424 184" start={[384, 184]} end={[424, 184]} />
          <BezierFlow d="M 554 184 L 594 184" color="#059669" slow start={[554, 184]} end={[596, 184]} arrowEnd />

          <NodeCard x={28} y={88} w={134} h={52} title="Enterprise Docs" subtitle="PDFs · Wikis · Specs" filterId={ids.shadow} />
          <NodeCard x={28} y={158} w={134} h={52} title="APIs & DBs" subtitle="SQL · ERP · Tickets" filterId={ids.shadow} />
          <NodeCard x={28} y={228} w={134} h={52} title="Session State" subtitle="Memory & User Role" filterId={ids.shadow} />

          <CoreDie
            x={204}
            y={74}
            w={180}
            h={220}
            tag="02 · RETRIEVAL"
            title="Context Core"
            subtitle="Precision token assembly"
            chips={['BM25 + Dense Vectors', 'RBAC Policy Filter', 'Rerank & Dedupe']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <NodeCard
            x={424}
            y={140}
            w={130}
            h={88}
            title="MCP Layer"
            subtitle="Typed JSON Tools"
            filterId={ids.shadow}
          />

          <GateCard
            x={596}
            y={104}
            w={136}
            h={160}
            tag="04 · OUTPUT"
            showCheck
            title="Grounded"
            subtitle="Minimal Hallucination"
            badge="CONTEXT READY"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 4. AutoMagiQDiagram (Self-Healing Test Automation)
 * ===================================================================== */
export function AutoMagiQDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-automagiq-title"
      ariaTitle="AutoMagiQ Self-Healing Test Automation Schematic"
      headerLabel="AUTOMAGIQ™  ·  SELF-HEALING AUTOMATION"
      badgeText="AUTO-HEAL ACTIVE"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'HEAL ACCURACY', value: '99.4% Selectors' },
        { label: 'FRAMEWORKS', value: 'Playwright · Cypress · Appium' },
        { label: 'MAINTENANCE', value: '-70% QA Effort' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="Renamed Attributes" subtitle="IDs, classes & ARIA shifts" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="Layout Refactors" subtitle="Nested DOM restructures" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="Web, Mobile & API" subtitle="Cross-surface test suites" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · SELF-HEALING ENGINE"
            title="AutoMagiQ™ Core"
            subtitle="Adaptive selector resolution"
            chips={['DOM Graph Similarity', 'Computer Vision Fallback', 'Auto Locator Synthesis']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · CI PIPELINE"
            metric="99.4%"
            title="Locator Heal Rate"
            subtitle="Green Builds Maintained"
            badge="ZERO FLAKE"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 5. StreamAssureDiagram (Living-Room OTT & Broadcast Quality)
 * ===================================================================== */
export function StreamAssureDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-stream-title"
      ariaTitle="StreamAssure Living-Room OTT Quality Schematic"
      headerLabel="STREAMASSURE™  ·  LIVING-ROOM OTT LAB"
      badgeText="BROADCAST CERT"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'VIDEO QUALITY', value: 'VMAF Perceptual' },
        { label: 'DRM & ABR', value: 'Widevine · FairPlay' },
        { label: 'AD INSERTION', value: 'Zero-Drop SSAI' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="Tizen & webOS TVs" subtitle="Samsung & LG hardware" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="Roku, tvOS & Fire" subtitle="Living-room streaming boxes" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="iOS & Android" subtitle="Mobile & tablet players" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · STREAM TELEMETRY"
            title="StreamAssure™ Lab"
            subtitle="Automated QoE verification"
            chips={['VMAF Perceptual Video', 'ABR Ladder & DRM Auth', 'SSAI Ad Continuity']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · BROADCAST GATE"
            metric="-40%"
            title="Rebuffering Ratio"
            subtitle="60% Faster Cert Cycle"
            badge="LIVE READY"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 6. PerfScaleDiagram (Distributed Cloud Load & Chaos Engineering)
 * ===================================================================== */
export function PerfScaleDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-perf-title"
      ariaTitle="PerfScale Distributed Load and Chaos Schematic"
      headerLabel="PERFSCALE™  ·  CLOUD LOAD & CHAOS"
      badgeText="PEAK VERIFIED"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'CONCURRENCY', value: '1M+ Virtual Users' },
        { label: 'GLOBAL REGIONS', value: 'US · EU · APAC' },
        { label: 'CHAOS MODE', value: 'Automated Faults' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="Multi-Region Nodes" subtitle="US, EU & APAC traffic pools" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="Spike & Soak Runs" subtitle="k6 & Gatling load profiles" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="Chaos Injection" subtitle="Latency, pod kill & failover" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · APM & BOTTLENECKS"
            title="PerfScale™ Engine"
            subtitle="Real-time saturation profiling"
            chips={['p95 / p99 Latency SLAs', 'DB & Queue Contention', 'Autoscaling Headroom']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · RESILIENCE"
            metric="1M+ VUs"
            title="Multi-Region Scale"
            subtitle="Zero Unplanned Outages"
            badge="PEAK READY"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 7. QACentralDiagram (Unified QE Intelligence Hub)
 * ===================================================================== */
export function QACentralDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-qacentral-title"
      ariaTitle="QACentral Unified Quality Telemetry Schematic"
      headerLabel="QACENTRAL™  ·  RELEASE INTELLIGENCE"
      badgeText="LIVE TELEMETRY"
      badgeTone="blue"
      className={className}
      specs={[
        { label: 'INGESTION', value: 'CI/CD · Jira · Labs' },
        { label: 'TRIAGE', value: 'Auto Flake Clustering' },
        { label: 'VISIBILITY', value: 'Real-Time SLA View' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="Playwright & Appium" subtitle="Web & mobile execution logs" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="StreamAssure & k6" subtitle="QoE & load benchmarks" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="AgentGuard & Jira" subtitle="AI evals & defect linkage" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · QUALITY HUB"
            title="QACentral™ Core"
            subtitle="Unified release telemetry"
            chips={['Flake Triage & Trends', 'Defect Density Mapping', 'Requirement Traceability']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · READINESS"
            metric="GO / NO-GO"
            title="Executive Signal"
            subtitle="Audit-Ready Dashboards"
            badge="SINGLE SOURCE"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 8. QualityLabDiagram (Full-Stack Real-Device Verification)
 * ===================================================================== */
export function QualityLabDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-qa-title"
      ariaTitle="Enterprise Quality Engineering and Real-Device Lab Schematic"
      headerLabel="QUALITY LAB  ·  REAL-DEVICE VERIFICATION"
      badgeText="2,000+ DEVICES"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'PHYSICAL LAB', value: '2,000+ Real Devices' },
        { label: 'COVERAGE', value: 'Functional · Load · WCAG' },
        { label: 'UPTIME SLA', value: '99.99% Sustained' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 86 C 234 86, 234 134, 262 134" start={[204, 86]} end={[262, 134]} />
          <BezierFlow d="M 204 150 C 234 150, 234 166, 262 166" start={[204, 150]} end={[262, 166]} />
          <BezierFlow d="M 204 214 C 234 214, 234 200, 262 200" start={[204, 214]} end={[262, 200]} />
          <BezierFlow d="M 204 278 C 234 278, 234 234, 262 234" start={[204, 278]} end={[262, 234]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={64} w={174} h={44} title="Web & APIs" filterId={ids.shadow} />
          <NodeCard x={30} y={128} w={174} h={44} title="iOS & Android" filterId={ids.shadow} />
          <NodeCard x={30} y={192} w={174} h={44} title="Smart TV / OTT" filterId={ids.shadow} />
          <NodeCard x={30} y={256} w={174} h={44} title="IoT Firmware" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · VERIFICATION ENGINE"
            title="Full-Stack QA Pod"
            subtitle="Automated & physical lab gates"
            chips={['Self-Healing Automation', '2,000+ Physical Devices', 'Load, Chaos & VMAF QoE', 'Security & WCAG 2.2 AA']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · CONFIDENCE"
            metric="99.99%"
            title="Release Confidence"
            subtitle="Zero Critical Escapes"
            badge="ZERO DEFECTS"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

/* =====================================================================
 * 9. DurableAgentDiagram (Secure, Scalable & Durable AI Agent Runtime)
 * ===================================================================== */
export function DurableAgentDiagram({ className = '' }) {
  return (
    <DiagramStage
      titleId="diag-durable-title"
      ariaTitle="Secure, Scalable and Durable AI Agent Runtime Schematic"
      headerLabel="DURABLE AGENT RUNTIME  ·  ENTERPRISE ORCHESTRATION"
      badgeText="CRASH-SAFE"
      badgeTone="emerald"
      className={className}
      specs={[
        { label: 'EXECUTION', value: 'Crash-Safe Checkpoints' },
        { label: 'SECURITY', value: 'Zero-Trust & RBAC' },
        { label: 'SCALE', value: 'Concurrent Workflows' },
      ]}
    >
      {(ids) => (
        <>
          <BezierFlow d="M 204 114 C 234 114, 234 150, 262 150" start={[204, 114]} end={[262, 150]} />
          <BezierFlow d="M 204 184 C 234 184, 234 184, 262 184" start={[204, 184]} end={[262, 184]} />
          <BezierFlow d="M 204 254 C 234 254, 234 218, 262 218" start={[204, 254]} end={[262, 218]} />
          <BezierFlow d="M 502 184 L 558 184" color="#059669" slow start={[502, 184]} end={[560, 184]} arrowEnd />

          <NodeCard x={30} y={88} w={174} h={52} title="ERP & CRM Events" subtitle="Orders · Claims · Tickets" filterId={ids.shadow} />
          <NodeCard x={30} y={158} w={174} h={52} title="Human Approvals" subtitle="Async Pause & Resume" filterId={ids.shadow} />
          <NodeCard x={30} y={228} w={174} h={52} title="Typed MCP Tools" subtitle="Zero-Trust Scoped APIs" filterId={ids.shadow} />

          <CoreDie
            x={262}
            y={74}
            w={240}
            h={220}
            tag="02 · DURABLE RUNTIME"
            title="Agent Orchestrator"
            subtitle="Stateful multi-step execution"
            chips={['Checkpointed State & Replay', 'Idempotent Retries & Queues', 'RBAC & OWASP Guardrails']}
            filterId={ids.shadow}
            gradId={ids.coreGrad}
          />

          <GateCard
            x={560}
            y={100}
            w={170}
            h={168}
            tag="03 · PRODUCTION SLA"
            showCheck
            title="Durable Scale"
            subtitle="Zero Lost State"
            badge="AUDIT READY"
            filterId={ids.shadow}
            gradId={ids.gateGrad}
          />
        </>
      )}
    </DiagramStage>
  );
}

export function ServiceDiagram({ slug = '', className = '' }) {
  const s = slug.toLowerCase();
  if (s.includes('durable') || s.includes('workflow') || s.includes('agentic-ai-solutions')) return <DurableAgentDiagram className={className} />;
  if (s.includes('automagiq')) return <AutoMagiQDiagram className={className} />;
  if (s.includes('streamassure') || s.includes('ott')) return <StreamAssureDiagram className={className} />;
  if (s.includes('perfscale') || s.includes('performance') || s.includes('load')) return <PerfScaleDiagram className={className} />;
  if (s.includes('qacentral')) return <QACentralDiagram className={className} />;
  if (s.includes('context') || s.includes('rag') || s.includes('integration')) return <ContextPipelineDiagram className={className} />;
  if (s.includes('ontology') || s.includes('graph') || s.includes('knowledge')) return <OntologyGraphDiagram className={className} />;
  if (s.includes('harness') || s.includes('assurance') || s.includes('agent')) return <EvalHarnessDiagram className={className} />;
  return <QualityLabDiagram className={className} />;
}
