import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BlogToolbar from "./BlogToolbar";
import BlogTable from "./BlogTable";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";
import LoadingSkeleton from "./LoadingSkeleton";

import { dummyBlogs } from "@/constants/mockdata";
import Offcanvas from "@/components/Offcanvas";
import BlogForm from "./BlogForm";
import { ApiRequests } from "@/utils/ApiRequests";
import { errorToast, successToast } from "@/utils/Alerts";

export default function BlogList() {
  // Dummy States
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);

  const paginatedBlogs = blogs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const [openAdd, setOpenAdd] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await ApiRequests("/blog", "GET", {}, {});
      if (res?.success) {
        successToast(res?.message);
        setBlogs(res?.data)
      } else {
        errorToast(res?.message)
      }
    } catch (error) {
      errorToast(error?.message)
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchBlogs()
  }, [])




  // Dummy Delete
  const handleEdit = (blog) => {
    setOpenAdd(true);
    setSelectedBlog(blog)
  };

  // Open Delete Modal
  const handleDetele = async (blog) => {
    setDeleting(true);
    try {
      const res = await ApiRequests(`/blog/delete/${blog._id}`, "DELETE", {}, {});
      if (res?.success) {
        successToast(res?.message);
        await fetchBlogs();
      } else {
        errorToast(res?.message);
      }
    } catch (error) {
      errorToast(error?.message);
    }
    setDeleting(false);
  };

  const handleClose = () => {
    if (selectedBlog) {
      setSelectedBlog(null)
    };
    setOpenAdd(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 text-black"
    >
      {/* Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Blogs
        </h1>

        <p className="text-slate-500 mt-2">
          Manage all your blog articles from one place.
        </p>
      </div>
      {/* Toolbar */}

      <BlogToolbar onAdd={() => setOpenAdd(true)} />

      {/* Content */}

      {loading ? (
        <LoadingSkeleton />
      ) : blogs.length === 0 ? (
        <EmptyState
          onAdd={() => setOpenAdd(true)}
        />
      ) : (
        <>
          <BlogTable
            blogs={paginatedBlogs}
            onEdit={handleEdit}
            onDelete={handleDetele}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <Offcanvas
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        title={
          "Add Blog"
        }
        size="lg"
      >
        <BlogForm blog={selectedBlog} refetch={fetchBlogs} onClose={handleClose} />
      </Offcanvas>
    </motion.div>
  );
}