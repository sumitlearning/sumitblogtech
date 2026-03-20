# Admin Article Editor Guide

## 📝 Complete Guide to Creating and Managing Blog Articles

Welcome to the Sumit TechBlog admin article editor! This guide will walk you through all the features available for creating and managing your blog posts.

---

## 🚀 Quick Start

### Accessing the Editor

1. **Login as Admin**
   - Go to `/admin/login`
   - Enter your admin credentials
   - You'll be redirected to the admin dashboard

2. **Navigate to Articles**
   - Click on "Articles" in the admin navigation
   - Click "Create New Article" button

---

## 📋 Article Editor Features

### 1. Title of Article / Blog Post

**Field**: Title *

- **Required**: Yes
- **Description**: The main heading of your article
- **Auto-generates**: URL slug (can be customized)

**Example**:
```
Getting Started with React Hooks
```

**Tips**:
- Keep it concise and descriptive
- Use title case for better readability
- Include relevant keywords for SEO

---

### 2. Page URL / Slug

**Field**: Page URL / Slug *

- **Required**: Yes
- **Auto-generated**: Yes (from title)
- **Customizable**: Yes
- **Format**: lowercase-with-dashes

**Example**:
```
Title: Getting Started with React Hooks
Auto-generated slug: getting-started-with-react-hooks
```

**Tips**:
- The slug is automatically generated from your title
- You can customize it if needed
- Use only lowercase letters, numbers, and dashes
- Keep it short and descriptive
- This will be the URL: `yourblog.com/article/your-slug`

---

### 3. Featured Image

**Field**: Featured Image

- **Required**: No
- **Options**: Upload file OR enter URL
- **Supported formats**: JPEG, PNG, GIF, WEBP, AVIF
- **Max size**: 1 MB
- **Auto-compression**: Yes (if file exceeds 1 MB)

#### Option A: Upload Image

1. Click "Upload Image" button
2. Select an image from your computer
3. Wait for upload to complete
4. Preview will appear automatically

**Auto-compression**:
- If your image is larger than 1 MB, it will be automatically compressed
- Compression converts to WEBP format
- Maximum resolution: 1080p
- Quality: 80%
- You'll see a notification with the final file size

#### Option B: Enter Image URL

1. Paste an image URL in the "Image URL" field
2. Preview will appear automatically
3. Click the X button to clear

**Example URLs**:
```
https://images.unsplash.com/photo-1234567890
https://example.com/images/article-image.jpg
```

**Tips**:
- Use high-quality images (at least 1200x630px recommended)
- Ensure images are relevant to your article
- Use landscape orientation for best results
- Optimize images before uploading for faster loading

---

### 4. Excerpt

**Field**: Excerpt

- **Required**: No
- **Description**: A brief summary of your article
- **Appears in**: Article cards, search results, social media previews
- **Recommended length**: 150-200 characters

**Example**:
```
Learn how to use React Hooks to manage state and side effects 
in functional components. This beginner-friendly guide covers 
useState, useEffect, and custom hooks.
```

**Tips**:
- Write a compelling summary that encourages readers to click
- Include key points or benefits
- Keep it concise but informative
- Use active voice

---

### 5. Blog Content

**Field**: Blog Content *

- **Required**: Yes
- **Format**: Markdown supported
- **Editor**: Large text area with monospace font
- **Minimum height**: 96 lines

**Markdown Support**:

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*

- Bullet point 1
- Bullet point 2

1. Numbered list item 1
2. Numbered list item 2

