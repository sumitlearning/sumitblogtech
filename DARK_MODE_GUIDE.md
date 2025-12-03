# Dark Mode Implementation Guide

## Overview

Your Tech Blog now includes a fully functional dark mode feature with light/dark/system theme options. The theme preference is saved in localStorage and persists across sessions.

## Features

✅ **Three Theme Options:**
- Light Mode - Bright, clean interface
- Dark Mode - Easy on the eyes in low-light conditions
- System - Automatically matches your device's theme preference

✅ **Persistent Theme:**
- Theme preference is saved in localStorage
- Persists across browser sessions
- Automatically applied on page load

✅ **Smooth Transitions:**
- Animated theme toggle button
- Smooth color transitions
- No flash of unstyled content

✅ **Responsive:**
- Works on desktop and mobile
- Theme toggle accessible in header
- Dropdown menu for theme selection

## How It Works

### Theme Provider

The application uses a `ThemeProvider` context that wraps the entire app:

```tsx
<ThemeProvider defaultTheme="system" storageKey="tech-blog-theme">
  <App />
</ThemeProvider>
```

**Location:** `src/components/common/ThemeProvider.tsx`

**Features:**
- Manages theme state
- Saves preference to localStorage
- Applies theme class to document root
- Provides `useTheme` hook for components

### Theme Toggle Component

Two theme toggle components are available:

#### 1. ThemeToggle (Dropdown Menu)

**Location:** `src/components/common/ThemeToggle.tsx`

**Features:**
- Dropdown menu with three options
- Sun/Moon icon that animates on theme change
- Accessible with keyboard navigation

**Usage:**
```tsx
import { ThemeToggle } from '@/components/common/ThemeToggle';

<ThemeToggle />
```

#### 2. SimpleThemeToggle (Button)

**Location:** `src/components/common/SimpleThemeToggle.tsx`

**Features:**
- Simple button that toggles between light and dark
- No system option (direct toggle only)
- Minimal UI

**Usage:**
```tsx
import { SimpleThemeToggle } from '@/components/common/SimpleThemeToggle';

<SimpleThemeToggle />
```

### Using the Theme in Components

Access the current theme in any component:

```tsx
import { useTheme } from '@/components/common/ThemeProvider';

function MyComponent() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>Dark Mode</button>
      <button onClick={() => setTheme('light')}>Light Mode</button>
      <button onClick={() => setTheme('system')}>System</button>
    </div>
  );
}
```

## Theme Colors

All theme colors are defined in `src/index.css` using CSS custom properties:

### Light Mode Colors

```css
:root {
  --background: 0 0% 100%;        /* White background */
  --foreground: 210 24% 16%;      /* Dark blue text */
  --primary: 210 24% 16%;         /* Deep blue */
  --secondary: 24 70% 59%;        /* Orange accent */
  --muted: 210 40% 96%;           /* Light gray */
  --border: 214 32% 91%;          /* Light border */
  /* ... more colors */
}
```

### Dark Mode Colors

```css
.dark {
  --background: 210 24% 10%;      /* Dark background */
  --foreground: 0 0% 98%;         /* Light text */
  --primary: 0 0% 98%;            /* Light primary */
  --secondary: 24 70% 59%;        /* Orange accent (same) */
  --muted: 210 24% 18%;           /* Dark gray */
  --border: 210 24% 18%;          /* Dark border */
  /* ... more colors */
}
```

## Customizing Theme Colors

To customize theme colors, edit `src/index.css`:

1. **Find the color you want to change:**
   ```css
   :root {
     --primary: 210 24% 16%;  /* Light mode primary */
   }
   
   .dark {
     --primary: 0 0% 98%;     /* Dark mode primary */
   }
   ```

2. **Update the HSL values:**
   - First number: Hue (0-360)
   - Second number: Saturation (0-100%)
   - Third number: Lightness (0-100%)

3. **Example - Change primary to purple:**
   ```css
   :root {
     --primary: 270 70% 50%;  /* Purple in light mode */
   }
   
   .dark {
     --primary: 270 70% 70%;  /* Lighter purple in dark mode */
   }
   ```

## Adding Dark Mode to Custom Components

When creating new components, use semantic color tokens:

### ✅ Correct Way

```tsx
// Use semantic tokens that automatically adapt to theme
<div className="bg-background text-foreground">
  <h1 className="text-primary">Title</h1>
  <p className="text-muted-foreground">Description</p>
  <button className="bg-primary text-primary-foreground">
    Click me
  </button>
</div>
```

### ❌ Wrong Way

```tsx
// Don't use fixed colors - they won't change with theme
<div className="bg-white text-black">
  <h1 className="text-blue-900">Title</h1>
  <p className="text-gray-600">Description</p>
  <button className="bg-blue-900 text-white">
    Click me
  </button>
</div>
```

## Available Semantic Tokens

Use these Tailwind classes for theme-aware styling:

