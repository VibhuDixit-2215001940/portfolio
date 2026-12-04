import { useEffect, useState } from 'react'
import { CheckIcon, Close, ExternalLinkIcon, Globe, SparklesIcon } from './icons.jsx'
import './ClientWork.css'

const clientDeliveries = [
  {
    id: 'zentrevo',
    client: 'ZENTREVO Travel Co.',
    category: 'Travel & Concierge Platform',
    title: 'Zentrevo — Curated Journeys & Travel Portal',
    url: 'https://www.zentrevo.in/',
    displayUrl: 'www.zentrevo.in',
    screenshot: '/client-work/zentrevo.png',
    screenshotAlt: 'Zentrevo live travel portal hero and journey search interface',
    overview:
      'Bespoke travel planning and private concierge agency offering custom domestic (17 National journeys) and international (30 journeys across 48 countries) itineraries with 24/7 WhatsApp support.',
    solution:
      'Built an editorial-grade responsive web platform featuring multi-destination discovery, date & party-size journey search, live ₹ INR currency toggle, itinerary inquiry flows, and WhatsApp + AI assistant integration.',
    highlights: [
      'Custom journey search bar (Destination, Dates, Party Size)',
      'Curated National & International itinerary carousels with INR pricing',
      'Integrated WhatsApp concierge & interactive AI travel assistant',
    ],
    tags: ['Responsive Web', 'Editorial UI', 'Search & Filtering', 'AI & WhatsApp'],
  },
  {
    id: 'cspa-portal',
    client: 'Vibhu Dixit · Cloud Security',
    category: 'Azure Cloud Security Automation',
    title: 'CSPA — Azure Cloud Security Assessment Portal',
    url: 'https://cspa.vibhudixit.in/',
    displayUrl: 'cspa.vibhudixit.in',
    screenshot: '/client-work/cspa-portal.png',
    screenshotAlt: 'Azure Cloud Security Assessment Portal with checklist selection and PowerShell one-liners',
    overview:
      'Cloud Security Automation portal that turns Azure assessments into one-line PowerShell commands — select a checklist, paste into Azure Cloud Shell, and download a professional HTML security report.',
    solution:
      'Built an interactive assessment workspace with category-based checklists (IAM, Storage, Network, Compute, Defender, Full Compliance), one-liner command generation, AI assistant chat, and automated HTML report delivery.',
    highlights: [
      'Six assessment checklists spanning IAM, Storage, Network, Compute & Defender',
      'One-command PowerShell pull from GitHub → Cloud Shell → HTML report',
      'Built-in Azure AI assistant for assessment guidance',
    ],
    tags: ['Azure Security', 'PowerShell Automation', 'Cloud Shell', 'HTML Reports'],
  },
  {
    id: 'securityastra',
    client: 'SecurityAstra',
    category: 'Cloud Security Simulator',
    title: 'AzureThreatMap — Attack Path Visualization',
    url: 'https://www.securityastra.me/',
    displayUrl: 'www.securityastra.me',
    screenshot: '/client-work/securityastra.png',
    screenshotAlt: 'AzureThreatMap landing page with interactive cloud threat graph visualization',
    overview:
      'Real-time Azure attack-path visualization platform that lets security teams explore cloud infrastructure blast radius and map threat paths before attackers do.',
    solution:
      'Delivered an immersive cloud security simulator with interactive node-graph threat maps, authenticated platform access, and real-time blast-radius exploration across Azure infrastructure.',
    highlights: [
      'Interactive Azure threat-map graph with live attack-path highlights',
      'Blast-radius exploration across cloud infrastructure topology',
      'Secure platform auth with sign-in / sign-up access gate',
    ],
    tags: ['Threat Mapping', 'Azure Security', 'Graph Visualization', 'Simulator'],
  },
  {
    id: 'm365-advisor',
    client: 'M365 Advisor',
    category: 'Microsoft 365 Compliance Advisor',
    title: 'M365 Advisor — Unified Compliance Platform',
    url: 'https://m365advisor.vibhudixit.in/',
    displayUrl: 'm365advisor.vibhudixit.in',
    screenshot: '/client-work/m365-advisor.png',
    screenshotAlt: 'M365 Advisor unified Microsoft 365 compliance advisor hero and framework hub',
    overview:
      'Unified Microsoft 365 compliance advisor that integrates security baselines, identity audit tools, and compliance frameworks to keep tenants secure against leading cloud standards.',
    solution:
      'Shipped a framework-driven audit platform covering CIS L1/L2, ISO 27001/27002, DPDP Act 2023, plus premium HIPAA and RBI NBFC baselines — with installable commands, docs, and guided test runs.',
    highlights: [
      '44+ automated CIS Microsoft 365 Foundations Benchmark controls',
      'ISO 27001/27002, DPDP Act 2023, HIPAA & RBI NBFC framework coverage',
      'Installable audit commands with docs, tests, and AI chat assistant',
    ],
    tags: ['M365 Compliance', 'CIS Benchmarks', 'ISO 27001', 'DPDP Act'],
  },
  {
    id: 'swipe2clean',
    client: 'Swipe2Clean',
    category: 'Civic Tech · Waste Management',
    title: 'Swipe2Clean — Domestic Waste & Cleanathon Platform',
    url: 'https://swipe2clean.vibhudixit.in/',
    displayUrl: 'swipe2clean.vibhudixit.in',
    screenshot: '/client-work/swipe2clean.png',
    screenshotAlt: 'Swipe2Clean hero — स्वच्छता सर्वोपरि with waste collection truck illustration and Login/SignUp',
    overview:
      'Civic-tech platform that revolutionizes domestic waste management — helping citizens schedule, track, and optimize waste collection while driving community Cleanathons aligned with the Swachh Bharat mission.',
    solution:
      'Built a bilingual Hindi/English web app with event discovery & participation, citizen Login/SignUp, Admin and Business portals, 3R awareness flows, feedback capture, and partner links to Swachh Bharat / Nagar Nigam initiatives.',
    highlights: [
      'Community Cleanathon event listings with participate workflows',
      'Citizen auth plus Admin & Business portal entry points',
      'Hindi-first Swachhata mission UI with 3R awareness & feedback',
    ],
    tags: ['Civic Tech', 'Waste Management', 'Events', 'Bilingual UI'],
  },
  {
    id: 'pentestai',
    client: 'PentestAI',
    category: 'Automated VAPT · Scan Console',
    title: 'PentestAI — Smarter Security Starts Here',
    url: 'https://pentest.vibhudixit.in/',
    displayUrl: 'pentest.vibhudixit.in',
    screenshot: '/client-work/pentestai.png',
    screenshotAlt: 'PentestAI scan console overview with Launch scan CTA and live volume stats',
    overview:
      'AI-assisted penetration testing console for network, web, and endpoint coverage — launch scans, track volume live, and keep an archive of assessments from one dark-ops workspace.',
    solution:
      'Shipped a full scan console with Overview / Scans / Launch / Archive flows, authenticated operator sessions, severity tracking, and live account volume metrics across All, Network, Web, and Endpoint scans.',
    highlights: [
      'Unified scan console for Network, Web & Endpoint assessments',
      'One-click Launch scan with browseable archive & severity hits',
      'Live volume dashboard with operator auth, alerts & settings',
    ],
    tags: ['VAPT Automation', 'Scan Console', 'Web Security', 'AI-Assisted'],
  },
]

