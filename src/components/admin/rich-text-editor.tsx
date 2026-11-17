'use client';

import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import { type Editor, EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { clsx } from 'clsx';
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  type LucideIcon,
  Minus,
  Quote,
  Redo2,
  Undo2,
} from 'lucide-react';
import { useRef, useState } from 'react';

import { ACCEPTED_IMAGE_TYPES, uploadImage } from './upload-image';

interface RichTextEditorProps {
  initialHtml: string;
  onChange: (html: string) => void;
  labelledBy: string;
  invalid?: boolean;
}

/**
 * Word-processor-style editor for admins (Tiptap). Produces HTML that the server
 * sanitises before saving. Images are uploaded to the media library and inserted
 * by URL.
 */
export function RichTextEditor({
  initialHtml,
  onChange,
  labelledBy,
  invalid,
}: RichTextEditorProps) {
  const editor = useEditor({
    // Rendered on the client only, so the server markup can't mismatch.
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
      }),
      Image.configure({ inline: false, allowBase64: false }),
      Placeholder.configure({ placeholder: 'Start writing your article…' }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class: 'prose min-h-96 max-w-none px-5 py-4 focus:outline-none',
        'aria-labelledby': labelledBy,
        'aria-multiline': 'true',
        role: 'textbox',
      },
    },
    onUpdate: ({ editor: current }) => onChange(current.isEmpty ? '' : current.getHTML()),
  });

  return (
    <div
      className={clsx(
        'rounded-card border bg-surface focus-within:border-primary',
        invalid ? 'border-danger' : 'border-border-strong',
      )}
    >
      {editor ? <Toolbar editor={editor} /> : <div className="h-12 border-b border-border" />}
      <EditorContent editor={editor} />
    </div>
  );
}

interface ToolbarButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
}

function ToolbarButton({ label, icon: Icon, onClick, isActive, disabled }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={isActive}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        'flex size-9 items-center justify-center rounded-control transition-colors duration-fast disabled:opacity-40',
        isActive ? 'bg-primary text-primary-foreground' : 'text-heading hover:bg-secondary',
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [uploadState, setUploadState] = useState<{ busy: boolean; error?: string }>({
    busy: false,
  });

  // Subscribes only to the toolbar's state, so typing doesn't re-render React.
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      h2: e.isActive('heading', { level: 2 }),
      h3: e.isActive('heading', { level: 3 }),
      bulletList: e.isActive('bulletList'),
      orderedList: e.isActive('orderedList'),
      blockquote: e.isActive('blockquote'),
      link: e.isActive('link'),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  function editLink() {
    const previous = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt(
      'Link address (leave empty to remove the link)',
      previous ?? 'https://',
    );
    if (url === null) return;
    const chain = editor.chain().focus().extendMarkRange('link');
    if (url.trim() === '') chain.unsetLink().run();
    else chain.setLink({ href: url.trim() }).run();
  }

  async function insertImage(file: File) {
    setUploadState({ busy: true });
    try {
      const image = await uploadImage(file);
      const alt = window.prompt('Describe this image for people who cannot see it', '') ?? '';
      editor.chain().focus().setImage({ src: image.url, alt }).run();
      setUploadState({ busy: false });
    } catch (error) {
      setUploadState({
        busy: false,
        error: error instanceof Error ? error.message : 'Upload failed.',
      });
    }
  }

  const chain = () => editor.chain().focus();

  return (
    <div className="sticky top-0 z-10 rounded-t-card border-b border-border bg-surface">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-1 p-2">
        <ToolbarButton
          label="Bold"
          icon={Bold}
          isActive={state.bold}
          onClick={() => chain().toggleBold().run()}
        />
        <ToolbarButton
          label="Italic"
          icon={Italic}
          isActive={state.italic}
          onClick={() => chain().toggleItalic().run()}
        />
        <span aria-hidden="true" className="mx-1 h-6 w-px bg-border-strong" />
        <ToolbarButton
          label="Heading"
          icon={Heading2}
          isActive={state.h2}
          onClick={() => chain().toggleHeading({ level: 2 }).run()}
        />
        <ToolbarButton
          label="Subheading"
          icon={Heading3}
          isActive={state.h3}
          onClick={() => chain().toggleHeading({ level: 3 }).run()}
        />
        <ToolbarButton
          label="Bulleted list"
          icon={List}
          isActive={state.bulletList}
          onClick={() => chain().toggleBulletList().run()}
        />
        <ToolbarButton
          label="Numbered list"
          icon={ListOrdered}
          isActive={state.orderedList}
          onClick={() => chain().toggleOrderedList().run()}
        />
        <ToolbarButton
          label="Quote"
          icon={Quote}
          isActive={state.blockquote}
          onClick={() => chain().toggleBlockquote().run()}
        />
        <ToolbarButton
          label="Divider"
          icon={Minus}
          onClick={() => chain().setHorizontalRule().run()}
        />
        <span aria-hidden="true" className="mx-1 h-6 w-px bg-border-strong" />
        <ToolbarButton label="Link" icon={Link2} isActive={state.link} onClick={editLink} />
        <ToolbarButton
          label={uploadState.busy ? 'Uploading image…' : 'Insert image'}
          icon={ImagePlus}
          disabled={uploadState.busy}
          onClick={() => imageInputRef.current?.click()}
        />
        <span aria-hidden="true" className="mx-1 h-6 w-px bg-border-strong" />
        <ToolbarButton
          label="Undo"
          icon={Undo2}
          disabled={!state.canUndo}
          onClick={() => chain().undo().run()}
        />
        <ToolbarButton
          label="Redo"
          icon={Redo2}
          disabled={!state.canRedo}
          onClick={() => chain().redo().run()}
        />

        <input
          ref={imageInputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void insertImage(file);
          }}
        />
      </div>
      {uploadState.error ? (
        <p role="alert" className="px-3 pb-2 text-body-small text-danger">
          {uploadState.error}
        </p>
      ) : null}
    </div>
  );
}
