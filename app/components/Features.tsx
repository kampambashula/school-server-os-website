const features = [
  {
    icon: '📚',
    title: 'Offline LMS',
    description:
      'Full Learning Management System pre-installed. Teachers create courses, assignments and quizzes. Students submit work — all without internet.',
    tag: 'LMS · Offline',
    delay: 'fade-delay-1',
  },
  {
    icon: '🌐',
    title: 'Digital Library',
    description:
      'Resources cached locally. Students browse and learn just like they would online.',
    tag: '500+ Resources',
    delay: 'fade-delay-2',
  },
  {
    icon: '⚡',
    title: 'Low Power Design',
    description:
      'Engineered to run on 15 watts or less — compatible with solar panels and generator power. No data center needed, ever.',
    tag: 'Solar Compatible',
    delay: 'fade-delay-3',
  },
  {
    icon: '🎓',
    title: 'Curriculum-Aligned Content',
    description:
      'Locally relevant curricula pre-loaded and organized by grade and subject. Matches national education standards out of the box.',
    tag: 'National Standards',
    delay: 'fade-delay-1',
  },
  {
    icon: '🔒',
    title: 'Student Data Privacy',
    description:
      "All student data stays on the device. No third-party cloud storage. Full GDPR-style compliance by design, not by policy.",
    tag: 'Zero Cloud',
    delay: 'fade-delay-2',
  },
  {
    icon: '🛠️',
    title: 'Easy Administration',
    description:
      'A simple web-based admin panel lets any teacher manage users, update content, and monitor usage — no IT degree required.',
    tag: 'Web Dashboard',
    delay: 'fade-delay-3',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-[5%] bg-slate-soft">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <div className="text-teal text-xs font-bold tracking-[0.12em] uppercase mb-3">
            What&rsquo;s Included
          </div>
          <h2
            className="font-sora font-extrabold text-blue-deep leading-[1.15] mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
          >
            Everything a School{' '}
            <span className="text-teal">Needs</span>
          </h2>
          <p className="text-ink-mid leading-relaxed max-w-xl mx-auto">
            Pre-loaded, pre-configured, and ready the moment you plug it in.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className={`feature-bar relative bg-white rounded-[18px] p-8 cursor-default
                          border border-slate-mid transition-all duration-300
                          hover:-translate-y-1.5 hover:shadow-card hover:border-teal/30
                          fade-up ${f.delay}`}
            >
              {/* Icon */}
              <div
                className="w-[54px] h-[54px] rounded-[14px] flex items-center justify-center
                           text-[1.5rem] mb-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(28,167,166,0.1), rgba(11,60,93,0.06))',
                  border: '1px solid rgba(28,167,166,0.15)',
                }}
              >
                {f.icon}
              </div>

              <h3 className="font-sora font-bold text-blue-deep mb-2.5">{f.title}</h3>
              <p className="text-ink-mid text-sm leading-relaxed">{f.description}</p>

              {/* Tag */}
              <span
                className="inline-block mt-4 px-2.5 py-1 rounded-md text-teal font-bold tracking-wide"
                style={{ background: 'rgba(28,167,166,0.08)', fontSize: '0.72rem' }}
              >
                {f.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}