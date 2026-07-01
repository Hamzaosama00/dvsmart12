"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTABanner() {
  return (
    <section className="py-16 lg:py-20 bg-[#178A43] relative overflow-hidden">
      {/* Decorative gear */}
      <div className="absolute -top-32 -right-20 w-80 h-80 rounded-full border-[30px] border-white/5 animate-slow-spin pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full border-[30px] border-white/5 animate-slow-spin pointer-events-none" style={{ animationDirection: "reverse" }} />

      <div className="relative max-w-7xl mx-auto container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left"
        >
          <div className="max-w-2xl">
            <h2 className="font-heading font-extrabold text-white text-3xl lg:text-4xl leading-tight tracking-tight text-balance">
              Ready to engineer your next smart machine?
            </h2>
            <p className="mt-4 text-white/90 font-body text-base lg:text-lg leading-relaxed">
              Tell us about your operation and our engineers will respond within one
              business day with a follow-up call and a draft quotation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Button
              asChild
              size="lg"
              className="bg-white text-[#178A43] hover:bg-gray-100 px-7 py-6 text-base font-body font-semibold group"
            >
              <a href="#contact">
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white hover:border-white px-7 py-6 text-base font-body font-semibold"
            >
              <a href="tel:+923001234567">
                <Phone className="mr-2 w-4 h-4" />
                Call Us
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
