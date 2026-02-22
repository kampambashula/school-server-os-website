'use client'

import Image from "next/image";

const specs = [
  { label: 'Power Consumption', value: '≤ 15 Watts' },
  { label: 'Storage',           value: '256 GB – 1 TB' },
  { label: 'Concurrent Users',  value: 'Up to 300' },
  { label: 'Internet Required', value: 'None' },
];

function BigDeviceMockup() {
  return (
    <div className="hidden lg:flex justify-center items-center">
      <div className="animate-float relative">

        {/* Soft glow behind device */}
        <div className="absolute -inset-10 bg-gradient-to-br from-teal/20 to-blue-900/20 blur-3xl rounded-full opacity-60" />

        {/* Device Image */}
        <Image
          src="/device-mockup.png"   // place inside /public
          alt="School Server OS Device"
          width={380}
          height={420}
          priority
          className="relative z-10 rounded-2xl shadow-[0_40px_80px_rgba(11,60,93,0.35)]"
        />
      </div>
    </div>
  );
}

export default function DeviceMockup() {
  return (
    <section
      id="device"
      className="relative py-24 px-[5%] bg-white overflow-hidden border-t-4"
      style={{
        borderImage: 'linear-gradient(90deg, #0B3C5D, #1CA7A6, #0B3C5D) 1',
      }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Device Image */}
        <BigDeviceMockup />

        {/* Text Content */}
        <div className="fade-up">

          <div className="text-teal-600 text-xs font-bold tracking-[0.12em] uppercase mb-3">
            The Device
          </div>

          <h2 className="font-extrabold text-slate-900 leading-tight mb-4 text-[clamp(1.8rem,3vw,2.6rem)]">
            A Complete School Server
            <br />
            in a <span className="text-teal-600">Compact Form</span>
          </h2>

          <p className="text-slate-600 leading-relaxed mb-8 text-[1.02rem]">
            The School Server OS runs on a compact mini-PC that fits in a drawer.
            Connect it to your school’s Wi-Fi and every student gains access to a
            rich offline learning platform — instantly. Pre-configured,
            curriculum-loaded, and ready out of the box.
          </p>

          {/* Spec Grid */}
          <div className="grid grid-cols-2 gap-4">
            {specs.map(({ label, value }) => (
              <div
                key={label}
                className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:shadow-md transition"
              >
                <div className="text-slate-500 text-xs font-medium mb-1">
                  {label}
                </div>
                <div className="font-bold text-slate-900 text-base">
                  {value}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}