export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center pt-24 pb-16">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Zoom Fatigue Killer
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Forces Breaks Between<br />
          <span className="text-[#58a6ff]">Back-to-Back Video Calls</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Break Enforcer connects to Google Calendar &amp; Outlook, detects back-to-back meetings, and automatically blocks 5–10 minute buffer slots — so you can breathe between calls.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-150 shadow-lg"
        >
          Start for $8/mo — Get Your Breaks Back
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. Works with Google Calendar &amp; Outlook.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">5–10 min</div>
            <div className="text-[#8b949e] text-sm mt-1">Auto buffer blocks</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">Real-time</div>
            <div className="text-[#8b949e] text-sm mt-1">Calendar sync via webhooks</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">2 calendars</div>
            <div className="text-[#8b949e] text-sm mt-1">Google &amp; Outlook</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full py-12" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-xl">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$8<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to protect your focus time</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Google Calendar + Outlook integration",
              "Auto buffer block creation",
              "Real-time webhook monitoring",
              "Email &amp; browser break reminders",
              "Customizable buffer duration",
              "Cancel anytime"
            ].map((f, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-150 text-center"
          >
            Get Started — $8/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full py-12 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which calendars are supported?",
              a: "Break Enforcer integrates with Google Calendar and Microsoft Outlook (Office 365). More integrations are on the roadmap."
            },
            {
              q: "How does it detect video calls?",
              a: "It scans your calendar events for video conferencing links (Zoom, Google Meet, Teams) and meeting titles. When two are back-to-back, it automatically inserts a buffer block."
            },
            {
              q: "Will it modify my existing meetings?",
              a: "No. Break Enforcer only creates new buffer blocks in your calendar — it never edits or deletes your existing events."
            }
          ].map((item, i) => (
            <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-[#8b949e] text-xs pb-8 text-center">
        &copy; {new Date().getFullYear()} Break Enforcer. All rights reserved.
      </footer>
    </main>
  );
}
