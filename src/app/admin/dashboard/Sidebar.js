'use client';

import { useAuth } from "@/hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  Wind,
  Users,
  User as UserIcon,
  Settings,
  LogOut,
  X,
  CreditCard,
  Search,
  Package,
  Home,
  Stethoscope,
  NotebookPen,
  FileUser
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';



const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    // { id: 'courses', label: 'Dasboard', icon: Home },
    // { id: 'explore', label: 'Explore', icon: Search },
    // { id: 'community', label: 'Community', icon: Users },
    { id: 'blogs', label: 'Blogs', icon: NotebookPen },
    { id: 'appointments', label: 'Appointments', icon: FileUser },
    // { id: 'profile', label: 'My Profile', icon: Settings },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  ];

  const router = useRouter();
 const { logout, user } = useAuth();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white/80 backdrop-blur-xl border-r border-[#E5E7EB] p-6">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2 text-[#0159f0]">
            <Stethoscope className="h-7 w-7" strokeWidth={2.5} />
            <span className="text-2xl font-bold tracking-tight">Healthca</span>
          </a>
        </div>
        <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-[#0159f0]/50 hover:text-[#1F2937]">
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              if (window.innerWidth < 1024) setIsOpen(false);
            }}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 ${activeTab === item.id
              ? 'bg-[#0159f0] text-white shadow-lg shadow-purple-800/20 font-medium'
              : 'text-[#1F2937]/60 hover:bg-[#E5E7EB]/50 hover:text-[#1F2937]'
              }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-3 mb-3 p-2 rounded-2xl hover:bg-[#E5E7EB]/30 transition-colors cursor-pointer group">
          <img
            src={'/icons/user.png'}
            alt={"Sukanta"}
            className="w-10 h-10 rounded-full border-2 border-purple-800/20 group-hover:border-[#0159f0] transition-colors"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-[#1F2937] truncate">{"Sukanta"}</p>
            {/* <p className="text-xs text-[#1F2937]/50 truncate">Level {user.level} Practitioner</p> */}
          </div>
        </div>
        <button
          onClick={()=>logout()}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 left-0 w-72 max-w-[80vw]"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
