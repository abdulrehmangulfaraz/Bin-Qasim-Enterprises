import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Loader2,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, Project, ProjectCategory } from '../../types/project';
import {
  OrderedImageItem,
  ProjectFormValues,
} from '../../services/githubCms';
import {
  formatBytes,
  formatCompressionSummary,
  getSavingsPercent,
  processImages,
  revokeProcessedImageUrl,
} from '../../utils/imageProcessor';

interface AdminProjectFormModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialProject: Project | null;
  suggestedProjectId: number;
  localPreviewMap: Record<string, string>;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (values: ProjectFormValues, images: OrderedImageItem[]) => Promise<void>;
}

const EMPTY_FORM: ProjectFormValues = {
  title: '',
  category: 'Residential',
  location: '',
  value: '',
  duration: '',
  description: '',
};

interface FieldErrors {
  title?: string;
  location?: string;
  value?: string;
  duration?: string;
  description?: string;
  images?: string;
}

function isImageFile(file: File): boolean {
  if (file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|avif|gif|bmp)$/i.test(file.name);
}

interface GalleryPreviewImgProps {
  src: string;
  alt: string;
}

const GalleryPreviewImg: React.FC<GalleryPreviewImgProps> = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-tonal px-2 text-center text-ink-secondary">
        <ImageOff className="h-5 w-5" strokeWidth={1.5} />
        <span className="font-mono text-[10px]">Pending CDN Build</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
};

