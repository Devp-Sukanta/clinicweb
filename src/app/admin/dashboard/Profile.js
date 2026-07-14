import React, { useContext, useEffect, useState } from 'react';
import { motion } from "framer-motion";
import {
  User as UserIcon,
  Edit2,
  Eye,
  EyeOff,
  Mail,
  Phone,
  Lock
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const Profile = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [saving, setSaving] = useState(false);
  const router = useRouter();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
   
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">


      {/* Profile Settings Form */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-[#E5E7EB] shadow-sm"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-serif font-bold text-[#1F2937]">Profile Settings</h3>

        </div>

        <div className="space-y-5">
          {/* Full Name - full width */}
          <div className="relative">
            <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-800/40" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full pl-12 pr-5 py-4 bg-purple-50/40 border-2 border-purple-200/60 rounded-2xl text-[#1F2937] placeholder-[#1F2937]/40 focus:outline-none focus:border-purple-800 focus:bg-white transition-all"
            />
          </div>

          {/* Email & Phone - 2 col */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-800/40" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full pl-12 pr-5 py-4 bg-purple-50/40 border-2 border-purple-200/60 rounded-2xl text-[#1F2937] placeholder-[#1F2937]/40 focus:outline-none focus:border-purple-800 focus:bg-white transition-all disabled:bg-gray-100"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-800/40" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full pl-12 pr-5 py-4 bg-purple-50/40 border-2 border-purple-200/60 rounded-2xl text-[#1F2937] placeholder-[#1F2937]/40 focus:outline-none focus:border-purple-800 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Password & Confirm - 2 col */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-800/40" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pl-12 pr-12 py-4 bg-purple-50/40 border-2 border-purple-200/60 rounded-2xl text-[#1F2937] placeholder-[#1F2937]/40 focus:outline-none focus:border-purple-800 focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-purple-800/60 hover:text-purple-800 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-800/40" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="w-full pl-12 pr-12 py-4 bg-purple-50/40 border-2 border-purple-200/60 rounded-2xl text-[#1F2937] placeholder-[#1F2937]/40 focus:outline-none focus:border-purple-800 focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-purple-800/60 hover:text-purple-800 transition-colors"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Save button - violet gradient */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-4 mt-2 bg-gradient-to-r from-purple-700 via-purple-600 to-violet-500 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-purple-800/30 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <p className="text-xs text-[#1F2937]/40 text-center pt-2">
            Leave password fields empty if you don't want to change it
          </p>
        </div>
      </motion.section>


    </div>
  );
};

export default Profile;