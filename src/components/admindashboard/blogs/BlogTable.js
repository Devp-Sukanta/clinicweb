import { Loader, Pencil, Trash2 } from "lucide-react";

export default function BlogTable({
  blogs,
  onEdit,
  onDelete,
  deleteLoading
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr className="text-left text-gray-600 text-sm">
            <th className="px-6 py-4">Cover</th>
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Created</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((blog) => (
            <tr
              key={blog._id}
              className="border-t border-gray-200 hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-14 h-14 rounded-lg object-cover"
                />
              </td>

              <td className="px-6 py-4">
                <p className="font-semibold text-gray-800 line-clamp-1">
                  {blog.title}
                </p>
              </td>

              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    blog.status === "Published"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {blog.status}
                </span>
              </td>

              <td className="px-6 py-4 text-gray-500">
                {blog.createdAt}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onEdit?.(blog)}
                    className="w-9 h-9 rounded-lg bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-600"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onDelete?.(blog)}
                    className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600"
                  >
                   { deleteLoading ? <Loader size={18}/> : <Trash2 size={18} />}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}