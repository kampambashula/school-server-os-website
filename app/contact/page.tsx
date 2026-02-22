'use client'

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-24 px-[5%]">
      <div className="max-w-[900px] mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-xs font-bold tracking-[0.14em] uppercase mb-4 text-teal-600">
            Get in Touch
          </div>

          <h1 className="text-[clamp(2.2rem,3vw,3rem)] font-extrabold text-slate-900 mb-6">
            Bring <span className="text-teal-600">Offline Learning</span> to Your School
          </h1>

          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Interested in deploying School Server OS in your institution?
            Request a pilot or speak with our team to explore implementation options.
          </p>
        </div>

        {/* Contact Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-10">

          <form className="grid gap-6">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Headteacher John Banda"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
              />
            </div>

            {/* School / Organization */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                School / Organization
              </label>
              <input
                type="text"
                placeholder="e.g. Choma Secondary School"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell us about your school, number of students, connectivity challenges..."
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-lg transition-all hover:-translate-y-1 shadow-md"
            >
              Request Pilot Deployment
            </button>

          </form>
        </div>

        {/* Secondary Info */}
        <div className="text-center mt-12 text-slate-500 text-sm">
          Alternatively, email us directly at{" "}
          <span className="text-teal-600 font-medium">
            partnerships@schoolserveros.org / kampambashula@gmail.com 
          </span>
        </div>

      </div>
    </section>
  );
}