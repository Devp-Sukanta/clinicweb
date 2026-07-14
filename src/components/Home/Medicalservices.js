'use client'

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Primary & Preventive Care",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#4F5FF0] to-[#6C7CF7]",
  },
  {
    title: "Dental & Oral Health",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#0B1A4A] to-[#132868]",
  },
  {
    title: "Virtual & Remote Care",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#0B1A4A] to-[#132868]",
  },
  {
    title: "Rehabilitation & Movement",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#0B1A4A] to-[#132868]",
  },
  {
    title: "Women's Health",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#0B1A4A] to-[#132868]",
  },
  {
    title: "Diagnostics",
    copy: "Nec tristiqu sed rutrum fringilla. it egestas fringilla condimentum purus.",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop",
    badge: "from-[#0B1A4A] to-[#132868]",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({ service }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] transition-shadow duration-300"
    >
      {/* Image + badge wrapper (not clipped, so the badge can overlap freely) */}
      <div className="relative">
        {/* Image only is clipped */}
        <div className="h-44 sm:h-48 w-full overflow-hidden">
          <motion.img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>

        {/* Badge overlapping image bottom edge — sits outside the clipped wrapper */}
        <div className="absolute -bottom-6 left-4 right-4 sm:left-5 sm:right-5 z-10">
          <div
            className={`bg-gradient-to-r ${service.badge} rounded-xl px-5 py-3.5 shadow-lg`}
          >
            <h3 className="text-white font-semibold text-[15px] sm:text-base leading-snug whitespace-nowrap overflow-hidden text-ellipsis">
              {service.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col items-center flex-1 px-6 pt-11 pb-7 text-center">
        <p className="text-slate-500 text-sm leading-relaxed">{service.copy}</p>
        <a
          href="#"
          className="mt-5 inline-flex items-center gap-1.5 text-[#3949D6] text-sm font-medium hover:gap-2.5 transition-all duration-200"
        >
          Learn More
          <ArrowRight size={15} className="mt-[1px]" />
        </a>
      </div>
    </motion.div>
  );
}

export default function MedicalServices() {
  return (
    <section className="w-full bg-[#EEF3FB] py-16 sm:py-20 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-[#3949D6] text-xs font-bold tracking-[0.14em] uppercase">
            Services
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Our Medical Clinic Service
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}