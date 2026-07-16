// import { motion } from "framer-motion";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   BadgeIndianRupee,
//   Clock3,
//   UserRound,
//   GraduationCap,
//   Stethoscope,
//   CalendarDays,
//   CheckCircle2,
//   Circle,
//   Mars,
//   Venus,
//   ShieldCheck,
//   X,
// } from "lucide-react";

// /**
//  * ---------------------------------------------------------------------------
//  * DESIGN NOTE
//  * ---------------------------------------------------------------------------
//  * Signature idea: the hero reads like a physician's CREDENTIAL BADGE rather
//  * than a generic gradient banner — a dashed "stitched" photo frame, a wax
//  * -seal style verified mark, and a mono data readout for the vitals a
//  * patient actually scans first (fee, experience, slot length).
//  *
//  * Type system:
//  *   Display  — "Fraunces" (falls back to Georgia)  → doctor's name only
//  *   Body     — "Inter" (falls back to system-ui)   → everything readable
//  *   Data/Mono— "IBM Plex Mono" (falls back to menlo)→ numbers & labels
//  *
//  * Add these once, wherever you load fonts app-wide:
//  *   <link rel="preconnect" href="https://fonts.googleapis.com" />
//  *   <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" />
//  *
//  * Palette:
//  *   ink        #0B1220   primary text
//  *   ink-soft   #51607A   secondary text
//  *   paper      #F5F7F8   page background (cool, not the usual cream)
//  *   line       #E3E8EE   hairline borders
//  *   accent     #2563EB   clinical blue — the one bold color
//  *   accent-tint#EAF2FE   pale blue fills
//  *   gold       #B45309   fee / currency emphasis only
//  *   good       #15803D   active
//  *   bad        #B91C1C   inactive
//  * ---------------------------------------------------------------------------
//  */

// const WEEK_ORDER = [
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
//   "Sunday",
// ];

// export default function DoctorDetails({ doctor, onClose }) {
//   if (!doctor) return null;

//   const isFemale = String(doctor.gender).toLowerCase() === "female";

//   const availabilityByDay = new Map(
//     (doctor.availability || []).map((slot) => [slot.day, slot])
//   );

//   return (
//     <div
//       className="space-y-6"
//       style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "#0B1220" }}
//     >
//       {/* ============================================================= */}
//       {/* HERO — credential badge                                       */}
//       {/* ============================================================= */}

//       <motion.div
//         initial={{ opacity: 0, y: 16 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//         className="relative overflow-hidden rounded-[28px] border"
//         style={{ borderColor: "#E3E8EE", background: "#FFFFFF" }}
//       >
//         {/* thin blue spine — the one bold color, used once */}
//         <div
//           className="absolute inset-y-0 left-0 w-1.5"
//           style={{ background: "#2563EB" }}
//         />

//         <div className="relative flex flex-col gap-8 p-8 lg:flex-row lg:items-center">
//           {/* Photo, stitched frame */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="relative mx-auto shrink-0 lg:mx-0"
//           >
//             <div
//               className="rounded-full p-[6px]"
//               style={{
//                 border: "2px dashed #BFD7FB",
//               }}
//             >
//               <img
//                 src={
//                   doctor.profileImage ||
//                   "https://ui-avatars.com/api/?background=0F6E64&color=fff&name=Doctor"
//                 }
//                 alt={doctor.name}
//                 className="h-36 w-36 rounded-full object-cover"
//                 style={{ boxShadow: "0 8px 24px -8px rgba(37,99,235,0.35)" }}
//               />
//             </div>

//             {/* verified seal */}
//             {doctor.isActive && (
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
//                 animate={{ opacity: 1, scale: 1, rotate: 0 }}
//                 transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 16 }}
//                 className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full text-white"
//                 style={{ background: "#2563EB", boxShadow: "0 0 0 4px #FFFFFF" }}
//                 title="Active & verified"
//               >
//                 <ShieldCheck size={20} />
//               </motion.div>
//             )}
//           </motion.div>

//           {/* Identity block */}
//           <div className="flex-1 text-center lg:text-left">
//             <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
//               <span
//                 className="text-[11px] font-semibold uppercase tracking-[0.14em]"
//                 style={{ color: "#2563EB" }}
//               >
//                 Physician Profile
//               </span>
//               <StatusPill active={doctor.isActive} />
//             </div>

//             <h1
//               className="mt-2 text-[2.5rem] leading-tight"
//               style={{
//                 fontFamily: "'Fraunces', Georgia, serif",
//                 fontWeight: 600,
//                 color: "#0B1220",
//               }}
//             >
//               {doctor.name}
//             </h1>

