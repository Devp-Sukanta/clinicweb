import { motion } from "framer-motion";
import BlogForm from "./BlogForm";

export default function AddBlog() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-7xl mx-auto p-6"
        >
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    Create New Blog
                </h1>

                <p className="text-slate-500 mt-2">
                    Create and publish a new blog article.
                </p>
            </div>

            <BlogForm />
        </motion.div>
    );
}