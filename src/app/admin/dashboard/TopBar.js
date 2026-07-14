import React from 'react';
import { Menu, Bell, Flame, Trophy, Search } from 'lucide-react';


const TopBar = ({ toggleSidebar, user }) => {
  return (
    <header className="h-20 bg-white/50 backdrop-blur-md border-b border-[#E5E7EB] sticky top-0 z-30 px-6">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="lg:hidden p-2 text-[#1F2937]/50 hover:text-[#1F2937] hover:bg-[#E5E7EB]/50 rounded-xl transition-all"
          >
            <Menu className="w-6 h-6" />
          </button>
          
        </div>

        <div className="flex items-center gap-2 md:gap-6">
        
          <button className="relative p-2 text-[#1F2937]/50 hover:text-[#1F2937] hover:bg-[#E5E7EB]/50 rounded-xl transition-all">
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

         
        </div>
      </div>
    </header>
  );
};

export default TopBar;
