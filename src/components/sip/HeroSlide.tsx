"use client";

export default function HeroSlide() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white relative overflow-hidden px-6">
      {/* Background decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full translate-x-1/4 translate-y-1/4" />

      <div className="relative z-10 text-center max-w-4xl mx-auto animate-fade-in-up">
        {/* Ministry badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 rounded-full px-5 py-2 mb-8 text-sm font-medium tracking-wide backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
          Ministry of Education – Kenya
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Digital Workflow for
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300">
            School Improvement Plan
          </span>
          Approval &amp; Fund Utilization
        </h1>

        <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
          A standardized digital platform to streamline SIP submission, multi-level approval, fund authorization, and real-time monitoring across all public schools.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
          {["Transparency", "Accountability", "Efficiency", "Real-time Monitoring"].map((tag) => (
            <span
              key={tag}
              className="bg-white/20 border border-white/30 rounded-full px-4 py-2 backdrop-blur-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="mt-16 flex flex-col items-center gap-2 text-blue-200 text-xs">
          <span>Scroll to explore</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-blue-200 to-transparent" />
        </div>
      </div>
    </section>
  );
}
