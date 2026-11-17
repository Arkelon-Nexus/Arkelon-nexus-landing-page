'use client';

import { ImagePlus, Trash2 } from 'lucide-react';
import NextImage from 'next/image';
import { useId, useState } from 'react';

import { mediaUrl } from '@/utils/media-url';

import { hintClassName, labelClassName } from './form-styles';
import { ACCEPTED_IMAGE_TYPES, uploadImage } from './upload-image';

interface CoverImageFieldProps {
  value: string | null;
  onChange: (mediaId: string | null) => void;
}

/** Cover image picker: uploads immediately and previews the stored image. */
export function CoverImageField({ value, onChange }: CoverImageFieldProps) {
  const inputId = useId();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setIsUploading(true);
    setError(null);
    try {
      const image = await uploadImage(file);
      onChange(image.id);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div>
      <span className={labelClassName}>Cover image</span>
      {value ? (
        <div className="relative aspect-video overflow-hidden rounded-card border border-border-strong bg-surface-muted">
          <NextImage
            src={mediaUrl(value)}
            alt="Cover image preview"
            fill
            sizes="360px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-control bg-surface px-3 py-2 text-label-large text-danger shadow-card hover:bg-secondary"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            Remove
          </button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="flex aspect-video cursor-pointer flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed border-border-strong bg-surface text-center text-body-medium text-muted transition-colors duration-fast focus-within:border-primary hover:border-primary hover:text-primary"
        >
          <ImagePlus aria-hidden="true" className="size-8" />
          {isUploading ? 'Uploading…' : 'Choose a cover image'}
          <input
            id={inputId}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES}
            disabled={isUploading}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) void handleFile(file);
            }}
          />
        </label>
      )}
      <p className={hintClassName}>
        JPG, PNG, WebP or AVIF up to 8 MB. Shown on cards and at the top of the article.
      </p>
      {error ? (
        <p role="alert" className="mt-1.5 text-body-small text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
