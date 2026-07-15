import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  BadgeIndianRupee,
  Clock3,
  UserRound,
  GraduationCap,
  Stethoscope,
  CalendarDays,
  CheckCircle2,
  Mars,
  Venus,
} from "lucide-react";

export default function DoctorDetails({ doctor, onClose }) {
  if (!doctor) return null;

  const stats = [
    {
      icon: <Clock3 size={22} />,
      title: "Experience",
      value: `${doctor.experience || 0} Years`,
    },
    {
      icon: <BadgeIndianRupee size={22} />,
      title: "Consultation Fee",
      value: `₹${doctor.consultationFee || 0}`,
    },
    {
      icon: <UserRound size={22} />,
      title: "Gender",
      value: doctor.gender || "-",
    },
    {
      icon: <CalendarDays size={22} />,
      title: "Slot Duration",
      value: `${doctor.slotDuration || 0} mins`,
    },
  ];

  return (
    <div className="space-y-8">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[30px] bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-xl"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative flex flex-col items-center gap-8 md:flex-row">

          <motion.img
            whileHover={{ scale: 1.05 }}
            src={
              doctor.profileImage ||
              "https://ui-avatars.com/api/?background=2563eb&color=fff&name=Doctor"
            }
            alt={doctor.name}
            className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-2xl"
          />

          <div className="flex-1">

            <div className="flex flex-wrap items-center gap-4">

              <h1 className="text-4xl font-bold tracking-tight">
                {doctor.name}
              </h1>

              <span
                className={`rounded-full border px-4 py-1 text-sm font-semibold backdrop-blur ${
                  doctor.isActive
                    ? "border-green-300 bg-green-400/20"
                    : "border-red-300 bg-red-400/20"
                }`}
              >
                {doctor.isActive ? "Active Doctor" : "Inactive"}
              </span>

            </div>

            <p className="mt-3 flex items-center gap-2 text-xl text-blue-100">
              <Stethoscope size={20} />
              {doctor.specialization || "General Physician"}
            </p>

            <p className="mt-2 flex items-center gap-2 text-blue-200">
              <GraduationCap size={18} />
              {doctor.qualification || "-"}
            </p>

          </div>

        </div>
      </motion.div>

      {/* ================================================= */}
      {/* STATS */}
      {/* ================================================= */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {stats.map((item, index) => (
          <StatCard key={index} {...item} />
        ))}

      </div>

      {/* ================================================= */}
      {/* CONTACT */}
      {/* ================================================= */}

      <Section title="Contact Information">

        <div className="grid gap-5 md:grid-cols-2">

          <InfoCard
            icon={<Mail />}
            title="Email Address"
            value={doctor.email}
          />

          <InfoCard
            icon={<Phone />}
            title="Phone Number"
            value={doctor.phone}
          />

          <div className="md:col-span-2">

            <InfoCard
              icon={<MapPin />}
              title="Clinic Address"
              value={doctor.address}
            />

          </div>

        </div>

      </Section>
            {/* ================================================= */}
      {/* ABOUT */}
      {/* ================================================= */}

      <Section title="About Doctor">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="leading-8 text-slate-600"
        >
          {doctor.about ||
            "No description has been provided for this doctor yet."}
        </motion.p>

      </Section>

      {/* ================================================= */}
      {/* PROFESSIONAL INFORMATION */}
      {/* ================================================= */}

      <Section title="Professional Information">

        <div className="grid gap-5 md:grid-cols-2">

          <InfoCard
            icon={<Stethoscope />}
            title="Specialization"
            value={doctor.specialization}
          />

          <InfoCard
            icon={<GraduationCap />}
            title="Qualification"
            value={doctor.qualification}
          />

          <InfoCard
            icon={<Clock3 />}
            title="Experience"
            value={`${doctor.experience || 0} Years`}
          />

          <InfoCard
            icon={doctor?.gender === "male"? <Mars />:  <Venus />}
            title="Gender"
            value={doctor.gender}
          />

        </div>

      </Section>

      {/* ================================================= */}
      {/* WEEKLY AVAILABILITY */}
      {/* ================================================= */}

      <Section title="Weekly Availability">

        {doctor.availability?.length ? (

          <div className="space-y-4">

            {doctor.availability.map((item, index) => (

              <motion.div
                key={item._id || index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-blue-50 md:flex-row md:items-center md:justify-between"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">

                    <CheckCircle2 size={22} />

                  </div>

                  <div>

                    <h3 className="font-semibold text-slate-900">

                      {item.day}

                    </h3>

                    <p className="text-sm text-slate-500">

                      Available for Consultation

                    </p>

                  </div>

                </div>

                <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-sm">

                  <p className="text-sm text-slate-500">

                    Time Slot

                  </p>

                  <p className="mt-1 font-semibold text-slate-900">

                    {item.startTime} — {item.endTime}

                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        ) : (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center"
          >

            <CalendarDays
              size={45}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 text-lg font-semibold text-slate-700">

              No Availability Added

            </h3>

            <p className="mt-2 text-slate-500">

              This doctor hasn't configured weekly consultation timings.

            </p>

          </motion.div>

        )}

      </Section>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-end pb-2"
      >

        <button
          onClick={onClose}
          className="rounded-2xl bg-slate-900 px-8 py-3 font-medium text-white transition hover:bg-blue-600"
        >
          Close
        </button>

      </motion.div>

    </div>
  );
}



function Section({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm"
    >
      <h2 className="mb-6 text-2xl font-bold text-slate-900">
        {title}
      </h2>

      {children}
    </motion.div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
        {icon}
      </div>

      <h4 className="mt-5 text-sm text-slate-500">
        {title}
      </h4>

      <p className="mt-1 text-xl font-bold text-slate-900">
        {value}
      </p>
    </motion.div>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-blue-50"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
        {icon}
      </div>

      <div className="flex-1">
        <p className="text-sm text-slate-500">
          {title}
        </p>

        <p className="mt-1 font-semibold break-words text-slate-800">
          {value || "-"}
        </p>
      </div>
    </motion.div>
  );
}