export const AdminProjectFormModal: React.FC<AdminProjectFormModalProps> = ({
  isOpen,
  mode,
  initialProject,
  suggestedProjectId,
  localPreviewMap,
  isSubmitting,
  onClose,
  onSubmit,
}) => {
  const [form, setForm] = useState<ProjectFormValues>(EMPTY_FORM);
  const [images, setImages] = useState<OrderedImageItem[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [compressionNotice, setCompressionNotice] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createdPreviewUrlsRef = useRef<Set<string>>(new Set());

  const revokeUncommittedUrls = () => {
    for (const url of createdPreviewUrlsRef.current) {
      revokeProcessedImageUrl(url);
    }
    createdPreviewUrlsRef.current.clear();
  };

  useEffect(() => {
    if (!isOpen) {
      revokeUncommittedUrls();
      return;
    }

    setErrors({});
    setCompressionNotice(null);
    setIsDragging(false);

    if (mode === 'edit' && initialProject) {
      setForm({
        title: initialProject.title,
        category: initialProject.category,
        location: initialProject.location,
        value: initialProject.value,
        duration: initialProject.duration,
        description: initialProject.description,
      });
      setImages(
        initialProject.images.map((path, index) => ({
          kind: 'existing',
          id: `existing-${initialProject.id}-${index}-${path}`,
          path,
        }))
      );
    } else {
      setForm(EMPTY_FORM);
      setImages([]);
    }

    return () => {
      revokeUncommittedUrls();
    };
  }, [isOpen, mode, initialProject]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting && !isCompressing) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, isCompressing, onClose]);

  const handleFieldChange = <K extends keyof ProjectFormValues>(
    field: K,
    val: ProjectFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFilesSelected = async (incomingFiles: FileList | File[]) => {
    const fileArray = Array.from(incomingFiles).filter(isImageFile);
    if (fileArray.length === 0) {
      setErrors((prev) => ({
        ...prev,
        images: 'Please select valid image files (JPEG, PNG, WebP, AVIF).',
      }));
      return;
    }

    setIsCompressing(true);
    setErrors((prev) => ({ ...prev, images: undefined }));

    try {
      const targetProjectId = initialProject?.id ?? suggestedProjectId;
      const processedList = await processImages(fileArray, targetProjectId);

      for (const item of processedList) {
        createdPreviewUrlsRef.current.add(item.previewUrl);
      }

      const newItems: OrderedImageItem[] = processedList.map((processed) => ({
        kind: 'new',
        id: processed.id,
        processed,
      }));

      setImages((prev) => [...prev, ...newItems]);

      const totalOriginal = processedList.reduce(
        (sum, item) => sum + item.originalSize,
        0
      );
      const totalCompressed = processedList.reduce(
        (sum, item) => sum + item.processedSize,
        0
      );

      setCompressionNotice(
        `Client-optimized ${processedList.length} ${
          processedList.length === 1 ? 'image' : 'images'
        } via Canvas: ${formatCompressionSummary(totalOriginal, totalCompressed)}`
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to optimize selected image files.';
      setErrors((prev) => ({ ...prev, images: message }));
    } finally {
      setIsCompressing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleMoveImage = (index: number, direction: 'left' | 'right') => {
    const targetIndex = direction === 'left' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    setImages((prev) => {
      const next = [...prev];
      const current = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = current;
      return next;
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target && target.kind === 'new') {
        revokeProcessedImageUrl(target.processed.previewUrl);
        createdPreviewUrlsRef.current.delete(target.processed.previewUrl);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  const validateForm = (): boolean => {
    const nextErrors: FieldErrors = {};

    if (!form.title.trim()) nextErrors.title = 'Project title is required.';
    if (!form.location.trim()) nextErrors.location = 'Site location is required.';
    if (!form.value.trim()) nextErrors.value = 'Contract value is required.';
    if (!form.duration.trim()) nextErrors.duration = 'Completion duration is required.';
    if (!form.description.trim()) {
      nextErrors.description = 'Architectural & engineering overview is required.';
    }
    if (images.length === 0) {
      nextErrors.images = 'Upload or retain at least one project image.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting || isCompressing) return;
    if (!validateForm()) return;

    try {
      await onSubmit(form, images);
      // Hand off ownership of newly created preview URLs to Admin.tsx localPreviewMap
      createdPreviewUrlsRef.current.clear();
    } catch {
      // Admin.tsx displays the error toast; modal stays open so user retains edits & previews
    }
  };

  const totalNewSavedBytes = images.reduce((acc, item) => {
    if (item.kind !== 'new') return acc;
    return acc + Math.max(0, item.processed.originalSize - item.processed.processedSize);
  }, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => {
            if (!isSubmitting && !isCompressing) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.22 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-project-modal-title"
            className="flex max-h-[92vh] w-full max-w-3xl flex-col border border-[var(--border-subtle)] bg-canvas shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-tonal/45 px-5 py-4 sm:px-7">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  {mode === 'edit' && initialProject
                    ? `EDIT RECORD // ID #${initialProject.id}`
                    : `NEW COMMISSION // ID #${suggestedProjectId}`}
                </span>
                <h2
                  id="admin-project-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-ink-primary sm:text-2xl"
                >
                  {mode === 'edit' ? 'Edit Portfolio Project' : 'Publish New Project'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting || isCompressing}
                aria-label="Close modal"
                className="border border-[var(--border-subtle)] bg-canvas p-2 text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink-primary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form
              id="admin-project-form"
              onSubmit={handleFormSubmit}
              className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="project-title"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Project Title *
                  </label>
                  <input
                    id="project-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                    placeholder="e.g., Bahria Town Commercial Complex"
                    className="w-full border border-[var(--border-subtle)] bg-tonal/30 px-3.5 py-2.5 font-sans text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:bg-canvas focus:outline-none"
                  />
                  {errors.title && (
                    <p className="mt-1 font-sans text-xs text-red-600 dark:text-red-400">
                      {errors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="project-category"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Sector Category *
                  </label>
                  <select
                    id="project-category"
                    value={form.category}
                    onChange={(e) =>
                      handleFieldChange('category', e.target.value as ProjectCategory)
                    }
                    className="w-full border border-[var(--border-subtle)] bg-canvas px-3.5 py-2.5 font-sans text-sm text-ink-primary focus:border-accent focus:outline-none"
                  >
                    {PROJECT_CATEGORIES.map((category) => (
                      <option key={category} value={category} className="bg-canvas text-ink-primary">
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="project-location"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Location *
                  </label>
                  <input
                    id="project-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => handleFieldChange('location', e.target.value)}
                    placeholder="e.g., DHA Phase 8, Karachi"
                    className="w-full border border-[var(--border-subtle)] bg-tonal/30 px-3.5 py-2.5 font-sans text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:bg-canvas focus:outline-none"
                  />
                  {errors.location && (
                    <p className="mt-1 font-sans text-xs text-red-600 dark:text-red-400">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="project-value"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Contract Value *
                  </label>
                  <input
                    id="project-value"
                    type="text"
                    value={form.value}
                    onChange={(e) => handleFieldChange('value', e.target.value)}
                    placeholder="e.g., PKR 420M"
                    className="w-full border border-[var(--border-subtle)] bg-tonal/30 px-3.5 py-2.5 font-sans text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:bg-canvas focus:outline-none"
                  />
                  {errors.value && (
                    <p className="mt-1 font-sans text-xs text-red-600 dark:text-red-400">
                      {errors.value}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="project-duration"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Duration *
                  </label>
                  <input
                    id="project-duration"
                    type="text"
                    value={form.duration}
                    onChange={(e) => handleFieldChange('duration', e.target.value)}
                    placeholder="e.g., 18 Months"
                    className="w-full border border-[var(--border-subtle)] bg-tonal/30 px-3.5 py-2.5 font-sans text-sm text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:bg-canvas focus:outline-none"
                  />
                  {errors.duration && (
                    <p className="mt-1 font-sans text-xs text-red-600 dark:text-red-400">
                      {errors.duration}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="project-description"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary"
                  >
                    Project Scope &amp; Description *
                  </label>
                  <textarea
                    id="project-description"
                    rows={3}
                    value={form.description}
                    onChange={(e) => handleFieldChange('description', e.target.value)}
                    placeholder="Describe architectural scope, structural execution, finishes, and engineering milestones..."
                    className="w-full border border-[var(--border-subtle)] bg-tonal/30 px-3.5 py-2.5 font-sans text-sm leading-relaxed text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:bg-canvas focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1 font-sans text-xs text-red-600 dark:text-red-400">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Client-Side Canvas Image Dropzone & Gallery Organizer */}
              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary">
                      Project Gallery ({images.length}) *
                    </span>
                    <p className="mt-0.5 font-sans text-xs text-ink-secondary">
                      First tile serves as cover. Photos are resized (max 1600px) &amp; converted to WebP in your browser.
                    </p>
                  </div>
                  {totalNewSavedBytes > 0 && (
                    <span className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-tonal px-2.5 py-1 font-mono text-[10px] text-heritage dark:text-emerald-400">
                      <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                      <span>Saved {formatBytes(totalNewSavedBytes)} client-side</span>
                    </span>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    if (e.target.files) {
                      void handleFilesSelected(e.target.files);
                    }
                  }}
                  className="hidden"
                />

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (!isCompressing && !isSubmitting) {
                      fileInputRef.current?.click();
                    }
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !isCompressing && !isSubmitting) {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (!isCompressing && !isSubmitting && e.dataTransfer.files.length > 0) {
                      void handleFilesSelected(e.dataTransfer.files);
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-7 text-center transition-colors ${
                    isDragging
                      ? 'border-accent bg-accent/10'
                      : 'border-[var(--border-subtle)] bg-tonal/30 hover:border-accent/60 hover:bg-tonal/55'
                  }`}
                >
                  {isCompressing ? (
                    <>
                      <Loader2
                        className="h-7 w-7 animate-spin text-accent"
                        strokeWidth={1.5}
                      />
                      <span className="mt-2.5 font-display text-sm font-semibold text-ink-primary">
                        Optimizing Images on Device...
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                        Encoding HTML5 Canvas to WebP (q=0.82, max 1600px)
                      </span>
                    </>
                  ) : (
                    <>
                      <UploadCloud
                        className="h-7 w-7 text-accent"
                        strokeWidth={1.5}
                      />
                      <span className="mt-2.5 font-display text-sm font-semibold text-ink-primary">
                        Drop project photographs here or click to upload
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                        Zero server load • 100% browser-compressed WebP output
                      </span>
                    </>
                  )}
                </div>

                {compressionNotice && (
                  <p className="border border-[var(--border-subtle)] bg-tonal/50 px-3 py-2 font-mono text-[11px] text-ink-primary">
                    {compressionNotice}
                  </p>
                )}

                {errors.images && (
                  <p className="font-sans text-xs text-red-600 dark:text-red-400">
                    {errors.images}
                  </p>
                )}

                {images.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 md:grid-cols-3">
                    {images.map((item, index) => {
                      const previewSrc =
                        item.kind === 'new'
                          ? item.processed.previewUrl
                          : localPreviewMap[item.path] ?? item.path;

                      const badgeText =
                        item.kind === 'new'
                          ? `${item.processed.mimeType === 'image/webp' ? 'WebP' : 'JPEG'} • ${formatBytes(
                              item.processed.processedSize
                            )} (-${getSavingsPercent(
                              item.processed.originalSize,
                              item.processed.processedSize
                            )}%)`
                          : item.path.startsWith('/uploads/projects/')
                            ? 'REPO ASSET'
                            : 'EXTERNAL URL';

                      return (
                        <div
                          key={item.id}
                          className="group flex flex-col border border-[var(--border-subtle)] bg-canvas"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-tonal">
                            <GalleryPreviewImg
                              key={`${item.id}-${previewSrc}`}
                              src={previewSrc}
                              alt={`Project visual ${index + 1}`}
                            />

                            <div className="absolute left-2 top-2 flex items-center gap-1.5">
                              <span className="bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                                {(index + 1).toString().padStart(2, '0')}
                              </span>
                              {index === 0 && (
                                <span className="bg-accent px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                                  Cover
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-2.5 py-2">
                            <span
                              title={
                                item.kind === 'new'
                                  ? `${item.processed.width}×${item.processed.height} • ${item.processed.filename}`
                                  : item.path
                              }
                              className="truncate font-mono text-[10px] text-ink-secondary"
                            >
                              {badgeText}
                            </span>

                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleMoveImage(index, 'left')}
                                disabled={index === 0 || isSubmitting}
                                aria-label="Move image left"
                                className="border border-[var(--border-subtle)] p-1 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveImage(index, 'right')}
                                disabled={index === images.length - 1 || isSubmitting}
                                aria-label="Move image right"
                                className="border border-[var(--border-subtle)] p-1 text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                disabled={isSubmitting}
                                aria-label="Remove image"
                                className="border border-[var(--border-subtle)] p-1 text-red-600 transition-colors hover:border-red-500/50 dark:text-red-400 disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </form>

            {/* Fixed Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-tonal/45 px-5 py-4 sm:px-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary">
                Single Atomic Git Commit
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting || isCompressing}
                  className="border border-[var(--border-subtle)] bg-canvas px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-accent/40 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="admin-project-form"
                  disabled={isSubmitting || isCompressing}
                  className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {isSubmitting && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} />
                  )}
                  <span>
                    {isSubmitting
                      ? 'Committing to GitHub...'
                      : mode === 'edit'
                        ? 'Save Project Changes'
                        : 'Publish to Portfolio'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
