# Article Editor - Visual Guide

## 📸 What the Editor Looks Like

This guide shows you exactly what you'll see when creating or editing articles.

---

## 🖥️ Editor Layout

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Articles                                         │
│  Create New Article                                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Article Details                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Title *                                                    │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Enter article title                                   │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Page URL / Slug *                                          │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ article-url-slug                                      │ │
│  └───────────────────────────────────────────────────────┘ │
│  The URL-friendly version of the title. Auto-generated...  │
│                                                             │
│  Featured Image                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Image URL                                             │ │
│  │ ┌─────────────────────────────────────────────────┐ │ │
│  │ │ https://example.com/image.jpg                   │ │ │
│  │ └─────────────────────────────────────────────────┘ │ │
│  │                                                       │ │
│  │                    ─── OR ───                         │ │
│  │                                                       │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  📤 Upload Image                                │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  │  Supported formats: JPEG, PNG, GIF, WEBP, AVIF...   │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Excerpt                                                    │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Brief summary of the article (optional)               │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│  A short description that appears in article cards...      │
│                                                             │
│  Blog Content *                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ Write your article content here...                    │ │
│  │ You can use Markdown formatting.                      │ │
│  │                                                       │ │
│  │                                                       │ │
│  │                                                       │ │
│  │                                                       │ │
│  │                                                       │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│  Write your blog post content. Supports Markdown...        │
│                                                             │
│  Category *                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │Technology│ │Innovation│ │    AI    │ │Automation│     │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘     │
│  ┌──────────────────────┐ ┌──────────────────────┐        │
│  │Website Design & Dev  │ │Website Enhancements  │        │
│  └──────────────────────┘ └──────────────────────┘        │
│  ┌──────────┐ ┌──────────┐                                │
│  │   SEO    │ │Marketing │                                │
│  └──────────┘ └──────────┘                                │
│  Select the category that best fits your article          │
│                                                             │
│  Publish Date & Time                                        │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ 📅 Pick a date and time                    ▼         │ │
│  └───────────────────────────────────────────────────────┘ │
│  When should this article be published? Leave empty...     │
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐         │
│  │  💾 Publish │ │ 📄 Save Draft│ │   Cancel    │         │
│  └─────────────┘ └─────────────┘ └─────────────┘         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Field Details

### 1. Title Field
```
┌─────────────────────────────────────────────────────────┐
│ Title *                                                 │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Getting Started with React Hooks                   │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```
- **Required**: Red asterisk (*)
- **Auto-generates**: Slug field below
- **Placeholder**: "Enter article title"

### 2. Slug Field
```
┌─────────────────────────────────────────────────────────┐
│ Page URL / Slug *                                       │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ getting-started-with-react-hooks                    │ │
│ └─────────────────────────────────────────────────────┘ │
│ The URL-friendly version of the title. Auto-generated   │
│ from title but can be customized.                       │
└─────────────────────────────────────────────────────────┘
```
- **Auto-filled**: From title
- **Editable**: Can customize
- **Format**: lowercase-with-dashes

### 3. Image Upload
```
┌─────────────────────────────────────────────────────────┐
│ Featured Image                                          │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Image URL                                           │ │
│ │ ┌───────────────────────────────────────────────┐ │ │
│ │ │ https://example.com/image.jpg                 │ │ │
│ │ └───────────────────────────────────────────────┘ │ │
│ │                                                   │ │
│ │                  ─── OR ───                       │ │
│ │                                                   │ │
│ │  ┌───────────────────────────────────────────────┐│ │
│ │  │  📤 Upload Image                              ││ │
│ │  └───────────────────────────────────────────────┘│ │
│ │  Supported formats: JPEG, PNG, GIF, WEBP, AVIF    │ │
│ │  Max size: 1 MB. Images larger than 1 MB will be  │ │
│ │  automatically compressed.                        │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

**During Upload**:
```
┌─────────────────────────────────────────────────────────┐
│  ┌───────────────────────────────────────────────────┐ │
│  │  📤 Uploading...                                  │ │
│  └───────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │ ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
│  └───────────────────────────────────────────────────┘ │
│  45%                                                    │
└─────────────────────────────────────────────────────────┘
```

**After Upload**:
```
┌─────────────────────────────────────────────────────────┐
│  Preview                                                │
│  ┌───────────────────────────────────────────────────┐ │
│  │                                                   │ │
│  │         [Image Preview Appears Here]              │ │
│  │                                                   │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 4. Excerpt Field
```
┌─────────────────────────────────────────────────────────┐
│ Excerpt                                                 │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ Learn how to use React Hooks to manage state and   │ │
│ │ side effects in functional components.              │ │
│ └─────────────────────────────────────────────────────┘ │
│ A short description that appears in article cards and   │
│ search results                                          │
└─────────────────────────────────────────────────────────┘
```
- **Optional**: No asterisk
- **Size**: Small textarea (3-4 lines)
- **Purpose**: Article preview

