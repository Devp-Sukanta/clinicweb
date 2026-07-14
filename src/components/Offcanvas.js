"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-full",
};

export default function Offcanvas({
    open,
    onClose,
    title,
    children,
    footer,
    position = "right",
    size = "lg",
    closeOnBackdrop = true,
    closeOnEsc = true,
    showCloseButton = true,
}) {

    useEffect(() => {

        if (!closeOnEsc) return;

        const handleEsc = (e) => {
            if (e.key === "Escape") {
                onClose?.();
            }
        };

        if (open) {

            document.addEventListener("keydown", handleEsc);

            document.body.style.overflow = "hidden";

        }

        return () => {

            document.removeEventListener("keydown", handleEsc);

            document.body.style.overflow = "";

        };

    }, [open, closeOnEsc, onClose]);

    const variants = {

        right: {
            hidden: { x: "100%" },
            visible: { x: 0 },
            exit: { x: "100%" },
        },

        left: {
            hidden: { x: "-100%" },
            visible: { x: 0 },
            exit: { x: "-100%" },
        },

    };

    return (
        <AnimatePresence>

            {open && (

                <>

                    {/* Overlay */}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: .25 }}
                        onClick={() => {
                            if (closeOnBackdrop) onClose();
                        }}
                        className="fixed inset-0 z-[90] bg-black/30 backdrop-blur-sm"
                    />

                    {/* Drawer */}

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={variants[position]}
                        transition={{
                            duration: .30,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`fixed top-0 ${position === "right" ? "right-0" : "left-0"
                            } z-[100] h-screen w-full ${sizes[size]} bg-white shadow-2xl flex flex-col`}
                    >

                        {/* Header */}

                        <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-5 flex items-center justify-between">

                            <h2 className="text-xl font-semibold text-gray-900">
                                {title}
                            </h2>

                            {showCloseButton && (

                                <button
                                    onClick={onClose}
                                    className="h-10 w-10 rounded-full hover:bg-gray-100 transition flex items-center justify-center"
                                >
                                    <X size={20} />
                                </button>

                            )}

                        </div>

                        {/* Body */}

                        <div className="flex-1 overflow-y-auto px-6 py-6">

                            {children}

                        </div>

                        {/* Footer */}

                        {footer && (

                            <div className="sticky bottom-0 border-t bg-white px-6 py-4 flex items-center justify-end gap-3">

                                {footer}

                            </div>

                        )}

                    </motion.div>

                </>

            )}

        </AnimatePresence>
    );

}