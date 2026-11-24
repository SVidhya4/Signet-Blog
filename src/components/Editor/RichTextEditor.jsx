import { useEditor, EditorContent } from "@tiptap/react";
import { useEffect } from "react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

import EditorToolbar from "./EditorToolbar";

function RichTextEditor({ content = "", onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
      Image,
      Placeholder.configure({
        placeholder: "Start writing your story...",
      }),
    ],

    content,

    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },

    editorProps: {
      attributes: {
        class: "min-h-[500px] max-w-none p-6 sm:p-10 focus:outline-none",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;

    const currentContent = editor.getHTML();

    if (content !== currentContent) {
      editor.commands.setContent(content || "", {
        emitUpdate: false,
      });
    }
  }, [editor, content]);

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <EditorToolbar editor={editor} />

      <EditorContent editor={editor} />
    </div>
  );
}

export default RichTextEditor;
