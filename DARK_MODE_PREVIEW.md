# Dark Mode Visual Preview

## Theme Toggle Location

The theme toggle button is located in the header, visible on all pages:

```
┌─────────────────────────────────────────────────────────────┐
│  Sumit TechBlog    Home  About  Contact  [☀️/🌙]  [Login]  │
└─────────────────────────────────────────────────────────────┘
                                            ↑
                                    Theme Toggle Here
```

## Light Mode

### Header
```
┌─────────────────────────────────────────────────────────────┐
│  🔵 Sumit TechBlog    Home  About  Contact  [☀️]  [Login]  │
└─────────────────────────────────────────────────────────────┘
```
- Background: White (#FFFFFF)
- Text: Dark Blue (#2C3E50)
- Primary: Deep Blue (#2C3E50)
- Accent: Orange (#E67E22)

### Content Area
```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📝 Article Title                                    │   │
│  │  ─────────────────────────────────────────────────  │   │
│  │  Article excerpt goes here...                       │   │
│  │                                                      │   │
│  │  [Read More →]                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```
- Card Background: White (#FFFFFF)
- Card Border: Light Gray (#E8EEF2)
- Text: Dark Blue (#2C3E50)
- Muted Text: Gray (#7F8C9A)

## Dark Mode

### Header
```
┌─────────────────────────────────────────────────────────────┐
│  ⚪ Sumit TechBlog    Home  About  Contact  [🌙]  [Login]  │
└─────────────────────────────────────────────────────────────┘
```
- Background: Dark Blue (#1A2332)
- Text: Light Gray (#FAFAFA)
- Primary: Light Gray (#FAFAFA)
- Accent: Orange (#E67E22) - stays the same

### Content Area
```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  📝 Article Title                                    │   │
│  │  ─────────────────────────────────────────────────  │   │
│  │  Article excerpt goes here...                       │   │
│  │                                                      │   │
│  │  [Read More →]                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```
- Background: Dark Blue (#1A2332)
- Card Background: Darker Blue (#232F41)
- Card Border: Dark Gray (#2E3A4D)
- Text: Light Gray (#FAFAFA)
- Muted Text: Gray (#A6B0BE)

## Theme Toggle Dropdown

When you click the theme toggle button, a dropdown appears:

```
        ┌─────────────┐
        │  Light      │
        │  Dark       │
        │  System     │
        └─────────────┘
```

### Options:

1. **Light** - Always use light theme
2. **Dark** - Always use dark theme
3. **System** - Match your device's theme preference

## Icon Animation

The theme toggle icon animates smoothly when switching themes:

### Light Mode → Dark Mode
```
☀️  →  🌙
(Sun rotates and fades out, Moon rotates and fades in)
```

### Dark Mode → Light Mode
```
🌙  →  ☀️
(Moon rotates and fades out, Sun rotates and fades in)
```

## Color Comparison

### Light Mode Colors
| Element | Color | HSL |
|---------|-------|-----|
| Background | White | `0 0% 100%` |
| Foreground | Dark Blue | `210 24% 16%` |
| Primary | Deep Blue | `210 24% 16%` |
| Secondary | Orange | `24 70% 59%` |
| Muted | Light Gray | `210 40% 96%` |
| Border | Light Border | `214 32% 91%` |

### Dark Mode Colors
| Element | Color | HSL |
|---------|-------|-----|
| Background | Dark Blue | `210 24% 10%` |
| Foreground | Light Gray | `0 0% 98%` |
| Primary | Light | `0 0% 98%` |
| Secondary | Orange | `24 70% 59%` |
| Muted | Dark Gray | `210 24% 18%` |
| Border | Dark Border | `210 24% 18%` |

## Page Examples

### Home Page - Light Mode
```
┌─────────────────────────────────────────────────────────────┐
│  Sumit TechBlog    Home  About  Contact  [☀️]  [Login]     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🚀 Welcome to Sumit TechBlog                                │
│  Your source for technology insights                         │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ 💻 Tech      │  │ 🤖 AI        │  │ ⚡ Automation │      │
│  │              │  │              │  │              │      │
│  │ Latest in    │  │ Artificial   │  │ Streamline   │      │
│  │ technology   │  │ Intelligence │  │ your work    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Home Page - Dark Mode
```
┌─────────────────────────────────────────────────────────────┐
│  Sumit TechBlog    Home  About  Contact  [🌙]  [Login]     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🚀 Welcome to Sumit TechBlog                                │
│  Your source for technology insights                         │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ 💻 Tech      │  │ 🤖 AI        │  │ ⚡ Automation │      │
│  │              │  │              │  │              │      │
│  │ Latest in    │  │ Artificial   │  │ Streamline   │      │
│  │ technology   │  │ Intelligence │  │ your work    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```
(Same layout, different colors - dark background, light text)

## Mobile View

### Light Mode - Mobile
```
┌─────────────────────────┐
│ Sumit TechBlog  [☀️] ☰ │
├─────────────────────────┤
│                         │
│  📝 Article Title       │
│  ─────────────────────  │
│  Article excerpt...     │
│  [Read More →]         │
│                         │
│  📝 Article Title       │
│  ─────────────────────  │
│  Article excerpt...     │
│  [Read More →]         │
│                         │
└─────────────────────────┘
```

### Dark Mode - Mobile
```
┌─────────────────────────┐
│ Sumit TechBlog  [🌙] ☰ │
├─────────────────────────┤
│                         │
│  📝 Article Title       │
│  ─────────────────────  │
│  Article excerpt...     │
│  [Read More →]         │
│                         │
│  📝 Article Title       │
│  ─────────────────────  │
│  Article excerpt...     │
│  [Read More →]         │
│                         │
└─────────────────────────┘
```
(Same layout, different colors)

## Admin Panel

### Light Mode - Admin
```
┌─────────────────────────────────────────────────────────────┐
│  Sumit TechBlog    Dashboard  Articles  [☀️]  [Logout]     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  📊 Dashboard                                                 │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ 📝 Articles  │  │ 📁 Categories│  │ 👥 Users     │      │
│  │     18       │  │      8       │  │      1       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Dark Mode - Admin
```
┌─────────────────────────────────────────────────────────────┐
│  Sumit TechBlog    Dashboard  Articles  [🌙]  [Logout]     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  📊 Dashboard                                                 │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ 📝 Articles  │  │ 📁 Categories│  │ 👥 Users     │      │
│  │     18       │  │      8       │  │      1       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Transition Effect

When switching themes, colors transition smoothly:

```
Light Mode                Dark Mode
    ↓                        ↓
  White    →  [Fade]  →   Dark Blue
  #FFFFFF                  #1A2332

  (0.3s smooth transition)
```

All colors fade smoothly, no jarring changes.

## System Theme Detection

When "System" is selected:

```
Device Theme: Light  →  App shows Light Mode
Device Theme: Dark   →  App shows Dark Mode
```

The app automatically updates when you change your device's theme preference.

## Accessibility

### Keyboard Navigation
```
Tab       → Focus theme toggle
Enter     → Open dropdown
↑/↓       → Navigate options
Enter     → Select option
Escape    → Close dropdown
```

### Screen Reader
```
"Toggle theme button"
"Theme menu, 3 options"
"Light theme, option 1 of 3"
"Dark theme, option 2 of 3"
"System theme, option 3 of 3"
```

## Summary

The dark mode implementation provides:

✅ **Visual Comfort**
- Easy on eyes in low light
- Professional appearance
- Smooth transitions

✅ **User Choice**
- Three theme options
- Persistent preference
- System integration

✅ **Consistent Design**
- All pages themed
- Semantic colors
- Professional look

✅ **Accessibility**
- Keyboard friendly
- Screen reader support
- High contrast

---

**Try it out!** Click the sun/moon icon in the header to switch themes! 🌙✨
