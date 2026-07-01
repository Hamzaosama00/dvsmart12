"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import { aboutImage, aboutImageAlt } from "@/lib/data/content";

const pillars = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be Pakistan's most trusted name in smart industrial machines — recognized for engineering precision, honest collaboration, and machines that pay back their investment within measurable, agreed timelines.",
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To design and manufacture intelligent machines that solve real operational problems for Pakistani businesses, replacing manual inefficiency with durable, automated, and locally supported engineering solutions.",
  },
  {
    icon: Heart,
    title: "Our Philosophy",
    description:
      "Engineering should serve the customer, not the catalog. Every machine we build starts with a workflow problem on the customer's floor and ends with a documented, tested, and supported solution.",
  },
];

const commitments = [
  "12-month warranty on every machine",
  "Lifetime spare-parts availability",
  "On-site service within 48 hours nationwide",
  "Transparent fixed-price quotations",
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto container-px">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
            About DV Smart
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            A Pakistani engineering company built on precision, trust, and smart automation.
          </h2>
        </motion.div>

        {/* Image + intro layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-soft-lg aspect-[4/3]">
              <img
                src={aboutImage}
                alt="DV Smart engineering team collaborating in the factory office"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-4 lg:-right-6 bg-[#178A43] text-white p-6 rounded-xl shadow-green-glow max-w-[200px]">
              <div className="font-heading font-extrabold text-3xl leading-none">12+</div>
              <div className="mt-1 text-xs font-body font-medium opacity-90">
                Years of engineering experience across the founding team
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-light-gray rounded-xl border border-gray-200 hidden lg:flex items-center justify-center">
              <div className="text-center">
                <div className="font-heading font-extrabold text-[#178A43] text-2xl">DV</div>
                <div className="text-[10px] font-body text-gray-500 tracking-widest">SMART</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-heading font-extrabold text-charcoal text-2xl lg:text-3xl mb-6 leading-tight">
              Founded by Ayaz to bring industrial-grade engineering to Pakistani businesses.
            </h3>
            <div className="space-y-4 text-gray-600 font-body leading-relaxed">
              <p>
                DV Smart was founded by <span className="font-semibold text-charcoal">Ayaz</span> — an
                engineer who spent over a decade on factory floors across Pakistan before deciding
                that the country deserved better machines than what was being imported or
                improvised locally. The company was built on a simple conviction: that
                world-class industrial engineering does not have to come from abroad, and that
                Pakistani businesses deserve machines designed for Pakistani conditions —
                heat, dust, voltage fluctuations, and all.
              </p>
              <p>
                From a single workshop in Hayatabad, Peshawar, DV Smart has grown into a
                full-spectrum engineering house with in-house CAD, CNC, fabrication, electrical
                panel building, and software teams. We design, build, install, and maintain
                machines across four product lines: solar auto cleaning, smart vending,
                industrial automation, and fully custom engineered solutions.
              </p>
              <p>
                What sets us apart is not the machinery we build — it is the way we build it.
                Every project starts with a deep-dive consultation, follows a documented design
                package, runs through Factory Acceptance Testing before delivery, and ships with
                a 12-month warranty and lifetime spares support. That is the DV Smart standard.
              </p>
            </div>

            {/* Commitments */}
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {commitments.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#178A43] flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-body text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Vision / Mission / Philosophy */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group p-8 rounded-xl bg-light-gray border border-gray-100 hover:shadow-soft hover:bg-white hover:border-[#178A43]/20 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#178A43] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-green-glow">
                <pillar.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-heading font-bold text-charcoal text-xl mb-3">
                {pillar.title}
              </h4>
              <p className="text-gray-600 font-body text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
