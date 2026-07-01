"use client";

import { motion } from "framer-motion";
import {
  Settings,
  Target,
  ShieldCheck,
  Headset,
  MapPin,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/lib/data/content";

const iconMap: Record<string, LucideIcon> = {
  Settings,
  Target,
  ShieldCheck,
  Headset,
  MapPin,
  Wrench,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto container-px">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
            Why Choose DV Smart
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            Six reasons Pakistani businesses trust us with their automation.
          </h2>
          <p className="mt-5 text-gray-600 font-body text-lg leading-relaxed">
            We are not just another machine vendor. We are an engineering partner
            that stays with you from the first consultation to year ten of operation.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = iconMap[feature.icon] ?? Settings;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-7 rounded-xl bg-light-gray border border-gray-100 hover:bg-white hover:shadow-soft-lg hover:border-[#178A43]/20 transition-all overflow-hidden"
              >
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#178A43]/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700" />

                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-[#178A43] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-green-glow">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="font-heading font-bold text-charcoal text-xl mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Number */}
                <div className="absolute top-6 right-6 font-heading font-extrabold text-5xl text-gray-200 group-hover:text-[#178A43]/10 transition-colors">
                  {String(idx + 1).padStart(2, "0")}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
