
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Users,
  Utensils,
  Home,
  Heart,
  ArrowRight,
  Shield,
  Sparkles,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const items = [
  {
    icon: Users,
    label: "Children affected",
    value: "150M+",
    description: "Children worldwide need our help",
    color: "bg-[#DCEAF5] text-[#315E82]",
  },
  {
    icon: Utensils,
    label: "Food insecurity",
    value: "1 in 3",
    description: "Children face hunger daily",
    color: "bg-[#F5E9DF] text-[#A66C43]",
  },
  {
    icon: Home,
    label: "Without shelter",
    value: "Millions",
    description: "Lack safe places to call home",
    color: "bg-[#E4EAE5] text-[#55745F]",
  },
  {
    icon: Heart,
    label: "Hope created",
    value: "Every donation counts",
    description: "Your support changes lives",
    color: "bg-[#F2E4E7] text-[#A65D70]",
  },
];

const trustBadges = [
  { icon: Shield, label: "100% Transparent" },
  { icon: Globe, label: "Global Impact" },
  { icon: Heart, label: "Community Driven" },
];

export default function DidYouKnowHybrid() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  const y = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden py-12 md:py-16 px-6 lg:px-20 bg-[#172B3A]"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/images/childrenwelfare.webp')",
        }}
      />

      {/* Dark overlays for readability */}
      <div className="absolute inset-0 -z-10 bg-[#102332]/90" />
      <div className="absolute inset-0 -z-10 bg-black/15" />

      <motion.div
        style={{ opacity, y }}
        className="relative max-w-7xl mx-auto"
      >
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/[0.08] px-4 py-1.5 rounded-full border border-white/15 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A9C8DF]" />

            <span className="text-[10px] font-medium text-white/80 tracking-wider">
              DID YOU KNOW?
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-white leading-tight">
            Every Child Deserves
            <span className="block text-[#B8D2E5]">
              Safety & Hope
            </span>
          </h2>

          <p className="mt-2 text-white/70 max-w-2xl mx-auto text-base md:text-sm leading-relaxed">
            Millions still live without food, shelter, or protection. These
            numbers reflect real lives waiting for change.
          </p>

          <div className="w-16 h-0.5 bg-[#91B4D0] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-5 gap-4 items-stretch">

          {/* Hero card - visible on large screens only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            viewport={{ once: true }}
            className="hidden lg:block lg:col-span-2 rounded-2xl p-5 md:p-6 bg-[#213B4E]/90 border border-white/15 relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-[#345C78] flex items-center justify-center mb-3">
                <Heart className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white">
                Your Action Matters
              </h3>

              <p className="mt-2 text-white/70 text-sm leading-relaxed max-w-sm">
                Even a small donation can provide safety, food, and hope to a
                child in need.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/donate"
                  className="group px-5 py-2 bg-[#D5E5F0] text-[#172B3A] font-semibold rounded-full hover:bg-white transition-colors duration-300 flex items-center gap-2 text-xs"
                >
                  Donate Now

                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/about"
                  className="px-5 py-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white font-medium rounded-full transition-colors duration-300 text-xs"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Four statistics cards */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-3">
            {items.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group min-w-0 rounded-xl p-3 sm:p-4 bg-white/[0.07] hover:bg-white/[0.11] border border-white/[0.12] hover:border-white/25 transition-all duration-300"
                >
                  <div
                    className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="break-words text-lg md:text-xl font-bold text-white">
                    {item.value}
                  </div>

                  <div className="text-white/75 text-[10px] mt-0.5 font-medium">
                    {item.label}
                  </div>

                  <div className="text-white/45 text-[9px] mt-0.5">
                    {item.description}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-wrap justify-center items-center gap-4 md:gap-8"
        >
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-1.5 text-white/60 text-[10px] tracking-wider"
              >
                <Icon className="w-3 h-3 text-[#A9C8DF]" />

                <span>{badge.label}</span>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