### 5. Content Field
```
┌─────────────────────────────────────────────────────────┐
│ Blog Content *                                          │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ # Introduction                                      │ │
│ │                                                     │ │
│ │ React Hooks are a powerful feature that allows...  │ │
│ │                                                     │ │
│ │ ## useState Hook                                    │ │
│ │                                                     │ │
│ │ The `useState` hook lets you add state to...       │ │
│ │                                                     │ │
│ │ ```javascript                                       │ │
│ │ const [count, setCount] = useState(0);              │ │
│ │ ```                                                 │ │
│ │                                                     │ │
│ │ ## useEffect Hook                                   │ │
│ │                                                     │ │
│ │ The `useEffect` hook lets you perform side...      │ │
│ │                                                     │ │
│ └─────────────────────────────────────────────────────┘ │
│ Write your blog post content. Supports Markdown         │
│ formatting.                                             │
└─────────────────────────────────────────────────────────┘
```
- **Required**: Red asterisk (*)
- **Size**: Large textarea (24 lines)
- **Font**: Monospace for code
- **Supports**: Markdown formatting

### 6. Category Selection
```
┌─────────────────────────────────────────────────────────┐
│ Category *                                              │
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │Technology│ │Innovation│ │    AI    │ │Automation│  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                                                         │
│  ┌──────────────────────┐ ┌──────────────────────┐     │
│  │Website Design & Dev  │ │Website Enhancements  │     │
│  └──────────────────────┘ └──────────────────────┘     │
│                                                         │
│  ┌──────────┐ ┌──────────┐                             │
│  │   SEO    │ │Marketing │                             │
│  └──────────┘ └──────────┘                             │
│                                                         │
│ Select the category that best fits your article        │
└─────────────────────────────────────────────────────────┘
```

**When Selected**:
```
┌──────────────────────────────────────────────────────────┐
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │Technology│ │Innovation│ │    AI    │ │Automation│   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
│       ↑                                                  │
│    Selected (highlighted in blue)                       │
└──────────────────────────────────────────────────────────┘
```

### 7. Date/Time Picker
```
┌─────────────────────────────────────────────────────────┐
│ Publish Date & Time                                     │
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 📅 Pick a date and time                    ▼       │ │
│ └─────────────────────────────────────────────────────┘ │
│ When should this article be published? Leave empty to   │
│ use current time when publishing.                       │
└─────────────────────────────────────────────────────────┘
```

