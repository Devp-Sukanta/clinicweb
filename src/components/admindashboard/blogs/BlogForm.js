import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import TagsInput from "./TagsInput";
import CoverUploader from "./CoverUploader";
import { ApiRequests } from "@/utils/ApiRequests";
import { errorToast, successToast } from "@/utils/Alerts";

export default function BlogForm({ blog,refetch, onClose }) {


    const isEdit = Boolean(blog);

    const [loading, setLoading] = useState(false);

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

    useEffect(() => {
        if (!blog) return;

        setFormData({
            title: blog.title || "",
            slug: blog.slug || "",
            status: blog.status || "Draft",
            tags: blog.tags || [],
            coverImage: blog.coverImage || null,
            description: blog.description || "",
        });
    }, [blog]);

    const handleSubmit = async () => {
        setLoading(true);

        try {

            const body = new FormData();

            body.append("title", formData.title);
            body.append("description", formData.description);
            body.append("status", formData.status);
            body.append("tags", JSON.stringify(formData.tags));

            if (formData.coverImage instanceof File) {
                body.append("coverImage", formData.coverImage);
            }

            let url = "/blog/create";

            let method = "POST";

            if (isEdit) {
                url = `/blog/update/${blog._id}`;
                method = "PUT";
            }

            const response = await ApiRequests(url, method, body, {});

            if (response?.success) {
                successToast(response?.message);
                await refetch();
                onClose?.()
            } else {
                errorToast(response.message)
            }

        } catch (err) {
            errorToast(err.message);
        } finally {
            setLoading(false);
        }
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

                        <textarea
                            value={formData.description}
                            onChange={(e) =>
                                handleChange("description", e.target.value)
                            }
                            className="w-full h-32 rounded-xl border border-gray-200 px-4 py-3 resize-none focus:outline-none"
                        />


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
                            disabled={loading}
                            onClick={handleSubmit}
                            className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60"
                        >
                            {loading
                                ? "Saving..."
                                : isEdit
                                    ? "Update"
                                    : "Publish"}
                        </button>

                    </div>

                </div>

            </div>
        </motion.div>
    );
}