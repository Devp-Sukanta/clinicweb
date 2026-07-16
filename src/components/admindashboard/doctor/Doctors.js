import { useEffect, useMemo, useState } from "react";
import DoctorToolbar from "./DoctorToolbar";
import DoctorTable from "./Doctortable";
import Offcanvas from "@/components/Offcanvas";
import AddOrEditDoctor from "./AddorEditDoctor";
import { ApiRequests } from "@/utils/ApiRequests";
import { errorToast, successToast } from "@/utils/Alerts";
import DoctorDetails from "./DoctorDetails";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [mode, setMode] = useState("add");
  const [viewDoctor, setViewDoctor] = useState({ status: false, doctor: null });
  const [deleting, setDeleting] = useState(false)


  const fetchDoctors = async () => {
    try {
      const res = await ApiRequests("/doctor/all", "GET", {}, {});
      if (res?.success) {
        successToast(res?.message);
        setDoctors(res?.data);
      } else {
        errorToast(res?.message)
      }
    } catch (error) {
      errorToast(error?.message)
    }
  }

  useEffect(() => {
    fetchDoctors()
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

  const refreshDoctors = async () => {
    await fetchDoctors()
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedDoctor(null);
    setMode("add");
  };

  const closeViewDoctor = () => {
    setViewDoctor({ status: false, doctor: null })
  }

  const deleteDoctor = async (id) => {
    setDeleting(true);
    try {
      const res = await ApiRequests(`/doctor/delete/${id}`, "DELETE", {}, {});
      if (res?.success) {
        successToast(res?.message);
        refreshDoctors();
      } else {
        errorToast(res?.message)
      }
    } catch (error) {
      errorToast(error.message)
    }
    setDeleting(false);
  }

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
        onView={(doctor) => {
          setViewDoctor({ status: true, doctor: doctor });
        }}
        onEdit={(doctor) => {
          setMode("edit");
          setSelectedDoctor(doctor);
          setDrawerOpen(true);
        }}
        onDelete={(doctor) => deleteDoctor(doctor?._id)}
        deleteLoading={deleting}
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
        <AddOrEditDoctor mode={mode} doctor={selectedDoctor} onCancel={closeDrawer} refresh={refreshDoctors} />
      </Offcanvas>

      <Offcanvas
        open={viewDoctor.status}
        onClose={closeViewDoctor}
        title={"Doctor Details"}
        size="lg"
      >
        <DoctorDetails doctor={viewDoctor.doctor} onClose={closeViewDoctor} />
      </Offcanvas>

    </div>
  );
}