### Background Colors
- `bg-background` - Main background
- `bg-card` - Card background
- `bg-popover` - Popover background
- `bg-muted` - Muted background

### Text Colors
- `text-foreground` - Main text
- `text-primary` - Primary text
- `text-secondary` - Secondary text
- `text-muted-foreground` - Muted text
- `text-card-foreground` - Card text

### Border Colors
- `border-border` - Standard border
- `border-input` - Input border

### Button Variants
- `bg-primary text-primary-foreground` - Primary button
- `bg-secondary text-secondary-foreground` - Secondary button
- `bg-destructive text-destructive-foreground` - Destructive button
- `bg-accent text-accent-foreground` - Accent button

## Testing Dark Mode

### Manual Testing

1. **Test Light Mode:**
   - Click theme toggle
   - Select "Light"
   - Verify all colors are appropriate for light mode

2. **Test Dark Mode:**
   - Click theme toggle
   - Select "Dark"
   - Verify all colors are appropriate for dark mode

3. **Test System Mode:**
   - Click theme toggle
   - Select "System"
   - Change your OS theme preference
   - Verify app theme changes automatically

4. **Test Persistence:**
   - Select a theme
   - Refresh the page
   - Verify theme is still applied

### Browser Testing

Test in multiple browsers:
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers

### Device Testing

Test on different devices:
- Desktop (large screen)
- Tablet (medium screen)
- Mobile (small screen)

## Troubleshooting

### Theme Not Persisting

**Problem:** Theme resets to default on page refresh

**Solution:**
- Check localStorage is enabled in browser
- Verify `storageKey` is set in ThemeProvider
- Check browser console for errors

### Colors Not Changing

**Problem:** Some elements don't change color with theme

**Solution:**
- Ensure you're using semantic tokens (e.g., `bg-background` not `bg-white`)
- Check if custom CSS is overriding theme colors
- Verify dark mode classes are defined in `index.css`

### Flash of Wrong Theme

**Problem:** Brief flash of light theme before dark theme loads

**Solution:**
- This is normal on first load
- Theme is applied as soon as possible
- Consider adding a loading screen if needed

### Theme Toggle Not Working

**Problem:** Clicking theme toggle doesn't change theme

**Solution:**
- Check browser console for errors
- Verify ThemeProvider is wrapping the app
- Ensure `useTheme` hook is being used correctly

## Advanced Customization

### Adding More Theme Options

You can add custom themes beyond light/dark:

1. **Define theme in index.css:**
   ```css
   .blue-theme {
     --background: 220 70% 95%;
     --foreground: 220 70% 10%;
     --primary: 220 70% 50%;
     /* ... more colors */
   }
   ```

2. **Update ThemeProvider type:**
   ```tsx
   type Theme = 'dark' | 'light' | 'system' | 'blue';
   ```

3. **Add option to theme toggle:**
   ```tsx
   <DropdownMenuItem onClick={() => setTheme('blue')}>
     Blue Theme
   </DropdownMenuItem>
   ```

### Custom Theme Toggle UI

Create your own theme toggle component:

```tsx
import { useTheme } from '@/components/common/ThemeProvider';

export function CustomThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2">
      <button 
        onClick={() => setTheme('light')}
        className={theme === 'light' ? 'active' : ''}
      >
        ☀️ Light
      </button>
      <button 
        onClick={() => setTheme('dark')}
        className={theme === 'dark' ? 'active' : ''}
      >
        🌙 Dark
      </button>
    </div>
  );
}
```

## Best Practices

1. **Always use semantic tokens** - Use `bg-background` instead of `bg-white`
2. **Test both themes** - Ensure your UI looks good in both light and dark mode
3. **Consider contrast** - Ensure text is readable in both themes
4. **Use appropriate colors** - Some colors work better in dark mode than others
5. **Respect user preference** - Default to system theme when possible

## Accessibility

The theme toggle is fully accessible:

- ✅ Keyboard navigable
- ✅ Screen reader friendly
- ✅ ARIA labels included
- ✅ Focus indicators visible
- ✅ High contrast in both themes

## Performance

The theme implementation is optimized for performance:

- ✅ No flash of unstyled content
- ✅ Minimal JavaScript
- ✅ CSS-based theme switching
- ✅ LocalStorage for persistence
- ✅ No external dependencies

## Browser Support

Dark mode works in all modern browsers:

- ✅ Chrome 76+
- ✅ Firefox 67+
- ✅ Safari 12.1+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Summary

Your Tech Blog now has a complete dark mode implementation with:

- ✅ Light, Dark, and System theme options
- ✅ Persistent theme preference
- ✅ Smooth transitions
- ✅ Accessible theme toggle
- ✅ Responsive design
- ✅ Easy customization

The theme toggle is located in the header and is accessible on all pages, both desktop and mobile.

---

**Enjoy your new dark mode feature!** 🌙✨
