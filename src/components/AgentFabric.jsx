import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useInView } from 'motion/react'
import { CpuIcon, SparklesIcon } from './icons.jsx'
import './AgentFabric.css'

const AGENTS = [
  {
    id: 'sentinel',
    name: 'Sentinel Copilot',
    role: 'Threat triage',
    x: 14,
    y: 24,
    accent: '#3ddec8',
    tools: ['Graph', 'Sentinel'],
  },
  {
    id: 'm365',
    name: 'M365 Compliance',
    role: 'CIS · ISO · DPDP',
    x: 50,
    y: 12,
    accent: '#5eead4',
    tools: ['SharePoint', 'Graph'],
  },
  {
    id: 'cspa',
    name: 'Azure CSPA Agent',
    role: 'Cloud assessments',
    x: 86,
    y: 24,
    accent: '#2dd4bf',
    tools: ['Azure', 'Shell'],
  },
  {
    id: 'rag',
    name: 'Knowledge RAG',
    role: 'Grounded Q&A',
    x: 14,
    y: 72,
    accent: '#fbbf24',
    tools: ['Dataverse', 'Search'],
  },
  {
    id: 'vapt',
    name: 'VAPT Workflow',
    role: 'Scan orchestration',
    x: 50,
    y: 84,
    accent: '#fb923c',
    tools: ['Automate', 'API'],
  },
  {
    id: 'ops',
    name: 'Ops Concierge',
    role: 'IT helpdesk',
    x: 86,
    y: 72,
    accent: '#38bdf8',
    tools: ['Teams', 'Outlook'],
  },
]

const HUB = { id: 'hub', name: 'Studio Orchestrator', role: 'Topic router', x: 50, y: 48 }

const EDGES = AGENTS.map((agent) => ({
  id: `${HUB.id}-${agent.id}`,
  from: HUB,
  to: agent,
}))

const ACTIVITY = [
  { agent: 'Sentinel Copilot', action: 'invoked Graph · MFA anomaly triage', tone: 'teal' },
  { agent: 'M365 Compliance', action: 'ran CIS L1 pack · 44 controls', tone: 'teal' },
  { agent: 'Azure CSPA Agent', action: 'queued Storage Security Audit', tone: 'teal' },
  { agent: 'Knowledge RAG', action: 'cited Dataverse policy corpus', tone: 'amber' },
  { agent: 'VAPT Workflow', action: 'chained Automate → report topic', tone: 'amber' },
  { agent: 'Ops Concierge', action: 'routed Teams ticket → FAQ topic', tone: 'sky' },
  { agent: 'Studio Orchestrator', action: 'handoff · Compliance → RAG grounding', tone: 'teal' },
  { agent: 'M365 Compliance', action: 'published topic · DPDP notice flow', tone: 'teal' },
]

const CONNECTORS = [
  'Copilot Studio',
  'Power Automate',
  'Dataverse',
  'SharePoint',
  'Microsoft Graph',
  'Teams',
  'Azure AI',
  'Custom APIs',
]

