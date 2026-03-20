/*
# Create Article Images Storage Bucket

## Purpose
Create a Supabase Storage bucket for storing article featured images uploaded by admins.

## Bucket Details
- **Name**: `app-7udf5hcfjxmp_article_images`
- **Public Access**: Yes (images need to be publicly accessible)
- **File Size Limit**: 1 MB (default)
- **Allowed MIME Types**: image/jpeg, image/png, image/gif, image/webp, image/avif

## Security
- Only authenticated admin users can upload images
- All users can read/view images (public bucket)
- File size limit enforced at 1 MB

## Notes
- Images exceeding 1 MB will be compressed on the frontend before upload
- Compression: Convert to WEBP, max 1080p resolution, quality 0.8
*/

-- Create the storage bucket for article images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'app-7udf5hcfjxmp_article_images',
  'app-7udf5hcfjxmp_article_images',
  true,
  1048576, -- 1 MB in bytes
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated admin users to upload images
CREATE POLICY "Admins can upload article images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'app-7udf5hcfjxmp_article_images' AND
  is_admin(auth.uid())
);

-- Allow authenticated admin users to update images
CREATE POLICY "Admins can update article images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'app-7udf5hcfjxmp_article_images' AND
  is_admin(auth.uid())
);

-- Allow authenticated admin users to delete images
CREATE POLICY "Admins can delete article images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'app-7udf5hcfjxmp_article_images' AND
  is_admin(auth.uid())
);

-- Allow public read access to all images
CREATE POLICY "Public can view article images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'app-7udf5hcfjxmp_article_images');