export default function ClientWork() {
  const [activeShot, setActiveShot] = useState(null)

  useEffect(() => {
    if (!activeShot) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveShot(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeShot])

  return (
    <section className="client-work" id="client-work">
      <div className="section-head">
        <span className="section-tag">
          <Globe /> Live Client Deliveries
        </span>
        <h2 className="section-title">
          Production Client Portals <br />
          <em>Shipped &amp; Live</em>
        </h2>
        <p className="section-sub">
          Real-world web applications and security platforms shipped live — from
          travel concierge portals to Azure threat mapping and Microsoft 365 compliance tooling.
        </p>
      </div>

      <div className="client-grid">
        {clientDeliveries.map((item) => (
          <article key={item.id} className="client-card">
            {/* Browser Chrome + Live Screenshot Preview */}
            <div className="client-browser">
              <div className="client-browser__bar">
                <div className="client-browser__dots" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <div className="client-browser__url" title={item.url}>
                  <span className="live-dot" aria-hidden="true" />
                  <span>{item.displayUrl}</span>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-browser__ext"
                  aria-label={`Open ${item.title} in new tab`}
                >
                  <ExternalLinkIcon />
                </a>
              </div>

              <button
                type="button"
                className="client-browser__shot"
                onClick={() => setActiveShot(item)}
                aria-label={`Enlarge screenshot of ${item.title}`}
              >
                <img src={item.screenshot} alt={item.screenshotAlt} loading="lazy" />
                <span className="shot-zoom-hint">Click to preview full screenshot</span>
              </button>
            </div>

            {/* Card Copy */}
            <div className="client-card__body">
              <div className="client-card__meta">
                <span className="client-card__cat">{item.category}</span>
                <span className="client-card__client">{item.client}</span>
              </div>

              <h3 className="client-card__title">{item.title}</h3>

              <div className="client-card__blocks">
                <div className="client-block">
                  <span className="client-block__label">Overview</span>
                  <p>{item.overview}</p>
                </div>
                <div className="client-block">
                  <span className="client-block__label client-block__label--accent">
                    <SparklesIcon /> Solution Delivered
                  </span>
                  <p>{item.solution}</p>
                </div>
              </div>

              <ul className="client-card__highlights">
                {item.highlights.map((pt) => (
                  <li key={pt}>
                    <span className="client-check"><CheckIcon /></span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="client-card__footer">
              <div className="client-card__tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
              >
                <span>Visit Live Portal</span>
                <ExternalLinkIcon />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Screenshot Lightbox Modal */}
      {activeShot && (
        <div
          className="shot-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShot(null)}
        >
          <div className="shot-modal__panel" onClick={(e) => e.stopPropagation()}>
            <div className="shot-modal__head">
              <div>
                <h4>{activeShot.title}</h4>
                <span>{activeShot.url}</span>
              </div>
              <div className="shot-modal__actions">
                <a
                  href={activeShot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--flame shot-modal__visit"
                >
                  <span>Open Live</span>
                  <ExternalLinkIcon />
                </a>
                <button
                  type="button"
                  className="shot-modal__close"
                  aria-label="Close preview"
                  onClick={() => setActiveShot(null)}
                >
                  <Close />
                </button>
              </div>
            </div>
            <div className="shot-modal__img-wrap">
              <img src={activeShot.screenshot} alt={activeShot.screenshotAlt} />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
