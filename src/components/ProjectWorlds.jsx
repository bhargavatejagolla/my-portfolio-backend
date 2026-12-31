import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  MapPin,
  Cpu,
  CheckCircle2,
  Zap,
  FileSearch,
  Sparkles,
  Activity,
} from 'lucide-react';

const LaminarCity3D = lazy(() => import('./LaminarCity3D'));
const AgentNetwork3D = lazy(() => import('./AgentNetwork3D'));
const LocalPulse3D = lazy(() => import('./LocalPulse3D'));

/* ────────────────────────────────────────────────────────────
   01. LAMINAR — Smart City AI Vision Simulation
   ──────────────────────────────────────────────────────────── */
const LAMINAR_CAMS = [
  {
    id: 'cam-1',
    label: 'CAM-01 · Junction North',
    x: 24,
    y: 34,
    fps: 58,
    latency: '17ms',
    vehicles: 14,
    pedestrians: 6,
    anomaly: 'Clear Flow',
    boxes: [
      { left: '14%', top: '34%', w: '22%', h: '28%', tag: 'SUV 0.96', color: '#5ba4e6' },
      { left: '46%', top: '42%', w: '19%', h: '22%', tag: 'Sedan 0.93', color: '#5ba4e6' },
      { left: '72%', top: '28%', w: '12%', h: '34%', tag: 'Person 0.91', color: '#61dca3' },
    ],
  },
  {
    id: 'cam-2',
    label: 'CAM-02 · Transit Corridor',
    x: 68,
    y: 28,
    fps: 60,
    latency: '14ms',
    vehicles: 22,
    pedestrians: 3,
    anomaly: 'High Density',
    boxes: [
      { left: '20%', top: '26%', w: '32%', h: '36%', tag: 'Bus 0.98', color: '#f0b86c' },
      { left: '60%', top: '38%', w: '20%', h: '24%', tag: 'Van 0.94', color: '#5ba4e6' },
    ],
  },
  {
    id: 'cam-3',
    label: 'CAM-03 · Pedestrian Plaza',
    x: 42,
    y: 70,
    fps: 54,
    latency: '19ms',
    vehicles: 2,
    pedestrians: 19,
    anomaly: 'Normal Crowd',
    boxes: [
      { left: '18%', top: '28%', w: '14%', h: '42%', tag: 'Person 0.95', color: '#61dca3' },
      { left: '40%', top: '32%', w: '14%', h: '40%', tag: 'Person 0.92', color: '#61dca3' },
      { left: '66%', top: '30%', w: '15%', h: '38%', tag: 'Cyclist 0.89', color: '#8da4f7' },
    ],
  },
  {
    id: 'cam-4',
    label: 'CAM-04 · Toll Gate East',
    x: 78,
    y: 66,
    fps: 59,
    latency: '15ms',
    vehicles: 9,
    pedestrians: 1,
    anomaly: 'Lane 2 Open',
    boxes: [
      { left: '24%', top: '30%', w: '24%', h: '32%', tag: 'Truck 0.97', color: '#5ba4e6' },
      { left: '58%', top: '44%', w: '18%', h: '22%', tag: 'Sedan 0.90', color: '#5ba4e6' },
    ],
  },
];

