import { useRef, useState, useEffect } from "react";
import { ImagePlus, Trash2, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";

export default function CoverUploader({
    image,
    onChange,
}) {
    const inputRef = useRef(null);

    const [preview, setPreview] = useState("");

    useEffect(() => {
        if (!image) {
            setPreview("");
            return;
        }

        if (typeof image === "string") {
            setPreview(image);
            return;
        }

        const url = URL.createObjectURL(image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [image]);

    const handleFile = (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) return;

        onChange(file);
    };

    return (
        <div>

            <input
                ref={inputRef}
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => handleFile(e.target.files[0])}
            />

            {!preview ? (

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: .98 }}
                    onClick={() => inputRef.current.click()}
                    onDrop={(e) => {
                        e.preventDefault();
                        handleFile(e.dataTransfer.files[0]);
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    className="border-2 border-dashed border-slate-300 rounded-2xl h-64 cursor-pointer flex flex-col items-center justify-center text-center hover:border-blue-500 transition"
                >

                    <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4">

                        <ImagePlus
                            size={30}
                            className="text-blue-600"
                        />

                    </div>

                    <h3 className="font-semibold text-slate-700">
                        Upload Cover Image
                    </h3>

                    <p className="text-sm text-slate-500 mt-2 px-5">
                        Drag & Drop your image here
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        JPG • PNG • WEBP
                    </p>

                    <button
                        type="button"
                        className="mt-6 px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2"
                    >
                        <UploadCloud size={18} />
                        Choose Image
                    </button>

                </motion.div>

            ) : (

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                >

                    <div className="rounded-2xl overflow-hidden border">

                        <img
                            src={preview}
                            alt=""
                            className="w-full h-60 object-cover"
                        />

                    </div>

                    <div className="flex gap-3">

                        <button
                            type="button"
                            onClick={() => inputRef.current.click()}
                            className="flex-1 h-11 rounded-xl border hover:bg-slate-50"
                        >
                            Replace
                        </button>

                        <button
                            type="button"
                            onClick={() => onChange(null)}
                            className="w-11 rounded-xl bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center"
                        >
                            <Trash2 size={18} />
                        </button>

                    </div>

                </motion.div>

            )}

        </div>
    );
}