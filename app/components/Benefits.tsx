'use client'

const benefits = [
  {
    num: '01',
    icon: '💰',
    title: 'No Cloud Fees',
    description:
      'One-time hardware cost. No per-student fees, no surprise bills. Budget-friendly for public schools and NGOs.',
  },
  {
    num: '02',
    icon: '📡',
    title: 'Works Without Internet',
    description:
      'Students in remote or underserved areas get the same quality of learning as those in well-connected cities. Zero dependency on ISPs.',
  },
  {
    num: '03',
    icon: '🏫',
    title: 'Data Stays Local',
    description:
      "Student records, assessments, and progress reports never leave the school network. Complete ownership and sovereignty over your institution's data.",
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="relative py-28 px-[5%] bg-[#0B3C5D] overflow-hidden"
    >
      {/* Background gradient glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-teal-500/20 via-cyan-400/10 to-blue-600/20 blur-3xl opacity-50" />

      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-xs font-bold tracking-[0.14em] uppercase mb-4 text-teal-400">
            Why Schools Choose Us
          </div>

          <h2 className="font-extrabold text-white leading-tight mb-6 text-[clamp(2rem,3vw,3rem)]">
            Built for the <span className="text-teal-400">Real World</span>
          </h2>

          <p className="text-white/70 max-w-2xl mx-auto text-[1.05rem] leading-relaxed">
            Designed for schools where connectivity is unreliable, budgets are tight,
            and students can’t afford to be left behind.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {benefits.map((b) => (
            <div
              key={b.title}
              className="relative group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/0 to-teal-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-500" />

              {/* Watermark number */}
              <div className="absolute top-6 right-6 text-[4rem] font-extrabold text-white/5 select-none">
                {b.num}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 bg-teal-500/15 border border-teal-400/30">
                {b.icon}
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-xl mb-4">
                {b.title}
              </h3>

              {/* Description */}
              <p className="text-white/70 text-sm leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}