"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
  Download,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { companyInfo } from "@/lib/data/content";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Machines", href: "#machines" },
  { name: "Projects", href: "#projects" },
  { name: "Industries", href: "#industries" },
  { name: "Contact", href: "#contact" },
];

const machineLinks = [
  { name: "Solar Auto Cleaning Machine", href: "#machines" },
  { name: "Smart Vending Machine", href: "#machines" },
  { name: "Industrial Automation", href: "#machines" },
  { name: "Custom Manufacturing", href: "#machines" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed!", {
      description: "You'll receive our product updates and case studies.",
    });
    setEmail("");
  };

  return (
    <footer className="bg-charcoal text-white">
      {/* Top accent */}
      <div className="h-1 bg-[#178A43]" />

      {/* Newsletter bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto container-px py-10">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="font-heading font-extrabold text-2xl lg:text-3xl mb-2">
                Subscribe to our newsletter
              </h3>
              <p className="text-gray-300 font-body text-sm lg:text-base">
                Product launches, case studies, and engineering insights — once a month, no spam.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-lg"
              />
              <Button
                type="submit"
                className="bg-[#178A43] hover:bg-[#0F6B33] text-white px-6 group"
              >
                Subscribe
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto container-px py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#178A43] flex items-center justify-center shadow-green-glow">
                <span className="font-heading font-extrabold text-white text-xl">DV</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-extrabold text-2xl">DV Smart</span>
                <span className="text-[10px] font-body tracking-[0.18em] uppercase text-gray-400 mt-1">
                  Engineering Solutions
                </span>
              </div>
            </div>
            <p className="text-gray-400 font-body text-sm leading-relaxed mb-6 max-w-md">
              DV Smart is a Pakistan-based industrial engineering company founded by Ayaz,
              specializing in smart industrial machines that improve productivity, automate
              operations, and deliver reliable engineering solutions for businesses nationwide.
            </p>

            {/* Download buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="sm"
                className="bg-white/5 border-white/20 text-white hover:bg-[#178A43] hover:border-[#178A43] hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Company Profile
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-white/5 border-white/20 text-white hover:bg-[#178A43] hover:border-[#178A43] hover:text-white"
              >
                <FileText className="w-4 h-4 mr-2" />
                Product Catalogue
              </Button>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#1FA356] font-body text-sm transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#1FA356] mr-0 group-hover:mr-2 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Machines */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-white text-base mb-4">Our Machines</h4>
            <ul className="space-y-2.5">
              {machineLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#1FA356] font-body text-sm transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#1FA356] mr-0 group-hover:mr-2 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-white text-base mb-4">Contact</h4>
            <ul className="space-y-3 mb-5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1FA356] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 font-body text-sm leading-snug">
                  {companyInfo.address}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-[#1FA356] font-body text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1FA356] flex-shrink-0" />
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-[#1FA356] font-body text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1FA356] flex-shrink-0" />
                  {companyInfo.email}
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#178A43] flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 font-body text-xs text-center sm:text-left">
            © {new Date().getFullYear()} DV Smart. All rights reserved. Founded by Ayaz.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-[#1FA356] font-body text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[#1FA356] font-body text-xs transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
