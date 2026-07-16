import { FileText, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function EmptyState({ onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white border rounded-2xl p-16 text-center"
    >
      <div className="mx-auto w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center">
        <FileText className="text-blue-600" size={36} />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-800">
        No Blogs Found
      </h2>

      <p className="mt-2 text-slate-500 max-w-md mx-auto">
        You haven't created any blogs yet. Click below to create your first
        article.
      </p>

      <button
        onClick={onAdd}
        className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
      >
        <Plus size={18} />
        Create Blog
      </button>
    </motion.div>
  );
}