//             <div
//               className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-base lg:justify-start"
//               style={{ color: "#51607A" }}
//             >
//               <Stethoscope size={17} />
//               <span className="font-medium">{doctor.specialization}</span>
//               <span aria-hidden style={{ color: "#C7D0DB" }}>
//                 •
//               </span>
//               <GraduationCap size={17} />
//               <span>{doctor.qualification}</span>
//             </div>

//             {/* vitals readout, mono */}
//             <motion.div
//               initial="hidden"
//               animate="show"
//               variants={{
//                 hidden: {},
//                 show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
//               }}
//               className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
//             >
//               <VitalChip icon={<Clock3 size={14} />} value={`${doctor.experience} yrs exp`} />
//               <VitalChip icon={<BadgeIndianRupee size={14} />} value={`₹${doctor.consultationFee}`} emphasize />
//               <VitalChip icon={<UserRound size={14} />} value={doctor.gender} />
//               <VitalChip icon={<CalendarDays size={14} />} value={`${doctor.slotDuration} min slots`} />
//             </motion.div>
//           </div>
//         </div>
//       </motion.div>

//       {/* ============================================================= */}
//       {/* CONTACT                                                        */}
//       {/* ============================================================= */}

//       <Section title="Contact" eyebrow="Reach the clinic">
//         <div className="grid gap-4 md:grid-cols-2">
//           <InfoCard icon={<Mail size={18} />} title="Email" value={doctor.email} />
//           <InfoCard icon={<Phone size={18} />} title="Phone" value={doctor.phone} />
//           <div className="md:col-span-2">
//             <InfoCard icon={<MapPin size={18} />} title="Clinic address" value={doctor.address} />
//           </div>
//         </div>
//       </Section>

//       {/* ============================================================= */}
//       {/* ABOUT                                                          */}
//       {/* ============================================================= */}

//       <Section title="About" eyebrow="In their own words">
//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-[15px] leading-8"
//           style={{ color: "#51607A" }}
//         >
//           {doctor.about || "No description has been provided for this doctor yet."}
//         </motion.p>
//       </Section>

//       {/* ============================================================= */}
//       {/* PROFESSIONAL INFORMATION                                       */}
//       {/* ============================================================= */}

//       <Section title="Credentials" eyebrow="Professional information">
//         <div className="grid gap-4 md:grid-cols-2">
//           <InfoCard icon={<Stethoscope size={18} />} title="Specialization" value={doctor.specialization} />
//           <InfoCard icon={<GraduationCap size={18} />} title="Qualification" value={doctor.qualification} />
//           <InfoCard icon={<Clock3 size={18} />} title="Experience" value={`${doctor.experience || 0} years`} />
//           <InfoCard
//             icon={isFemale ? <Venus size={18} /> : <Mars size={18} />}
//             title="Gender"
//             value={doctor.gender}
//           />
//         </div>
//       </Section>

//       {/* ============================================================= */}
//       {/* WEEKLY AVAILABILITY — real sequence, so a week strip earns it  */}
//       {/* ============================================================= */}

//       <Section title="Availability" eyebrow="Weekly consultation hours">
//         {doctor.availability?.length ? (
//           <motion.div
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true }}
//             variants={{
//               hidden: {},
//               show: { transition: { staggerChildren: 0.05 } },
//             }}
//             className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7"
//           >
//             {WEEK_ORDER.map((day) => {
//               const slot = availabilityByDay.get(day);
//               return (
//                 <motion.div
//                   key={day}
//                   variants={{
//                     hidden: { opacity: 0, y: 10 },
//                     show: { opacity: 1, y: 0 },
//                   }}
//                   whileHover={slot ? { y: -3 } : undefined}
//                   className="flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-colors"
//                   style={
//                     slot
//                       ? { borderColor: "#BFD7FB", background: "#EEF4FE" }
//                       : { borderColor: "#E3E8EE", background: "#FBFCFD" }
//                   }
//                 >
//                   <span
//                     className="text-[11px] font-semibold uppercase tracking-wide"
//                     style={{ color: slot ? "#2563EB" : "#9AA6B6" }}
//                   >
//                     {day.slice(0, 3)}
//                   </span>

//                   {slot ? (
//                     <CheckCircle2 size={18} style={{ color: "#2563EB" }} />
//                   ) : (
//                     <Circle size={18} style={{ color: "#C7D0DB" }} />
//                   )}

