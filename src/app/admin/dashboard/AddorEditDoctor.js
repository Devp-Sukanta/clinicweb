import { useEffect, useRef, useState } from "react";
import {
    Trash2,
    UploadCloud,
    X,
} from "lucide-react";
import { errorToast, successToast } from "@/utils/Alerts";
import { ApiRequests } from "@/utils/ApiRequests";

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

const SLOT_DURATIONS = [15, 20, 30, 45, 60];

const initialForm = {
    name: "",
    email: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    consultationFee: "",
    gender: "",
    slotDuration: 30,
    about: "",
    address: "",
    isActive: true,
};

export default function AddOrEditDoctor({
    mode = "add",
    doctor = null,
    onCancel,
    refresh
}) {

    const fileRef = useRef(null);

    const [form, setForm] = useState(initialForm);

    const [profileImage, setProfileImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [availability, setAvailability] = useState([]);

    const [dragActive, setDragActive] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (!doctor) return;

        setForm({
            name: doctor.name || "",
            email: doctor.email || "",
            phone: doctor.phone || "",
            specialization: doctor.specialization || "",
            qualification: doctor.qualification || "",
            experience: doctor.experience || "",
            consultationFee: doctor.consultationFee || "",
            gender: doctor.gender || "",
            slotDuration: doctor.slotDuration || 30,
            about: doctor.about || "",
            address: doctor.address || "",
            isActive:
                doctor.isActive === undefined
                    ? true
                    : doctor.isActive,
        });

        setAvailability(
            doctor.availability || []
        );

        setPreview(
            doctor.profileImage || ""
        );

    }, [doctor]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const updateAvailability = (
        index,
        field,
        value
    ) => {

        setAvailability((prev) =>
            prev.map((item, i) =>
                i === index
                    ? {
                        ...item,
                        [field]: value,
                    }
                    : item
            )
        );

    };

    const addAvailability = () => {

        setAvailability((prev) => [
            ...prev,
            {
                day: "",
                startTime: "",
                endTime: "",
            },
        ]);

    };

    const processImage = (file) => {

        if (!file) return;

        if (!file.type.startsWith("image/")) return;

        setProfileImage(file);

        setPreview(
            URL.createObjectURL(file)
        );

    };

    const handleImage = (e) => {

        processImage(
            e.target.files?.[0]
        );

    };

    const handleDrop = (e) => {

        e.preventDefault();

        setDragActive(false);

        processImage(
            e.dataTransfer.files[0]
        );

    };

    const resetForm = () => {
        setForm({
            name: "",
            email: "",
            phone: "",
            specialization: "",
            qualification: "",
            experience: "",
            consultationFee: "",
            gender: "",
            slotDuration: 30,
            about: "",
            address: "",
            isActive: true,
        })
    }

    const handleDragOver = (e) => {

        e.preventDefault();

        setDragActive(true);

    };

    const handleDragLeave = () => {

        setDragActive(false);

    };

    const removeImage = () => {

        setProfileImage(null);

        setPreview("");

        if (fileRef.current) {
            fileRef.current.value = "";
        }

    };

    const submitHandler = async (e) => {
        e.preventDefault();
        // console.log("object")

        // Required fields
        if (!form.name.trim()) {
            return toast.error("Doctor name is required.");
        }

        if (!form.email.trim()) {
            return toast.error("Email is required.");
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(form.email)) {
            return toast.error("Enter a valid email address.");
        }

        if (!form.phone.trim()) {
            return toast.error("Phone number is required.");
        }

        if (!form.gender) {
            return toast.error("Please select gender.");
        }

        if (!form.consultationFee) {
            return toast.error("Consultation fee is required.");
        }

        if (!form.slotDuration) {
            return toast.error("Please select slot duration.");
        }

        // Validate availability
        for (let i = 0; i < availability.length; i++) {

            const slot = availability[i];

            if (
                !slot.day ||
                !slot.startTime ||
                !slot.endTime
            ) {
                return toast.error(
                    `Please complete availability #${i + 1}`
                );
            }

            if (slot.startTime >= slot.endTime) {
                return toast.error(
                    `End time must be greater than start time for ${slot.day}.`
                );
            }
        }

        // Prevent overlapping slots
        const grouped = {};

        availability.forEach((slot) => {
            if (!grouped[slot.day]) {
                grouped[slot.day] = [];
            }

            grouped[slot.day].push(slot);
        });

        for (const day in grouped) {

            const slots = grouped[day].sort((a, b) =>
                a.startTime.localeCompare(b.startTime)
            );

            for (let i = 1; i < slots.length; i++) {

                if (
                    slots[i].startTime <
                    slots[i - 1].endTime
                ) {
                    return errorToast(
                        `${day} contains overlapping schedules.`
                    );
                }
            }
        }

        const formData = new FormData();

        formData.append("name", form.name);
        formData.append("email", form.email);
        formData.append("phone", form.phone);
        formData.append(
            "specialization",
            form.specialization
        );
        formData.append(
            "qualification",
            form.qualification
        );
        formData.append(
            "experience",
            form.experience
        );
        formData.append(
            "consultationFee",
            form.consultationFee
        );
        formData.append("gender", form.gender);
        formData.append(
            "slotDuration",
            form.slotDuration
        );
        formData.append("about", form.about);
        formData.append("address", form.address);

        if (mode === "edit") {
            formData.append(
                "isActive",
                form.isActive
            );
        }

        formData.append(
            "availability",
            JSON.stringify(availability)
        );

        if (profileImage) {
            formData.append(
                "profileImage",
                profileImage
            );
        }

        try {

            setLoading(true);

            let response;

            if (mode === "add") {

                response = await ApiRequests(
                    "/doctor/add",
                    "POST",
                    formData,
                    {}
                );

            } else {

                response = await ApiRequests(
                    `/doctor/edit/${doctor._id}`,
                    "PUT",
                    formData,
                    {});

            }

            if (response.success) {

                successToast(response.message);
                if (mode === "add") {
                    resetForm();
                }

                onCancel?.();
                await refresh();

            } else {

                errorToast(response.message);

            }

        } catch (error) {

            errorToast(
                error.message || "Something went wrong."
            );

        } finally {

            setLoading(false);

        }
    };


    const deleteAvail = async (id) => {
        try {
            const delav = await ApiRequests(`/doctor/deleteavail/${doctor._id}/${id}`, "DELETE", {}, {});
            if (delav.success) {
                onCancel?.()
                successToast(delav.message)
            } else {
                errorToast(delav.message)
            }
        } catch (error) {
            errorToast(error.message)
        }
    };

    const removeAvailability = async (index,slot) => {

        if (mode === "edit" && slot?._id) {
            await deleteAvail(slot?._id);
            await refresh()
        } else {
            setAvailability((prev) =>
                prev.filter((_, i) => i !== index)
            );
        }

    };

    return (

        <form
            onSubmit={submitHandler}
            className="space-y-8"
        >

            {/* Profile Image */}

            {/* ============================
    Profile Image
============================ */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    Profile Image
                </h3>

                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImage}
                />

                <div
                    onClick={() => fileRef.current.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 transition-all duration-300 ${dragActive
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-300 hover:border-blue-500"
                        }`}
                >

                    <div className="flex flex-col items-center justify-center">

                        {preview ? (

                            <>

                                <img
                                    src={preview}
                                    alt="Doctor"
                                    className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-lg"
                                />

                                <div className="mt-5 flex gap-3">

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            fileRef.current.click();
                                        }}
                                        className="rounded-xl bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                                    >
                                        Change
                                    </button>

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeImage();
                                        }}
                                        className="rounded-xl border border-red-300 px-5 py-2 text-red-600 hover:bg-red-50"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </>

                        ) : (

                            <>

                                <UploadCloud
                                    size={50}
                                    className="text-blue-600"
                                />

                                <h4 className="mt-5 text-lg font-semibold">
                                    Drag & Drop Profile Image
                                </h4>

                                <p className="mt-2 text-sm text-slate-500">
                                    or click to browse
                                </p>

                            </>

                        )}

                    </div>

                </div>

            </div>

            {/* ============================
    Basic Information
============================ */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    Basic Information
                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Doctor Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Email *
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Phone *
                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Gender *
                        </label>

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        >

                            <option value="">
                                Select Gender
                            </option>

                            <option value="Male">
                                Male
                            </option>

                            <option value="Female">
                                Female
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Qualification
                        </label>

                        <input
                            type="text"
                            name="qualification"
                            value={form.qualification}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Specialization
                        </label>

                        <input
                            type="text"
                            name="specialization"
                            value={form.specialization}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Experience (Years)
                        </label>

                        <input
                            type="number"
                            name="experience"
                            min={0}
                            value={form.experience}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Consultation Fee (₹)
                        </label>

                        <input
                            type="number"
                            name="consultationFee"
                            min={0}
                            value={form.consultationFee}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">
                            Slot Duration *
                        </label>

                        <select
                            name="slotDuration"
                            value={form.slotDuration}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                        >

                            {SLOT_DURATIONS.map((duration) => (

                                <option
                                    key={duration}
                                    value={duration}
                                >
                                    {duration} Minutes
                                </option>

                            ))}

                        </select>

                    </div>

                </div>

            </div>

            {/* About Doctor */}

            {/* ======================================
    About Doctor
====================================== */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    About Doctor
                </h3>

                <textarea
                    rows={5}
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    placeholder="Write a professional summary about the doctor..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 resize-none"
                />

            </div>

            {/* ======================================
    Address
====================================== */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    Clinic Address
                </h3>

                <textarea
                    rows={4}
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter clinic address..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 resize-none"
                />

            </div>

            {/* ======================================
    Availability
====================================== */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <div className="mb-6 flex items-center justify-between">

                    <div>

                        <h3 className="text-lg font-semibold">
                            Weekly Availability
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Add the doctor's working hours. Appointment slots
                            will be generated automatically based on Slot Duration.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={addAvailability}
                        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                        + Add Schedule
                    </button>

                </div>

                {
                    availability.length === 0 && (

                        <div className="rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center">

                            <UploadCloud
                                size={42}
                                className="mx-auto text-slate-400"
                            />

                            <h4 className="mt-4 font-semibold text-slate-700">
                                No Schedule Added
                            </h4>

                            <p className="mt-1 text-sm text-slate-500">
                                Click "Add Schedule" to define doctor's
                                availability.
                            </p>

                        </div>

                    )
                }

                <div className="space-y-5">

                    {
                        availability.map((slot, index) => (

                            <div
                                key={index}
                                className="rounded-2xl border border-slate-200 p-5"
                            >

                                <div className="grid gap-5 lg:grid-cols-4">

                                    <div>

                                        <label className="mb-2 block text-sm font-medium">
                                            Day
                                        </label>

                                        <select
                                            value={slot.day}
                                            onChange={(e) =>
                                                updateAvailability(
                                                    index,
                                                    "day",
                                                    e.target.value
                                                )
                                            }
                                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                                        >

                                            <option value="">
                                                Select Day
                                            </option>

                                            {
                                                DAYS.map((day) => (

                                                    <option
                                                        key={day}
                                                        value={day}
                                                    >
                                                        {day}
                                                    </option>

                                                ))
                                            }

                                        </select>

                                    </div>

                                    <div>

                                        <label className="mb-2 block text-sm font-medium">
                                            Start Time
                                        </label>

                                        <input
                                            type="time"
                                            value={slot.startTime}
                                            onChange={(e) =>
                                                updateAvailability(
                                                    index,
                                                    "startTime",
                                                    e.target.value
                                                )
                                            }
                                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                                        />

                                    </div>

                                    <div>

                                        <label className="mb-2 block text-sm font-medium">
                                            End Time
                                        </label>

                                        <input
                                            type="time"
                                            value={slot.endTime}
                                            onChange={(e) =>
                                                updateAvailability(
                                                    index,
                                                    "endTime",
                                                    e.target.value
                                                )
                                            }
                                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-blue-500 focus:outline-none"
                                        />

                                    </div>

                                    <div className="flex items-end">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeAvailability(index,slot)
                                            }
                                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-200 text-red-600 transition hover:bg-red-50"
                                        >

                                            <Trash2 size={18} />

                                            Remove

                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))
                    }

                </div>

            </div>

            {/* Status */}

            {/* ======================================
    Status
====================================== */}

            {
                mode === "edit" && (

                    <div className="rounded-3xl border border-slate-200 bg-white p-6">

                        <h3 className="mb-6 text-lg font-semibold">
                            Doctor Status
                        </h3>

                        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 p-5">

                            <div>

                                <h4 className="font-semibold text-slate-800">
                                    Active Doctor
                                </h4>

                                <p className="mt-1 text-sm text-slate-500">
                                    When disabled, patients won't be able to
                                    book appointments with this doctor.
                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setForm((prev) => ({
                                        ...prev,
                                        isActive: !prev.isActive,
                                    }))
                                }
                                className={`relative h-7 w-14 rounded-full transition ${form.isActive
                                    ? "bg-green-500"
                                    : "bg-slate-300"
                                    }`}
                            >

                                <span
                                    className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${form.isActive
                                        ? "left-8"
                                        : "left-1"
                                        }`}
                                />

                            </button>

                        </label>

                    </div>

                )
            }

            {/* ======================================
    Footer
====================================== */}

            <div className="sticky bottom-0 z-20 mt-8 flex items-center justify-end gap-4 border-t border-slate-200 bg-white py-6">

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >

                    {
                        loading
                            ? "Saving..."
                            : mode === "edit"
                                ? "Update Doctor"
                                : "Add Doctor"
                    }

                </button>

            </div>

        </form>
    );
}