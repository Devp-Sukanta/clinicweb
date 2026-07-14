'use client'

import { useState, useRef, useEffect } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import { ArrowRight, Clock, Sparkles } from "lucide-react";

const POSTS = [
  {
    tag: "Neuroscience",
    readTime: "6 min read",
    title: "5 Everyday Habits to Keep Your Blood Pressure in Check",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    tag: "Wellbeing",
    readTime: "4 min read",
    title: "Mindfulness Techniques to Lower Everyday Stress",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
  },
  {
    tag: "Nutrition",
    readTime: "5 min read",
    title: "Reading a Food Label in Under 10 Seconds",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
  },
  {
    tag: "Sleep",
    readTime: "7 min read",
    title: "Why Your 11pm Scroll Is Wrecking Tomorrow's Focus",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=800&auto=format&fit=crop",
  },
  {
    tag: "Movement",
    readTime: "3 min read",
    title: "The 20-Minute Walk That Beats a Gym Membership",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
  {
    tag: "Checkups",
    readTime: "8 min read",
    title: "What Your Annual Bloodwork Is Actually Telling You",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop",
  },
];

function BlogCard({ post }) {
  return (
    <div className="group flex h-[380px] w-[320px] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(15,23,42,0.10)]">
      <div className="relative h-44 w-full shrink-0 overflow-hidden">
        <img
          src={post.image}
          alt=""
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
          {post.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug tracking-tight text-slate-900">
          {post.title}
        </h3>

        <div className="mt-auto flex flex-col gap-3 pt-4">
          <div className="border-t border-slate-100" />
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              <Clock size={15} strokeWidth={2} />
              {post.readTime}
            </span>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
            >
              Read
              <ArrowRight
                size={15}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ posts, speed, reverse = false }) {
  const trackRef = useRef(null);
  const offset = useRef(reverse ? -9999 : 0);
  const [paused, setPaused] = useState(false);
  const [setWidth, setSetWidth] = useState(0);

  // measure the width of a single set of cards (we render 3 copies)
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setSetWidth(trackRef.current.scrollWidth / 3);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (setWidth && offset.current === -9999) {
      offset.current = -setWidth;
    }
  }, [setWidth]);

  useAnimationFrame((_, delta) => {
    if (paused || !setWidth) return;
    const dir = reverse ? 1 : -1;
    offset.current += dir * speed * (delta / 1000);

    if (!reverse && offset.current <= -setWidth) {
      offset.current += setWidth;
    }
    if (reverse && offset.current >= 0) {
      offset.current -= setWidth;
    }

    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${offset.current}px)`;
    }
  });

  const tripled = [...posts, ...posts, ...posts];

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
        {tripled.map((post, i) => (
          <BlogCard key={i} post={post} />
        ))}
      </div>

      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#eef4fc] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#eef4fc] to-transparent sm:w-32" />
    </div>
  );
}

export default function BlogCarousel() {
  return (
    <section className="w-full bg-[#eef4fc] px-6 py-20 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700"
          >
            <Sparkles size={15} className="text-blue-700" strokeWidth={2} />
            Blog & news
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            Health insights from <span className="text-blue-700">our clinic</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-3 text-base text-slate-500"
          >
            Practical guidance from our clinicians, written for real life.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-14"
        >
          <MarqueeRow posts={POSTS} speed={26} />
        </motion.div>
      </div>
    </section>
  );
}