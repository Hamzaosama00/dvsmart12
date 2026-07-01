"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Factory } from "lucide-react";
import { projects } from "@/lib/data/content";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto container-px">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
              Featured Projects
            </span>
            <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
              Real industrial projects, delivered across Pakistan.
            </h2>
          </div>
          <p className="text-gray-600 font-body text-base lg:text-lg leading-relaxed max-w-md">
            From 12 MW solar farms to hospital vending networks, our machines are
            in production today — every project below is operational.
          </p>
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group relative rounded-xl overflow-hidden bg-white shadow-soft border border-gray-100 hover:shadow-soft-lg hover:-translate-y-1 transition-all"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.machine} delivered by DV Smart in ${project.location}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />

                {/* Industry badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#178A43] text-white text-xs font-body font-semibold shadow-green-glow">
                    <Factory className="w-3 h-3" />
                    {project.industry}
                  </span>
                </div>

                {/* Hover arrow */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:rotate-0 -rotate-45 transition-all">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>

                {/* Bottom info on image */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-body text-gray-200 mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.location}
                  </div>
                  <h3 className="font-heading font-bold text-lg lg:text-xl leading-tight">
                    {project.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <div className="text-xs font-body text-[#178A43] font-semibold uppercase tracking-widest mb-2">
                  {project.machine}
                </div>
                <p className="text-gray-600 font-body text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
