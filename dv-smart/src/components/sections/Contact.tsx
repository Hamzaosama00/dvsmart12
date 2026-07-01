"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { companyInfo } from "@/lib/data/content";

const contactItems = [
  {
    icon: MapPin,
    label: "Office Address",
    value: companyInfo.address,
    href: "https://maps.google.com/?q=Hayatabad+Industrial+Estate+Peshawar",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: companyInfo.phone,
    href: `tel:${companyInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: companyInfo.whatsapp,
    href: `https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: companyInfo.hours,
    href: null,
  },
];

const budgetOptions = [
  "Under PKR 500,000",
  "PKR 500,000 – 1,000,000",
  "PKR 1,000,000 – 5,000,000",
  "PKR 5,000,000+",
  "To be discussed",
];

const machineOptions = [
  "Solar Auto Cleaning Machine",
  "Smart Vending Machine",
  "Industrial Automation Machine",
  "Custom Machine Manufacturing",
  "Not sure yet — need consultation",
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate async submission
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmitting(false);
    setSubmitted(true);
    toast.success("Thank you! Your inquiry has been received.", {
      description: "Our team will respond within one business day.",
    });

    // Reset form
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-light-gray">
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
            Contact
          </span>
          <h2 className="font-heading font-extrabold text-charcoal text-4xl lg:text-5xl leading-tight tracking-tight text-balance">
            Let's build your next machine together.
          </h2>
          <p className="mt-5 text-gray-600 font-body text-lg leading-relaxed">
            Tell us about your requirement and our engineering team will respond
            within one business day with a follow-up call and a draft quotation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left side - contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* Contact info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactItems.map((item) => {
                const Inner = (
                  <div className="group p-5 rounded-xl bg-white border border-gray-100 hover:border-[#178A43]/30 hover:shadow-soft transition-all h-full">
                    <div className="w-10 h-10 rounded-lg bg-[#178A43]/10 flex items-center justify-center mb-3 group-hover:bg-[#178A43] transition-colors">
                      <item.icon className="w-5 h-5 text-[#178A43] group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-xs font-body font-semibold text-gray-400 uppercase tracking-widest mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm font-body text-charcoal font-medium leading-snug">
                      {item.value}
                    </div>
                  </div>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={item.label}>{Inner}</div>
                );
              })}
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-soft border border-gray-100 aspect-[4/3] bg-white">
              <iframe
                title="DV Smart office location — Hayatabad Industrial Estate, Peshawar"
                src="https://www.google.com/maps?q=Hayatabad+Industrial+Estate+Peshawar+Pakistan&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right side - form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative bg-white rounded-2xl shadow-soft border border-gray-100 p-6 lg:p-8 overflow-hidden">
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#178A43]" />

              {submitted && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center z-10 p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#178A43] flex items-center justify-center mb-4 shadow-green-glow">
                    <CheckCircle2 className="w-9 h-9 text-white" />
                  </div>
                  <h3 className="font-heading font-extrabold text-charcoal text-2xl mb-2">
                    Inquiry received!
                  </h3>
                  <p className="text-gray-600 font-body max-w-sm">
                    Thank you for reaching out. Our engineering team will respond
                    within one business day.
                  </p>
                </div>
              )}

              <h3 className="font-heading font-extrabold text-charcoal text-2xl mb-2">
                Request a Quote
              </h3>
              <p className="text-gray-500 font-body text-sm mb-6">
                Fields marked with <span className="text-[#178A43]">*</span> are required.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-charcoal font-body text-sm font-medium">
                      Name <span className="text-[#178A43]">*</span>
                    </Label>
                    <Input id="name" name="name" required placeholder="Your full name" className="rounded-lg" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="company" className="text-charcoal font-body text-sm font-medium">
                      Company
                    </Label>
                    <Input id="company" name="company" placeholder="Your company name" className="rounded-lg" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-charcoal font-body text-sm font-medium">
                      Phone <span className="text-[#178A43]">*</span>
                    </Label>
                    <Input id="phone" name="phone" type="tel" required placeholder="+92 300 1234567" className="rounded-lg" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-charcoal font-body text-sm font-medium">
                      Email <span className="text-[#178A43]">*</span>
                    </Label>
                    <Input id="email" name="email" type="email" required placeholder="you@company.com" className="rounded-lg" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-charcoal font-body text-sm font-medium">
                      Machine Requirement <span className="text-[#178A43]">*</span>
                    </Label>
                    <Select name="machine" required>
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Select a machine type" />
                      </SelectTrigger>
                      <SelectContent>
                        {machineOptions.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-charcoal font-body text-sm font-medium">
                      Budget
                    </Label>
                    <Select name="budget">
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Select a budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        {budgetOptions.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-charcoal font-body text-sm font-medium">
                    Message <span className="text-[#178A43]">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell us about your requirement, timeline, and any specific challenges you want the machine to solve."
                    rows={5}
                    className="rounded-lg resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#178A43] hover:bg-[#0F6B33] text-white py-6 text-base font-body font-semibold shadow-green-glow group"
                >
                  {submitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      Request a Quote
                    </>
                  )}
                </Button>

                <p className="text-xs font-body text-gray-400 text-center">
                  By submitting this form you agree to be contacted by DV Smart
                  regarding your inquiry. We never share your information.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
