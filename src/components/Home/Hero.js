'use client'

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function Hero() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 pb-16 pt-4 lg:grid-cols-2 lg:gap-8 lg:pb-0">
      {/* Left: text content */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10 text-center lg:text-left"
      >
        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sky-300"
        >
          Hospital &amp; Medical Clinic
        </motion.p>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]"
        >
          We Are A Full Service Clinic With Modern Technology
        </motion.h1>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="#"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-400"
          >
            Book Appointment
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </motion.a>

          <a href="tel:+861208109186" className="flex items-center gap-3 text-white">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500">
              <Phone className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-xs text-white/70">Emergency Call</span>
              <span className="block text-base font-semibold">(+86) 1208 1091 86</span>
            </span>
          </a>
        </motion.div>

        {/* Opening hours card */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className="relative z-10 mx-auto mt-10 w-full max-w-sm rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/30 lg:mx-0 lg:-mb-16"
        >
          <h3 className="mb-4 text-lg font-bold text-slate-900">Opening Hours</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <dt className="text-slate-500">Monday - Friday</dt>
              <dd className="font-semibold text-slate-900">8:00am - 5:00pm</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Saturday - Sunday</dt>
              <dd className="font-semibold text-slate-900">9:00am - 3:30pm</dd>
            </div>
          </dl>
        </motion.div>
      </motion.div>

      {/* Right: doctor visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, x: 24 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="relative flex justify-center lg:justify-end"
      >
        <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-b from-white/15 to-white/5 ring-1 ring-white/20">
          <img
            src="/doctor.webp"
            alt="doctor"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}