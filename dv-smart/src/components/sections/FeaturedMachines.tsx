"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { machines } from "@/lib/data/content";

export default function FeaturedMachines() {
  const flagship = machines.find((m) => m.flagship)!;
  const others = machines.filter((m) => !m.flagship);

  return (
    <section id="machines" className="py-20 lg:py-28 bg-light-gray">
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
            Featured Machines
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            Smart industrial machines engineered for measurable results.
          </h2>
          <p className="mt-5 text-gray-600 font-body text-lg leading-relaxed">
            Four flagship product lines, each engineered in-house and supported nationwide.
            Pick the platform that fits your operation — or commission a fully custom build.
          </p>
        </motion.div>

        {/* Flagship machine */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 p-6 lg:p-10 rounded-2xl bg-white shadow-soft border border-gray-100 overflow-hidden"
        >
          <div className="absolute top-6 right-6 z-10">
            <Badge className="bg-[#178A43] text-white hover:bg-[#0F6B33] gap-1 px-3 py-1">
              <Star className="w-3 h-3 fill-white" />
              Flagship
            </Badge>
          </div>

          {/* Image */}
          <div className="relative group">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] shadow-soft">
              <img
                src={flagship.image}
                alt={`${flagship.name} — DV Smart's flagship industrial machine`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#178A43] text-white px-5 py-3 rounded-lg shadow-green-glow hidden lg:block">
              <div className="text-xs font-body uppercase tracking-widest opacity-90">Recovery</div>
              <div className="font-heading font-extrabold text-2xl">Up to 12%</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="font-heading font-extrabold text-charcoal text-3xl lg:text-4xl mb-3 leading-tight">
              {flagship.name}
            </h3>
            <p className="text-[#178A43] font-body font-semibold mb-4">{flagship.tagline}</p>
            <p className="text-gray-600 font-body leading-relaxed mb-6">
              {flagship.description}
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {flagship.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#178A43]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#178A43]" />
                  </span>
                  <span className="text-sm font-body text-charcoal">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              asChild
              className="bg-[#178A43] hover:bg-[#0F6B33] text-white px-6 py-6 group"
            >
              <a href="#contact">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Other machines grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {others.map((machine, idx) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-soft border border-gray-100 hover:shadow-soft-lg hover:-translate-y-1 transition-all"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={machine.image}
                  alt={`${machine.name} manufactured by DV Smart`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-charcoal/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#178A43] hover:bg-[#0F6B33] text-white"
                  >
                    <a href="#contact">Learn More</a>
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-charcoal text-xl mb-2 leading-tight">
                  {machine.name}
                </h3>
                <p className="text-[#178A43] font-body font-medium text-sm mb-3">
                  {machine.tagline}
                </p>
                <p className="text-gray-600 font-body text-sm leading-relaxed line-clamp-3 mb-4">
                  {machine.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-[#178A43] font-body font-semibold text-sm group/link"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
