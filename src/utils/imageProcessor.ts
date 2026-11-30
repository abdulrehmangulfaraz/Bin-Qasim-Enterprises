export interface ProcessedImage {
  id: string;
  filename: string;
  mimeType: 'image/webp' | 'image/jpeg';
  base64Content: string;
  previewUrl: string;
  originalSize: number;
  processedSize: number;
  width: number;
  height: number;
}

export interface ProcessImageOptions {
  projectId?: number | string;
  index?: number;
  maxDimension?: number;
  quality?: number;
}

const DEFAULT_MAX_DIMENSION = 1600;
const DEFAULT_QUALITY = 0.82;

interface DecodedSource {
  width: number;
  height: number;
  drawToCanvas: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
  cleanup: () => void;
}

async function decodeImageSource(file: File): Promise<DecodedSource> {
  if (typeof window.createImageBitmap === 'function') {
    try {
      const bitmap = await window.createImageBitmap(file);
      return {
        width: bitmap.width,
        height: bitmap.height,
        drawToCanvas: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fall back to HTMLImageElement if createImageBitmap fails for this file
    }
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error(`Could not decode image "${file.name}".`));
      element.src = objectUrl;
    });

    return {
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      drawToCanvas: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
      cleanup: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

function encodeCanvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/webp' | 'image/jpeg',
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Failed to serialize processed image to base64.'));
        return;
      }
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read processed image blob.'));
    reader.readAsDataURL(blob);
  });
}

function sanitizeSlug(originalName: string): string {
  const withoutExtension = originalName.replace(/\.[^/.]+$/, '');
  const slug = withoutExtension
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug || 'project-image';
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'] as const;
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, exponent);
  const formatted = exponent === 0 ? Math.round(value).toString() : value.toFixed(value >= 10 ? 0 : 1);
  return `${formatted} ${units[exponent]}`;
}

export function getSavingsPercent(originalSize: number, processedSize: number): number {
  if (originalSize <= 0) return 0;
  return Math.round(((originalSize - processedSize) / originalSize) * 100);
}

export function formatCompressionSummary(originalSize: number, processedSize: number): string {
  const savings = getSavingsPercent(originalSize, processedSize);
  const sign = savings >= 0 ? `-${savings}%` : `+${Math.abs(savings)}%`;
  return `${formatBytes(originalSize)} → ${formatBytes(processedSize)} (${sign})`;
}

export function revokeProcessedImageUrl(previewUrl: string): void {
  if (previewUrl.startsWith('blob:')) {
    URL.revokeObjectURL(previewUrl);
  }
}

export async function processImage(
  file: File,
  options: ProcessImageOptions = {}
): Promise<ProcessedImage> {
  const {
    projectId = 'draft',
    index = 0,
    maxDimension = DEFAULT_MAX_DIMENSION,
    quality = DEFAULT_QUALITY,
  } = options;

  if (!file.type.startsWith('image/')) {
    throw new Error(`Unsupported file "${file.name}". Please select a JPEG, PNG, or WebP image.`);
  }

  const source = await decodeImageSource(file);

  const canvas = document.createElement('canvas');
  try {
    const longestSide = Math.max(source.width, source.height);
    const scale = longestSide > maxDimension ? maxDimension / longestSide : 1;
    const targetWidth = Math.max(1, Math.round(source.width * scale));
    const targetHeight = Math.max(1, Math.round(source.height * scale));

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser 2D canvas context is unavailable.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    source.drawToCanvas(ctx, targetWidth, targetHeight);

    let mimeType: 'image/webp' | 'image/jpeg' = 'image/webp';
    let blob = await encodeCanvasToBlob(canvas, 'image/webp', quality);

    if (!blob || blob.type !== 'image/webp') {
      mimeType = 'image/jpeg';
      blob = await encodeCanvasToBlob(canvas, 'image/jpeg', quality);
    }

    if (!blob) {
      throw new Error(`Failed to compress "${file.name}".`);
    }

    const extension = mimeType === 'image/webp' ? 'webp' : 'jpg';
    const timestamp = Date.now();
    const indexSegment = index > 0 ? `-${index}` : '';
    const sanitizedName = sanitizeSlug(file.name);
    const filename = `${projectId}-${timestamp}${indexSegment}-${sanitizedName}.${extension}`;

    const base64Content = await blobToBase64(blob);
    const previewUrl = URL.createObjectURL(blob);

    return {
      id: `${timestamp}-${index}-${Math.random().toString(36).slice(2, 8)}`,
      filename,
      mimeType,
      base64Content,
      previewUrl,
      originalSize: file.size,
      processedSize: blob.size,
      width: targetWidth,
      height: targetHeight,
    };
  } finally {
    source.cleanup();
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function processImages(
  files: File[],
  projectId?: number | string
): Promise<ProcessedImage[]> {
  const results: ProcessedImage[] = [];
  for (let i = 0; i < files.length; i += 1) {
    const processed = await processImage(files[i], {
      projectId,
      index: i + 1,
    });
    results.push(processed);
  }
  return results;
}
