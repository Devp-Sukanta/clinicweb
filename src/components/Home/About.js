'use client'


import React, { useEffect, useRef, useState } from "react";
import { Syringe, Clock3, HeartPulse, ArrowRight } from "lucide-react";

/**
 * ABOUT US — HEALTHCARE SECTION
 * Built with React + Tailwind. Animations are hand-rolled with
 * IntersectionObserver + CSS transitions (framer-motion isn't part of the
 * artifact sandbox's available libraries), which keeps bundle size at zero
 * while giving the same scroll-reveal + count-up feel.
 */

// ---- small hook: fires once when the element enters the viewport ----
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

// ---- small hook: animates a number from 0 -> target once triggered ----
function useCountUp(target, trigger, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setValue(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, duration]);

  return value;
}

function StatCard({ variant = "light", icon, value, decimals = 0, suffix = "", label, sublabel, trigger, delay }) {
  const count = useCountUp(value, trigger);
  const display = decimals ? count.toFixed(decimals) : Math.round(count).toLocaleString();

  const isDark = variant === "dark";

  return (
    <div
      className={[
        "rounded-2xl p-5 transition-all duration-700 ease-out will-change-transform",
        isDark ? "bg-[#0B1E3F] text-white shadow-xl shadow-[#0B1E3F]/20" : "bg-[#EEF3FC] text-[#0B1E3F]",
        "hover:-translate-y-1.5 hover:shadow-lg",
        trigger ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      ].join(" ")}
      style={{ transitionDelay: trigger ? `${delay}ms` : "0ms" }}
    >
      <div
        className={[
          "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl",
          isDark ? "bg-white/10" : "bg-white",
        ].join(" ")}
      >
        {icon}
      </div>
      <p className={["text-2xl font-bold leading-none", isDark ? "text-white" : "text-[#0B1E3F]"].join(" ")}>
        {display}
        {suffix}
      </p>
      <p className={["mt-2 text-sm leading-snug", isDark ? "text-white/70" : "text-slate-500"].join(" ")}>
        {label}
        {sublabel ? <><br />{sublabel}</> : null}
      </p>
    </div>
  );
}

export default function About() {
  const [headerRef, headerInView] = useInView(0.3);
  const [imgRef, imgInView] = useInView(0.2);
  const [statsRef, statsInView] = useInView(0.3);

  return (
    <section className="w-full bg-[url(/bg/mobilebg2.webp)] lg:bg-[url(/bg/bg2.webp)] bg-cover bg-center bg-no-repeat px-6 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* ---------------- LEFT: IMAGE ---------------- */}
        <div
          ref={imgRef}
          className={[
            "relative transition-all duration-1000 ease-out",
            imgInView ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-8 scale-[0.97]",
          ].join(" ")}
        >
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop"
              alt="A doctor attentively supporting an elderly patient"
              className="h-[420px] w-full object-cover sm:h-[480px] lg:h-[520px] transition-transform duration-[1400ms] ease-out hover:scale-105"
              style={{ transitionDelay: "0ms" }}
            />
          </div>

          {/* floating card */}
          <div
            className={[
              "absolute bottom-6 left-6 right-6 flex items-start gap-4 rounded-2xl bg-white/90 p-5 shadow-2xl shadow-black/10 backdrop-blur-md sm:right-auto sm:max-w-sm transition-all duration-700 ease-out",
              imgInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
            ].join(" ")}
            style={{ transitionDelay: imgInView ? "550ms" : "0ms" }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FC] text-[#3556F0]">
              <Syringe className="h-5 w-5" strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[#0B1E3F]">Quality Healthcare</h3>
              <p className="mt-1 text-sm leading-snug text-slate-500">
                Careful, attentive treatment guided by evidence and delivered with genuine warmth.
              </p>
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT: CONTENT ---------------- */}
        <div ref={headerRef}>
          <p
            className={[
              "text-sm font-semibold uppercase tracking-[0.2em] text-[#3556F0] transition-all duration-700 ease-out",
              headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
          >
            About Us
          </p>

          <h2
            className={[
              "mt-3 text-4xl font-bold leading-tight text-[#0B1E3F] sm:text-[2.75rem] transition-all duration-700 ease-out",
              headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
            style={{ transitionDelay: headerInView ? "120ms" : "0ms" }}
          >
            Our Practice, Excellent Care, Humane Principles
          </h2>

          <p
            className={[
              "mt-5 max-w-md text-[15px] leading-relaxed text-slate-500 transition-all duration-700 ease-out",
              headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
            style={{ transitionDelay: headerInView ? "220ms" : "0ms" }}
          >
            Every visit is guided by two things: sound medicine and genuine care. Our team takes time to
            listen, explain, and treat each person the way we'd want our own family treated.
          </p>

          {/* stats */}
          <div ref={statsRef} className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            <StatCard
              variant="dark"
              icon={<HeartPulse className="h-5 w-5" strokeWidth={2} />}
              value={8200}
              suffix="+"
              label="Patients"
              sublabel="Recovered"
              trigger={statsInView}
              delay={0}
            />
            <StatCard
              variant="light"
              icon={<Clock3 className="h-5 w-5" strokeWidth={2} />}
              value={8}
              suffix=" min"
              label="Average Waiting"
              sublabel="Time"
              trigger={statsInView}
              delay={140}
            />
            <StatCard
              variant="light"
              icon={<HeartPulse className="h-5 w-5" strokeWidth={2} />}
              value={4.9}
              decimals={1}
              suffix="/5"
              label="Satisfaction"
              sublabel="Rating"
              trigger={statsInView}
              delay={280}
            />
          </div>

          {/* CTA */}
          <button
            className={[
              "group mt-9 inline-flex items-center gap-2 rounded-full bg-[#3556F0] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3556F0]/30 transition-all duration-700 ease-out hover:bg-[#2A46D6] hover:shadow-xl hover:shadow-[#3556F0]/40 active:scale-95",
              headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
            ].join(" ")}
            style={{ transitionDelay: headerInView ? "380ms" : "0ms" }}
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
}