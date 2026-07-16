import { motion } from "framer-motion";
import {
  Eye,
  Pencil,
  Trash2,
  Stethoscope,
  Loader,
} from "lucide-react";

const StatusBadge = ({ active }) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold
      ${
        active
          ? "bg-emerald-100 text-emerald-700"
          : "bg-red-100 text-red-700"
      }`}
  >
    <span
      className={`mr-2 h-2 w-2 rounded-full ${
        active ? "bg-emerald-500" : "bg-red-500"
      }`}
    />
    {active ? "Active" : "Inactive"}
  </span>
);

export default function DoctorTable({
  doctors = [],
  onView,
  onEdit,
  onDelete,
  deleteLoading
}) {
  if (!doctors.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center shadow-sm">
        <Stethoscope
          className="mx-auto mb-4 text-slate-300"
          size={52}
        />

        <h3 className="text-xl font-semibold text-slate-800">
          No Doctors Found
        </h3>

        <p className="mt-2 text-slate-500">
          Doctors you add will appear here.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="overflow-x-auto">
        <table className="min-w-[1100px] w-full">
          <thead className="sticky top-0 bg-slate-50">
            <tr className="border-b border-slate-200">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Specialization
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Experience
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Fee
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Gender
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor, index) => (
              <motion.tr
                key={doctor._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.04,
                }}
                className="border-b border-slate-100 transition hover:bg-slate-50"
              >
                {/* Doctor */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        doctor.profileImage ||
                        "https://ui-avatars.com/api/?name=Doctor"
                      }
                      alt={doctor.name}
                      className="h-14 w-14 rounded-full border object-cover"
                    />

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {doctor.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {doctor.qualification ||
                          "Qualification not added"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Specialization */}
                <td className="px-6 py-5">
                  <span className="font-medium text-slate-700">
                    {doctor.specialization ||
                      "General"}
                  </span>
                </td>

                {/* Experience */}
                <td className="px-6 py-5">
                  <span className="font-medium">
                    {doctor.experience || 0} Years
                  </span>
                </td>

                {/* Fee */}
                <td className="px-6 py-5">
                  <span className="font-semibold text-blue-600">
                    ₹{doctor.consultationFee}
                  </span>
                </td>

                {/* Gender */}
                <td className="px-6 py-5 capitalize">
                  {doctor.gender}
                </td>

                {/* Status */}
                <td className="px-6 py-5">
                  <StatusBadge
                    active={doctor.isActive}
                  />
                </td>

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() =>
                        onView?.(doctor)
                      }
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() =>
                        onEdit?.(doctor)
                      }
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() =>
                        onDelete?.(doctor)
                      }
                      className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-red-500 hover:bg-red-50 hover:text-red-600"
                    >
                      {deleteLoading? <Loader /> : <Trash2 size={18} />}
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}