export default function RolesSlide() {
  const roles = [
    {
      role: "Head Teacher / Principal",
      color: "bg-purple-100 border-purple-300 text-purple-800",
      badgeColor: "bg-purple-600",
      icon: "🎓",
      responsibilities: [
        "Prepare SIP in the digital system",
        "Ensure accuracy & completeness",
        "Upload supporting documents",
        "Submit SIP for approval",
        "Implement approved activities",
        "Submit progress & financial reports",
      ],
    },
    {
      role: "Board of Management (BOM)",
      color: "bg-yellow-100 border-yellow-300 text-yellow-800",
      badgeColor: "bg-yellow-600",
      icon: "🏛️",
      responsibilities: [
        "Review SIP prepared by school",
        "Align activities with school priorities",
        "Approve or reject SIP",
        "Provide supporting approval documentation",
      ],
    },
    {
      role: "Sub-County Director (SCDE)",
      color: "bg-blue-100 border-blue-300 text-blue-800",
      badgeColor: "bg-blue-600",
      icon: "📍",
      responsibilities: [
        "Review submitted SIPs",
        "Verify policy compliance",
        "Assess activities & budgets",
        "Approve, reject, or return for revision",
        "Forward approved SIPs to CDE",
      ],
    },
    {
      role: "County Director (CDE)",
      color: "bg-green-100 border-green-300 text-green-800",
      badgeColor: "bg-green-600",
      icon: "🗺️",
      responsibilities: [
        "Review SCDE-approved SIPs",
        "Validate approval process",
        "Confirm national & county priorities",
        "Validate or reject SIPs",
        "Forward to Ministry Finance Unit",
      ],
    },
    {
      role: "Ministry Finance Unit / KPEEL",
      color: "bg-red-100 border-red-300 text-red-800",
      badgeColor: "bg-red-600",
      icon: "💰",
      responsibilities: [
        "Review validated SIPs",
        "Confirm fund availability",
        "Authorize fund release",
        "Ensure disbursement to school accounts",
      ],
    },
    {
      role: "System Administrator",
      color: "bg-gray-100 border-gray-300 text-gray-800",
      badgeColor: "bg-gray-600",
      icon: "⚙️",
      responsibilities: [
        "Manage user access & roles",
        "Maintain system functionality",
        "Ensure data integrity & security",
        "Provide technical support",
      ],
    },
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-green-600 font-semibold text-sm tracking-widest uppercase">Stakeholders</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Roles &amp; Responsibilities</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Six key actors collaborate within the digital system to ensure efficient SIP processing and fund utilization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((item) => (
            <div
              key={item.role}
              className={`rounded-2xl border-2 p-6 ${item.color} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="font-bold text-base leading-tight">{item.role}</h3>
              </div>
              <ul className="space-y-2">
                {item.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm opacity-80">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0" />
                    {r}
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
