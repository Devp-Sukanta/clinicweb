import { useState } from "react";
import { X } from "lucide-react";

export default function TagsInput({
    value = [],
    onChange,
    maxTags = 10,
}) {
    const [input, setInput] = useState("");

    const addTag = (tag) => {
        const newTag = tag.trim();

        if (!newTag) return;

        if (value.includes(newTag)) return;

        if (value.length >= maxTags) return;

        onChange([...value, newTag]);

        setInput("");
    };

    const removeTag = (index) => {
        onChange(value.filter((_, i) => i !== index));
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addTag(input);
        }

        if (e.key === "Backspace" && input === "" && value.length) {
            removeTag(value.length - 1);
        }
    };

    return (
        <div>

            <label className="block text-sm font-medium mb-2">
                Tags
            </label>

            <div className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 py-2">

                <div className="flex flex-wrap gap-2">

                    {value.map((tag, index) => (

                        <div
                            key={tag}
                            className="flex items-center gap-2 rounded-lg bg-blue-100 text-blue-700 px-3 py-1 text-sm"
                        >

                            <span>{tag}</span>

                            <button
                                type="button"
                                onClick={() => removeTag(index)}
                                className="hover:text-red-600 transition"
                            >
                                <X size={14} />
                            </button>

                        </div>

                    ))}

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            value.length === 0
                                ? "Type a tag and press Enter"
                                : ""
                        }
                        className="flex-1 min-w-30 focus:outline-none py-1"
                    />

                </div>

            </div>

            <p className="text-xs text-slate-500 mt-2">
                Press <span className="font-medium">Enter</span> or{" "}
                <span className="font-medium">,</span> to add a tag.
            </p>

        </div>
    );
}