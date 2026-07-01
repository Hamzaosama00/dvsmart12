"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data/content";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((idx: number, dir = 1) => {
    setDirection(dir);
    setActive((idx + testimonials.length) % testimonials.length);
  }, []);

  const next = useCallback(() => goTo(active + 1, 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1, -1), [active, goTo]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <section className="py-20 lg:py-28 bg-light-gray relative overflow-hidden">
      <div className="absolute top-10 left-10 w-32 h-32 text-[#178A43]/5 hidden lg:block">
        <Quote className="w-full h-full" />
      </div>
      <div className="absolute bottom-10 right-10 w-32 h-32 text-[#178A43]/5 hidden lg:block rotate-180">
        <Quote className="w-full h-full" />
      </div>

      <div className="relative max-w-7xl mx-auto container-px">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            What our customers say about working with DV Smart.
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-soft border border-gray-100 p-8 lg:p-12 overflow-hidden">
            {/* Green accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#178A43]" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex flex-col lg:flex-row gap-8 items-start lg:items-center"
              >
                {/* Photo */}
                <div className="flex-shrink-0 mx-auto lg:mx-0">
                  <div className="relative">
                    <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl overflow-hidden border-4 border-[#178A43]/20 shadow-soft">
                      <img
                        src={current.photo}
                        alt={`Portrait of ${current.name}, ${current.company}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-[#178A43] flex items-center justify-center shadow-green-glow">
                      <Quote className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center lg:text-left">
                  {/* Stars */}
                  <div className="flex justify-center lg:justify-start gap-1 mb-4">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#178A43] text-[#178A43]" />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="text-charcoal font-body text-lg lg:text-xl leading-relaxed mb-6 italic">
                    “{current.review}”
                  </p>

                  {/* Author */}
                  <div>
                    <div className="font-heading font-bold text-charcoal text-lg">
                      {current.name}
                    </div>
                    <div className="text-gray-500 font-body text-sm">
                      {current.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goTo(idx, idx > active ? 1 : -1)}
                    className={`h-2 rounded-full transition-all ${
                      idx === active
                        ? "w-8 bg-[#178A43]"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prev}
                  className="rounded-full border-gray-300 hover:bg-[#178A43] hover:text-white hover:border-[#178A43]"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={next}
                  className="rounded-full border-gray-300 hover:bg-[#178A43] hover:text-white hover:border-[#178A43]"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