//                   <span
//                     className="text-[13px] leading-tight"
//                     style={{
//                       fontFamily: "'IBM Plex Mono', Menlo, monospace",
//                       color: slot ? "#0B1220" : "#B7C0CC",
//                     }}
//                   >
//                     {slot ? `${slot.startTime}–${slot.endTime}` : "Unavailable"}
//                   </span>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         ) : (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="rounded-2xl border-2 border-dashed p-10 text-center"
//             style={{ borderColor: "#E3E8EE" }}
//           >
//             <CalendarDays size={40} className="mx-auto" style={{ color: "#C7D0DB" }} />
//             <h3 className="mt-4 text-lg font-semibold" style={{ color: "#0B1220" }}>
//               No availability added
//             </h3>
//             <p className="mt-2 text-sm" style={{ color: "#51607A" }}>
//               This doctor hasn't configured weekly consultation timings.
//             </p>
//           </motion.div>
//         )}
//       </Section>

//       {/* ============================================================= */}
//       {/* FOOTER                                                         */}
//       {/* ============================================================= */}

//       <div className="flex justify-end pb-1 pt-1">
//         <motion.button
//           whileHover={{ y: -1 }}
//           whileTap={{ scale: 0.97 }}
//           onClick={onClose}
//           className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
//           style={{ background: "#0B1220" }}
//         >
//           <X size={16} />
//           Close profile
//         </motion.button>
//       </div>
//     </div>
//   );
// }

// /* ================================================================= */
// /* Building blocks                                                    */
// /* ================================================================= */

// function Section({ title, eyebrow, children }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-60px" }}
//       transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
//       className="rounded-[24px] border bg-white p-7"
//       style={{ borderColor: "#E3E8EE" }}
//     >
//       <div className="mb-5 flex items-baseline gap-3">
//         <h2
//           className="text-xl"
//           style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, color: "#0B1220" }}
//         >
//           {title}
//         </h2>
//         {eyebrow && (
//           <span className="text-xs" style={{ color: "#9AA6B6" }}>
//             {eyebrow}
//           </span>
//         )}
//       </div>
//       {children}
//     </motion.div>
//   );
// }

// function InfoCard({ icon, title, value }) {
//   return (
//     <motion.div
//       whileHover={{ y: -2, borderColor: "#2563EB" }}
//       className="flex gap-4 rounded-2xl border p-5 transition-colors"
//       style={{ borderColor: "#E3E8EE", background: "#FBFCFD" }}
//     >
//       <div
//         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
//         style={{ background: "#EAF2FE", color: "#2563EB" }}
//       >
//         {icon}
//       </div>
//       <div className="min-w-0 flex-1">
//         <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "#9AA6B6" }}>
//           {title}
//         </p>
//         <p className="mt-1 truncate text-[15px] font-semibold" style={{ color: "#0B1220" }} title={value || "-"}>
//           {value || "-"}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

// function VitalChip({ icon, value, emphasize }) {
//   return (
//     <motion.div
//       variants={{
//         hidden: { opacity: 0, y: 8 },
//         show: { opacity: 1, y: 0 },
//       }}
//       className="flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px]"
//       style={{
//         fontFamily: "'IBM Plex Mono', Menlo, monospace",
//         borderColor: emphasize ? "#2563EB" : "#E3E8EE",
//         color: emphasize ? "#2563EB" : "#51607A",
//         background: emphasize ? "#EAF2FE" : "#FBFCFD",
//         fontWeight: 600,
//       }}
//     >
//       {icon}
//       {value}
//     </motion.div>
//   );
// }

// function StatusPill({ active }) {
//   return (
//     <span
//       className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
//       style={{
//         background: active ? "#EAF7EF" : "#FDECEC",
//         color: active ? "#15803D" : "#B91C1C",
//       }}
//     >
//       <motion.span
//         className="h-1.5 w-1.5 rounded-full"
//         style={{ background: active ? "#15803D" : "#B91C1C" }}
//         animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
//         transition={active ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : undefined}
//       />
//       {active ? "Active" : "Inactive"}
//     </span>
//   );
// }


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
  ShieldCheck,
  X,
} from "lucide-react";

