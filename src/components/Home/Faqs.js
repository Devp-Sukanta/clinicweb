'use client'

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Stethoscope } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Do I need to make an appointment before visiting?",
    answer:
      "Eleifend aliquet enim ultrices nullam. Pellentesque ultrices amet eget nibh. Est accumsan vitae vulputate sed mattis pellentesque. Gravida est lorem ultricies in blandit amet sollicitudin. Eget purus molestie bibendum egestas pretium sit.",
  },
  {
    question: "What are the operating hours of this hospital/clinic?",
    answer:
      "We're open Monday through Saturday from 8:00 AM to 8:00 PM, and Sunday from 9:00 AM to 5:00 PM. Emergency services are available 24 hours a day, 7 days a week for urgent care needs.",
  },
  {
    question: "What medical services are offered here?",
    answer:
      "Our facility offers general consultations, diagnostic imaging, laboratory testing, pediatric care, cardiology, dermatology, and emergency services. We also provide specialized care through our network of visiting consultants.",
  },
  {
    question: "Do you accept health insurance plans?",
    answer:
      "Yes, we accept most major health insurance providers. Please bring your insurance card and a valid ID to your appointment so our front desk team can verify your coverage before your visit.",
  },
];

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm"
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 sm:px-6 sm:py-5 ${
          isOpen ? "bg-[#0B1A54] text-white" : "bg-white text-slate-900"
        }`}
      >
        <span className="text-sm font-semibold sm:text-base">
          {index + 1}. {item.question}
        </span>
        <span
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
            isOpen ? "bg-white/15 text-white" : "bg-[#0B1A54] text-white"
          }`}
        >
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-[#EEF3FC]"
          >
            <p className="px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[15px]">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white px-4 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left column */}
        <div className="relative flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
            animate={{ opacity: 0.08, scale: 1, rotate: -8 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute -left-6 -top-6 hidden text-[#0B1A54] sm:block"
          >
            <Stethoscope size={220} strokeWidth={0.8} />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mb-4 text-sm font-bold uppercase tracking-wider text-[#0B1A54]"
          >
            FAQ
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative z-10 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]"
          >
            Need Answers? We&apos;re Here to Help
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10 mt-5 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base"
          >
            Urna sed elementum lacus netus duis sagittis turpis. Dolor sams
            ultrices magna etiam nulla ut quis ullamcorper iaculis facis
            bibendum egestas.
          </motion.p>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              index={index}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? -1 : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}