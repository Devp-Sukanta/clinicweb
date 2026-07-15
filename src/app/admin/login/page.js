"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Eye, EyeOff, ShieldCheck, RefreshCw, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ApiRequests } from "@/utils/ApiRequests";

// Simple math captcha generator
function generateCaptcha() {
  const a = Math.floor(Math.random() * 60) + 10;
  const b = Math.floor(Math.random() * 20) + 5;
  return { a, b, answer: a + b };
}

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captcha, setCaptcha] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { fetchMe } = useAuth();
  const router = useRouter();

  // Generate the captcha only on the client, after mount, so the
  // server-rendered markup and the first client render always match.
  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your admin or email ID.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    if (!captcha || Number(captchaInput) !== captcha.answer) {
      setError("Captcha answer is incorrect. Please try again.");
      refreshCaptcha();
      return;
    }

    setLoading(true);
    // Simulated auth request
    // setTimeout(() => {
    //   setLoading(false);
    //   localStorage.setItem("authToken", "aiofudhifhbsjd");
    //   setSuccess(true);
    //   router.replace("/admin/dashboard")
    // }, 1400);

    try {
      const res = await ApiRequests('/user/login', "POST", { email, password }, {});
      if (res.success) {
        await fetchMe();
        setSuccess(true)
        router.replace("/admin/dashboard")
      } else {
        setError(res?.message)
      }
    } catch (err) {
      console.log(err, 'logout user error');
      setError(err?.message)
    }

    setLoading(false)

  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center overflow-hidden bg-[#1a1208] p-4 sm:p-6">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=2400&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Form */}
        <div className="bg-white px-6 py-10 sm:px-10 sm:py-12 flex flex-col justify-center">
          <div className="flex flex-col items-center mb-6">
            <div className="h-14 w-14 rounded-full bg-amber-100 flex items-center justify-center mb-3">
              <ShieldCheck className="h-7 w-7 text-amber-600" strokeWidth={2} />
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-amber-700 tracking-wide">
              Admin Login
            </h1>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                  <ShieldCheck className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-gray-800 font-medium">Login successful</p>
                <p className="text-sm text-gray-500 mt-1">
                  Redirecting to the admin dashboard&hellip;
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* User ID */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">
                    Admin ID <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center border border-amber-300 rounded-md px-3 focus-within:ring-2 focus-within:ring-amber-400 transition">
                    <User className="h-4 w-4 text-gray-400 shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Admin ID"
                      className="w-full px-3 py-2.5 text-sm text-black outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center border border-amber-300 rounded-md px-3 focus-within:ring-2 focus-within:ring-amber-400 transition">
                    <Lock className="h-4 w-4 text-gray-400 shrink-0" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Password"
                      className="w-full px-3 py-2.5 text-sm text-black outline-none placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="text-gray-400 hover:text-gray-600 transition shrink-0"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <label className="block text-sm text-gray-700 mb-1.5">
                    Security Captcha <span className="text-red-500">*</span>
                  </label>

                  {/* Captcha display */}
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="flex-1 h-12 rounded-md flex items-center justify-center gap-2 text-lg sm:text-xl font-mono font-bold tracking-widest text-sky-300 select-none"
                      style={{
                        backgroundColor: "#0f2436",
                        backgroundImage:
                          "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 6px)",
                        border: "1px dashed rgba(180,150,90,0.5)",
                      }}
                    >
                      {captcha ? (
                        <>
                          <span>{captcha.a}</span>
                          <span className="text-amber-300">+</span>
                          <span>{captcha.b}</span>
                          <span className="text-amber-300">=</span>
                          <span>?</span>
                        </>
                      ) : (
                        <span className="text-sm text-sky-300/60">Loading&hellip;</span>
                      )}
                    </div>
                    <motion.button
                      type="button"
                      onClick={refreshCaptcha}
                      disabled={!captcha}
                      whileHover={{ rotate: captcha ? 90 : 0 }}
                      whileTap={{ scale: captcha ? 0.9 : 1 }}
                      transition={{ duration: 0.25 }}
                      className="h-12 w-12 shrink-0 rounded-md border border-gray-200 flex items-center justify-center text-gray-500 hover:text-amber-600 hover:border-amber-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Refresh captcha"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </motion.button>
                  </div>

                  <div className="flex items-center border border-gray-200 rounded-md px-3 focus-within:ring-2 focus-within:ring-amber-400 transition">
                    <ShieldCheck className="h-4 w-4 text-gray-400 shrink-0" />
                    <input
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value)}
                      placeholder="Enter Captcha Text"
                      className="w-full px-3 py-2.5 text-sm text-black text-center outline-none placeholder:text-gray-400 placeholder:tracking-normal tracking-widest"
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-sm text-red-600 -mt-2"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={loading || !captcha}
                  whileHover={{ scale: loading || !captcha ? 1 : 1.01 }}
                  whileTap={{ scale: loading || !captcha ? 1 : 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-medium py-3 rounded-md transition-colors"
                >
                  {loading ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                      className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      Login <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}