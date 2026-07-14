import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  Edit,
  Eye,
  IndianRupee,
  MoreVertical,
  Trash2,
  UserRound,
} from "lucide-react";

const badgeClasses = {
  active:
    "bg-emerald-50 text-emerald-700 border border-emerald-200",
  inactive:
    "bg-red-50 text-red-700 border border-red-200",
};

export default function DoctorCard({
  doctor,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
    >
      {/* Cover */}
      <div className="relative h-24 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
        <button className="absolute right-4 top-4 rounded-xl bg-white/20 p-2 text-white backdrop-blur hover:bg-white/30">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Avatar */}
      <div className="relative px-6">
        <div className="-mt-12 flex justify-center">
          <img
            src={
              doctor.profileImage ||
              "https://ui-avatars.com/api/?background=2563eb&color=fff&name=Doctor"
            }
            alt={doctor.name}
            className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg"
          />
        </div>

        {/* Status */}
        <div className="mt-4 flex justify-center">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              doctor.isActive
                ? badgeClasses.active
                : badgeClasses.inactive
            }`}
          >
            {doctor.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Name */}
        <div className="mt-4 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            {doctor.name}
          </h2>

          <p className="mt-1 text-sm text-blue-600 font-medium">
            {doctor.specialization || "General Physician"}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {doctor.qualification}
          </p>
        </div>

        {/* Info */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <Clock3 size={18} />
              Experience
            </div>

            <span className="font-semibold text-slate-900">
              {doctor.experience} Years
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <IndianRupee size={18} />
              Consultation
            </div>

            <span className="font-semibold text-slate-900">
              ₹{doctor.consultationFee}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <UserRound size={18} />
              Gender
            </div>

            <span className="font-semibold text-slate-900">
              {doctor.gender}
            </span>
          </div>

          <div className="flex items-start justify-between rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={18} />
              Available
            </div>

            <div className="flex flex-wrap justify-end gap-1">
              {doctor.availability?.length ? (
                doctor.availability.slice(0, 3).map((item, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700"
                  >
                    {item.day || item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-400">
                  Not Added
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 grid grid-cols-3 gap-3 pb-6">
          <button
            onClick={() => onView?.(doctor)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={18} />
          </button>

          <button
            onClick={() => onEdit?.(doctor)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-slate-600 transition hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600"
          >
            <Edit size={18} />
          </button>

          <button
            onClick={() => onDelete?.(doctor)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-slate-600 transition hover:border-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}