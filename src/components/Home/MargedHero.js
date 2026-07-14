'use client'

import { motion } from "framer-motion";
import Navbar from "../Navbar";
import Hero from "./Hero";

export default function MergedHero() {
  return (
    <section className="relative overflow-x-hidden bg-[url(/bg/mobilebg3.webp)] lg:bg-[url(/bg/bg3.webp)] bg-cover bg-center bg-no-repeat font-sans">
      {/* Ambient background texture */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-overlay"
      >
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-300 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-indigo-400 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Navbar />
        <Hero />
        <div className="h-16 lg:h-24" />
      </div>
    </section>
  );
}