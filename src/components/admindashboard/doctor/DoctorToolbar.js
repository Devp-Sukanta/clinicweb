import { Plus, RefreshCw, Search } from "lucide-react";

export default function DoctorToolbar({
  search,
  setSearch,
  status,
  setStatus,
  specialization,
  setSpecialization,
  specializations = [],
  onRefresh,
  onAddDoctor,
}) {
  return (
    <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

        {/* Left Side */}
        <div className="flex flex-1 flex-col gap-4 lg:flex-row">

          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search doctor by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Specialization */}
          <select
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="h-12 min-w-[220px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Specializations</option>

            {specializations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-12 min-w-[170px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          >
            <option value="">All Status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-end gap-3">

          <button
            onClick={onRefresh}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            <RefreshCw size={18} />
          </button>

          <button
            onClick={onAddDoctor}
            className="flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 font-medium text-white transition-all hover:bg-blue-700 active:scale-95"
          >
            <Plus size={18} />
            <span>Add Doctor</span>
          </button>

        </div>
      </div>
    </div>
  );
}