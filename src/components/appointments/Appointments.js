import { useEffect, useMemo, useState } from "react";
import AppointmentToolbar from "./AppointmentToolbar";
import AppointmentTable from "./AppointmentTable";
import AddOrEditAppointment from "./AddOrEditAppointment";
// import AppointmentDetails from "./AppointmentDetails";

import { ApiRequests } from "@/utils/ApiRequests";
import { successToast, errorToast } from "@/utils/Alerts";
import Offcanvas from "../Offcanvas";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [search, setSearch] = useState("");
  const [doctor, setDoctor] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const [mode, setMode] = useState("add");

  const [viewAppointment, setViewAppointment] = useState({
    status: false,
    appointment: null,
  });

  const [deleting, setDeleting] = useState(false);

  const fetchAppointments = async () => {
    try {
      const res = await ApiRequests(
        "/appointment/all",
        "GET",
        {},
        {}
      );

      if (res?.success) {
        setAppointments(res.data);
      } else {
        errorToast(res.message);
      }
    } catch (error) {
      errorToast(error.message);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await ApiRequests(
        "/doctor/all",
        "GET",
        {},
        {}
      );

      if (res?.success) {
        setDoctors(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((item) => {
      const searchMatch =
        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.email
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.phone
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item._id
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const doctorMatch =
        doctor === ""
          ? true
          : item.doctor?._id === doctor;

      const statusMatch =
        status === ""
          ? true
          : item.status === status;

      const dateMatch =
        date === ""
          ? true
          : new Date(item.appointmentDate)
              .toISOString()
              .split("T")[0] === date;

      return (
        searchMatch &&
        doctorMatch &&
        statusMatch &&
        dateMatch
      );
    });
  }, [
    appointments,
    search,
    doctor,
    status,
    date,
  ]);

  const refreshAppointments = async () => {
    await fetchAppointments();
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedAppointment(null);
    setMode("add");
  };

  const closeViewAppointment = () => {
    setViewAppointment({
      status: false,
      appointment: null,
    });
  };

  const deleteAppointment = async (id) => {
    setDeleting(true);

    try {
      const res = await ApiRequests(
        `/appointment/delete/${id}`,
        "DELETE",
        {},
        {}
      );

      if (res?.success) {
        successToast(res.message);
        refreshAppointments();
      } else {
        errorToast(res.message);
      }
    } catch (error) {
      errorToast(error.message);
    }

    setDeleting(false);
  };

  return (
    <div className="space-y-6 text-black">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-slate-900">
            Appointments
          </h1>

          <p className="mt-1 text-slate-500">
            Manage patient appointments and schedules.
          </p>

        </div>

      </div>

      {/* Toolbar */}

      <AppointmentToolbar
        search={search}
        setSearch={setSearch}
        doctor={doctor}
        setDoctor={setDoctor}
        status={status}
        setStatus={setStatus}
        date={date}
        setDate={setDate}
        doctors={doctors}
        onRefresh={refreshAppointments}
        onAddAppointment={() => {
          setMode("add");
          setSelectedAppointment(null);
          setDrawerOpen(true);
        }}
      />

      {/* Table */}

      <AppointmentTable
        appointments={filteredAppointments}
        deleteLoading={deleting}
        onView={(appointment) => {
          setViewAppointment({
            status: true,
            appointment,
          });
        }}
        onEdit={(appointment) => {
          setMode("edit");
          setSelectedAppointment(appointment);
          setDrawerOpen(true);
        }}
        onDelete={(appointment) =>
          deleteAppointment(appointment._id)
        }
      />

      {/* Add / Edit */}

      <Offcanvas
        open={drawerOpen}
        onClose={closeDrawer}
        title={
          mode === "add"
            ? "Add Appointment"
            : "Edit Appointment"
        }
        size="lg"
      >
        <AddOrEditAppointment
          mode={mode}
          appointment={selectedAppointment}
          doctors={doctors}
          onCancel={closeDrawer}
          refresh={refreshAppointments}
        />
      </Offcanvas>

      {/* Details */}

      {/* <Offcanvas
        open={viewAppointment.status}
        onClose={closeViewAppointment}
        title="Appointment Details"
        size="lg"
      >
        <AppointmentDetails
          appointment={viewAppointment.appointment}
          onClose={closeViewAppointment}
        />
      </Offcanvas> */}

    </div>
  );
}