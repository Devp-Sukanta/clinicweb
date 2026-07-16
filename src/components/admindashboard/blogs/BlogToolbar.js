import { Search, Plus } from "lucide-react";

export default function BlogToolbar({onAdd}) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-6">

      <div className="flex flex-1 gap-4 w-full">

        {/* Search */}

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search blogs..."
            className="w-full h-11 rounded-xl border border-gray-200 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Status */}

        <select className="w-44 h-11 rounded-xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-blue-500">
          <option>All Status</option>
          <option>Published</option>
          <option>Draft</option>
        </select>

      </div>

      <button 
      onClick={onAdd}
      className="h-11 px-5 rounded-xl bg-blue-600 text-white flex items-center gap-2 hover:bg-blue-700 transition">

        <Plus size={18} />

        Add Blog

      </button>

    </div>
  );
}