[Link text](https://example.com)

![Image alt text](https://example.com/image.jpg)

`inline code`

```
code block
```

> Blockquote
```

**Tips**:
- Structure your content with headings
- Use short paragraphs for better readability
- Include code examples if relevant
- Add images throughout the article
- Use lists to break up text
- Proofread before publishing

---

### 6. Category

**Field**: Category *

- **Required**: Yes
- **Type**: Single selection
- **Display**: Button group

**Available Categories**:
- Technology
- Innovation
- AI
- Automation
- Website Design and Development
- Website Enhancements
- SEO
- Marketing

**How to Select**:
1. Click on a category button
2. Selected category will be highlighted
3. Only one category can be selected at a time

**Tips**:
- Choose the most relevant category
- If your article fits multiple categories, pick the primary one
- Categories help readers find related content

---

### 7. Publish Date and Time

**Field**: Publish Date & Time

- **Required**: No
- **Default**: Current date/time when publishing
- **Format**: Date + Time picker
- **Use case**: Schedule articles for future publication

**How to Set**:

1. Click the date picker button
2. Select a date from the calendar
3. Set the time using the time input
4. Click outside to close the picker

**Example**:
```
Date: December 25, 2025
Time: 09:00 AM
Result: December 25, 2025 at 9:00 AM
```

**Tips**:
- Leave empty to publish immediately
- Set a future date to schedule publication
- Set a past date to backdate an article
- Time is in 24-hour format (09:00 = 9 AM, 21:00 = 9 PM)

---

### 8. Action Buttons

#### Publish Button

- **Action**: Publishes the article immediately (or at scheduled time)
- **Sets**: `published = true`
- **Sets**: `published_at` to selected date/time or current time
- **Result**: Article becomes visible to public

**When to use**:
- Article is complete and ready for readers
- You've proofread and checked all content
- Images and links are working
- Category is correct

#### Save Draft Button

- **Action**: Saves the article as a draft
- **Sets**: `published = false`
- **Sets**: `published_at = null`
- **Result**: Article is saved but not visible to public

**When to use**:
- Article is not yet complete
- You want to save your progress
- You need to review later
- You're waiting for approval

#### Cancel Button

- **Action**: Discards changes and returns to articles list
- **Warning**: Unsaved changes will be lost
- **Result**: Returns to admin articles page

**When to use**:
- You want to discard all changes
- You accidentally started creating an article
- You want to start over

---

## 🔄 Workflow Examples

### Example 1: Publish Immediately

1. Fill in Title: "10 Tips for Better SEO"
2. Slug auto-generates: "10-tips-for-better-seo"
3. Upload featured image
4. Write excerpt
5. Write full content
6. Select category: "SEO"
7. Leave publish date empty (will use current time)
8. Click "Publish"
9. ✅ Article is live immediately!

### Example 2: Save as Draft

1. Fill in Title: "Advanced React Patterns"
2. Start writing content
3. Need to finish later
4. Click "Save Draft"
5. ✅ Draft is saved, you can continue later

### Example 3: Schedule for Future

1. Fill in all article details
2. Click publish date picker
3. Select date: January 1, 2026
4. Set time: 08:00
5. Click "Publish"
6. ✅ Article will be published on January 1, 2026 at 8:00 AM

### Example 4: Edit Existing Article

1. Go to Articles list
2. Click "Edit" on an article
3. Make your changes
4. Click "Publish" to update
5. ✅ Article is updated immediately

---

## 📸 Image Upload Details

### Automatic Compression

When you upload an image larger than 1 MB:

1. **Conversion**: Image is converted to WEBP format
2. **Resize**: Maximum dimension is 1080px (maintains aspect ratio)
3. **Quality**: Set to 80% (good balance of quality and size)
4. **Iteration**: Quality is reduced until file is under 1 MB
5. **Notification**: You'll see the original and compressed sizes

**Example**:
```
Original: 2.5 MB (3000x2000 JPEG)
Compressed: 850 KB (1080x720 WEBP)
```

### Filename Rules

- Only English letters and numbers allowed
- Special characters are replaced with underscores
- Timestamp is added for uniqueness

**Example**:
```
Original: My Photo (2025).jpg
Sanitized: My_Photo_2025_1735334400000.webp
```

### Storage Location

- All images are stored in Supabase Storage
- Bucket: `app-7udf5hcfjxmp_article_images`
- Public access: Yes (images are publicly viewable)
- Admin only: Only admins can upload/delete

---

## ✅ Pre-Publish Checklist

Before clicking "Publish", make sure:

- [ ] Title is clear and descriptive
- [ ] Slug is SEO-friendly
- [ ] Featured image is uploaded and looks good
- [ ] Excerpt is compelling and accurate
- [ ] Content is complete and proofread
- [ ] All links work correctly
- [ ] All images load properly
- [ ] Category is correct
- [ ] Publish date/time is set (if scheduling)
- [ ] You've previewed the article

---

## 🐛 Troubleshooting

### Image Upload Fails

**Problem**: Image upload shows an error

**Solutions**:
1. Check file size (should be under 10 MB before compression)
2. Verify file format (JPEG, PNG, GIF, WEBP, AVIF only)
3. Check internet connection
4. Try a different image
5. Use image URL instead

### Slug Already Exists

**Problem**: Error says slug already exists

**Solutions**:
1. Customize the slug to make it unique
2. Add a number or date to the slug
3. Use a more specific title

**Example**:
```
Original: react-hooks
Modified: react-hooks-2025
Modified: react-hooks-advanced
```

### Can't Select Category

**Problem**: Category buttons don't work

**Solutions**:
1. Refresh the page
2. Check if you're logged in as admin
3. Clear browser cache
4. Try a different browser

### Draft Not Saving

**Problem**: Draft doesn't save

**Solutions**:
1. Check internet connection
2. Verify you're logged in
3. Check if title and content are filled
4. Try again in a few seconds

---

## 💡 Best Practices

### Writing Great Articles

1. **Start with a hook**: Grab attention in the first paragraph
2. **Use headings**: Break content into scannable sections
3. **Add images**: Include relevant images throughout
4. **Keep paragraphs short**: 2-3 sentences max
5. **Use examples**: Illustrate concepts with real examples
6. **End with a call-to-action**: Tell readers what to do next

### SEO Optimization

1. **Title**: Include main keyword, keep under 60 characters
2. **Slug**: Use main keyword, keep short and descriptive
3. **Excerpt**: Include keywords naturally, 150-160 characters
4. **Content**: Use keywords naturally throughout
5. **Headings**: Structure content with H2, H3 headings
6. **Images**: Use descriptive alt text (in Markdown)

### Image Guidelines

1. **Size**: At least 1200x630px for featured images
2. **Format**: JPEG for photos, PNG for graphics
3. **Quality**: High quality but optimized (under 1 MB)
4. **Relevance**: Images should relate to content
5. **Consistency**: Use similar style across articles

### Content Strategy

1. **Plan ahead**: Create a content calendar
2. **Use drafts**: Save work in progress
3. **Schedule posts**: Maintain consistent publishing schedule
4. **Update old posts**: Keep content fresh and relevant
5. **Monitor performance**: Track which articles perform best

---

## 🔐 Security Notes

### Admin Access Only

- Only users with admin role can access the editor
- Regular users cannot create or edit articles
- Login is required to access admin pages

### Image Upload Permissions

- Only admins can upload images
- All uploaded images are publicly viewable
- Images cannot be deleted by non-admins

### Data Validation

- All required fields must be filled
- Slugs must be unique
- Dates must be valid
- Images must meet format requirements

---

## 📞 Need Help?

If you encounter any issues:

1. **Check this guide**: Most questions are answered here
2. **Check browser console**: Look for error messages
3. **Try refreshing**: Sometimes a refresh fixes issues
4. **Clear cache**: Clear browser cache and cookies
5. **Try different browser**: Test in Chrome, Firefox, or Safari

---

## 🎉 You're Ready!

You now have everything you need to create amazing blog articles for Sumit TechBlog!

**Quick Tips**:
- Start with drafts until you're comfortable
- Experiment with Markdown formatting
- Use high-quality images
- Proofread before publishing
- Schedule posts for consistent publishing

**Happy blogging!** 📝✨

---

## 📚 Additional Resources

### Markdown Guide
- [Markdown Cheat Sheet](https://www.markdownguide.org/cheat-sheet/)
- [Markdown Tutorial](https://www.markdowntutorial.com/)

### Image Resources
- [Unsplash](https://unsplash.com/) - Free high-quality images
- [Pexels](https://www.pexels.com/) - Free stock photos
- [TinyPNG](https://tinypng.com/) - Image compression tool

### SEO Resources
- [Google Search Console](https://search.google.com/search-console)
- [Yoast SEO Guide](https://yoast.com/seo-blog/)

---

**Last Updated**: November 27, 2025
**Version**: 1.0
