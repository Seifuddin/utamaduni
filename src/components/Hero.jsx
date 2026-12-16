
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Users,
  ShieldCheck,
  Globe2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden min-h-[620px] md:min-h-[660px] lg:min-h-[690px] flex items-center bg-[#142B38]">

      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/how_it_went_down/_DSC7719.jpg"
          alt="Community outreach and charitable work"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Image overlays */}
      <div className="absolute inset-0 -z-10 bg-[#102733]/75" />
      <div className="absolute inset-0 -z-10 bg-black/20" />

      {/* Main content */}
      <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 md:py-24">

        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-6">
            <span className="w-8 h-px bg-[#E7B86B]" />

            <span className="text-[#F0C987] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
              Compassion in Action
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-white leading-[1.08] tracking-tight">
            Building Hope.
            <span className="block text-[#F0C987]">
              Changing Lives.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/85 leading-relaxed">
            We are committed to transforming lives through children&apos;s
            welfare, community outreach, cultural preservation, and
            sustainable support for vulnerable families.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-col sm:flex-row gap-3">

            <Link
              href="/programs"
              className="group inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#E7B86B] hover:bg-[#F0C987] text-[#172B35] text-sm font-bold rounded-md transition-colors duration-300"
            >
              Explore Our Work

              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 border border-white/50 hover:border-white bg-white/10 hover:bg-white/15 text-white text-sm font-semibold rounded-md backdrop-blur-sm transition-all duration-300"
            >
              <Heart className="w-4 h-4" />
              Donate Now
            </Link>

          </div>

          {/* Impact statement */}
          <div className="mt-12 pt-6 border-t border-white/20 max-w-2xl">

            <div className="grid grid-cols-3 gap-4">

              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#F0C987] shrink-0 mt-0.5" />

                <div>
                  <p className="text-white text-xs sm:text-sm font-semibold">
                    Community
                  </p>
                  <p className="text-white/55 text-[10px] sm:text-xs mt-1">
                    Driven
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#F0C987] shrink-0 mt-0.5" />

                <div>
                  <p className="text-white text-xs sm:text-sm font-semibold">
                    Transparent
                  </p>
                  <p className="text-white/55 text-[10px] sm:text-xs mt-1">
                    Giving
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Globe2 className="w-4 h-4 text-[#F0C987] shrink-0 mt-0.5" />

                <div>
                  <p className="text-white text-xs sm:text-sm font-semibold">
                    Lasting
                  </p>
                  <p className="text-white/55 text-[10px] sm:text-xs mt-1">
                    Impact
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#E7B86B]" />

    </section>
  );
}
