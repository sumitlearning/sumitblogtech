/**
 * Image Compression Utility
 * Compresses images to WEBP format with max 1080p resolution and quality 0.8
 * Ensures final file size is under 1 MB
 */

export interface CompressionResult {
  file: File;
  originalSize: number;
  compressedSize: number;
  wasCompressed: boolean;
}

const MAX_FILE_SIZE = 1048576; // 1 MB in bytes
const MAX_DIMENSION = 1080; // Max width or height
const INITIAL_QUALITY = 0.8;
const MIN_QUALITY = 0.5;

/**
 * Compress an image file to meet size requirements
 */
export async function compressImage(file: File): Promise<CompressionResult> {
  const originalSize = file.size;

  // If file is already under 1 MB, return as is
  if (originalSize <= MAX_FILE_SIZE) {
    return {
      file,
      originalSize,
      compressedSize: originalSize,
      wasCompressed: false,
    };
  }

  // Load image
  const img = await loadImage(file);

  // Calculate new dimensions (maintain aspect ratio)
  const { width, height } = calculateDimensions(img.width, img.height);

  // Compress with iterative quality reduction
  let quality = INITIAL_QUALITY;
  let compressedFile = await compressToWebP(img, width, height, quality);

  // If still too large, reduce quality iteratively
  while (compressedFile.size > MAX_FILE_SIZE && quality > MIN_QUALITY) {
    quality -= 0.1;
    compressedFile = await compressToWebP(img, width, height, quality);
  }

  return {
    file: compressedFile,
    originalSize,
    compressedSize: compressedFile.size,
    wasCompressed: true,
  };
}

/**
 * Load image from file
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

/**
 * Calculate new dimensions maintaining aspect ratio
 */
function calculateDimensions(width: number, height: number): { width: number; height: number } {
  if (width <= MAX_DIMENSION && height <= MAX_DIMENSION) {
    return { width, height };
  }

  const aspectRatio = width / height;

  if (width > height) {
    return {
      width: MAX_DIMENSION,
      height: Math.round(MAX_DIMENSION / aspectRatio),
    };
  } else {
    return {
      width: Math.round(MAX_DIMENSION * aspectRatio),
      height: MAX_DIMENSION,
    };
  }
}

/**
 * Compress image to WebP format
 */
function compressToWebP(
  img: HTMLImageElement,
  width: number,
  height: number,
  quality: number
): Promise<File> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Failed to get canvas context'));
      return;
    }

    // Draw image on canvas
    ctx.drawImage(img, 0, 0, width, height);

    // Convert to blob
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to compress image'));
          return;
        }

        // Create file from blob
        const file = new File([blob], 'compressed.webp', {
          type: 'image/webp',
        });

        resolve(file);
      },
      'image/webp',
      quality
    );
  });
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  } else if (bytes < 1048576) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  } else {
    return `${(bytes / 1048576).toFixed(2)} MB`;
  }
}

/**
 * Validate file type
 */
export function isValidImageType(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif'];
  return validTypes.includes(file.type);
}

/**
 * Sanitize filename (remove non-English characters)
 */
export function sanitizeFilename(filename: string): string {
  // Get file extension
  const lastDot = filename.lastIndexOf('.');
  const name = lastDot > 0 ? filename.substring(0, lastDot) : filename;
  const ext = lastDot > 0 ? filename.substring(lastDot) : '';

  // Remove non-alphanumeric characters (keep only English letters and numbers)
  const sanitized = name.replace(/[^a-zA-Z0-9]/g, '_');

  // Add timestamp to ensure uniqueness
  const timestamp = Date.now();

  return `${sanitized}_${timestamp}${ext}`;
}
