# Quick WhatsApp Setup

## 🚀 3 Simple Steps to Add Your WhatsApp Number

### Step 1: Find Your Phone Number
Example: **+1 (555) 123-4567**

### Step 2: Format It Correctly
Remove all spaces, dashes, parentheses, and the + sign:
- ❌ Wrong: `+1 (555) 123-4567`
- ✅ Correct: `15551234567`

### Step 3: Update the .env File
Open `.env` file and change this line:

```env
VITE_WHATSAPP_NUMBER=15551234567
```

**That's it!** 🎉

---

## 📋 Quick Format Guide

| Your Number | Correct Format |
|-------------|----------------|
| +1 (555) 123-4567 | `15551234567` |
| +91 98765 43210 | `919876543210` |
| +44 20 7946 0958 | `442079460958` |

---

## 🎯 Button Features

- ✅ Fixed on right side, vertically centered
- ✅ Visible on all pages
- ✅ Works on mobile, tablet, desktop
- ✅ Opens WhatsApp with pre-filled message
- ✅ Hover tooltip: "Chat with us on WhatsApp"
- ✅ Smooth animations and effects

---

## 📱 How It Works

**Mobile**: Opens WhatsApp app directly
**Desktop**: Opens WhatsApp Web in new tab

---

## ✏️ Customize Default Message

Edit `src/components/common/WhatsAppButton.tsx`:

```typescript
const defaultMessage = 'Hello! I found your blog and would like to connect.';
```

Change to your preferred greeting!

---

## 🔧 Change Button Position

Edit `src/components/common/WhatsAppButton.tsx`:

**Current** (Right side, centered):
```tsx
className="fixed right-6 top-1/2 -translate-y-1/2 z-50 group"
```

**Bottom right corner**:
```tsx
className="fixed right-6 bottom-6 z-50 group"
```

**Bottom left corner**:
```tsx
className="fixed left-6 bottom-6 z-50 group"
```

---

## ✅ Test Your Setup

1. Update phone number in `.env`
2. Save the file
3. Restart development server (if running)
4. Click the WhatsApp button
5. Verify it opens WhatsApp with your number

---

## 🌍 Common Country Codes

- USA/Canada: **+1**
- UK: **+44**
- India: **+91**
- Australia: **+61**
- UAE: **+971**
- Germany: **+49**
- France: **+33**
- Brazil: **+55**

---

## 💡 Pro Tips

1. **Test on mobile** to ensure WhatsApp app opens
2. **Test on desktop** to ensure WhatsApp Web works
3. **Customize the message** to match your brand
4. **Keep the number updated** if you change phones

---

## 📞 Example Setup

**Your Number**: +1 (555) 123-4567

**Formatted**: 15551234567

**In .env file**:
```env
VITE_WHATSAPP_NUMBER=15551234567
```

**Result**: Visitors click button → WhatsApp opens → Your number ready to chat! ✨

---

For detailed instructions, see **WHATSAPP_SETUP_GUIDE.md**
