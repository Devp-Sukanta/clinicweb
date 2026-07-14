import React from 'react';
import { motion} from "framer-motion";
import { 
  Play, 
  ArrowUpRight, 
  Clock, 
  Book, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  Trophy,
  Users
} from 'lucide-react';

const Dashboard = ({ user, courses, meditations }) => {
  const enrolledCourses = courses.filter(c => user.enrolledCourses.includes(c.id));
  const recommendations = courses.filter(c => !user.enrolledCourses.includes(c.id));

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Leads', value: `1.6k`, icon: Users, color: 'text-purple-800', bg: 'bg-purple-800/10' },
          { label: 'Blogs', value: 60, icon: Book, color: 'text-[#B78460]', bg: 'bg-[#B78460]/10' },
          { label: 'Weekly XP', value: '+1,240', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-[#1F2937]/50 text-sm font-medium uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-[#1F2937]">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Continued Learning */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-[#1F2937]">Blogs</h2>
            <button className="text-purple-800 font-semibold flex items-center gap-1 hover:underline group">
              View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => (
              <motion.div 
                key={course.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-4xl overflow-hidden border border-[#E5E7EB] shadow-sm flex flex-col group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-purple-800 uppercase tracking-wider">
                    {course.category}
                  </div>
                </div>
                <div className="p-6 space-y-4 flex-1">
                  <h3 className="text-lg font-bold text-[#1F2937] leading-tight group-hover:text-purple-800 transition-colors">{course.title}</h3>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                      <div className="h-full bg-purple-800" style={{ width: `${course.progress}%` }} />
                    </div>
                    <span className="text-xs font-bold text-[#1F2937]/50">{course.progress}%</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-[#1F2937]/40 font-medium">{course.lessons} Lessons</span>
                    <button className="p-2 bg-[#E5E7EB]/30 rounded-xl text-purple-800 hover:bg-purple-800 hover:text-white transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Quick Practices & Recommendations */}
        <div className="space-y-10">
          {/* Daily Practices */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-[#1F2937]">Trending Blogs</h2>
            <div className="space-y-4">
              {meditations.map((meditation) => (
                <div 
                  key={meditation.id}
                  className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB] hover:border-purple-800 transition-all cursor-pointer group shadow-sm"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 relative">
                    <img src={meditation.thumbnail} alt={meditation.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Play className="w-6 h-6 text-white fill-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="font-bold text-[#1F2937] truncate">{meditation.title}</h4>
                    <p className="text-xs text-[#1F2937]/50">{Math.floor(meditation.duration / 60)} mins • {meditation.category}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#1F2937]/20 group-hover:text-purple-800 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
