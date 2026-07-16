import createEditor from "@/components/admindashboard/blogs/RichTextEditor/editor";
import { saveSelection } from "@/components/admindashboard/blogs/RichTextEditor/Selection";
import { useEffect, useMemo, useRef } from "react";

export default function useEditor(value = "", onChange) {

    const editorRef = useRef(null);

    const editor = useMemo(() => {
        return createEditor(editorRef);
    }, []);

    // Initial HTML
    useEffect(() => {

        if (!editorRef.current) return;

        if (editorRef.current.innerHTML !== value) {
            editor.setHTML(value || "");
        }

    }, [value]);

    const handleInput = () => {

        saveSelection();

        const html = editor.getHTML();

        onChange?.(html);

    };

    const handleKeyUp = () => {
        saveSelection();
    };

    const handleMouseUp = () => {
        saveSelection();
    };

    const handleFocus = () => {
        saveSelection();
    };

    return {

        editor,

        editorRef,

        handleInput,

        handleKeyUp,

        handleMouseUp,

        handleFocus,

    };

}