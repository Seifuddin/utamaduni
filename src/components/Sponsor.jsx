
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  HeartHandshake,
  GraduationCap,
  Stethoscope,
  Utensils,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: HeartHandshake,
    title: "Care & Support",
    description: "Emotional and social support for every child.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Quality education and essential school supplies.",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "Medical care and regular health support.",
  },
  {
    icon: Utensils,
    title: "Nutrition",
    description: "Balanced meals for healthy growth.",
  },
];

const stats = [
  { value: "200+", label: "Children Sponsored" },
  { value: "95%", label: "School Attendance" },
  { value: "100%", label: "Healthcare Access" },
];

export default function SponsorProgram() {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F7] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 max-w-2xl"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-rose-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-700">
              Child Sponsorship
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172B3A] sm:text-4xl">
            Every Child Deserves
            <span className="block text-rose-600">
              A Brighter Future.
            </span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
            Your support can change a child's story. Through education,
            healthcare, nutrition and compassionate care, we help children
            build brighter futures.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* IMAGE AND STATISTICS */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <div className="relative overflow-hidden rounded-xl bg-gray-200">
              <div className="relative aspect-[5/3]">
                <Image
                  src="/images/childsupport.webp"
                  alt="Supporting children through the child sponsorship programme"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* IMAGE LABEL */}
              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2.5 rounded-lg border border-white/40 bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50">
                    <HeartHandshake className="h-4 w-4 text-rose-600" />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#172B3A]">
                      Changing Lives
                    </p>
                    <p className="text-[10px] text-gray-500">
                      One child at a time
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* COMPACT STATISTICS */}
            <div className="hidden mt-3 gridgrid-cols-3 divide-x divide-gray-200 rounded-lg border border-gray-200 bg-white py-3">
              {stats.map((stat) => (
                <div key={stat.label} className="px-1.5 text-center">
                  <p className="text-lg font-bold text-[#172B3A] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-3.5 text-gray-500 sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* SPONSORSHIP INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
                Making a Difference
              </span>

              <h3 className="mt-2 text-xl font-bold leading-snug text-[#172B3A] sm:text-2xl">
                An opportunity to make a lasting difference.
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Through sponsorship, you directly impact a child's future
                by helping ensure access to essential services and
                opportunities every child deserves.
              </p>
            </div>

            {/* BENEFIT CARDS */}
            <div className="grid grid-cols-2 gap-2.5">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                    }}
                    className="group rounded-lg border border-gray-200 bg-white p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-md"
                  >
                    <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 transition-colors group-hover:bg-rose-100">
                      <Icon className="h-4 w-4 text-rose-600" />
                    </div>

                    <h4 className="text-xs font-bold text-[#172B3A] sm:text-sm">
                      {feature.title}
                    </h4>

                    <p className="mt-1 text-[11px] leading-5 text-gray-500 sm:text-xs">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* SCRIPTURE */}
            <div className="hidden mt-4 border-l-2 border-rose-500 bg-white px-4 py-2.5">
              <p className="text-xs italic leading-5 text-gray-600">
                "Whoever welcomes one of these little children in my name
                welcomes me."
              </p>
              <p className="mt-1 text-[10px] font-semibold text-[#172B3A]">
                Matthew 18:5
              </p>
            </div>

            {/* CALL TO ACTION */}
            <div className="hidden mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/donate"
                className="group inline-flex items-center gap-2 rounded-lg bg-rose-600 px-5 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-rose-700 sm:text-sm"
              >
                Sponsor a Child
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#172B3A] transition-colors hover:text-rose-600 sm:text-sm"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-3 flex items-center gap-2 text-[10px] text-gray-500">
              <ShieldCheck className="h-3.5 w-3.5 text-rose-600" />
              Every contribution can make a meaningful difference.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
