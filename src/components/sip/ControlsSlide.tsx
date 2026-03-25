export default function ControlsSlide() {
  const controls = [
    {
      title: "Role-Based Access Control",
      icon: "🔑",
      color: "from-blue-500 to-blue-700",
      points: [
        "Each user type has defined permissions",
        "Secure login authentication",
        "Role-specific dashboards and views",
        "User authorization levels enforced",
      ],
    },
    {
      title: "Complete Audit Trail",
      icon: "📋",
      color: "from-purple-500 to-purple-700",
      points: [
        "All submissions recorded",
        "Every approval and validation logged",
        "Full user action history",
        "Timestamps on all events",
      ],
    },
    {
      title: "Automated Notifications",
      icon: "🔔",
      color: "from-orange-500 to-orange-700",
      points: [
        "Schools notified of status changes",
        "SCDE alerted on new submissions",
        "CDE notified of SCDE approvals",
        "Finance Unit alerted for authorization",
      ],
    },
    {
      title: "Exception Handling",
      icon: "⚠️",
      color: "from-red-500 to-red-700",
      points: [
        "Rejection reasons documented in system",
        "School can revise and resubmit",
        "Approval process restarts on resubmission",
        "All exceptions logged in audit trail",
      ],
    },
    {
      title: "Monitoring & Oversight",
      icon: "📊",
      color: "from-green-500 to-green-700",
      points: [
        "SIP submission rate tracking",
        "Approval timeline monitoring",
        "Fund utilization dashboards",
        "Implementation progress reports",
      ],
    },
    {
      title: "Data Security & Integrity",
      icon: "🛡️",
      color: "from-teal-500 to-teal-700",
      points: [
        "Encrypted data storage",
        "System administrator oversight",
        "Regular integrity checks",
        "Compliance with PFM Act",
      ],
    },
  ];

  return (
    <section className="py-24 bg-gray-900 px-6 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-yellow-400 font-semibold text-sm tracking-widest uppercase">Safeguards</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">System Controls &amp; Safeguards</h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            Built-in controls ensure the integrity of the process, protect public funds, and maintain accountability at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {controls.map((item) => (
            <div
              key={item.title}
              className="bg-gray-800 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`bg-gradient-to-r ${item.color} px-6 py-4 flex items-center gap-3`}>
                <span className="text-2xl">{item.icon}</span>
                <h3 className="font-bold text-white text-base">{item.title}</h3>
              </div>
              <ul className="px-6 py-5 space-y-2">
                {item.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="mt-1 text-green-400 flex-shrink-0">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
