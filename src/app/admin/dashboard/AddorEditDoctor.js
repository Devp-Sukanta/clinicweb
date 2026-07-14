import { useEffect, useRef, useState } from "react";
import {
    Camera,
    Trash2,
    UploadCloud,
    X
} from "lucide-react";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    specialization: "",
    qualification: "",
    experience: "",
    consultationFee: "",
    gender: "",
    about: "",
    address: "",
    isActive: true,
};

export default function AddOrEditDoctor({
    mode = "add",
    doctor = null,
    loading = false,
    onSubmit,
    onCancel,
}) {

    const fileRef = useRef(null);

    const [form, setForm] = useState(initialForm);

    const [profileImage, setProfileImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [availability, setAvailability] = useState([]);

    const [unavailableDates, setUnavailableDates] = useState([]);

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

        setUnavailableDates(
            doctor.unavailableDates || []
        );

        if (doctor.profileImage) {
            setPreview(doctor.profileImage);
        }

    }, [doctor]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setProfileImage(file);

        setPreview(URL.createObjectURL(file));

    };

    const removeImage = () => {

        setProfileImage(null);

        setPreview("");

        fileRef.current.value = "";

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

    const updateAvailability = (index, field, value) => {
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

    const removeAvailability = (index) => {
        setAvailability((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const addUnavailableDate = () => {
        setUnavailableDates((prev) => [
            ...prev,
            "",
        ]);
    };

    const updateUnavailableDate = (index, value) => {
        setUnavailableDates((prev) =>
            prev.map((item, i) =>
                i === index ? value : item
            )
        );
    };

    const removeUnavailableDate = (index) => {
        setUnavailableDates((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const submitHandler = (e) => {

        e.preventDefault();

        const data = new FormData();

        Object.keys(form).forEach((key) => {
            data.append(key, form[key]);
        });

        if (profileImage) {
            data.append(
                "profileImage",
                profileImage
            );
        }

        data.append(
            "availability",
            JSON.stringify(availability)
        );

        data.append(
            "unavailableDates",
            JSON.stringify(unavailableDates)
        );

        onSubmit(data);

    };

    return (

        <form
            onSubmit={submitHandler}
            className="space-y-8"
        >

            {/* Profile Image */}

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">

                <h3 className="mb-5 text-lg font-semibold">
                    Profile Image
                </h3>

                <div className="flex flex-col items-center">

                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleImage}
                    />

                    {preview ? (

                        <div className="relative">

                            <img
                                src={preview}
                                alt=""
                                className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-lg"
                            />

                            <button
                                type="button"
                                onClick={removeImage}
                                className="absolute -right-2 -top-2 rounded-full bg-red-500 p-2 text-white shadow"
                            >
                                <X size={16} />
                            </button>

                        </div>

                    ) : (

                        <button
                            type="button"
                            onClick={() =>
                                fileRef.current.click()
                            }
                            className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-dashed border-blue-300 bg-white transition hover:border-blue-500"
                        >

                            <UploadCloud
                                size={34}
                                className="text-blue-600"
                            />

                            <span className="mt-2 text-sm font-medium text-slate-600">
                                Upload Image
                            </span>

                        </button>

                    )}

                    {preview && (

                        <button
                            type="button"
                            onClick={() =>
                                fileRef.current.click()
                            }
                            className="mt-5 rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                        >
                            Change Image
                        </button>

                    )}

                </div>

            </div>

            {/* Basic Information */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    Basic Information
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* Name */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Doctor Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter doctor name"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition focus:border-blue-500"
                        />

                    </div>

                    {/* Email */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Email *
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition focus:border-blue-500"
                        />

                    </div>

                    {/* Phone */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Phone *
                        </label>

                        <input
                            type="text"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition focus:border-blue-500"
                        />

                    </div>

                    {/* Gender */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Gender *
                        </label>

                        <select
                            name="gender"
                            value={form.gender}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition focus:border-blue-500"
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
                    {/* Qualification */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Qualification
                        </label>

                        <input
                            type="text"
                            name="qualification"
                            value={form.qualification}
                            onChange={handleChange}
                            placeholder="MBBS, MD"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                    </div>

                    {/* Specialization */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Specialization
                        </label>

                        <input
                            type="text"
                            name="specialization"
                            value={form.specialization}
                            onChange={handleChange}
                            placeholder="Cardiologist"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                    </div>

                    {/* Experience */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Experience (Years)
                        </label>

                        <input
                            type="number"
                            min="0"
                            name="experience"
                            value={form.experience}
                            onChange={handleChange}
                            placeholder="10"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                    </div>

                    {/* Consultation Fee */}

                    <div>

                        <label className="mb-2 block text-sm font-medium text-slate-600">
                            Consultation Fee (₹) *
                        </label>

                        <input
                            type="number"
                            min="0"
                            name="consultationFee"
                            value={form.consultationFee}
                            onChange={handleChange}
                            placeholder="500"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                    </div>

                </div>

            </div>

            {/* About Doctor */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <h3 className="mb-6 text-lg font-semibold">
                    About Doctor
                </h3>

                <textarea
                    rows={5}
                    name="about"
                    value={form.about}
                    onChange={handleChange}
                    placeholder="Write a short professional description about the doctor..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-all duration-200 resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

            </div>

            {/* Address */}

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
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-all duration-200 resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

            </div>

            {/* Availability */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <div className="mb-6 flex items-center justify-between">

                    <h3 className="text-lg font-semibold">
                        Availability
                    </h3>

                    <button
                        type="button"
                        onClick={addAvailability}
                        className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Add Slot
                    </button>

                </div>

                {
                    availability.length === 0 && (

                        <div className="rounded-xl border border-dashed border-slate-300 py-8 text-center text-slate-500">
                            No availability added.
                        </div>

                    )
                }

                <div className="space-y-4">

                    {
                        availability.map((slot, index) => (

                            <div
                                key={index}
                                className="grid gap-4 rounded-2xl border border-slate-200 p-4 lg:grid-cols-4"
                            >

                                <select
                                    value={slot.day}
                                    onChange={(e) =>
                                        updateAvailability(
                                            index,
                                            "day",
                                            e.target.value
                                        )
                                    }
                                    className="h-12 rounded-xl border border-slate-300 px-4"
                                >

                                    <option value="">Select Day</option>

                                    <option>Monday</option>
                                    <option>Tuesday</option>
                                    <option>Wednesday</option>
                                    <option>Thursday</option>
                                    <option>Friday</option>
                                    <option>Saturday</option>
                                    <option>Sunday</option>

                                </select>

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
                                    className="h-12 rounded-xl border border-slate-300 px-4"
                                />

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
                                    className="h-12 rounded-xl border border-slate-300 px-4"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeAvailability(index)
                                    }
                                    className="flex h-12 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>

                        ))
                    }

                </div>

            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6">

                <div className="mb-6 flex items-center justify-between">

                    <h3 className="text-lg font-semibold">
                        Unavailable Dates
                    </h3>

                    <button
                        type="button"
                        onClick={addUnavailableDate}
                        className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Add Date
                    </button>

                </div>

                {
                    unavailableDates.length === 0 && (

                        <div className="rounded-xl border border-dashed border-slate-300 py-8 text-center text-slate-500">
                            No unavailable dates.
                        </div>

                    )
                }

                <div className="space-y-4">

                    {
                        unavailableDates.map((date, index) => (

                            <div
                                key={index}
                                className="flex gap-3"
                            >

                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) =>
                                        updateUnavailableDate(
                                            index,
                                            e.target.value
                                        )
                                    }
                                    className="h-12 flex-1 rounded-xl border border-slate-300 px-4"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeUnavailableDate(index)
                                    }
                                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>

                        ))
                    }

                </div>

            </div>

            {/* Status */}

            {mode === "edit" && (

                <div className="rounded-3xl border border-slate-200 bg-white p-6">

                    <h3 className="mb-6 text-lg font-semibold">
                        Account Status
                    </h3>

                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4">

                        <div>

                            <h4 className="font-semibold text-slate-800">
                                Doctor Active
                            </h4>

                            <p className="mt-1 text-sm text-slate-500">
                                Enable or disable appointments for this doctor.
                            </p>

                        </div>

                        <input
                            type="checkbox"
                            checked={form.isActive}
                            onChange={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    isActive: e.target.checked,
                                }))
                            }
                            className="h-5 w-5 accent-blue-600"
                        />

                    </label>

                </div>

            )}

            {/* Footer */}

            <div className="sticky bottom-0 mt-8 flex items-center justify-end gap-3 border-t border-slate-200 bg-white pt-6">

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
                    {loading
                        ? "Saving..."
                        : mode === "edit"
                            ? "Update Doctor"
                            : "Save Doctor"}
                </button>

            </div>

        </form>

    );

}