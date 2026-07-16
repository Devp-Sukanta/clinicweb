import { useState } from "react";
import { motion } from "framer-motion";
import BlogToolbar from "./BlogToolbar";
import BlogTable from "./BlogTable";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";
import LoadingSkeleton from "./LoadingSkeleton";

import { dummyBlogs } from "@/constants/mockdata";
import Offcanvas from "@/components/Offcanvas";
import BlogForm from "./BlogForm";

export default function BlogList() {
  // Dummy States
  const [blogs, setBlogs] = useState(dummyBlogs);
  const [loading, setLoading] = useState(false);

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




  // Dummy Delete
  const handleEdit = () => {
    if (!selectedBlog) return;

    setBlogs((prev) =>
      prev.filter((item) => item._id !== selectedBlog._id)
    );

    setDeleteOpen(false);
    setSelectedBlog(null);
  };

  // Open Delete Modal
  const openDeleteModal = (blog) => {
    setSelectedBlog(blog);
    setDeleteOpen(true);
  };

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
          onAdd={() => console.log("Navigate to Add Blog")}
        />
      ) : (
        <>
          <BlogTable
            blogs={paginatedBlogs}
            onEdit={handleEdit}
            onDelete={openDeleteModal}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* Delete Modal */}

      {/* <DeleteModal
                open={deleteOpen}
                title={selectedBlog?.title}
                loading={false}
                onClose={() => setDeleteOpen(false)}
                onConfirm={handleDelete}
            /> */}

      <Offcanvas
        open={openAdd}
        onClose={()=>setOpenAdd(false)}
        title={
         "Add Blog"
        }
        size="lg"
      >
        <BlogForm/>
      </Offcanvas>
    </motion.div>
  );
}