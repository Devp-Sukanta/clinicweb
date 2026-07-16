import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import TagsInput from "./TagsInput";
import CoverUploader from "./CoverUploader";

export default function BlogForm({blog}) {


    const isEdit = Boolean(blog);

    const [formData, setFormData] = useState({
        title: "",
        slug: "",
        status: "Draft",
        tags: [],
        coverImage: null,
        description: "",
    });

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = () => {
        console.log(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 max-w-7xl mx-auto"
        >

            <div className="mt-5 mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    {isEdit ? "Edit Blog" : "Create New Blog"}
                </h1>

                <p className="text-slate-500 mt-2">
                    {isEdit
                        ? "Update your blog article."
                        : "Create and publish your blog article."}
                </p>
            </div>

            <div className="">

                {/* LEFT */}

                <div className="xl:col-span-2 space-y-6">

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                        <h2 className="text-lg font-semibold text-slate-800 mb-6">
                            Blog Information
                        </h2>

                        <div className="space-y-5">

                            <div>

                                <label className="block text-sm font-medium mb-2">
                                    Title *
                                </label>

                                <input
                                    value={formData.title}
                                    onChange={(e) =>
                                        handleChange("title", e.target.value)
                                    }
                                    placeholder="Enter blog title"
                                    className="w-full h-11 rounded-xl border border-gray-200 px-4 focus:outline-none"
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-medium mb-2">
                                    Slug
                                </label>

                                <input
                                    value={formData.slug}
                                    onChange={(e) =>
                                        handleChange("slug", e.target.value)
                                    }
                                    placeholder="blog-slug"
                                    className="w-full h-11 rounded-xl border border-gray-200 px-4 focus:outline-none"
                                />

                            </div>

                            <TagsInput
                                value={formData.tags}
                                onChange={(tags) =>
                                    handleChange("tags", tags)
                                }
                            />

                        </div>

                    </div>

                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-5">

                        <h2 className="text-lg font-semibold text-slate-800 mb-3">
                            Description
                        </h2>

                        <textarea className="w-full h-24 rounded-xl border px-4 border-gray-200">

                        </textarea>


                    </div>

                </div>

                {/* RIGHT */}

                <div className="space-y-6">

                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">

                        <h2 className="text-lg font-semibold mb-5">
                            Publish
                        </h2>

                        <label className="block text-sm font-medium mb-2">
                            Status
                        </label>

                        <select
                            value={formData.status}
                            onChange={(e) =>
                                handleChange("status", e.target.value)
                            }
                            className="w-full h-11 rounded-xl border border-gray-200 px-4 focus:outline-none"
                        >
                            <option>Draft</option>
                            <option>Published</option>
                        </select>

                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

                        <h2 className="text-lg font-semibold mb-5">
                            Cover Image
                        </h2>

                        <CoverUploader
                            image={formData.coverImage}
                            onChange={(file) =>
                                handleChange("coverImage", file)
                            }
                        />

                    </div>

                    <div className="flex gap-3">

                        <button
                            className="flex-1 h-11 rounded-xl border hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handleSubmit}
                            className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium"
                        >
                            {isEdit ? "Update" : "Publish"}
                        </button>

                    </div>

                </div>

            </div>
        </motion.div>
    );
}