function LaminarWorld() {
  const [activeCamId, setActiveCamId] = useState(LAMINAR_CAMS[0].id);
  const cam = LAMINAR_CAMS.find((c) => c.id === activeCamId) || LAMINAR_CAMS[0];

  return (
    <div className="space-y-3">
      {/* Full-Width Real Interactive 3D Miniature Smart City Diorama (zero fake empty boxes!) */}
      <div className="relative h-72 sm:h-80 rounded-2xl bg-[#050912] border border-optical-blue/30 overflow-hidden shadow-[0_24px_60px_-20px_rgba(91,164,230,0.28)]">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-titanium">
              Initializing 3D Smart City…
            </div>
          }
        >
          <LaminarCity3D activeCamId={cam.id} />
        </Suspense>

        <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-smoked text-optical-blue">
            <Activity size={11} /> 3D CITY · DRAG TO ORBIT
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-smoked text-neural-mint">
            <span className="w-1.5 h-1.5 rounded-full bg-neural-mint animate-pulse" />
            {cam.fps} FPS · {cam.latency}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap gap-1.5">
          {LAMINAR_CAMS.map((node) => {
            const active = node.id === cam.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveCamId(node.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono transition-all ${
                  active
                    ? 'bg-optical-blue text-obsidian font-bold shadow-[0_0_20px_rgba(91,164,230,0.8)]'
                    : 'glass-smoked text-pearl/85 hover:border-optical-blue/60'
                }`}
              >
                <Camera size={10} />
                {node.id.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp Live Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-[10px]">
        <div className="rounded-xl glass-smoked py-2 px-2">
          <div className="text-pearl font-bold text-xs truncate">{cam.label.split(' · ')[1]}</div>
          <div className="text-titanium">Active Zone</div>
        </div>
        <div className="rounded-xl glass-smoked py-2 px-2">
          <div className="text-pearl font-bold text-xs">{cam.vehicles}</div>
          <div className="text-titanium">Vehicles</div>
        </div>
        <div className="rounded-xl glass-smoked py-2 px-2">
          <div className="text-neural-mint font-bold text-xs">{cam.pedestrians}</div>
          <div className="text-titanium">People</div>
        </div>
        <div className="rounded-xl glass-smoked py-2 px-2">
          <div className="text-optical-blue font-bold text-xs whitespace-nowrap">{cam.anomaly}</div>
          <div className="text-titanium">Flow Status</div>
        </div>
      </div>

      <p className="text-[11px] font-mono text-titanium/80 flex items-center justify-between flex-wrap gap-2">
        <span>Conceptual 3D visualization of the YOLOv8 → FastAPI → Next.js pipeline.</span>
        <span className="text-optical-blue">4 camera nodes</span>
      </p>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   02. LOCALPULSE — Civic Geospatial AI Platform
   ──────────────────────────────────────────────────────────── */
const CIVIC_STAGES = ['Reported', 'Gemini Triaged', 'Dispatched', 'Resolved'];
const INITIAL_ISSUES = [
  { id: 'LP-104', title: 'Streetlight Outage', zone: 'Ward 12 · Main Rd', priority: 'High (91)', x: 26, y: 36, stage: 1 },
  { id: 'LP-108', title: 'Road Pothole Cluster', zone: 'Sector B Junction', priority: 'Medium (74)', x: 58, y: 52, stage: 2 },
  { id: 'LP-112', title: 'Drainage Overflow', zone: 'Lakefront Lane', priority: 'Critical (96)', x: 76, y: 28, stage: 0 },
  { id: 'LP-115', title: 'Waste Pickup Delay', zone: 'Green Park East', priority: 'Low (48)', x: 38, y: 74, stage: 3 },
];

function LocalPulseWorld() {
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [selectedId, setSelectedId] = useState(INITIAL_ISSUES[0].id);
  const selected = issues.find((i) => i.id === selectedId) || issues[0];

  const advanceStage = () => {
    setIssues((prev) =>
      prev.map((item) =>
        item.id === selected.id ? { ...item, stage: (item.stage + 1) % CIVIC_STAGES.length } : item
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1.22fr_1fr] gap-4">
        {/* Real Interactive 3D Topographic PostGIS Civic Map */}
        <div className="flex flex-col gap-2.5">
          <div className="relative h-64 rounded-2xl bg-[#040914] border border-neural-mint/30 overflow-hidden shadow-[0_24px_60px_-20px_rgba(97,220,163,0.22)]">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-titanium">
                  Initializing 3D PostGIS Terrain…
                </div>
              }
            >
              <LocalPulse3D issues={issues} selectedId={selected.id} />
            </Suspense>

            <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex justify-between text-[10px] font-mono">
              <span className="px-2.5 py-1 rounded-full glass-smoked text-neural-mint">
                3D POSTGIS · DRAG TO ORBIT
              </span>
              <span className="px-2.5 py-1 rounded-full glass-smoked text-pearl/80">
                4 LIVE PINS
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {issues.map((issue) => {
              const active = issue.id === selected.id;
              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setSelectedId(issue.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono transition-all ${
                    active
                      ? 'bg-neural-mint text-obsidian font-bold shadow-[0_0_20px_rgba(97,220,163,0.8)]'
                      : 'glass-smoked text-pearl/85 hover:border-neural-mint/60'
                  }`}
                >
                  <MapPin size={10} />
                  {issue.id}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-72 rounded-2xl glass-smoked p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono mb-2">
              <span className="text-neural-mint">{selected.id}</span>
              <span className="px-2 py-0.5 rounded-full bg-neural-mint/10 border border-neural-mint/30 text-neural-mint">
                AI Score: {selected.priority}
              </span>
            </div>
            <h4 className="text-lg font-bold text-pearl">{selected.title}</h4>
            <p className="text-xs text-titanium font-mono mt-0.5">{selected.zone}</p>
          </div>

          {/* Workflow Pipeline Steps */}
          <div className="space-y-2">
            {CIVIC_STAGES.map((stage, idx) => {
              const done = idx <= selected.stage;
              return (
                <div key={stage} className="flex items-center gap-2.5 text-xs">
                  <CheckCircle2
                    size={14}
                    className={done ? 'text-neural-mint' : 'text-white/20'}
                  />
                  <span className={done ? 'text-pearl font-medium' : 'text-titanium/60'}>
                    {stage}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={advanceStage}
            className="w-full py-2 rounded-xl text-xs font-mono font-semibold glass-liquid text-pearl"
          >
            Advance Resolution Stage →
          </button>
        </div>
      </div>

      <p className="text-[11px] font-mono text-titanium/80">
        Conceptual simulation demonstrating PostGIS spatial routing and Gemini AI triage workflows.
      </p>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   03. AGENTBAAZAR CLOUD — Autonomous AI Agent Commerce Network
   ──────────────────────────────────────────────────────────── */
const AGENT_NODES = [
  { id: 'buyer', label: 'Planner Agent', role: 'Orchestrator', x: 18, y: 50, cost: '0.000 ALGO' },
  { id: 'registry', label: 'Discovery OS', role: 'Registry', x: 48, y: 24, cost: '0.002 ALGO' },
  { id: 'x402', label: 'x402 Rail', role: 'Micropayment Gate', x: 52, y: 74, cost: '0.015 ALGO' },
  { id: 'api', label: 'Vision Tool API', role: 'Fulfillment', x: 82, y: 42, cost: '0.012 ALGO' },
];

function AgentBaazarWorld() {
  const [selectedId, setSelectedId] = useState('x402');
  const [pulseCount, setPulseCount] = useState(0);
  const selected = AGENT_NODES.find((n) => n.id === selectedId) || AGENT_NODES[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1.22fr_1fr] gap-4">
        {/* Real Interactive 3D Agent Commerce Network (Drag to Orbit!) */}
        <div className="flex flex-col gap-2.5">
          <div className="relative h-64 rounded-2xl bg-[#050914] border border-[#8da4f7]/30 overflow-hidden shadow-[0_24px_60px_-20px_rgba(141,164,247,0.28)]">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-titanium">
                  Initializing 3D Agent Mesh…
                </div>
              }
            >
              <AgentNetwork3D selectedId={selected.id} pulseTrigger={pulseCount} />
            </Suspense>

            <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex justify-between text-[10px] font-mono">
              <span className="px-2.5 py-1 rounded-full glass-smoked text-[#8da4f7]">
                3D MESH · DRAG TO ORBIT
              </span>
              <span className="px-2.5 py-1 rounded-full glass-smoked text-neural-mint">
                TX SIMULATED: {pulseCount}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {AGENT_NODES.map((node) => {
              const active = node.id === selected.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono transition-all ${
                    active
                      ? 'bg-[#8da4f7] text-obsidian font-bold shadow-[0_0_20px_rgba(141,164,247,0.8)]'
                      : 'glass-smoked text-pearl/85 hover:border-[#8da4f7]/60'
                  }`}
                >
                  <Cpu size={10} /> {node.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-72 rounded-2xl bg-[#050914] border border-white/10 p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#8da4f7] uppercase tracking-wider">
              {selected.role}
            </span>
            <h4 className="text-xl font-bold text-pearl mt-1">{selected.label}</h4>
            <p className="text-xs text-titanium mt-2 leading-relaxed">
              Autonomous node participating in verifiable HTTP x402 payment negotiation and Algorand settlement before fulfilling downstream tool calls.
            </p>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center justify-between font-mono text-xs">
            <span className="text-titanium">Sample Fee</span>
            <span className="text-neural-mint font-bold">{selected.cost}</span>
          </div>

          <button
            type="button"
            onClick={() => setPulseCount((c) => c + 1)}
            className="w-full py-2 rounded-xl text-xs font-mono font-semibold glass-liquid text-pearl inline-flex items-center justify-center gap-2"
          >
            <Zap size={13} /> Simulate x402 Settlement
          </button>
        </div>
      </div>

      <p className="text-[11px] font-mono text-titanium/80">
        Conceptual simulation of autonomous agent discovery, x402 micropayment rails, and Algorand settlement.
      </p>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   04. RESUMEPILOTAI — Layered Document Intelligence Inspector
   ──────────────────────────────────────────────────────────── */
const RESUME_LAYERS = [
  {
    id: 'parse',
    label: '01 Parse',
    metric: '100% Structured',
    detail: 'Extracts sections, project bullets, technical stack, education, and timeline into clean JSON schema.',
    sample: ['role: "AI/ML Engineer"', 'skills: 18 entities detected', 'projects: 8 quantified entries'],
  },
  {
    id: 'extract',
    label: '02 Skills',
    metric: '18 Core Entities',
    detail: 'Maps Python, PyTorch, FastAPI, SQL, TypeScript, and LLM engineering signals against target JD requirements.',
    sample: ['✓ Python · SQL · React', '✓ FastAPI · YOLOv8 · PostGIS', '△ Add explicit Docker metrics'],
  },
  {
    id: 'score',
    label: '03 ATS Score',
    metric: '89 / 100 Fit',
    detail: 'Weighted keyword coverage, action-verb strength, and measurable impact ratio for recruiter readability.',
    sample: ['Keyword Coverage: 92%', 'Impact Metrics: 86%', 'Format Clarity: 94%'],
  },
  {
    id: 'rewrite',
    label: '04 Rewrite',
    metric: '3 Upgrades',
    detail: 'Proposes sharper, outcome-first bullet rewrites without fabricating experience or inflated metrics.',
    sample: ['+ Lead with latency / accuracy delta', '+ Pair framework with system outcome', '+ Prioritize flagship AI repos'],
  },
];

function ResumePilotWorld() {
  const [layerIdx, setLayerIdx] = useState(0);
  const active = RESUME_LAYERS[layerIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {RESUME_LAYERS.map((layer, idx) => (
          <button
            key={layer.id}
            type="button"
            onClick={() => setLayerIdx(idx)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              idx === layerIdx
                ? 'bg-[#f0b86c] text-obsidian font-bold'
                : 'glass-smoked text-titanium hover:text-pearl'
            }`}
          >
            {layer.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-4 items-center">
        {/* Stacked Isometric 3D Translucent Glass Document Planes */}
        <div className="relative h-64 flex items-center justify-center" style={{ perspective: '1000px' }}>
          {RESUME_LAYERS.map((layer, idx) => {
            const offset = idx - layerIdx;
            const isActive = idx === layerIdx;
            return (
              <motion.button
                key={layer.id}
                type="button"
                onClick={() => setLayerIdx(idx)}
                animate={{
                  y: offset * 30,
                  x: offset * 22,
                  rotateX: 20,
                  rotateY: -14,
                  scale: isActive ? 1.03 : 0.9 - Math.abs(offset) * 0.04,
                  opacity: isActive ? 1 : 0.62,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                className={`absolute w-[74%] h-32 rounded-2xl p-4 text-left border backdrop-blur-xl overflow-hidden transition-colors ${
                  isActive
                    ? 'bg-gradient-to-br from-[#f0b86c]/24 via-[#121a2d]/88 to-[#0b1326]/92 border-[#f0b86c]/80 shadow-[0_24px_55px_rgba(0,0,0,0.75),0_0_28px_rgba(240,184,108,0.28)] z-20'
                    : 'bg-[#0e172a]/72 border-pearl/25 z-10'
                }`}
              >
                {isActive && (
                  <motion.div
                    animate={{ y: ['0%', '380%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                    className="absolute top-0 left-0 right-0 h-px bg-[#f0b86c]/80 shadow-[0_0_12px_rgba(240,184,108,0.95)]"
                  />
                )}
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#f0b86c] font-bold">{layer.label}</span>
                  <FileSearch size={13} className="text-pearl/70" />
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-pearl/25 w-3/4" />
                  <div className="h-2 rounded-full bg-pearl/15 w-1/2" />
                  <div className="h-2 rounded-full bg-[#f0b86c]/45 w-2/3" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Layer Details */}
        <div className="h-56 rounded-2xl bg-[#050914] border border-white/10 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono mb-2">
              <span className="text-[#f0b86c] inline-flex items-center gap-1">
                <Sparkles size={12} /> LAYER ANALYSIS
              </span>
              <span className="text-pearl font-bold">{active.metric}</span>
            </div>
            <p className="text-xs text-titanium leading-relaxed">{active.detail}</p>
          </div>

          <div className="space-y-1.5 font-mono text-[11px]">
            {active.sample.map((line) => (
              <div key={line} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/8 text-pearl/90">
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-[11px] font-mono text-titanium/80">
        Conceptual simulation of the modular Python NLP &amp; LLM resume evaluation pipeline.
      </p>
    </div>
  );
}

export default function ProjectWorldView({ projectId }) {
  switch (projectId) {
    case 'laminar':
      return <LaminarWorld />;
    case 'localpulse':
      return <LocalPulseWorld />;
    case 'agentbaazar':
      return <AgentBaazarWorld />;
    case 'resumepilot':
      return <ResumePilotWorld />;
    default:
      return null;
  }
}
