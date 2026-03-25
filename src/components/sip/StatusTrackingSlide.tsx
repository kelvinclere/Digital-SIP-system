"use client";

import { useState } from "react";

const statuses = [
  {
    label: "Draft",
    description: "Head Teacher is preparing the SIP. Not yet submitted.",
    color: "bg-gray-200 text-gray-700 border-gray-300",
    dotColor: "bg-gray-400",
    activeColor: "bg-gray-100 border-gray-400",
  },
  {
    label: "Submitted",
    description: "SIP has been submitted by the school and is awaiting SCDE review.",
    color: "bg-yellow-100 text-yellow-800 border-yellow-300",
    dotColor: "bg-yellow-400",
    activeColor: "bg-yellow-50 border-yellow-400",
  },
  {
    label: "SCDE Approved",
    description: "Sub-County Director has reviewed and approved the SIP. Forwarded to CDE.",
    color: "bg-blue-100 text-blue-800 border-blue-300",
    dotColor: "bg-blue-500",
    activeColor: "bg-blue-50 border-blue-400",
  },
  {
    label: "CDE Validated",
    description: "County Director has validated the approval. Forwarded to Ministry Finance Unit.",
    color: "bg-green-100 text-green-800 border-green-300",
    dotColor: "bg-green-500",
    activeColor: "bg-green-50 border-green-400",
  },
  {
    label: "Authorized",
    description: "Ministry Finance Unit has authorized fund release.",
    color: "bg-purple-100 text-purple-800 border-purple-300",
    dotColor: "bg-purple-500",
    activeColor: "bg-purple-50 border-purple-400",
  },
  {
    label: "Funds Disbursed",
    description: "Funds have been transferred to the school's bank account.",
    color: "bg-orange-100 text-orange-800 border-orange-300",
    dotColor: "bg-orange-500",
    activeColor: "bg-orange-50 border-orange-400",
  },
  {
    label: "Implementation Ongoing",
    description: "School is implementing approved activities and submitting periodic reports.",
    color: "bg-teal-100 text-teal-800 border-teal-300",
    dotColor: "bg-teal-500",
    activeColor: "bg-teal-50 border-teal-400",
  },
  {
    label: "Completed",
    description: "All activities are completed. Final reports submitted. SIP cycle closed.",
    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
    dotColor: "bg-emerald-600",
    activeColor: "bg-emerald-50 border-emerald-500",
  },
];

export default function StatusTrackingSlide() {
  const [activeStatus, setActiveStatus] = useState(0);

  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-purple-600 font-semibold text-sm tracking-widest uppercase">Transparency</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">SIP Status Tracking</h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Every SIP moves through clearly defined status stages, giving all stakeholders real-time visibility into the approval pipeline.
          </p>
        </div>

        {/* Visual pipeline */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {statuses.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveStatus(i)}
              className={`flex items-center gap-2 px-3 py-2 rounded-full border-2 text-xs font-semibold transition-all duration-200 ${
                activeStatus === i ? `${s.activeColor} shadow-md scale-105` : `bg-white border-gray-200 text-gray-500 hover:border-gray-300`
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${activeStatus >= i ? s.dotColor : "bg-gray-200"}`} />
              {s.label}
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="relative h-3 bg-gray-100 rounded-full mb-10 overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-600 transition-all duration-500"
            style={{ width: `${((activeStatus + 1) / statuses.length) * 100}%` }}
          />
        </div>

        {/* Detail card */}
        <div className={`rounded-2xl border-2 p-8 ${statuses[activeStatus].activeColor} transition-all duration-300`}>
          <div className="flex items-start gap-5">
            <div className={`w-14 h-14 rounded-full ${statuses[activeStatus].dotColor} flex items-center justify-center text-white text-xl font-bold flex-shrink-0 shadow-lg`}>
              {activeStatus + 1}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{statuses[activeStatus].label}</h3>
              <p className="text-gray-600 text-base leading-relaxed">{statuses[activeStatus].description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <span>Progress:</span>
                <span className="font-semibold text-gray-700">
                  Stage {activeStatus + 1} of {statuses.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => setActiveStatus((p) => Math.max(0, p - 1))}
            disabled={activeStatus === 0}
            className="px-5 py-2 rounded-xl bg-gray-100 text-gray-600 font-medium text-sm disabled:opacity-30 hover:bg-gray-200 transition-colors"
          >
            ← Previous
          </button>
          <button
            onClick={() => setActiveStatus((p) => Math.min(statuses.length - 1, p + 1))}
            disabled={activeStatus === statuses.length - 1}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white font-medium text-sm disabled:opacity-30 hover:bg-blue-700 transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
