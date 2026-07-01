"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = "923001234567";
  const message = encodeURIComponent(
    "Hello DV Smart, I'd like to inquire about your industrial machines."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          {/* Tooltip card */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="bg-white rounded-xl shadow-soft-lg border border-gray-100 p-4 w-72"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#178A43] flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-charcoal text-sm">
                        DV Smart
                      </div>
                      <div className="text-xs text-gray-500 font-body">
                        Typically replies in minutes
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-gray-400 hover:text-charcoal"
                    aria-label="Close chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-600 font-body mb-3 leading-relaxed">
                  Hi there! 👋 Have a question about our machines? Chat with our team on WhatsApp.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-lg bg-[#178A43] hover:bg-[#0F6B33] text-white font-body font-semibold text-sm transition-colors"
                >
                  Start WhatsApp Chat
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating button */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setOpen(!open)}
            className="relative w-14 h-14 rounded-full bg-[#178A43] hover:bg-[#0F6B33] text-white flex items-center justify-center shadow-soft-lg transition-colors group"
            aria-label="Open WhatsApp chat"
          >
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-[#178A43] animate-ping opacity-20" />
            <MessageCircle className="w-7 h-7 relative" />
            {/* Notification dot */}
            <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white" />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
