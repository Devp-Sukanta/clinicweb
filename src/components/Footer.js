'use client'

'use client'

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Phone,
  Heart,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const linkColumns = [
  {
    title: "Our Services",
    links: [
      "Primary & Preventive Care",
      "Dental & Oral Health",
      "Virtual & Remote Care",
      "Rehabilitation & Movement",
      "Women's Health",
      "Diagnostics",
    ],
  },
  {
    title: "Quick Links",
    links: [
      "Home",
      "About Us",
      "Our Services",
      "Our Team",
      "Appointments",
      "Blog",
      "Contact Us",
    ],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "FAQ",
      "Security",
      "Term & Condition",
      "Privacy Policy",
    ],
  },
];

const socials = [
//   { icon: "/icons/pinterest.png", label: "Pinterest" },
//   { icon: "/icons/youtube.png", label: "YouTube" },
//   { icon: "/icons/twitter.png", label: "Twitter" },
  { icon: "/icons/communication.png", label: "Facebook" },
  { icon: "/icons/linkedin.png", label: "LinkedIn" },
];

function DoctorIllustration() {
  // Original SVG illustration (no real-person photo) to echo the reference layout.
  return (
    <svg
      viewBox="0 0 320 400"
      className="h-full w-auto max-h-60 sm:max-h-75 md:max-h-85 drop-shadow-xl"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e7edf5" />
        </linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2c199" />
          <stop offset="100%" stopColor="#e5aa79" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="90" rx="52" ry="58" fill="url(#skin)" />
      <path
        d="M108 78c0-38 24-60 52-60s52 22 52 60c0-6-8-4-14-14-8 14-24 8-32 2-6 10-24 8-34 2-6 4-24 4-24 10z"
        fill="#5b3a29"
      />
      <path
        d="M60 400V300c0-58 42-96 100-96s100 38 100 96v100z"
        fill="url(#coat)"
        stroke="#c9d6e6"
        strokeWidth="2"
      />
      <path d="M160 214v186" stroke="#c9d6e6" strokeWidth="3" />
      <path d="M138 214l22 30 22-30-14-14h-16z" fill="#6b8fc7" />
      <path d="M154 244l6 130 6-130-6 10z" fill="#1f3b63" />
      <path
        d="M120 214c-10 20-10 46 6 60 10 9 24 9 30 0"
        fill="none"
        stroke="#3a5a91"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M200 214c10 20 10 46-6 60-10 9-24 9-30 0"
        fill="none"
        stroke="#3a5a91"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="156" cy="278" r="9" fill="#3a5a91" />
      <circle cx="118" cy="212" r="7" fill="#3a5a91" />
      <circle cx="202" cy="212" r="7" fill="#3a5a91" />
      <path
        d="M70 300c30 26 70 34 90 18"
        fill="none"
        stroke="#e0e8f2"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M250 300c-30 26-70 34-90 18"
        fill="none"
        stroke="#e0e8f2"
        strokeWidth="34"
        strokeLinecap="round"
      />
      <path
        d="M70 300c30 26 70 34 90 18"
        fill="none"
        stroke="#c9d6e6"
        strokeWidth="2"
      />
      <path
        d="M250 300c-30 26-70 34-90 18"
        fill="none"
        stroke="#c9d6e6"
        strokeWidth="2"
      />
      <path
        d="M136 100q24 20 48 0"
        fill="none"
        stroke="#7a4a30"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="138" cy="80" r="4" fill="#3a2a20" />
      <circle cx="182" cy="80" r="4" fill="#3a2a20" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
    setEmail("");
  };

  return (
    <div className="w-full bg-white font-sans">
      {/* Newsletter banner: constrained width, floats above the footer and
          overlaps into it (half in / half out) via negative margin */}
      <div className="px-4 sm:px-6 lg:px-10 pt-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="relative z-10 max-w-6xl mx-auto -mb-24 sm:-mb-28 md:-mb-32 overflow-hidden rounded-3xl bg-linear-to-br from-sky-50 via-blue-50 to-sky-100 px-6 sm:px-10 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl"
        >
          <div className="max-w-lg text-center md:text-left z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Get Breaking News And More!
              <br />
              Register For Our Newsletter
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="flex-1 rounded-full px-5 py-3 text-slate-700 bg-white shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-0"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 hover:bg-blue-800 transition-colors text-white font-medium px-6 py-3 whitespace-nowrap"
              >
                {submitted ? "Submitted!" : "Submit"}
                <ArrowRight size={18} />
              </motion.button>
            </form>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="shrink-0"
          >
            <DoctorIllustration />
          </motion.div>
        </motion.div>
      </div>

      {/* Footer: full viewport width, dark navy, top padding large enough
          to clear the overlapping newsletter card above it */}
      <motion.footer
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="w-full rounded-t-2xl bg-[url(/bg/mobilebg3.webp)] lg:bg-[url(/bg/bg3.webp)] bg-center bg-cover bg-no-repeat text-slate-200 px-4 sm:px-6 lg:px-10 pt-36 sm:pt-40 md:pt-44 pb-12"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
            {/* Brand + contact */}
            <motion.div variants={fadeUp} custom={1}>
              <div className="flex items-center gap-2">
                <Heart className="text-blue-400" size={30} strokeWidth={2.5} />
                <span className="text-2xl font-extrabold text-white">
                  Healthca
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">
                Habitant augue molestie felis purus platea mollis mauris
                lectus cursus. Siverra scelerisque commodo sem nisi sed
                vitae in neque volutpat.
              </p>

              <h4 className="mt-6 font-semibold text-white">Contact Us</h4>
              <div className="mt-3 flex items-start gap-3 text-sm text-slate-300">
                <Building2 size={18} className="mt-0.5 shrink-0 text-blue-400" />
                <span>Thornridge Cir, Syracuse, Connecticut 35624</span>
              </div>
              <div className="mt-3 flex items-start gap-3 text-sm text-slate-300">
                <Phone size={18} className="mt-0.5 shrink-0 text-blue-400" />
                <span>
                  For Emergency Call
                  <br />
                  <span className="font-semibold text-white">
                    ( +86 ) 1208 1091 86
                  </span>
                </span>
              </div>
            </motion.div>

            {/* Link columns */}
            {linkColumns.map((col, idx) => (
              <motion.div key={col.title} variants={fadeUp} custom={idx + 2}>
                <h4 className="font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-3 text-sm">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-slate-300 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Socials */}
          <motion.div
            variants={fadeUp}
            custom={5}
            className="flex justify-center md:justify-end gap-3 mt-10"
          >
            {socials.map((item) => (
              <motion.a
                key={item.label}
                href="#"
                aria-label={item.label}
                whileHover={{ y: -3, scale: 1.08 }}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors overflow-hidden p-2"
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className="w-full h-full object-contain"
                />
              </motion.a>
            ))}
          </motion.div>

          <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
            Hospital &amp; Medical Clinic "Healthca" © {new Date().getFullYear()}. All rights reserved
          </div>
        </div>
      </motion.footer>
    </div>
  );
}