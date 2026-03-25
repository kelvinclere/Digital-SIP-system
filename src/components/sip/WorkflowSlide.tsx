"use client";

import { useState } from "react";

const steps = [
  {
    id: 1,
    phase: "SIP Preparation & Submission",
    actor: "Head Teacher",
    actorColor: "bg-purple-600",
    borderColor: "border-purple-400",
    bgColor: "bg-purple-50",
    icon: "📝",
    actions: [
      "Log into the Digital SIP System",
      "Complete SIP template (school profile, priorities, activities, budget, outcomes)",
      "Upload supporting documents including BOM approval",
      "Submit SIP through the system",
    ],
    systemActions: [
      "Generates unique SIP reference number",
      "Records submission date and time",
      "Forwards SIP to SCDE",
      "Sends notification to SCDE",
    ],
  },
  {
    id: 2,
    phase: "Review & Approval by SCDE",
    actor: "Sub-County Director",
    actorColor: "bg-blue-600",
    borderColor: "border-blue-400",
    bgColor: "bg-blue-50",
    icon: "🔎",
    actions: [
      "Receives system notification of submitted SIP",
      "Reviews completeness, policy compliance, budget accuracy",
      "Assesses relevance of activities",
      "Approves, rejects, or returns for revision",
    ],
    systemActions: [
      "Records SCDE decision with timestamp",
      "If approved: forwards SIP to CDE",
      "If rejected/returned: notifies school with reasons",
    ],
  },
  {
    id: 3,
    phase: "Validation by County Director",
    actor: "County Director (CDE)",
    actorColor: "bg-green-600",
    borderColor: "border-green-400",
    bgColor: "bg-green-50",
    icon: "✅",
    actions: [
      "Receives notification of SCDE-approved SIP",
      "Reviews compliance with Ministry guidelines",
      "Confirms proper approval process followed",
      "Validates or rejects the SIP",
    ],
    systemActions: [
      "Records CDE validation with timestamp",
      "If validated: forwards SIP to Ministry Finance Unit",
      "If rejected: returns with documented reasons",
    ],
  },
  {
    id: 4,
    phase: "Authorization & Fund Release",
    actor: "Ministry Finance Unit / KPEEL",
    actorColor: "bg-red-600",
    borderColor: "border-red-400",
    bgColor: "bg-red-50",
    icon: "💳",
    actions: [
      "Receives validated SIP",
      "Reviews SIP and confirms fund allocation",
      "Authorizes fund release",
    ],
    systemActions: [
      "Records authorization with timestamp",
      "Updates SIP status to 'Authorized'",
      "Notifies all stakeholders",
      "Triggers fund disbursement process",
    ],
  },
  {
    id: 5,
    phase: "Fund Disbursement",
    actor: "Finance Unit / Bank",
    actorColor: "bg-orange-600",
    borderColor: "border-orange-400",
    bgColor: "bg-orange-50",
    icon: "🏦",
    actions: [
      "Funds disbursed to school bank account",
      "System records disbursement details",
      "School notified of fund availability",
    ],
    systemActions: [
      "Updates SIP status to 'Funds Disbursed'",
      "Records disbursement date and amount",
      "Sends notification to school",
    ],
  },
  {
    id: 6,
    phase: "Implementation & Reporting",
    actor: "Head Teacher / School",
    actorColor: "bg-teal-600",
    borderColor: "border-teal-400",
    bgColor: "bg-teal-50",
    icon: "📈",
    actions: [
      "Implements SIP activities as approved",
      "Submits periodic progress reports",
      "Submits financial reports",
      "Uploads supporting documentation",
    ],
    systemActions: [
      "Tracks implementation status",
      "Updates SIP status to 'Implementation Ongoing' then 'Completed'",
      "Generates monitoring reports for MoE",
    ],
  },
];

export default function WorkflowSlide() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm tracking-widest uppercase">Step-by-Step</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">The Digital SIP Workflow</h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Click on any step to explore the detailed actions and system responses at each stage of the process.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-purple-400 via-green-400 to-teal-400 hidden md:block" />

          <div className="space-y-4">
            {steps.map((step) => {
              const isOpen = activeStep === step.id;
              return (
                <div key={step.id} className="relative pl-0 md:pl-20">
                  {/* Step number bubble */}
                  <div
                    className={`absolute left-0 top-4 w-16 h-16 rounded-full ${step.actorColor} text-white hidden md:flex items-center justify-center text-xl font-bold shadow-lg z-10`}
                  >
                    {step.icon}
                  </div>

                  <button
                    onClick={() => setActiveStep(isOpen ? null : step.id)}
                    className={`w-full text-left rounded-2xl border-2 p-5 transition-all duration-300 ${step.bgColor} ${step.borderColor} hover:shadow-md`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl md:hidden">{step.icon}</span>
                        <div>
                          <div className={`text-xs font-bold uppercase tracking-wide mb-0.5`} style={{ color: step.actorColor.replace("bg-", "") }}>
                            Step {step.id}
                          </div>
                          <h3 className="font-bold text-gray-800 text-base md:text-lg">{step.phase}</h3>
                          <div className="text-sm text-gray-500 mt-0.5">Actor: <span className="font-medium text-gray-700">{step.actor}</span></div>
                        </div>
                      </div>
                      <span className={`text-2xl transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                    </div>

                    {isOpen && (
                      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                        <div>
                          <h4 className="font-bold text-gray-700 text-sm mb-2 uppercase tracking-wide">User Actions</h4>
                          <ul className="space-y-2">
                            {step.actions.map((a, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="mt-1 text-green-500 flex-shrink-0">✓</span>
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-700 text-sm mb-2 uppercase tracking-wide">System Responses</h4>
                          <ul className="space-y-2">
                            {step.systemActions.map((a, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="mt-1 text-blue-500 flex-shrink-0">⚡</span>
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
