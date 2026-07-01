"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InquiryPopup() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // Show after user has been on page for 25 seconds OR scrolled past 70%
    const timer = setTimeout(() => {
      if (!dismissed) setOpen(true);
    }, 25000);

    const handleScroll = () => {
      if (dismissed) return;
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (scrolled / total > 0.7) {
        setOpen(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dismissed]);

  const close = () => {
    setOpen(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
          >
            {/* Header with image background */}
            <div className="relative h-32 bg-charcoal overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#178A43]/40 to-charcoal" />
              <button
                onClick={close}
                className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white"
                aria-label="Close popup"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute -bottom-8 left-6 w-16 h-16 rounded-xl bg-[#178A43] flex items-center justify-center shadow-green-glow">
                <FileText className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Body */}
            <div className="pt-12 pb-6 px-6">
              <h3 className="font-heading font-extrabold text-charcoal text-2xl mb-2 leading-tight">
                Get our 2025 Product Catalogue
              </h3>
              <p className="text-gray-600 font-body text-sm leading-relaxed mb-5">
                Download the full DV Smart catalogue — including machine specs,
                pricing tiers, case studies, and our latest project portfolio.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="p-3 rounded-lg bg-light-gray border border-gray-100">
                  <div className="font-heading font-extrabold text-[#178A43] text-xl">
                    4 Machines
                  </div>
                  <div className="text-xs text-gray-500 font-body">Product lines</div>
                </div>
                <div className="p-3 rounded-lg bg-light-gray border border-gray-100">
                  <div className="font-heading font-extrabold text-[#178A43] text-xl">
                    50+ Projects
                  </div>
                  <div className="text-xs text-gray-500 font-body">Delivered</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  asChild
                  className="bg-[#178A43] hover:bg-[#0F6B33] text-white flex-1 group"
                >
                  <a href="#contact" onClick={close}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Catalogue
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-gray-300 hover:border-[#178A43] hover:text-[#178A43] flex-1"
                >
                  <a href="#contact" onClick={close}>
                    Request a Quote
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>

              <button
                onClick={close}
                className="mt-4 text-xs text-gray-400 hover:text-gray-600 font-body w-full text-center"
              >
                No thanks, I'll browse the site
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
