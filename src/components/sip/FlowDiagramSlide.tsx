export default function FlowDiagramSlide() {
  const actors = [
    { name: "Head Teacher", color: "bg-purple-600", short: "HT" },
    { name: "SCDE", color: "bg-blue-600", short: "SCDE" },
    { name: "CDE", color: "bg-green-600", short: "CDE" },
    { name: "Finance Unit", color: "bg-red-600", short: "FU" },
  ];

  const flow = [
    {
      from: 0,
      action: "Prepare & Submit SIP",
      arrow: true,
      bgColor: "bg-purple-50 border-purple-200",
    },
    {
      from: 1,
      action: "Review → Approve / Reject / Return",
      arrow: true,
      bgColor: "bg-blue-50 border-blue-200",
    },
    {
      from: 2,
      action: "Validate → Forward / Reject",
      arrow: true,
      bgColor: "bg-green-50 border-green-200",
    },
    {
      from: 3,
      action: "Authorize Fund Release",
      arrow: false,
      bgColor: "bg-red-50 border-red-200",
    },
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-red-600 font-semibold text-sm tracking-widest uppercase">Visual Overview</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Approval Chain at a Glance</h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            The SIP travels through a clear chain of custody before funds are released. Each level adds accountability.
          </p>
        </div>

        {/* Actor headers */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {actors.map((a) => (
            <div key={a.name} className="flex flex-col items-center gap-2">
              <div className={`w-12 h-12 rounded-full ${a.color} text-white flex items-center justify-center text-xs font-bold shadow-lg`}>
                {a.short}
              </div>
              <span className="text-xs text-gray-600 font-medium text-center">{a.name}</span>
            </div>
          ))}
        </div>

        {/* Flow lanes */}
        <div className="space-y-3">
          {flow.map((item, i) => (
            <div key={i} className={`rounded-xl border-2 p-4 ${item.bgColor} flex items-center gap-3`}>
              <div
                className={`w-8 h-8 rounded-full ${actors[item.from].color} text-white flex items-center justify-center text-xs font-bold flex-shrink-0 shadow`}
              >
                {actors[item.from].short}
              </div>
              <div className="flex-1 font-medium text-gray-700 text-sm">{item.action}</div>
              {item.arrow && (
                <div className="text-gray-400 text-lg flex-shrink-0">↓</div>
              )}
            </div>
          ))}
        </div>

        {/* After authorization */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: "🏦", label: "Fund Disbursement", desc: "Transferred to school bank account" },
            { icon: "🏗️", label: "Implementation", desc: "School executes approved activities" },
            { icon: "📊", label: "Reporting", desc: "Progress & financial reports submitted" },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="font-bold text-gray-800 text-sm mb-1">{item.label}</div>
              <div className="text-xs text-gray-500">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Rejection loop note */}
        <div className="mt-6 bg-amber-50 border-2 border-amber-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl flex-shrink-0">🔄</span>
            <div>
              <h4 className="font-bold text-amber-800 mb-1">Rejection &amp; Revision Loop</h4>
              <p className="text-sm text-amber-700">
                At any stage (SCDE or CDE), a SIP can be rejected or returned with documented reasons. The school revises and resubmits, restarting the approval process from the beginning. All rejection reasons are stored in the system audit trail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
