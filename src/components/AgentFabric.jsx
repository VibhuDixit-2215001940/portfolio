import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, AnimatePresence, useInView } from 'motion/react'
import { Close, CpuIcon, SparklesIcon } from './icons.jsx'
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
    brief:
      'Enterprise security copilot that triages MFA anomalies, privileged-access alerts, and Sentinel incidents into actionable topic paths.',
    topics: ['MFA anomaly triage', 'Privileged access review', 'Incident summary cards'],
    builtWith: ['Copilot Studio', 'Microsoft Graph', 'Microsoft Sentinel'],
  },
  {
    id: 'm365',
    name: 'M365 Compliance',
    role: 'CIS · ISO · DPDP',
    x: 50,
    y: 12,
    accent: '#5eead4',
    tools: ['SharePoint', 'Graph'],
    brief:
      'Compliance agent that maps tenant posture to CIS L1/L2, ISO 27001/27002, and DPDP Act checks with publishable topic packs.',
    topics: ['CIS Foundations pack', 'DPDP notice & consent', 'ISO control mapping'],
    builtWith: ['Copilot Studio', 'SharePoint', 'Power Automate'],
  },
  {
    id: 'cspa',
    name: 'Azure CSPA Agent',
    role: 'Cloud assessments',
    x: 86,
    y: 24,
    accent: '#2dd4bf',
    tools: ['Azure', 'Shell'],
    brief:
      'Cloud security assessment agent that guides IAM, Storage, Network, and Defender audits — from checklist pick to HTML report delivery.',
    topics: ['IAM & identity audit', 'Storage security audit', 'Full compliance run'],
    builtWith: ['Copilot Studio', 'Azure AI', 'Custom APIs'],
  },
  {
    id: 'rag',
    name: 'Knowledge RAG',
    role: 'Grounded Q&A',
    x: 14,
    y: 72,
    accent: '#fbbf24',
    tools: ['Dataverse', 'Search'],
    brief:
      'Grounded knowledge agent that answers from curated policy corpora in Dataverse / SharePoint with citation-aware replies.',
    topics: ['Policy Q&A', 'Citation replies', 'Fallback escalation'],
    builtWith: ['Copilot Studio', 'Dataverse', 'Azure AI Search'],
  },
  {
    id: 'vapt',
    name: 'VAPT Workflow',
    role: 'Scan orchestration',
    x: 50,
    y: 84,
    accent: '#fb923c',
    tools: ['Automate', 'API'],
    brief:
      'Security-assessment orchestrator that chains scan jobs, collects findings, and drafts structured report topics for review.',
    topics: ['Scan kickoff', 'Finding aggregation', 'Report draft topic'],
    builtWith: ['Copilot Studio', 'Power Automate', 'Custom APIs'],
  },
  {
    id: 'ops',
    name: 'Ops Concierge',
    role: 'IT helpdesk',
    x: 86,
    y: 72,
    accent: '#38bdf8',
    tools: ['Teams', 'Outlook'],
    brief:
      'IT helpdesk concierge for Teams — FAQ routing, ticket handoff, and adaptive cards for common workplace requests.',
    topics: ['FAQ deflection', 'Ticket create', 'Status updates'],
    builtWith: ['Copilot Studio', 'Teams', 'Outlook'],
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

const NEAR_RADIUS = 13
const ROCKET_SPEED = 28 // % per second
const ROCKET_START = { x: 50, y: 58 }

function pathBetween(from, to) {
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2
  const dx = to.x - from.x
  const dy = to.y - from.y
  const cx = mx - dy * 0.12
  const cy = my + dx * 0.12
  return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`
}

function nearestAgent(x, y) {
  let best = null
  let bestDist = Infinity
  for (const agent of AGENTS) {
    const d = Math.hypot(agent.x - x, agent.y - y)
    if (d < bestDist) {
      bestDist = d
      best = agent
    }
  }
  return bestDist <= NEAR_RADIUS ? best : null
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

function RocketGlyph() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="agent-fabric__rocket-svg">
      <defs>
        <linearGradient id="af-rocket-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ff0e0" />
          <stop offset="55%" stopColor="#3ddec8" />
          <stop offset="100%" stopColor="#0e9f8a" />
        </linearGradient>
      </defs>
      <path
        d="M24 4c6 7 9 15 9 23 0 4-1.2 7.5-3 10.5l-6 6.5-6-6.5c-1.8-3-3-6.5-3-10.5 0-8 3-16 9-23Z"
        fill="url(#af-rocket-body)"
      />
      <circle cx="24" cy="20" r="4.2" fill="#071018" opacity="0.55" />
      <circle cx="24" cy="20" r="2.4" fill="#e8fffb" />
      <path d="M15 28c-3 1.5-5.5 4-7 7 4 .4 7.2-.4 9.5-2.2L15 28Z" fill="#fb923c" />
      <path d="M33 28c3 1.5 5.5 4 7 7-4 .4-7.2-.4-9.5-2.2L33 28Z" fill="#fb923c" />
      <path d="M21 39c1 2.5 2 4.5 3 7 1-2.5 2-4.5 3-7h-6Z" fill="#fbbf24" className="agent-fabric__flame" />
    </svg>
  )
}

export default function AgentFabric() {
  const stageRef = useRef(null)
  const playRef = useRef(null)
  const keysRef = useRef(new Set())
  const rocketRef = useRef({ ...ROCKET_START })
  const rafRef = useRef(0)
  const lastTsRef = useRef(0)

  const inView = useInView(stageRef, { once: false, amount: 0.3 })
  const [tick, setTick] = useState(0)
  const [hoverId, setHoverId] = useState(null)
  const [piloting, setPiloting] = useState(false)
  const [rocket, setRocket] = useState(ROCKET_START)
  const [heading, setHeading] = useState(0)
  const [thrust, setThrust] = useState(false)
  const [nearId, setNearId] = useState(null)
  const [readingId, setReadingId] = useState(null)

  const paths = useMemo(
    () =>
      EDGES.map((edge) => ({
        ...edge,
        d: pathBetween(edge.from, edge.to),
      })),
    [],
  )

  const gameplayActive = piloting || Boolean(readingId)

  useEffect(() => {
    if (!inView || hoverId || gameplayActive) return
    const id = window.setInterval(() => setTick((t) => t + 1), 2200)
    return () => window.clearInterval(id)
  }, [inView, hoverId, gameplayActive])

  useEffect(() => {
    const isArrow = (key) =>
      key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight'

    const onKeyDown = (e) => {
      if (!piloting && !playRef.current?.contains(document.activeElement)) return

      if (isArrow(e.key)) {
        e.preventDefault()
        keysRef.current.add(e.key)
        setThrust(true)
        if (!piloting) setPiloting(true)
        return
      }

      if ((e.key === 'r' || e.key === 'R') && nearId) {
        e.preventDefault()
        setReadingId(nearId)
        return
      }

      if (e.key === 'Escape') {
        if (readingId) {
          e.preventDefault()
          setReadingId(null)
          playRef.current?.focus()
          return
        }
        if (piloting) {
          e.preventDefault()
          setPiloting(false)
          keysRef.current.clear()
          setThrust(false)
          playRef.current?.blur()
        }
      }
    }

    const onKeyUp = (e) => {
      if (isArrow(e.key)) {
        keysRef.current.delete(e.key)
        if (![...keysRef.current].some(isArrow)) setThrust(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [piloting, nearId, readingId])

  useEffect(() => {
    if (!piloting) {
      cancelAnimationFrame(rafRef.current)
      lastTsRef.current = 0
      return
    }

    const step = (ts) => {
      if (!lastTsRef.current) lastTsRef.current = ts
      const dt = Math.min((ts - lastTsRef.current) / 1000, 0.05)
      lastTsRef.current = ts

      let dx = 0
      let dy = 0
      const keys = keysRef.current
      if (keys.has('ArrowLeft')) dx -= 1
      if (keys.has('ArrowRight')) dx += 1
      if (keys.has('ArrowUp')) dy -= 1
      if (keys.has('ArrowDown')) dy += 1

      if (dx || dy) {
        const len = Math.hypot(dx, dy) || 1
        dx /= len
        dy /= len
        const next = {
          x: Math.min(94, Math.max(6, rocketRef.current.x + dx * ROCKET_SPEED * dt)),
          y: Math.min(92, Math.max(8, rocketRef.current.y + dy * ROCKET_SPEED * dt)),
        }
        rocketRef.current = next
        setRocket(next)
        setHeading((Math.atan2(dx, -dy) * 180) / Math.PI)
        const near = nearestAgent(next.x, next.y)
        setNearId(near?.id ?? null)
      } else {
        const near = nearestAgent(rocketRef.current.x, rocketRef.current.y)
        setNearId(near?.id ?? null)
      }

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [piloting])

  const autoIndex = tick % AGENTS.length
  const highlighted = readingId ?? nearId ?? hoverId ?? AGENTS[autoIndex].id
  const logIndex = tick % ACTIVITY.length
  const currentLog = ACTIVITY[logIndex]
  const previewLogs = [0, 1, 2].map((offset) => ACTIVITY[(logIndex + 1 + offset) % ACTIVITY.length])
  const nearAgent = AGENTS.find((a) => a.id === nearId) ?? null
  const readingAgent = AGENTS.find((a) => a.id === readingId) ?? null

  const startPilot = () => {
    setPiloting(true)
    playRef.current?.focus()
  }

  const resetPilot = () => {
    rocketRef.current = { ...ROCKET_START }
    setRocket(ROCKET_START)
    setHeading(0)
    setNearId(null)
    setReadingId(null)
    keysRef.current.clear()
    setThrust(false)
  }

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
          Fly the canvas rocket with arrow keys — dock on an agent card, then press{' '}
          <kbd className="agent-fabric__kbd">R</kbd> to open its dossier. Built to show how
          Copilot Studio agents, topics, and connectors actually wire together.
        </p>
      </div>

      <div className="agent-fabric__frame" ref={stageRef}>
        <div className="agent-fabric__chrome">
          <div className="agent-fabric__chrome-left">
            <span className="agent-fabric__dots" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span className="agent-fabric__app">
              <SparklesIcon />
              Copilot Studio
            </span>
            <span className="agent-fabric__canvas-label">Agent Fabric · Playable</span>
          </div>
          <div className="agent-fabric__chrome-right">
            <span className="agent-fabric__live">
              <span className="agent-fabric__live-dot" />
              {piloting ? 'Pilot engaged' : 'Live orchestration'}
            </span>
          </div>
        </div>

        <div className="agent-fabric__body">
          <div
            ref={playRef}
            className={`agent-fabric__stage${piloting ? ' is-piloting' : ''}`}
            tabIndex={0}
            role="application"
            aria-label="Playable agent fabric. Use arrow keys to fly the rocket. Press R near an agent to read its dossier. Press Escape to exit."
            onFocus={() => setPiloting(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget) && !readingId) {
                setPiloting(false)
                keysRef.current.clear()
                setThrust(false)
              }
            }}
            onMouseLeave={() => setHoverId(null)}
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
                    {lit && inView && !piloting && (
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
              const docked = agent.id === nearId
              return (
                <button
                  key={agent.id}
                  type="button"
                  className={`agent-fabric__node${on ? ' is-active' : ''}${docked ? ' is-docked' : ''}`}
                  style={{
                    left: `${agent.x}%`,
                    top: `${agent.y}%`,
                    '--agent-accent': agent.accent,
                  }}
                  onMouseEnter={() => {
                    if (!piloting) setHoverId(agent.id)
                  }}
                  onFocus={() => {
                    if (!piloting) setHoverId(agent.id)
                  }}
                  onClick={() => {
                    setPiloting(true)
                    setNearId(agent.id)
                    setReadingId(agent.id)
                  }}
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

            <div
              className={`agent-fabric__rocket${thrust ? ' is-thrust' : ''}${piloting ? ' is-live' : ''}`}
              style={{
                left: `${rocket.x}%`,
                top: `${rocket.y}%`,
                transform: `translate(-50%, -50%) rotate(${heading}deg)`,
              }}
              aria-hidden="true"
            >
              <RocketGlyph />
              <span className="agent-fabric__rocket-glow" />
            </div>

            <div className="agent-fabric__hud">
              <div className="agent-fabric__controls">
                <span><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> fly</span>
                <span><kbd>R</kbd> read agent</span>
                <span><kbd>Esc</kbd> exit</span>
              </div>
              {!piloting && (
                <button type="button" className="agent-fabric__engage" onClick={startPilot}>
                  Click canvas / engage pilot
                </button>
              )}
            </div>

            <AnimatePresence>
              {nearAgent && !readingId && (
                <motion.div
                  className="agent-fabric__prompt"
                  key={nearAgent.id}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    left: `${Math.min(78, Math.max(22, nearAgent.x))}%`,
                    top: `${Math.max(10, nearAgent.y - 14)}%`,
                    '--agent-accent': nearAgent.accent,
                  }}
                >
                  <strong>{nearAgent.name}</strong>
                  <span>
                    Press <kbd>R</kbd> to read this agent
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {readingAgent && (
                <motion.div
                  className="agent-fabric__dossier"
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${readingAgent.name} agent dossier`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  style={{ '--agent-accent': readingAgent.accent }}
                >
                  <div className="agent-fabric__dossier-head">
                    <div>
                      <p className="agent-fabric__dossier-kicker">Agent dossier</p>
                      <h3>{readingAgent.name}</h3>
                      <span>{readingAgent.role}</span>
                    </div>
                    <button
                      type="button"
                      className="agent-fabric__dossier-close"
                      aria-label="Close dossier"
                      onClick={() => {
                        setReadingId(null)
                        playRef.current?.focus()
                      }}
                    >
                      <Close />
                    </button>
                  </div>
                  <p className="agent-fabric__dossier-brief">{readingAgent.brief}</p>
                  <div className="agent-fabric__dossier-cols">
                    <div>
                      <h4>Topics</h4>
                      <ul>
                        {readingAgent.topics.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4>Built with</h4>
                      <ul>
                        {readingAgent.builtWith.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <p className="agent-fabric__dossier-hint">
                    Keep flying with arrow keys · <kbd>Esc</kbd> closes dossier
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="agent-fabric__rail">
            <div className="agent-fabric__stats">
              <StatChip value={12} suffix="+" label="Agents published" />
              <StatChip value={48} suffix="+" label="Topics & triggers" />
              <StatChip value={8} suffix="" label="Live connectors" />
            </div>

            <div className="agent-fabric__feed" aria-live="polite">
              <div className="agent-fabric__feed-head">
                <span>{piloting ? 'Pilot telemetry' : 'Activity stream'}</span>
                <span className="agent-fabric__feed-badge">
                  {piloting ? 'Arrow-key mode' : 'Studio runtime'}
                </span>
              </div>

              {piloting ? (
                <div className="agent-fabric__feed-item tone-teal">
                  <strong>{nearAgent ? `Docked · ${nearAgent.name}` : 'In flight'}</strong>
                  <p>
                    {nearAgent
                      ? `Within range — press R to open the ${nearAgent.name} dossier.`
                      : 'Steer toward a glowing agent card to inspect it.'}
                  </p>
                </div>
              ) : (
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
              )}

              <ul className="agent-fabric__feed-stack">
                {(piloting
                  ? AGENTS.filter((a) => a.id !== nearId).slice(0, 3).map((a) => ({
                      agent: a.name,
                      action: a.role,
                    }))
                  : previewLogs
                ).map((row) => (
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

            <button type="button" className="agent-fabric__reset" onClick={resetPilot}>
              Reset rocket
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
