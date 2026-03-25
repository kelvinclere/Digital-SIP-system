export default function PurposeSlide() {
  const purposes = [
    {
      icon: "📋",
      title: "Standardized Workflow",
      description: "Establish a clear, uniform digital process for SIP submission and approval across all schools.",
    },
    {
      icon: "🔐",
      title: "Proper Authorization",
      description: "Ensure every fund utilization is formally authorized before any disbursement takes place.",
    },
    {
      icon: "🔍",
      title: "Accountability & Transparency",
      description: "Strengthen accountability and transparency in the use of public education resources.",
    },
    {
      icon: "⚡",
      title: "Reduce Processing Time",
      description: "Improve efficiency and significantly cut approval processing time through digital automation.",
    },
    {
      icon: "📊",
      title: "Real-time Visibility",
      description: "Provide live monitoring of SIP approvals, fund disbursement, and implementation progress.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm tracking-widest uppercase">Why This System?</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Purpose of the Digital SIP System</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            The system addresses critical gaps in the traditional paper-based SIP approval process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {purposes.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
          {/* Scope card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-sm text-white hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="text-3xl mb-4">🏫</div>
            <h3 className="font-bold text-lg mb-2">Scope</h3>
            <ul className="text-blue-100 text-sm space-y-1">
              <li>• All public primary schools</li>
              <li>• Junior schools</li>
              <li>• Secondary schools</li>
              <li>• Sub-County &amp; County Directors</li>
              <li>• MoE HQ &amp; KPEEL PIU</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
