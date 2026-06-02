import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0e1a] text-white">

      {/* Navbar */}
      <nav className="border-b border-[#1e2d40] px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">⚡ Nexus<span className="text-[#0ea5e9]">BI</span></span>
          <span className="text-xs bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] text-white px-2 py-0.5 rounded-full font-semibold">ENTERPRISE</span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth" className="text-sm text-[#94a3b8] hover:text-white transition-colors">
            Sign in
          </Link>
          <Link href="/auth" className="text-sm bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-4 py-2 rounded-lg transition-colors font-medium">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#0d1117] border border-[#1e2d40] rounded-full px-4 py-2 text-sm text-[#0ea5e9] mb-8">
          <span className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></span>
          Powered by Claude AI + LangGraph Multi-Agent System
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Ask your data
          <span className="block bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
            anything.
          </span>
        </h1>

        <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
          NexusBI turns plain English questions into instant business insights.
          No SQL. No dashboards to build. Just ask.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/auth" className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105">
            Start for free →
          </Link>
          <Link href="/dashboard" className="border border-[#1e2d40] hover:border-[#0ea5e9] text-[#94a3b8] hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all">
            View demo
          </Link>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#1e2d40] py-8">
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "<2s", label: "Query response time" },
            { value: "4", label: "AI agents working together" },
            { value: "100%", label: "Natural language" },
            { value: "Live", label: "Real-time data stream" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-[#0ea5e9] mb-1">{s.value}</div>
              <div className="text-sm text-[#64748b]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Everything your team needs</h2>
        <p className="text-[#94a3b8] text-center mb-14">Built for business users. Powered by enterprise AI.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🤖",
              title: "Multi-Agent AI",
              desc: "LangGraph pipeline with SQL Agent, Executor, Repair Agent and Answer Agent — self-corrects errors automatically."
            },
            {
              icon: "⚡",
              title: "Real-time Data",
              desc: "Live streaming data pipeline. Every query hits the freshest data — no stale reports, no manual refreshes."
            },
            {
              icon: "📊",
              title: "Auto Visualizations",
              desc: "Bar charts, line graphs, pie charts — automatically generated based on your data and question type."
            },
            {
              icon: "🔍",
              title: "Full Observability",
              desc: "LangSmith monitoring tracks every AI call — latency, token usage, cost and trace logs in real time."
            },
            {
              icon: "🔌",
              title: "REST API",
              desc: "FastAPI backend exposes /ask, /health and /stats endpoints — plug NexusBI into any existing workflow."
            },
            {
              icon: "📁",
              title: "Bring Your Data",
              desc: "Upload any CSV and NexusBI automatically learns your schema and starts answering questions instantly."
            },
          ].map((f) => (
            <div key={f.title} className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl p-6 hover:border-[#0ea5e9] transition-colors group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-[#0ea5e9] transition-colors">{f.title}</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-[#1e2d40] py-20">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">How it works</h2>
          <p className="text-[#94a3b8] mb-14">Four steps from question to insight</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "You ask", desc: "Type any business question in plain English" },
              { step: "02", title: "AI generates SQL", desc: "Claude API writes the perfect database query" },
              { step: "03", title: "Data retrieved", desc: "Live database executes and returns results" },
              { step: "04", title: "Insight delivered", desc: "AI explains the data with charts and context" },
            ].map((s, i) => (
              <div key={s.step} className="relative">
                <div className="text-4xl font-bold text-[#1e2d40] mb-3">{s.step}</div>
                <div className="text-sm font-semibold text-[#0ea5e9] mb-2">{s.title}</div>
                <div className="text-xs text-[#64748b] leading-relaxed">{s.desc}</div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-5 -right-3 text-[#1e2d40] text-xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1e2d40] py-20">
        <div className="max-w-2xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to talk to your data?</h2>
          <p className="text-[#94a3b8] mb-8">Join analysts who've replaced dashboards with conversation.</p>
          <Link href="/auth" className="inline-block bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] text-white px-10 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity">
            Get started free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2d40] py-8 text-center text-sm text-[#475569]">
        <span>⚡ NexusBI — Real-time AI Business Intelligence</span>
        <span className="mx-3">·</span>
        <span>Powered by Claude + LangGraph + FastAPI</span>
      </footer>

    </main>
  );
}