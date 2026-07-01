"use client";

import { motion } from "framer-motion";
import {
  Sun,
  Factory,
  ShoppingCart,
  Building2,
  Wheat,
  Warehouse,
  HeartPulse,
  GraduationCap,
  HardHat,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/lib/data/content";

const iconMap: Record<string, LucideIcon> = {
  Sun,
  Factory,
  ShoppingCart,
  Building2,
  Wheat,
  Warehouse,
  HeartPulse,
  GraduationCap,
  HardHat,
  UtensilsCrossed,
};

export default function Industries() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-charcoal relative overflow-hidden">
      {/* Decorative gear */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-[40px] border-[#178A43]/5 animate-slow-spin pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full border-[40px] border-[#178A43]/5 animate-slow-spin pointer-events-none" style={{ animationDirection: "reverse" }} />

      <div className="relative max-w-7xl mx-auto container-px">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/20 text-[#1FA356] text-xs font-body font-semibold tracking-widest uppercase mb-4">
            Industries We Serve
          </span>
          <h2 className="font-heading font-extrabold text-white text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            Trusted across ten industries, nationwide.
          </h2>
          <p className="mt-5 text-gray-300 font-body text-lg leading-relaxed">
            From utility solar farms to hospital corridors, our machines are deployed
            wherever productivity, automation, and reliability matter.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {industries.map((industry, idx) => {
            const Icon = iconMap[industry.icon] ?? Factory;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group p-5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-[#178A43] hover:border-[#178A43] transition-all cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#1FA356] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-white text-sm lg:text-base mb-1.5 leading-tight">
                  {industry.name}
                </h3>
                <p className="text-gray-400 group-hover:text-white/90 font-body text-xs leading-relaxed transition-colors">
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
