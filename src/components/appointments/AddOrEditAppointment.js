import { useEffect, useState } from "react";
import { Calendar, Save, X } from "lucide-react";

import { ApiRequests } from "@/utils/ApiRequests";
import {
    errorToast,
    successToast,
} from "@/utils/Alerts";

export default function AddOrEditAppointment({
    mode = "add",
    appointment,
    doctors = [],
    onCancel,
    refresh,
}) {
    const isEdit = mode === "edit";

    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            name: "",
            email: "",
            phone: "",
            doctor: "",
            appointmentDate: "",
            status: "Pending",
            message: "",
        });

    useEffect(() => {
        if (isEdit && appointment) {
            setFormData({
                name: appointment.name || "",
                email: appointment.email || "",
                phone: appointment.phone || "",
                doctor:
                    appointment.doctor?._id || "",
                appointmentDate:
                    appointment.appointmentDate
                        ? new Date(
                            appointment.appointmentDate
                        )
                            .toISOString()
                            .slice(0, 16)
                        : "",
                status:
                    appointment.status ||
                    "Pending",
                message:
                    appointment.message || "",
            });
        }
    }, [appointment, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            let res;

            if (isEdit) {
                res = await ApiRequests(
                    `/appointment/update/${appointment._id}`,
                    "PUT",
                    formData,
                    {}
                );
            } else {
                res = await ApiRequests(
                    "/appointment/book",
                    "POST",
                    formData,
                    {}
                );
            }

            if (!res.success) {
                errorToast(res.message);
                setLoading(false);
                return;
            }

            // update status separately
            if (
                isEdit &&
                formData.status !==
                appointment.status
            ) {
                await ApiRequests(
                    `/appointment/status/${appointment._id}`,
                    "PATCH",
                    {
                        status: formData.status,
                    },
                    {}
                );
            }

            successToast(res.message);

            refresh?.();

            onCancel?.();
        } catch (err) {
            errorToast(err.message);
        }

        setLoading(false);
    };

    const inputClass =
        "h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

    const textareaClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";
    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Name */}

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Patient Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Enter patient name"
                    />
                </div>

                {/* Phone */}

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Phone
                    </label>

                    <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Phone Number"
                    />
                </div>

                {/* Email */}

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Email Address"
                    />
                </div>

                {/* Doctor */}

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Doctor
                    </label>

                    <select
                        required
                        name="doctor"
                        value={formData.doctor}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="">
                            Select Doctor
                        </option>

                        {doctors.map((doctor) => (
                            <option
                                key={doctor._id}
                                value={doctor._id}
                            >
                                {doctor.name} •{" "}
                                {doctor.specialization}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Appointment Date */}

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Appointment Date & Time
                    </label>

                    <div className="relative">

                        <Calendar
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            required
                            type="datetime-local"
                            name="appointmentDate"
                            value={
                                formData.appointmentDate
                            }
                            onChange={handleChange}
                            className={`${inputClass} pl-11`}
                        />

                    </div>
                </div>

                {/* Status */}

                {isEdit && (
                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Status
                        </label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="Pending">
                                Pending
                            </option>

                            <option value="Confirmed">
                                Confirmed
                            </option>

                            <option value="Completed">
                                Completed
                            </option>

                            <option value="Cancelled">
                                Cancelled
                            </option>

                        </select>

                    </div>
                )}

            </div>

            {/* Message */}

            <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Message
                </label>

                <textarea
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={textareaClass}
                    placeholder="Additional notes..."
                />

            </div>

            {/* Footer */}

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-6">

                <button
                    type="button"
                    onClick={onCancel}
                    className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
                >
                    <X size={18} />
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <Save size={18} />

                    {loading
                        ? isEdit
                            ? "Updating..."
                            : "Saving..."
                        : isEdit
                            ? "Update Appointment"
                            : "Save Appointment"}
                </button>

            </div>

        </form>
    );
}