**When Clicked (Calendar Opens)**:
```
┌─────────────────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────────────────┐ │
│ │ December 2025                          ◀    ▶      │ │
│ │ ─────────────────────────────────────────────────── │ │
│ │  Su  Mo  Tu  We  Th  Fr  Sa                        │ │
│ │   1   2   3   4   5   6   7                        │ │
│ │   8   9  10  11  12  13  14                        │ │
│ │  15  16  17  18  19  20  21                        │ │
│ │  22  23  24 [25] 26  27  28                        │ │
│ │  29  30  31                                         │ │
│ │ ─────────────────────────────────────────────────── │ │
│ │ Time                                                │ │
│ │ ┌─────────┐                                         │ │
│ │ │  09:00  │                                         │ │
│ │ └─────────┘                                         │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

**After Selection**:
```
┌─────────────────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────────────────┐ │
│ │ 📅 December 25, 2025 at 9:00 AM           ▼       │ │
│ └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 8. Action Buttons
```
┌─────────────────────────────────────────────────────────┐
│  ─────────────────────────────────────────────────────  │
│                                                         │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐      │
│  │  💾 Publish │ │ 📄 Save Draft│ │   Cancel    │      │
│  └─────────────┘ └─────────────┘ └─────────────┘      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Button States**:

**Normal**:
```
┌─────────────┐
│  💾 Publish │  ← Blue background, white text
└─────────────┘
```

**Hover**:
```
┌─────────────┐
│  💾 Publish │  ← Darker blue, slightly larger
└─────────────┘
```

**Loading**:
```
┌─────────────┐
│ Publishing..│  ← Disabled, spinner icon
└─────────────┘
```

---

## 📱 Mobile View

```
┌─────────────────────┐
│ ← Back to Articles  │
│ Create New Article  │
├─────────────────────┤
│                     │
│ Title *             │
│ ┌─────────────────┐ │
│ │ Enter title...  │ │
│ └─────────────────┘ │
│                     │
│ Slug *              │
│ ┌─────────────────┐ │
│ │ article-slug    │ │
│ └─────────────────┘ │
│                     │
│ Featured Image      │
│ ┌─────────────────┐ │
│ │ Image URL       │ │
│ │ ┌─────────────┐ │ │
│ │ │ https://... │ │ │
│ │ └─────────────┘ │ │
│ │                 │ │
│ │   ─── OR ───    │ │
│ │                 │ │
│ │ ┌─────────────┐ │ │
│ │ │📤 Upload    │ │ │
│ │ └─────────────┘ │ │
│ └─────────────────┘ │
│                     │
│ Excerpt             │
│ ┌─────────────────┐ │
│ │ Summary...      │ │
│ └─────────────────┘ │
│                     │
│ Content *           │
│ ┌─────────────────┐ │
│ │ Write here...   │ │
│ │                 │ │
│ │                 │ │
│ └─────────────────┘ │
│                     │
│ Category *          │
│ ┌─────────────────┐ │
│ │  Technology     │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │  Innovation     │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │      AI         │ │
│ └─────────────────┘ │
│                     │
│ Date & Time         │
│ ┌─────────────────┐ │
│ │ 📅 Pick date ▼ │ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │   💾 Publish    │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │ 📄 Save Draft   │ │
│ └─────────────────┘ │
│ ┌─────────────────┐ │
│ │     Cancel      │ │
│ └─────────────────┘ │
│                     │
└─────────────────────┘
```

---

## 🎨 Color Scheme

### Primary Colors
- **Primary**: Deep Blue (#2C3E50)
- **Accent**: Vibrant Orange (#E67E22)
- **Background**: White / Dark Gray
- **Text**: Dark Gray / White

### Button Colors
- **Publish**: Blue background, white text
- **Save Draft**: Gray background, dark text
- **Cancel**: White background, gray border

### States
- **Normal**: Standard colors
- **Hover**: Slightly darker
- **Active**: Pressed appearance
- **Disabled**: Faded colors
- **Loading**: Spinner animation

---

## 🔔 Notifications

### Success Notification
```
┌─────────────────────────────────────────┐
│ ✅ Success                              │
│ Article published successfully.         │
└─────────────────────────────────────────┘
```

### Error Notification
```
┌─────────────────────────────────────────┐
│ ❌ Error                                │
│ Failed to save article. Please try      │
│ again.                                  │
└─────────────────────────────────────────┘
```

### Info Notification
```
┌─────────────────────────────────────────┐
│ ℹ️ Image Uploaded Successfully          │
│ Image was automatically compressed      │
│ from 2.5 MB to 850 KB.                  │
└─────────────────────────────────────────┘
```

---

## 🎯 Visual Indicators

### Required Fields
```
Title *  ← Red asterisk indicates required
```

### Loading State
```
┌─────────────┐
│ ⟳ Loading...│  ← Spinner animation
└─────────────┘
```

### Progress Bar
```
████████████████░░░░░░░░░░░░░░░░  45%
```

### Selected State
```
┌──────────┐
│Technology│  ← Blue background when selected
└──────────┘
```

### Hover State
```
┌──────────┐
│Technology│  ← Slightly darker on hover
└──────────┘
```

---

## 📐 Spacing

### Desktop
- **Container**: Max width 1024px, centered
- **Field spacing**: 24px between fields
- **Button spacing**: 12px between buttons
- **Padding**: 24px inside cards

### Mobile
- **Container**: Full width with 16px padding
- **Field spacing**: 16px between fields
- **Button spacing**: 8px between buttons
- **Padding**: 16px inside cards

---

## 🎨 Typography

### Headings
- **Page Title**: 36px, bold
- **Card Title**: 24px, semi-bold
- **Field Labels**: 14px, medium

### Body Text
- **Input Text**: 16px, regular
- **Helper Text**: 14px, regular, muted
- **Button Text**: 16px, medium

### Content Area
- **Font**: Monospace (for code editing)
- **Size**: 14px
- **Line Height**: 1.6

---

## 🖱️ Interactive Elements

### Buttons
- **Height**: 40px
- **Padding**: 12px 24px
- **Border Radius**: 6px
- **Transition**: 200ms ease

### Inputs
- **Height**: 40px
- **Padding**: 8px 12px
- **Border**: 1px solid gray
- **Border Radius**: 6px
- **Focus**: Blue border

### Textareas
- **Padding**: 12px
- **Border**: 1px solid gray
- **Border Radius**: 6px
- **Resize**: Vertical only

---

## ✨ Animations

### Transitions
- **Button hover**: 200ms ease
- **Input focus**: 150ms ease
- **Modal open**: 300ms ease-out
- **Toast notification**: 300ms slide-in

### Loading States
- **Spinner**: Continuous rotation
- **Progress bar**: Smooth fill animation
- **Skeleton**: Pulse animation

---

## 📱 Responsive Breakpoints

### Desktop
- **Width**: 1280px and above
- **Layout**: Full-width form, side-by-side buttons

### Tablet
- **Width**: 768px - 1279px
- **Layout**: Adjusted spacing, stacked buttons

### Mobile
- **Width**: Below 768px
- **Layout**: Single column, full-width buttons

---

## 🎉 Summary

The article editor features:

✅ **Clean Design**: Professional, modern interface
✅ **Clear Labels**: Every field is clearly labeled
✅ **Helpful Hints**: Descriptions under each field
✅ **Visual Feedback**: Loading states, progress bars
✅ **Responsive**: Works on all screen sizes
✅ **Accessible**: Keyboard navigation, screen reader support
✅ **Intuitive**: Easy to understand and use

**You'll find it easy to create beautiful blog articles!** 📝✨

---

**Last Updated**: November 27, 2025
