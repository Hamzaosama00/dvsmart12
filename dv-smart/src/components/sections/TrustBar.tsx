"use client";

import { motion } from "framer-motion";
import { Factory, Building2, Hospital, Wheat, Zap, Truck } from "lucide-react";

const clients = [
  { icon: Factory, name: "Manufacturing" },
  { icon: Building2, name: "Solar Parks" },
  { icon: Hospital, name: "Hospitals" },
  { icon: Wheat, name: "Agriculture" },
  { icon: Zap, name: "Energy" },
  { icon: Truck, name: "Logistics" },
  { icon: Factory, name: "Factories" },
  { icon: Building2, name: "Retail Chains" },
];

export default function TrustBar() {
  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto container-px">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <p className="text-xs font-body font-semibold text-gray-400 uppercase tracking-[0.25em]">
            Trusted across multiple industries in Pakistan
          </p>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="flex gap-12 animate-marquee w-max">
            {[...clients, ...clients].map((client, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
              >
                <client.icon className="w-6 h-6 text-[#178A43]" />
                <span className="font-heading font-bold text-charcoal text-lg whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
