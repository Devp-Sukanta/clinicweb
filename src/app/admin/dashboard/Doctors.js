import { useEffect, useMemo, useState } from "react";
import { dummyDoctors } from "@/constants/mockdata";
import DoctorToolbar from "./DoctorToolbar";
import DoctorTable from "./Doctortable";
import Offcanvas from "@/components/Offcanvas";
import AddOrEditDoctor from "./AddorEditDoctor";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [mode, setMode] = useState("add");

  useEffect(() => {
    // Later replace with API call
    setDoctors(dummyDoctors);
  }, []);

  const specializations = useMemo(() => {
    return [...new Set(doctors.map((d) => d.specialization))];
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const searchMatch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialization
          .toLowerCase()
          .includes(search.toLowerCase());

      const statusMatch =
        status === ""
          ? true
          : String(doctor.isActive) === status;

      const specializationMatch =
        specialization === ""
          ? true
          : doctor.specialization === specialization;

      return (
        searchMatch &&
        statusMatch &&
        specializationMatch
      );
    });
  }, [doctors, search, status, specialization]);

  const refreshDoctors = () => {
    // API later
    setDoctors(dummyDoctors);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedDoctor(null);
    setMode("add");
  };

  return (
    <div className="space-y-6 text-black">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-slate-900">
            Doctors
          </h1>

          <p className="mt-1 text-slate-500">
            Manage doctors, consultation fees and availability.
          </p>

        </div>

      </div>

      {/* Toolbar */}

      <DoctorToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        specialization={specialization}
        setSpecialization={setSpecialization}
        specializations={specializations}
        onRefresh={refreshDoctors}
        onAddDoctor={() => {
          setMode("add");
          setSelectedDoctor(null);
          setDrawerOpen(true);
        }}
      />

      {/* Table */}

      <DoctorTable
        doctors={filteredDoctors}
        onView={(doctor) => console.log("View", doctor)}
        onEdit={(doctor) => {
          setMode("edit");
          setSelectedDoctor(doctor);
          setDrawerOpen(true);
        }}
        onDelete={(doctor) => console.log("Delete", doctor)}
      />

      {/* Offcanvas */}

      <Offcanvas
        open={drawerOpen}
        onClose={closeDrawer}
        title={
          mode === "add"
            ? "Add Doctor"
            : "Edit Doctor"
        }
        size="lg"
      >
       <AddOrEditDoctor/>
      </Offcanvas>

    </div>
  );
}