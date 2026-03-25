export default function FooterSlide() {
  const benefits = [
    { icon: "⏱️", title: "Faster Approvals", desc: "Automated routing eliminates manual handoffs, cutting processing time from weeks to days." },
    { icon: "🔍", title: "Full Transparency", desc: "Every action is logged with timestamps, making the entire approval chain visible and auditable." },
    { icon: "📱", title: "Accessible Anywhere", desc: "Web-based platform accessible from any device — schools, sub-county, county, and ministry offices." },
    { icon: "📊", title: "Data-Driven Decisions", desc: "Real-time dashboards and reports empower the Ministry to monitor fund utilization nationwide." },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-green-800 text-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-yellow-400 font-semibold text-sm tracking-widest uppercase">Summary</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Why This System Matters</h2>
          <p className="text-blue-100 mt-3 max-w-2xl mx-auto">
            The Digital SIP System transforms how Kenya manages school improvement funding — from an opaque paper process to a transparent, accountable digital workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-white text-base mb-1">{item.title}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance note */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 mb-10 text-center">
          <h3 className="font-bold text-yellow-300 mb-2 text-lg">Compliance Framework</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-100">
            {[
              "Ministry of Education Policies",
              "Public Finance Management Act",
              "Financial Regulations",
              "Audit & Accountability Standards",
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center border-t border-white/20 pt-8">
          <p className="text-blue-200 text-sm">
            Ministry of Education, Kenya &nbsp;|&nbsp; KPEEL Project Implementation Unit
          </p>
          <p className="text-blue-300/60 text-xs mt-2">
            Digital SIP System — Effective upon official approval and deployment
          </p>
        </div>
      </div>
    </section>
  );
}