function pathBetween(from, to) {
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2
  const dx = to.x - from.x
  const dy = to.y - from.y
  const cx = mx - dy * 0.12
  const cy = my + dx * 0.12
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`
}

function StatChip({ value, suffix = '', label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.35,
      ease: 'easeOut',
      onUpdate(v) {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix])

  return (
    <div className="agent-fabric__stat">
      <strong ref={ref}>0{suffix}</strong>
      <span>{label}</span>
    </div>
  )
}

export default function AgentFabric() {
  const stageRef = useRef(null)
  const inView = useInView(stageRef, { once: false, amount: 0.3 })
  const [tick, setTick] = useState(0)
  const [hoverId, setHoverId] = useState(null)

  const paths = useMemo(
    () =>
      EDGES.map((edge) => ({
        ...edge,
        d: pathBetween(edge.from, edge.to),
      })),
    [],
  )

  useEffect(() => {
    if (!inView || hoverId) return
    const id = window.setInterval(() => {
      setTick((t) => t + 1)
    }, 2200)
    return () => window.clearInterval(id)
  }, [inView, hoverId])

  const autoIndex = tick % AGENTS.length
  const highlighted = hoverId ?? AGENTS[autoIndex].id
  const logIndex = tick % ACTIVITY.length
  const currentLog = ACTIVITY[logIndex]
  const previewLogs = [0, 1, 2].map((offset) => ACTIVITY[(logIndex + 1 + offset) % ACTIVITY.length])

  return (
    <section className="agent-fabric" id="agent-fabric" aria-labelledby="agent-fabric-title">
      <div className="section-head">
        <span className="section-tag">
          <CpuIcon /> Copilot Studio · Agent Fabric
        </span>
        <h2 className="section-title" id="agent-fabric-title">
          Multi-Agent Systems
          <br />
          <em>Designed, Published &amp; Wired</em>
        </h2>
        <p className="section-sub">
          A live-style Copilot Studio canvas — specialized agents, topic handoffs, and
          Microsoft connectors working as one orchestration fabric.
        </p>
      </div>

      <div
        className="agent-fabric__frame"
        ref={stageRef}
        onMouseLeave={() => setHoverId(null)}
      >
        <div className="agent-fabric__chrome">
          <div className="agent-fabric__chrome-left">
            <span className="agent-fabric__dots" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span className="agent-fabric__app">
              <SparklesIcon />
              Copilot Studio
            </span>
            <span className="agent-fabric__canvas-label">Agent Fabric · Production</span>
          </div>
          <div className="agent-fabric__chrome-right">
            <span className="agent-fabric__live">
              <span className="agent-fabric__live-dot" />
              Live orchestration
            </span>
          </div>
        </div>

        <div className="agent-fabric__body">
          <div
            className="agent-fabric__stage"
            role="img"
            aria-label="Animated multi-agent orchestration canvas with six specialized agents around a studio orchestrator"
          >
            <div className="agent-fabric__grid" aria-hidden="true" />

            <svg className="agent-fabric__edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="af-edge" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(61,222,200,0.08)" />
                  <stop offset="45%" stopColor="rgba(61,222,200,0.55)" />
                  <stop offset="100%" stopColor="rgba(251,191,36,0.2)" />
                </linearGradient>
                <filter id="af-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="0.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {paths.map((edge) => {
                const lit = edge.to.id === highlighted
                return (
                  <g key={edge.id}>
                    <path
                      d={edge.d}
                      className={`agent-fabric__wire${lit ? ' is-lit' : ''}`}
                      fill="none"
                      stroke="url(#af-edge)"
                    />
                    {lit && inView && (
                      <circle r="1.35" fill="#3ddec8" filter="url(#af-glow)" key={`${edge.id}-${tick}-${hoverId ?? 'auto'}`}>
                        <animateMotion dur="1.55s" repeatCount="1" path={edge.d} />
                        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.82;1" dur="1.55s" repeatCount="1" />
                      </circle>
                    )}
                  </g>
                )
              })}
            </svg>

            <div
              className="agent-fabric__node agent-fabric__node--hub"
              style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
            >
              <span className="agent-fabric__hub-ring" aria-hidden="true" />
              <span className="agent-fabric__hub-core" aria-hidden="true">
                <CpuIcon />
              </span>
              <div className="agent-fabric__node-copy">
                <strong>{HUB.name}</strong>
                <span>{HUB.role}</span>
              </div>
            </div>

            {AGENTS.map((agent) => {
              const on = agent.id === highlighted
              return (
                <button
                  key={agent.id}
                  type="button"
                  className={`agent-fabric__node${on ? ' is-active' : ''}`}
                  style={{
                    left: `${agent.x}%`,
                    top: `${agent.y}%`,
                    '--agent-accent': agent.accent,
                  }}
                  onMouseEnter={() => setHoverId(agent.id)}
                  onFocus={() => setHoverId(agent.id)}
                  aria-pressed={on}
                >
                  <span className="agent-fabric__pulse" aria-hidden="true" />
                  <span className="agent-fabric__avatar" aria-hidden="true">
                    {agent.name.slice(0, 1)}
                  </span>
                  <span className="agent-fabric__node-copy">
                    <strong>{agent.name}</strong>
                    <span>{agent.role}</span>
                    <span className="agent-fabric__tools">
                      {agent.tools.map((t) => (
                        <em key={t}>{t}</em>
                      ))}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <aside className="agent-fabric__rail">
            <div className="agent-fabric__stats">
              <StatChip value={12} suffix="+" label="Agents published" />
              <StatChip value={48} suffix="+" label="Topics & triggers" />
              <StatChip value={8} suffix="" label="Live connectors" />
            </div>

            <div className="agent-fabric__feed" aria-live="polite">
              <div className="agent-fabric__feed-head">
                <span>Activity stream</span>
                <span className="agent-fabric__feed-badge">Studio runtime</span>
              </div>
              <motion.div
                key={`${logIndex}-${highlighted}`}
                className={`agent-fabric__feed-item tone-${currentLog.tone}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                <strong>{currentLog.agent}</strong>
                <p>{currentLog.action}</p>
              </motion.div>
              <ul className="agent-fabric__feed-stack">
                {previewLogs.map((row) => (
                  <li key={`${row.agent}-${row.action}`}>
                    <strong>{row.agent}</strong>
                    <span>{row.action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="agent-fabric__connectors">
              <span className="agent-fabric__connectors-label">Wired to</span>
              <div className="agent-fabric__connector-row">
                {CONNECTORS.map((c, i) => (
                  <span
                    key={c}
                    className={`agent-fabric__connector${i === logIndex % CONNECTORS.length ? ' is-hot' : ''}`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
