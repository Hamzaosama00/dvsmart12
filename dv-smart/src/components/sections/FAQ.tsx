"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, HelpCircle } from "lucide-react";
import { faqs } from "@/lib/data/content";

export default function FAQ() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto container-px">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column - header */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-[#178A43]/10 text-[#178A43] text-xs font-body font-semibold tracking-widest uppercase mb-4">
              FAQ
            </span>
            <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance mb-6">
              Frequently asked questions, answered honestly.
            </h2>
            <p className="text-gray-600 font-body text-base lg:text-lg leading-relaxed mb-8">
              Everything you need to know about our machines, delivery timelines,
              customization, installation, and after-sales support. If your question
              is not listed below, our team is one message away.
            </p>

            <div className="p-6 rounded-xl bg-light-gray border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#178A43] flex items-center justify-center flex-shrink-0 shadow-green-glow">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-charcoal text-lg mb-1">
                    Still have questions?
                  </h3>
                  <p className="text-gray-600 font-body text-sm leading-relaxed mb-3">
                    Our engineering team is ready to help — typically responding
                    within one business day.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="bg-[#178A43] hover:bg-[#0F6B33] text-white"
                  >
                    <a href="#contact">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Talk to an Engineer
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="space-y-3"
            >
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border border-gray-200 rounded-xl px-5 lg:px-6 data-[state=open]:border-[#178A43]/30 data-[state=open]:shadow-soft transition-all overflow-hidden"
                >
                  <AccordionTrigger className="font-heading font-bold text-charcoal text-base lg:text-lg hover:no-underline text-left py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 font-body text-sm lg:text-base leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