/**
 * ---------------------------------------------------------------------------
 * DESIGN NOTE
 * ---------------------------------------------------------------------------
 * Signature idea: the hero reads like a physician's CREDENTIAL BADGE rather
 * than a generic gradient banner — a dashed "stitched" photo frame, a wax
 * -seal style verified mark, and a mono data readout for the vitals a
 * patient actually scans first (fee, experience, slot length).
 *
 * Type system:
 *   Display  — "Fraunces" (falls back to Georgia)  → doctor's name only
 *   Body     — "Inter" (falls back to system-ui)   → everything readable
 *   Data/Mono— "IBM Plex Mono" (falls back to menlo)→ numbers & labels
 *
 * Add these once, wherever you load fonts app-wide:
 *   <link rel="preconnect" href="https://fonts.googleapis.com" />
 *   <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet" />
 *
 * Palette:
 *   ink        #0B1220   primary text
 *   ink-soft   #51607A   secondary text
 *   paper      #F5F7F8   page background (cool, not the usual cream)
 *   line       #E3E8EE   hairline borders
 *   accent     #2563EB   clinical blue — the one bold color
 *   accent-tint#EAF2FE   pale blue fills
 *   gold       #B45309   fee / currency emphasis only
 *   good       #15803D   active
 *   bad        #B91C1C   inactive
 * ---------------------------------------------------------------------------
 */

const WEEK_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function DoctorDetails({ doctor, onClose }) {
  if (!doctor) return null;

  const isFemale = String(doctor.gender).toLowerCase() === "female";

  const availabilityByDay = new Map(
    (doctor.availability || []).map((slot) => [slot.day, slot])
  );

  return (
    <div
      className="space-y-6"
      style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "#0B1220" }}
    >
      {/* ============================================================= */}
      {/* HERO — credential badge                                       */}
      {/* ============================================================= */}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[28px] border"
        style={{ borderColor: "#E3E8EE", background: "#FFFFFF" }}
      >
        {/* thin blue spine — the one bold color, used once */}
        <div
          className="absolute inset-y-0 left-0 w-1.5"
          style={{ background: "#2563EB" }}
        />

        <div className="relative flex flex-col gap-8 p-8 lg:flex-row lg:items-center">
          {/* Photo, stitched frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto shrink-0 lg:mx-0"
          >
            <div
              className="rounded-full p-[6px]"
              style={{
                border: "2px dashed #BFD7FB",
              }}
            >
              <img
                src={
                  doctor.profileImage ||
                  "https://ui-avatars.com/api/?background=0F6E64&color=fff&name=Doctor"
                }
                alt={doctor.name}
                className="h-36 w-36 rounded-full object-cover"
                style={{ boxShadow: "0 8px 24px -8px rgba(37,99,235,0.35)" }}
              />
            </div>

            {/* verified seal */}
            {doctor.isActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 16 }}
                className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full text-white"
                style={{ background: "#2563EB", boxShadow: "0 0 0 4px #FFFFFF" }}
                title="Active & verified"
              >
                <ShieldCheck size={20} />
              </motion.div>
            )}
          </motion.div>

          {/* Identity block */}
          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: "#2563EB" }}
              >
                Physician Profile
              </span>
              <StatusPill active={doctor.isActive} />
            </div>

            <h1
              className="mt-2 text-[2.5rem] leading-tight"
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontWeight: 600,
                color: "#0B1220",
              }}
            >
              {doctor.name}
            </h1>

            <div
              className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-base lg:justify-start"
              style={{ color: "#51607A" }}
            >
              <Stethoscope size={17} />
              <span className="font-medium">{doctor.specialization}</span>
              <span aria-hidden style={{ color: "#C7D0DB" }}>
                •
              </span>
              <GraduationCap size={17} />
              <span>{doctor.qualification}</span>
            </div>

            {/* vitals readout, mono */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
              }}
              className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
            >
              <VitalChip icon={<Clock3 size={14} />} value={`${doctor.experience} yrs exp`} />
              <VitalChip icon={<BadgeIndianRupee size={14} />} value={`₹${doctor.consultationFee}`} emphasize />
              <VitalChip icon={<UserRound size={14} />} value={doctor.gender} />
              <VitalChip icon={<CalendarDays size={14} />} value={`${doctor.slotDuration} min slots`} />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ============================================================= */}
      {/* CONTACT                                                        */}
      {/* ============================================================= */}

      <Section title="Contact" eyebrow="Reach the clinic">
        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard icon={<Mail size={18} />} title="Email" value={doctor.email} />
          <InfoCard icon={<Phone size={18} />} title="Phone" value={doctor.phone} />
          <div className="md:col-span-2">
            <InfoCard icon={<MapPin size={18} />} title="Clinic address" value={doctor.address} />
          </div>
        </div>
      </Section>

      {/* ============================================================= */}
      {/* ABOUT                                                          */}
      {/* ============================================================= */}

      <Section title="About" eyebrow="In their own words">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[15px] leading-8"
          style={{ color: "#51607A" }}
        >
          {doctor.about || "No description has been provided for this doctor yet."}
        </motion.p>
      </Section>

      {/* ============================================================= */}
      {/* PROFESSIONAL INFORMATION                                       */}
      {/* ============================================================= */}

      <Section title="Credentials" eyebrow="Professional information">
        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard icon={<Stethoscope size={18} />} title="Specialization" value={doctor.specialization} />
          <InfoCard icon={<GraduationCap size={18} />} title="Qualification" value={doctor.qualification} />
          <InfoCard icon={<Clock3 size={18} />} title="Experience" value={`${doctor.experience || 0} years`} />
          <InfoCard
            icon={isFemale ? <Venus size={18} /> : <Mars size={18} />}
            title="Gender"
            value={doctor.gender}
          />
        </div>
      </Section>

      {/* ============================================================= */}
      {/* WEEKLY AVAILABILITY — real sequence, so a week strip earns it  */}
      {/* ============================================================= */}

      <Section title="Availability" eyebrow="Weekly consultation hours">
        {doctor.availability?.length ? (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.05 } },
            }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WEEK_ORDER.filter((day) => availabilityByDay.has(day)).map((day) => {
              const slot = availabilityByDay.get(day);
              return (
                <motion.div
                  key={day}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 rounded-2xl border px-4 py-3.5"
                  style={{ borderColor: "#BFD7FB", background: "#EEF4FE" }}
                >
                  <CheckCircle2 size={18} style={{ color: "#2563EB" }} className="shrink-0" />

                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold" style={{ color: "#0B1220" }}>
                      {day}
                    </p>
                    <p
                      className="text-[13px]"
                      style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#2563EB" }}
                    >
                      {slot.startTime}–{slot.endTime}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border-2 border-dashed p-10 text-center"
            style={{ borderColor: "#E3E8EE" }}
          >
            <CalendarDays size={40} className="mx-auto" style={{ color: "#C7D0DB" }} />
            <h3 className="mt-4 text-lg font-semibold" style={{ color: "#0B1220" }}>
              No availability added
            </h3>
            <p className="mt-2 text-sm" style={{ color: "#51607A" }}>
              This doctor hasn't configured weekly consultation timings.
            </p>
          </motion.div>
        )}
      </Section>

      {/* ============================================================= */}
      {/* FOOTER                                                         */}
      {/* ============================================================= */}

      <div className="flex justify-end pb-1 pt-1">
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={onClose}
          className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
          style={{ background: "#0B1220" }}
        >
          <X size={16} />
          Close profile
        </motion.button>
      </div>
    </div>
  );
}

