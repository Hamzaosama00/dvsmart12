"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data/content";

export default function ManufacturingProcess() {
  return (
    <section className="py-20 lg:py-28 bg-light-gray relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto container-px">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
            Manufacturing Process
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            Six disciplined steps from consultation to long-term support.
          </h2>
          <p className="mt-5 text-gray-600 font-body text-lg leading-relaxed">
            Every DV Smart project follows the same documented process — so you always know
            what is happening, what is next, and what was signed off.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line - desktop */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#178A43] via-[#178A43]/40 to-transparent" />

          <div className="space-y-8 lg:space-y-12">
            {process.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.05 * idx }}
                  className={`relative grid lg:grid-cols-2 gap-6 lg:gap-12 items-center ${
                    isRight ? "" : ""
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`${
                      isRight ? "lg:order-2" : "lg:order-1"
                    } lg:pr-12 ${isRight ? "lg:pl-12" : ""}`}
                  >
                    <div className="group p-6 lg:p-7 rounded-xl bg-white shadow-soft border border-gray-100 hover:shadow-soft-lg hover:border-[#178A43]/20 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-heading font-extrabold text-[#178A43] text-3xl">
                          {item.step}
                        </span>
                        <div className="h-[1px] flex-1 bg-gray-200" />
                        <span className="text-xs font-body text-gray-400 uppercase tracking-widest">
                          Step {idx + 1} of 6
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-charcoal text-xl mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 font-body text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center node - desktop */}
                  <div className={`hidden lg:flex ${isRight ? "lg:order-1 justify-end" : "lg:order-2 justify-start"} relative`}>
                    <div className="relative">
                      {/* Connector */}
                      <div className={`absolute top-1/2 -translate-y-1/2 ${isRight ? "right-full pr-3" : "left-full pl-3"} hidden lg:block`}>
                        <div className={`h-[1px] w-12 bg-[#178A43]/30`} />
                      </div>
                      {/* Node */}
                      <div className="w-16 h-16 rounded-full bg-white border-2 border-[#178A43] flex items-center justify-center shadow-soft group-hover:bg-[#178A43] transition-colors">
                        <span className="font-heading font-extrabold text-[#178A43] text-xl group-hover:text-white transition-colors">
                          {item.step}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile step number */}
                  <div className="lg:hidden absolute -top-3 -left-2 w-10 h-10 rounded-full bg-[#178A43] text-white flex items-center justify-center font-heading font-extrabold text-sm shadow-green-glow">
                    {item.step}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
