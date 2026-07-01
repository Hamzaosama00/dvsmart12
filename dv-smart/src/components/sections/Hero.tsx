"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroImage, stats } from "@/lib/data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });

  useEffect(() => {
    if (inView) {
      animate(motionValue, value, { duration: 2, ease: "easeOut" });
    }
  }, [inView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        const display = suffix === "/7" ? "24" : Math.round(latest).toString();
        ref.current.textContent = display + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-charcoal"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern industrial factory with engineers and automated machinery in operation"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      </div>

      {/* Decorative gear */}
      <div className="absolute top-1/4 right-[-100px] w-[400px] h-[400px] rounded-full border-[30px] border-[#178A43]/10 hidden lg:block animate-slow-spin" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto container-px pt-32 pb-20 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#178A43]/20 backdrop-blur-md border border-[#178A43]/40 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#1FA356] animate-pulse" />
            <span className="text-white text-sm font-body font-medium tracking-wide">
              Pakistan-based Industrial Engineering, est. by Ayaz
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-heading font-extrabold text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight text-balance"
          >
            Engineering Smart Machines for{" "}
            <span className="text-[#1FA356]">Modern Industries</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-lg lg:text-xl text-gray-200 max-w-2xl font-body leading-relaxed"
          >
            DV Smart designs and manufactures intelligent industrial machines that
            improve productivity, automate operations, and deliver reliable
            engineering solutions for businesses across multiple industries.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#178A43] hover:bg-[#0F6B33] text-white px-7 py-6 text-base font-body font-semibold shadow-green-glow group"
            >
              <a href="#machines">
                Explore Machines
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 hover:text-white px-7 py-6 text-base font-body font-semibold"
            >
              <a href="#contact">
                <Phone className="mr-2 w-4 h-4" />
                Request a Quote
              </a>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-4xl"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-l-2 border-[#178A43] pl-4"
              >
                <div className="font-heading font-extrabold text-white text-3xl lg:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-gray-300 text-xs lg:text-sm font-body font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-white/60"
      >
        <span className="text-xs font-body uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
