"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Clinical Intake & Health History",
    desc: "Nec tristique fringilla. It egestas fringilla condimentum purus.",
  },
  {
    number: "02",
    title: "Multidisciplinary Patient Review",
    desc: "Nec tristique fringilla. It egestas fringilla condimentum purus.",
    active: true,
  },
  {
    number: "03",
    title: "Personalised Treatment",
    desc: "Nec tristique fringilla. It egestas fringilla condimentum purus.",
  },
  {
    number: "04",
    title: "Outcome Evaluation & Preventive",
    desc: "Nec tristique fringilla. It egestas fringilla condimentum purus.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[url(/bg/mobilebg2.webp)] lg:bg-[url(/bg/bg2.webp)] bg-cover bg-center bg-no-repeat py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid lg:grid-cols-2 gap-6 items-start">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >
            <p className="uppercase text-blue-700 tracking-widest font-semibold text-sm">
              PROCESS
            </p>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold leading-tight text-gray-900 max-w-xl">
              Take Control Of Your Health With These Simple Steps
            </h2>

            <p className="mt-6 text-gray-500 leading-8 max-w-lg">
              Et phasellus turpis vel fermentum cursus. Cursus mi placerat
              faucibus sapien purus odio arcu in. Amet dui mauris accumsan elit
              nec.
            </p>

            <motion.img
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: .2 }}
              viewport={{ once: true }}
              src="/doctors.webp"
              alt=""
              className="mt-12 w-full max-w-lg object-cover rounded-2xl"
            />
          </motion.div>

          {/* RIGHT */}

          <div className="grid sm:grid-cols-2 gap-4">

            {steps.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * .15,
                  duration: .5
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8
                }}
                className={`group rounded-3xl p-7 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer bg-white hover:bg-[#1E3A8A] text-gray-900 hover:text-white`}
              >

                <div className="flex items-center gap-4">

                  <span
                    className={`text-[42px] font-bold transition-colors text-blue-600 group-hover:text-white`}
                  >
                    {item.number}
                  </span>

                  <div
                    className={`flex-1 h-[2px] bg-blue-200 group-hover:bg-white/40`}
                  />
                </div>

                <h3 className="mt-6 text-[28px] leading-9 font-bold">
                  {item.title}
                </h3>

                <p
                  className={`mt-5 leading-7 transition-colors text-gray-500 group-hover:text-blue-100`}
                >
                  {item.desc}
                </p>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}