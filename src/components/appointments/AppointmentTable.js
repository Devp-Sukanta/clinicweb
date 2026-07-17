import { motion } from "framer-motion";
import {
  CalendarDays,
  Eye,
  Loader,
  Pencil,
  Trash2,
} from "lucide-react";

const StatusBadge = ({ status }) => {
  const styles = {
    Pending:
      "bg-amber-100 text-amber-700",
    Confirmed:
      "bg-emerald-100 text-emerald-700",
    Completed:
      "bg-blue-100 text-blue-700",
    Cancelled:
      "bg-red-100 text-red-700",
  };

  const dots = {
    Pending: "bg-amber-500",
    Confirmed: "bg-emerald-500",
    Completed: "bg-blue-500",
    Cancelled: "bg-red-500",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] ||
        "bg-slate-100 text-slate-700"
      }`}
    >
      <span
        className={`mr-2 h-2 w-2 rounded-full ${
          dots[status] || "bg-slate-500"
        }`}
      />
      {status}
    </span>
  );
};

export default function AppointmentTable({
  appointments = [],
  onView,
  onEdit,
  onDelete,
  deleteLoading,
}) {
  if (!appointments.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center shadow-sm">

        <CalendarDays
          size={52}
          className="mx-auto mb-4 text-slate-300"
        />

        <h3 className="text-xl font-semibold text-slate-800">
          No Appointments Found
        </h3>

        <p className="mt-2 text-slate-500">
          Appointment records will appear here.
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

        <table className="min-w-337.5 w-full">

          <thead className="sticky top-0 bg-slate-50">

            <tr className="border-b border-slate-200">

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Patient
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Doctor
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Appointment
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Appointment ID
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

            {appointments.map(
              (appointment, index) => (

                <motion.tr
                  key={appointment._id}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay:
                      index * 0.04,
                  }}
                  className="border-b border-slate-100 transition hover:bg-slate-50"
                >

                  {/* Patient */}

                  <td className="px-6 py-5">

                    <div>

                      <h3 className="font-semibold text-slate-900">
                        {appointment.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {appointment.email}
                      </p>

                      <p className="text-sm text-slate-500">
                        {appointment.phone}
                      </p>

                    </div>

                  </td>

                  {/* Doctor */}

                  <td className="px-6 py-5">

                    <div>

                      <p className="font-medium text-slate-800">
                        {appointment.doctor?.name}
                      </p>

                      <p className="text-sm text-slate-500">
                        {appointment.doctor?.specialization ||
                          ""}
                      </p>

                    </div>

                  </td>

                  {/* Date */}

                  <td className="px-6 py-5">

                    <p className="font-medium">

                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}

                    </p>

                    <p className="text-sm text-slate-500">

                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}

                    </p>

                  </td>

                  {/* Appointment ID */}

                  <td className="px-6 py-5">

                    <span className="rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-slate-700">

                      {appointment._id}

                    </span>

                  </td>

                  {/* Status */}

                  <td className="px-6 py-5">

                    <StatusBadge
                      status={
                        appointment.status
                      }
                    />

                  </td>

                  {/* Actions */}

                  <td className="px-6 py-5">

                    <div className="flex items-center justify-center gap-2">

                      <button
                        onClick={() =>
                          onView?.(
                            appointment
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() =>
                          onEdit?.(
                            appointment
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() =>
                          onDelete?.(
                            appointment
                          )
                        }
                        className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-red-500 hover:bg-red-50 hover:text-red-600"
                      >
                        {deleteLoading ? (
                          <Loader
                            size={18}
                            className="animate-spin"
                          />
                        ) : (
                          <Trash2
                            size={18}
                          />
                        )}
                      </button>

                    </div>

                  </td>

                </motion.tr>
              )
            )}

          </tbody>

        </table>

      </div>
    </motion.div>
  );
}