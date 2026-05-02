export default function Home() {
  const faqs = [
    {
      q: "Which sleep trackers are supported?",
      a: "DevSleep integrates with Fitbit and Apple Health. More integrations are on the roadmap."
    },
    {
      q: "How does it connect to my Git repos?",
      a: "Connect via GitHub or GitLab OAuth. We read commit metadata only — no source code is ever stored."
    },
    {
      q: "Can engineering managers use this for their team?",
      a: "Yes. The team dashboard aggregates anonymized sleep and productivity trends across your engineering org."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Health-Tracking for Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Better Sleep,{" "}
          <span className="text-[#58a6ff]">Better Code</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          DevSleep correlates your nightly sleep data with Git commits, bug rates, and productivity scores — so you can see exactly how rest impacts your engineering output.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Tracking — $9/mo
        </a>
        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            ["Sleep Score", "Nightly quality rating"],
            ["Commit Correlation", "Sleep vs. output analysis"],
            ["Bug Rate Trends", "Errors tied to rest patterns"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-[#58a6ff] font-semibold mb-1">{title}</p>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$9</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Fitbit & Apple Health sync",
              "GitHub & GitLab integration",
              "Sleep ↔ commit correlation charts",
              "Bug rate & productivity dashboard",
              "Weekly actionable insights email",
              "Team aggregated view"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#484f58]">
        © {new Date().getFullYear()} DevSleep. All rights reserved.
      </footer>
    </main>
  );
}
