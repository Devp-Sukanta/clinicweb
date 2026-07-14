'use client'


import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Stethoscope,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data — mirrors the "Doctor & Staff" roster from the Healthca page, extended
// with a few more physicians so the carousel actually has something to do.
// ---------------------------------------------------------------------------
const DOCTORS = [
  {
    name: "Dr. Ricad Santoso",
    specialty: "Internal Medicine",
    credential: "MD",
    photo:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Dr. Indra Miracle",
    specialty: "Pediatrics",
    credential: "MD, PhD",
    photo:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Dr. Wendy Yonas",
    specialty: "Internal Medicine",
    credential: "MD",
    photo:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Dr. Farah Aziz",
    specialty: "Dermatology",
    credential: "MD",
    photo:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Orthopedics",
    credential: "MD, FAAOS",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Dr. Sarah Klein",
    specialty: "Cardiology",
    credential: "MD, PhD",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80&auto=format&fit=crop",
  },
];

// Tailwind-safe breakpoint → visible card count
function useCardsPerView() {
  const [cards, setCards] = useState(3);
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 640) setCards(1);
      else if (w < 1024) setCards(2);
      else setCards(3);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  return cards;
}

export default function Doctors() {
  const cardsPerView = useCardsPerView();
  const maxIndex = Math.max(0, DOCTORS.length - cardsPerView);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const autoplayRef = useRef(null);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const goTo = useCallback(
    (next) => {
      setDirection(next > index ? 1 : -1);
      setIndex(Math.min(Math.max(next, 0), maxIndex));
    },
    [index, maxIndex]
  );

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }, [maxIndex]);

  // autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(next, 4500);
    return () => clearInterval(autoplayRef.current);
  }, [next]);

  const pause = () => clearInterval(autoplayRef.current);
  const resume = () => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(next, 4500);
  };

  const trackShift = (100 / cardsPerView) * index;

  return (
    <section
      className="relative overflow-hidden py-20 px-4 sm:px-8 bg-[url(/bg/mobilebg2.webp)] lg:bg-[url(/bg/bg2.webp)] bg-cover bg-center bg-no-repeat"
      style={{
        fontFamily:
          "'Poppins','Inter',ui-sans-serif,system-ui,-apple-system,sans-serif",
      }}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* ambient decoration, echoing the clinic's soft radial glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: "#DCE9FB" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{ background: "#DCE9FB" }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Eyebrow + heading, matching the page's section header pattern */}
        <div className="mb-12 flex flex-col items-center text-center">
          <span
            className="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide"
            style={{ background: "#E3ECFB", color: "#1F4FA3" }}
          >
            <Stethoscope size={14} strokeWidth={2.5} />
            DOCTOR &amp; STAFF
          </span>
          <h2
            className="text-3xl font-bold sm:text-4xl"
            style={{ color: "#0B2B5C" }}
          >
            Expert Doctor &amp; Staff Team
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-500 sm:text-base">
            Board-certified physicians dedicated to whole-body,
            whole-family care — swipe through to meet the team.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={(e, info) => {
                if (info.offset.x < -60) next();
                else if (info.offset.x > 60) prev();
              }}
              animate={{ x: `-${trackShift}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
            >
              {DOCTORS.map((doc, i) => (
                <div
                  key={doc.name}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  <DoctorCard doctor={doc} active={i === index} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Prev / Next controls */}
          <button
            aria-label="Previous doctor"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 hidden h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition hover:scale-105 sm:flex"
            style={{ color: "#1F4FA3" }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label="Next doctor"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 hidden h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition hover:scale-105 sm:flex"
            style={{ color: "#1F4FA3" }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Mobile controls + dot indicators */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Previous doctor"
            onClick={prev}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/5 sm:hidden"
            style={{ color: "#1F4FA3" }}
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 24 : 8,
                  background: i === index ? "#1F4FA3" : "#C7D8F2",
                }}
              />
            ))}
          </div>

          <button
            aria-label="Next doctor"
            onClick={next}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/5 sm:hidden"
            style={{ color: "#1F4FA3" }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

function DoctorCard({ doctor, active }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{
        scale: active ? 1 : 0.97,
        opacity: active ? 1 : 0.85,
      }}
      transition={{ duration: 0.4 }}
      className="group relative flex h-[420px] flex-col overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5"
      style={{ background: "#0B2B5C" }}
    >
      <img
        src={doctor.photo}
        alt={doctor.name}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* base gradient for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,43,92,0) 45%, rgba(11,43,92,0.85) 100%)",
        }}
      />

      {/* social icons — slide in on hover, echoing the page's doctor cards */}
      <motion.div
        initial={false}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -8 }}
        transition={{ duration: 0.25 }}
        className="absolute left-4 top-4 flex gap-2"
      >
        {[
            '/icons/communication.png',
            '/icons/linkedin.png'
        ].map((icon, i) => (
          <span
            key={i}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F4FA3] shadow-sm backdrop-blur"
          >
            <img src={icon} alt="Social Icons" className="h-full w-full object-cover"/>
          </span>
        ))}
      </motion.div>

      {/* frosted name badge, styled after the reference card layout */}
      <div className="absolute inset-x-3 bottom-3">
        <div
          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 backdrop-blur-md"
          style={{
            background: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(255,255,255,0.6)",
          }}
        >
          <div className="min-w-0">
            <p
              className="truncate text-base font-semibold"
              style={{ color: "#0B2B5C" }}
            >
              {doctor.name}
            </p>
            <p className="truncate text-xs text-slate-500">
              {doctor.specialty}
            </p>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{ background: "#E3ECFB", color: "#1F4FA3" }}
          >
            {doctor.credential}
          </span>
        </div>
      </div>
    </motion.div>
  );
}