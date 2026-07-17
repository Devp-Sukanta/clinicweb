'use client'

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Dashboard from './DashBoard';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import Profile from './Profile';
import { MOCK_USER, MOCK_COURSES, MOCK_MEDITATIONS, MOCK_ORDERS } from '@/constants/mockdata';
import Doctors from '@/components/admindashboard/doctor/Doctors';
import Blogs from '@/components/admindashboard/blogs/Blogs';
import Appointments from '@/components/appointments/Appointments';

export default function PageComponents() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // In a real app, this would be fetched from an API/Firebase
  const user = MOCK_USER;

  const renderContent = () => {
    switch (activeTab) {
      // case 'dashboard':
      //   return <Dashboard user={user} courses={MOCK_COURSES} meditations={MOCK_MEDITATIONS} />;
      // case 'community':
      //   return <Forum posts={MOCK_FORUM_POSTS} />;
      // case 'explore':
      //   return <MeditationSpace meditations={MOCK_MEDITATIONS} />;
      case 'blogs':
        return <Blogs user={user} orders={MOCK_ORDERS} />;
      case 'appointments':
        return <Appointments user={user} orders={MOCK_ORDERS} />;
      case 'doctors':
        return <Doctors />;
      default:
        return <Dashboard user={user} courses={MOCK_COURSES} meditations={MOCK_MEDITATIONS} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] selection:bg-purple-800/20 selection:text-purple-800">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        user={user}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} user={user} />

        <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer info */}
        <footer className="p-8 text-center text-[#1F2937]/20 text-xs font-mono tracking-widest bg-[#E5E7EB]/10 mt-12 border-t border-[#E5E7EB]">
          HealthCa• © 2026
        </footer>
      </div>
    </div>
  );
}
