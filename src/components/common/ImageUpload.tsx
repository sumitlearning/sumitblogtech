import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/db/supabase';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { compressImage, formatFileSize, isValidImageType, sanitizeFilename } from '@/lib/imageCompression';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  onClear?: () => void;
}

export default function ImageUpload({ value, onChange, onClear }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [urlInput, setUrlInput] = useState(value || '');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!isValidImageType(file)) {
      toast({
        title: 'Invalid File Type',
        description: 'Please upload a valid image file (JPEG, PNG, GIF, WEBP, or AVIF).',
        variant: 'destructive',
      });
      return;
    }

    try {
      setUploading(true);
      setProgress(10);

      // Compress image if needed
      const { file: compressedFile, originalSize, compressedSize, wasCompressed } = await compressImage(file);
      setProgress(40);

      // Sanitize filename
      const sanitizedName = sanitizeFilename(compressedFile.name);
      setProgress(50);

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('app-7udf5hcfjxmp_article_images')
        .upload(sanitizedName, compressedFile, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        throw error;
      }

      setProgress(80);

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('app-7udf5hcfjxmp_article_images')
        .getPublicUrl(data.path);

      setProgress(100);

      // Update form value
      onChange(urlData.publicUrl);
      setUrlInput(urlData.publicUrl);

      // Show success message
      if (wasCompressed) {
        toast({
          title: 'Image Uploaded Successfully',
          description: `Image was automatically compressed from ${formatFileSize(originalSize)} to ${formatFileSize(compressedSize)}.`,
        });
      } else {
        toast({
          title: 'Image Uploaded Successfully',
          description: `File size: ${formatFileSize(compressedSize)}`,
        });
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: 'Upload Failed',
        description: error instanceof Error ? error.message : 'Failed to upload image. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setUrlInput(url);
    onChange(url);
  };

  const handleClear = () => {
    setUrlInput('');
    onChange('');
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="flex-1">
          <Label htmlFor="image-url">Image URL</Label>
          <Input
            id="image-url"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={urlInput}
            onChange={handleUrlChange}
            disabled={uploading}
          />
        </div>
        {urlInput && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleClear}
            className="mt-6"
            disabled={uploading}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 h-px bg-border" />
        <span className="text-sm text-muted-foreground">OR</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp,image/avif"
          onChange={handleFileSelect}
          className="hidden"
          disabled={uploading}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full"
        >
          <Upload className="h-4 w-4 mr-2" />
          {uploading ? 'Uploading...' : 'Upload Image'}
        </Button>
        <p className="text-xs text-muted-foreground mt-2">
          Supported formats: JPEG, PNG, GIF, WEBP, AVIF. Max size: 1 MB.
          <br />
          Images larger than 1 MB will be automatically compressed.
        </p>
      </div>

      {uploading && (
        <div className="space-y-2">
          <Progress value={progress} className="w-full" />
          <p className="text-sm text-muted-foreground text-center">{progress}%</p>
        </div>
      )}

      {urlInput && !uploading && (
        <div className="border rounded-lg p-4 bg-muted/50">
          <div className="flex items-start gap-3">
            <ImageIcon className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">Preview</p>
              <img
                src={urlInput}
                alt="Preview"
                className="mt-2 max-w-full h-auto max-h-48 rounded-md object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
