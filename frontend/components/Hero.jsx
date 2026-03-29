'use client';

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Enhanced background with smooth gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
      
      <div className="relative isolate px-6 pt-16 pb-12 lg:px-8 sm:pt-20 lg:pt-24">
        {/* Top-left accent blob - Gold accent */}
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-20 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 sm:-left-32"
        >
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#BF9A56] via-[#BF925A] to-[#D4AF6F] opacity-20 sm:w-[72.1875rem]" />
        </div>

        {/* Top-right accent blob - Gold/Dark accent */}
        <div
          aria-hidden="true"
          className="absolute top-1/4 -right-32 -z-10 transform-gpu overflow-hidden blur-3xl sm:top-1/3"
        >
          <div className="relative right-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] translate-x-1/2 rotate-[-30deg] bg-gradient-to-r from-[#BF925A] via-[#BF9A56] to-[#061426] opacity-15 sm:w-[72.1875rem]" />
        </div>

        <div className="mx-auto max-w-4xl py-12 sm:py-16 lg:py-20 text-center">
          {/* Subtitle */}
          <div className="mb-6 flex justify-center">
            <div className="relative rounded-full px-4 py-1.5 text-sm font-medium leading-6 text-gold-main border border-gold-main/40 bg-gold-main/10 hover:bg-gold-main/15 transition-colors">
              Executive leadership & board advisory
            </div>
          </div>

          {/* Main heading with gradient */}
          <h1 className="text-6xl font-bold tracking-tight text-text-light sm:text-7xl lg:text-8xl">
            <span className="block">Elevate how leaders</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-gold-main via-gold-dark to-gold-main">
              think, decide, and deliver
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-lg leading-8 text-text-light/80 sm:text-xl">
            Confidential coaching, board facilitation, and enterprise leadership programs engineered for CEOs, founders, and executive teams who need measurable outcomes.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/briefing"
              className="rounded-lg bg-gold-main px-8 py-3.5 text-base font-semibold text-primary-darker shadow-lg hover:shadow-xl hover:scale-105 hover:bg-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main transition-all duration-200"
            >
              Book a confidential call →
            </Link>
            <a href="/programs" className="text-base font-semibold text-gold-main hover:text-gold-dark hover:underline underline-offset-4 transition-colors">
              View programs
            </a>
          </div>
        </div>

        {/* Bottom accent blob - Gold accent */}
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -right-20 -z-10 transform-gpu overflow-hidden blur-3xl sm:-bottom-80"
        >
          <div className="relative right-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] translate-x-1/2 rotate-[30deg] bg-gradient-to-br from-[#BF9A56] via-[#BF925A] to-[#061426] opacity-15 sm:w-[72.1875rem]" />
        </div>
      </div>
    </section>
  );
}
