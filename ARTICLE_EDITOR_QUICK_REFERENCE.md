# Article Editor - Quick Reference Card

## 📝 Field Overview

| Field | Required | Auto-Generated | Description |
|-------|----------|----------------|-------------|
| **Title** | ✅ Yes | ❌ No | Main heading of your article |
| **Slug** | ✅ Yes | ✅ Yes | URL-friendly version of title |
| **Featured Image** | ❌ No | ❌ No | Main image for article (upload or URL) |
| **Excerpt** | ❌ No | ❌ No | Brief summary (150-200 chars) |
| **Content** | ✅ Yes | ❌ No | Full article text (Markdown supported) |
| **Category** | ✅ Yes | ❌ No | Single category selection |
| **Publish Date/Time** | ❌ No | ✅ Yes* | When to publish (*if publishing) |

---

## 🎯 Quick Actions

### Publish Article
```
1. Fill all required fields (Title, Content, Category)
2. Add optional fields (Image, Excerpt, Date)
3. Click "Publish" button
✅ Article goes live immediately (or at scheduled time)
```

### Save as Draft
```
1. Fill at least Title and Content
2. Click "Save Draft" button
✅ Article saved but not published
```

### Schedule for Later
```
1. Fill all fields
2. Click date picker
3. Select future date and time
4. Click "Publish" button
✅ Article will publish at scheduled time
```

### Edit Existing
```
1. Go to Articles list
2. Click "Edit" on article
3. Make changes
4. Click "Publish" or "Save Draft"
✅ Article updated
```

---

## 📸 Image Upload

### Upload File
- Click "Upload Image" button
- Select file (JPEG, PNG, GIF, WEBP, AVIF)
- Max size: 1 MB (auto-compressed if larger)
- Wait for upload to complete

### Enter URL
- Paste image URL in "Image URL" field
- Preview appears automatically
- Click X to clear

### Auto-Compression
- Files > 1 MB are automatically compressed
- Converted to WEBP format
- Max resolution: 1080p
- Quality: 80%

---

## ✍️ Markdown Quick Guide

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*

- Bullet list
1. Numbered list

[Link](https://example.com)
![Image](https://example.com/image.jpg)

`inline code`

```
code block
```

> Quote
```

---

## 🔘 Button Functions

| Button | Action | Result |
|--------|--------|--------|
| **Publish** | Publishes article | Live on website |
| **Save Draft** | Saves without publishing | Stored as draft |
| **Cancel** | Discards changes | Returns to list |

---

## ⚡ Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Save Draft | Ctrl/Cmd + S (in form) |
| Bold text | **text** (Markdown) |
| Italic text | *text* (Markdown) |
| Link | [text](url) (Markdown) |

---

## ✅ Pre-Publish Checklist

- [ ] Title is clear and descriptive
- [ ] Slug is SEO-friendly
- [ ] Featured image added
- [ ] Excerpt written
- [ ] Content complete and proofread
- [ ] Category selected
- [ ] Publish date set (if scheduling)

---

## 🐛 Common Issues

### Image won't upload
- Check file size (< 10 MB)
- Verify format (JPEG, PNG, GIF, WEBP, AVIF)
- Try different image or use URL

### Slug already exists
- Customize slug to make it unique
- Add date or number to slug

### Can't save draft
- Check internet connection
- Verify you're logged in as admin
- Ensure Title and Content are filled

---

## 💡 Pro Tips

1. **Auto-slug**: Slug generates from title automatically
2. **Draft first**: Save as draft, review later, then publish
3. **Schedule**: Set future date for consistent publishing
4. **Markdown**: Use Markdown for rich formatting
5. **Images**: Use high-quality images (1200x630px+)
6. **SEO**: Include keywords in title, slug, and excerpt
7. **Preview**: Check how article looks before publishing

---

## 📊 Field Limits

| Field | Min | Max | Recommended |
|-------|-----|-----|-------------|
| Title | 1 char | - | 60 chars (SEO) |
| Slug | 1 char | - | 50 chars |
| Excerpt | 0 chars | - | 150-200 chars |
| Content | 1 char | - | 1000+ words |
| Image | - | 1 MB | 1200x630px |

---

## 🎨 Categories

- Technology
- Innovation
- AI
- Automation
- Website Design and Development
- Website Enhancements
- SEO
- Marketing

---

## 🔐 Access

- **Required**: Admin login
- **URL**: `/admin/articles/new` (create)
- **URL**: `/admin/articles/edit/:id` (edit)

---

## 📞 Quick Help

**Can't find something?**
→ See full guide: `ADMIN_ARTICLE_EDITOR_GUIDE.md`

**Image upload issues?**
→ Use image URL instead

**Need to schedule?**
→ Use date/time picker before publishing

**Want to preview?**
→ Save as draft, view on frontend

---

## 🚀 Workflow Summary

```
1. Login as admin
   ↓
2. Go to Articles → Create New
   ↓
3. Fill Title (slug auto-generates)
   ↓
4. Upload/Enter featured image
   ↓
5. Write excerpt
   ↓
6. Write content (Markdown)
   ↓
7. Select category
   ↓
8. Set publish date (optional)
   ↓
9. Click "Publish" or "Save Draft"
   ↓
10. ✅ Done!
```

---

**Print this page for quick reference!** 📄

**Last Updated**: November 27, 2025
