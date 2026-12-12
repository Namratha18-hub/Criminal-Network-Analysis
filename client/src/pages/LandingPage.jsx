import { Link } from 'react-router-dom'
import { BrainCircuit, FileSearch, GitBranch, Link2, Radar, Route, ShieldCheck } from 'lucide-react'
import Navbar from '../components/common/Navbar.jsx'
import Footer from '../components/common/Footer.jsx'
import Button from '../components/common/Button.jsx'

const features = [
  {
    title: 'AI Entity Extraction',
    description:
      'Extract people, phone numbers, email addresses, IP addresses, vehicles, locations and financial identifiers from documents.',
    icon: BrainCircuit,
  },
  {
    title: 'Relationship Discovery',
    description: 'Identify connections between extracted entities and link them to source evidence.',
    icon: Link2,
  },
  {
    title: 'Interactive Knowledge Graph',
    description: 'Visualize entities as nodes and relationships as edges.',
    icon: GitBranch,
  },
  {
    title: 'Shortest Path Analysis',
    description: 'Find connection paths between two selected entities.',
    icon: Route,
  },
  {
    title: 'Anomaly & Pattern Detection',
    description: 'Highlight unusual network structures, repeated identifiers and suspicious patterns for investigator review.',
    icon: Radar,
  },
  {
    title: 'Evidence-Backed Reports',
    description: 'Generate explainable insights with supporting source records.',
    icon: FileSearch,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bgPrimary bg-mesh-dark text-textPrimary" id="home">
      <Navbar />

      <section className="relative overflow-hidden px-4 pb-20 pt-16">
        <div className="network-lines absolute inset-0 opacity-30" />
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-accentCyan/50 bg-accentCyan/10 px-3 py-1 text-xs text-accentCyan">
              Authorized Personnel Only
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              Connecting the Dots. Uncovering Hidden Networks.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-textSecondary">
              An AI-powered criminal network analysis platform that transforms fragmented investigative data into connected intelligence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login">
                <Button>Secure Login</Button>
              </Link>
              <a href="#features">
                <Button variant="secondary">Explore Features</Button>
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-borderColor bg-card/60 p-5 backdrop-blur-md">
            <div className="network-graph h-[340px] rounded-xl border border-borderColor/80 bg-slate-950/40" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-borderColor bg-card/80 p-6">
            <h2 className="text-2xl font-semibold">Problem Statement</h2>
            <p className="mt-3 text-textSecondary">
              Crime-related information is scattered across FIRs, reports, digital records, transactions and communication records. Manual investigation often misses indirect relationships and hidden links between entities.
            </p>
          </article>
          <article className="rounded-xl border border-borderColor bg-card/80 p-6">
            <h2 className="text-2xl font-semibold">Solution</h2>
            <p className="mt-3 text-textSecondary">
              NetraGraph is an intelligent knowledge-graph investigation platform that unifies evidence, reveals relationship structures and supports explainable investigation outcomes.
            </p>
          </article>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-semibold">Platform Features</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-xl border border-borderColor bg-card/90 p-5">
              <feature.icon size={22} className="text-accentCyan" />
              <h3 className="mt-3 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-textSecondary">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-semibold">How It Works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {['Upload Data', 'Extract Entities', 'Build & Analyze Graph', 'Visualize & Generate Reports'].map((step, index) => (
            <div key={step} className="rounded-xl border border-borderColor bg-card/90 p-5">
              <p className="text-xs text-accentCyan">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-lg font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="security" className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-2xl border border-borderColor bg-card/90 p-6">
          <h2 className="text-3xl font-semibold">Responsible AI & Security</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              'AI assists investigators; it never determines guilt.',
              'Human verification of AI-generated findings.',
              'Role-based access control.',
              'Sensitive information protection.',
              'Tamper-evident audit logging.',
              'Evidence traceability.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-lg border border-borderColor/70 bg-slate-900/40 p-3">
                <ShieldCheck className="mt-0.5 text-accentTeal" size={16} />
                <p className="text-sm text-textSecondary">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