/* ================================================================= */
/* Building blocks                                                    */
/* ================================================================= */

function Section({ title, eyebrow, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[24px] border bg-white p-7"
      style={{ borderColor: "#E3E8EE" }}
    >
      <div className="mb-5 flex items-baseline gap-3">
        <h2
          className="text-xl"
          style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, color: "#0B1220" }}
        >
          {title}
        </h2>
        {eyebrow && (
          <span className="text-xs" style={{ color: "#9AA6B6" }}>
            {eyebrow}
          </span>
        )}
      </div>
      {children}
    </motion.div>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{ y: -2, borderColor: "#2563EB" }}
      className="flex gap-4 rounded-2xl border p-5 transition-colors"
      style={{ borderColor: "#E3E8EE", background: "#FBFCFD" }}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
        style={{ background: "#EAF2FE", color: "#2563EB" }}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "#9AA6B6" }}>
          {title}
        </p>
        <p className="mt-1 truncate text-[15px] font-semibold" style={{ color: "#0B1220" }} title={value || "-"}>
          {value || "-"}
        </p>
      </div>
    </motion.div>
  );
}

function VitalChip({ icon, value, emphasize }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0 },
      }}
      className="flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px]"
      style={{
        fontFamily: "'IBM Plex Mono', Menlo, monospace",
        borderColor: emphasize ? "#2563EB" : "#E3E8EE",
        color: emphasize ? "#2563EB" : "#51607A",
        background: emphasize ? "#EAF2FE" : "#FBFCFD",
        fontWeight: 600,
      }}
    >
      {icon}
      {value}
    </motion.div>
  );
}

function StatusPill({ active }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{
        background: active ? "#EAF7EF" : "#FDECEC",
        color: active ? "#15803D" : "#B91C1C",
      }}
    >
      <motion.span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: active ? "#15803D" : "#B91C1C" }}
        animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
        transition={active ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : undefined}
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}