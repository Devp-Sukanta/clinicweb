'use client'

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Headphones, ChevronDown, ArrowRight, Clock } from "lucide-react";
import { ApiRequests } from "@/utils/ApiRequests";
import { errorToast, successToast } from "@/utils/Alerts";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

export default function AppointmentBooking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    doctor: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [appointmentId, setAppointmentId] = useState("");
  const [error, setError] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [drloading, setDrLoading] = useState(false);

  const handleChange = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const fetchDoctors = async () => {
    setDrLoading(true);
    try {
      const res = await ApiRequests("/doctor/list", "GET", {}, {});
      if (res?.success) {
        setDoctors(res?.data);
      } else {
        setError(res?.message || "something went wrong fetching doctor.")
      }
    } catch (error) {
      setError("fetch doctor error ")
    }
    setDrLoading(false);
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSubmitted(false);

      const response = await ApiRequests(`/appointment/book`, "POST",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          doctor: form.doctor,
          appointmentDate: form.date,
          message: form.message,
        },
        {}
      );

      if (response.success) {
        successToast(response?.message);
        setAppointmentId(response.data);
        setSubmitted(true);

        setForm({
          name: "",
          email: "",
          phone: "",
          date: "",
          doctor: "",
          message: "",
        });
      } else {
        errorToast(response?.message || "Something went wrong.");
        setError(response?.message || "Something went wrong.")
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full bg-slate-100 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] shadow-2xl shadow-slate-300/50 lg:grid-cols-2">
        {/* LEFT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden bg-[#0B1543] px-8 py-12 sm:px-12 sm:py-16"
        >
          {/* ambient glow */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          <div className="relative z-10 flex h-full flex-col">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300"
            >
              Booking
            </motion.p>

            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              Book Your Care
              <br />
              Appointment Now
            </motion.h2>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90"
            >
              Tell us a little about what you need and pick a time that works
              for you. A member of our care team will confirm your visit
              within one business day.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              className="mt-10 flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4 backdrop-blur-sm ring-1 ring-white/10"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
                <Headphones size={22} />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-300">Support</p>
                <p className="text-lg font-bold text-white">
                  24/7 Emergency Call
                </p>
              </div>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm"
            >
              <div className="flex items-center justify-between text-slate-200">
                <span className="flex items-center gap-2 font-semibold text-white">
                  <Clock size={15} className="text-indigo-300" />
                  Mon &ndash; Fri
                </span>
                <span className="font-medium text-slate-300">
                  08.00 &ndash; 18.00 pm
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-200">
                <span className="flex items-center gap-2 font-semibold text-white">
                  <Clock size={15} className="text-indigo-300" />
                  Sat &ndash; Sun
                </span>
                <span className="font-medium text-slate-300">
                  09.00 &ndash; 16.00 pm
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-gradient-to-br from-sky-50 via-white to-indigo-50 px-6 py-12 sm:px-10 sm:py-16"
        >
         {!submitted ? <motion.h3
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-8 text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            Book An Appointment
          </motion.h3>: null}

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex h-full min-h-[500px] flex-col items-center justify-center text-center"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h3 className="text-3xl font-bold text-slate-900">
                Appointment Booked!
              </h3>

              <p className="mt-3 max-w-md text-slate-600">
                Your appointment request has been submitted successfully.
                Please save the appointment ID below for future tracking.
              </p>

              <div className="mt-8 w-full rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
                <p className="text-sm font-medium text-slate-600">
                  Appointment ID
                </p>

                <p className="mt-3 break-all rounded-xl bg-white px-4 py-4 font-mono text-lg font-semibold text-indigo-700 shadow-sm">
                  {appointmentId}
                </p>
              </div>

              <p className="mt-5 text-sm text-slate-500">
                Keep this ID safe. You'll need it to track or manage your appointment.
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setAppointmentId("");
                }}
                className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Book Another Appointment
              </button>
            </motion.div>
          ) :

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <Field label="Name" required>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={handleChange("name")}
                      required
                      className={inputClasses}
                    />
                  </Field>
                </motion.div>

                <motion.div custom={2} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <Field label="Email" required>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={handleChange("email")}
                      required
                      className={inputClasses}
                    />
                  </Field>
                </motion.div>

                <motion.div custom={3} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <Field label="Phone" required>
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={handleChange("phone")}
                      required
                      className={inputClasses}
                    />
                  </Field>
                </motion.div>

                <motion.div custom={4} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <Field label="Date" required>
                    <input
                      type="datetime-local"
                      value={form.date}
                      onChange={handleChange("date")}
                      required
                      className={inputClasses}
                    />
                  </Field>
                </motion.div>
              </div>

              <motion.div custom={5} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Field label="Doctor" required>
                  <div className="relative">
                    <select
                      value={form.doctor}
                      onChange={handleChange("doctor")}
                      required
                      className={`${inputClasses} appearance-none pr-10`}
                    >
                      <option value="" disabled>
                        Find Doctors
                      </option>
                      {
                        drloading ?
                          "Loading doctors...." : null
                      }
                      {doctors?.map((d) => (
                        <option key={d?._id} value={d?._id}>
                          {d?.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </Field>
              </motion.div>

              <motion.div custom={6} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Field label="Message">
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange("message")}
                    className={`${inputClasses} resize-none`}
                  />
                </Field>
              </motion.div>

              <motion.div
                custom={7}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="pt-2"
              >
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.03 }}
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors duration-200 ${loading
                    ? "cursor-not-allowed bg-slate-400"
                    : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/25"
                    }`}
                >
                  {loading ? "Booking..." : "Book Appointment"}
                  {!loading && <ArrowRight size={16} />}
                </motion.button>

                {/* {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
                >
                  <p className="font-semibold text-emerald-700">
                    Appointment booked successfully.
                  </p>

                  <p className="mt-2 text-sm text-slate-700">
                    Your Appointment ID:
                  </p>

                  <p className="mt-1 rounded bg-white px-3 py-2 font-mono text-indigo-700 break-all">
                    {appointmentId}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Please save this ID for future appointment tracking.
                  </p>
                </motion.div>
              )} */}

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 text-sm font-medium text-red-600"
                  >
                    {error}
                  </motion.p>
                )}
              </motion.div>
            </form>}
        </motion.div>
      </div>
    </section>
  );
}