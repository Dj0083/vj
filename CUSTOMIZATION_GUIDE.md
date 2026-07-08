# How to Update Your Portfolio Content

## Step-by-Step Customization Guide

### 1️⃣ Update Social Media Links

**File**: `src/components/Contact.tsx`

Find this section (around line 12):

```typescript
const socialLinks = [
  { icon: "▶", label: "YouTube", url: "https://www.youtube.com/@vihangamusic" },
  { icon: "🔗", label: "LinkedIn", url: "https://linkedin.com" }, // ← UPDATE THIS
  { icon: "🐙", label: "GitHub", url: "https://github.com" }, // ← UPDATE THIS
  { icon: "📧", label: "Email", url: "mailto:vihangajayakody16@gmail.com" },
  { icon: "📱", label: "Phone", url: "tel:+94760503745" },
];
```

Change to:

```typescript
const socialLinks = [
  { icon: "▶", label: "YouTube", url: "https://www.youtube.com/@vihangamusic" },
  {
    icon: "🔗",
    label: "LinkedIn",
    url: "https://linkedin.com/in/YourUsername",
  },
  { icon: "🐙", label: "GitHub", url: "https://github.com/YourUsername" },
  { icon: "📧", label: "Email", url: "mailto:vihangajayakody16@gmail.com" },
  { icon: "📱", label: "Phone", url: "tel:+94760503745" },
];
```

---

### 2️⃣ Update Your Work Experience

**File**: `src/components/Experience.tsx`

Find the `experiences` array (around line 3):

**Before**:

```typescript
const experiences = [
  {
    role: "Freelance Video Editor",
    company: "Self-Employed",
    period: "2021 - Present",
    description: "Creating professional video content...",
  },
  // ... more items
];
```

**After** (customize with your real experience):

```typescript
const experiences = [
  {
    role: "Professional Video Editor",
    company: "Your Company Name",
    period: "2022 - Present",
    description:
      "Editing high-quality videos for YouTube and social media platforms. Created 200+ videos achieving 50M+ views.",
  },
  {
    role: "Photo Editor - Thumbnail Designer",
    company: "YouTube Creator Network",
    period: "2021 - Present",
    description:
      "Designed 500+ eye-catching thumbnails achieving 45%+ average click-through rate.",
  },
  {
    role: "Content Creator",
    company: "Digital Media Studio",
    period: "2020 - 2022",
    description:
      "Produced and edited multimedia content for corporate clients and personal brands.",
  },
  // Add more as needed
];
```

---

### 3️⃣ Add Your Projects

**File**: `src/components/Projects.tsx`

Find the `projects` array (around line 3):

**Add your actual projects**:

```typescript
const projects = [
  {
    title: "YouTube Channel Overhaul",
    category: "Video Editing",
    description:
      "Complete redesign of a 100K subscriber channel with new intros, outros, and editing style.",
    tags: ["Premiere Pro", "Motion Graphics", "YouTube"],
  },
  {
    title: "Thumbnail Design Series",
    category: "Photo Editing",
    description:
      "Created 150+ custom thumbnails for various creators, achieving 40%+ CTR average.",
    tags: ["Photoshop", "Design", "YouTube"],
  },
  {
    title: "Product Promotion Videos",
    category: "Video Editing",
    description:
      "Produced 20+ promotional videos for e-commerce brands with 30% conversion increase.",
    tags: ["DaVinci Resolve", "Color Grading", "Marketing"],
  },
  // Add more projects
];
```

---

### 4️⃣ Update Your Education & Certifications

**File**: `src/components/Education.tsx`

Find the `education` array (around line 3):

**Customize with your actual education**:

```typescript
const education = [
  {
    degree: "Professional Diploma in Video Production",
    institution: "Your Institute Name",
    year: "2020",
    details:
      "Advanced training in video editing, color grading, and motion graphics using industry-standard software.",
  },
  {
    degree: "Adobe Certified Associate - Video Editing",
    institution: "Adobe Learning Academy",
    year: "2021",
    details:
      "Official certification in Adobe Premiere Pro and professional video editing techniques.",
  },
  {
    degree: "Photoshop Master Certification",
    institution: "Online Learning Platform",
    year: "2019",
    details:
      "Advanced photo editing, retouching, and graphic design certification with 100+ projects completed.",
  },
  // Add more education
];
```

---

### 5️⃣ Update Your Skills

**File**: `src/components/Skills.tsx`

Find the `skills` object (around line 3):

**Update your actual tools and skills**:

```typescript
const skills = {
  "Video Editing": [
    "Adobe Premiere Pro (Expert)",
    "Final Cut Pro",
    "DaVinci Resolve (Expert)",
    "After Effects",
    "Color Grading",
    "Motion Graphics",
    "Audio Mixing",
  ],
  "Photo Editing": [
    "Adobe Photoshop (Expert)",
    "Lightroom",
    "Thumbnail Design (Expert)",
    "Image Retouching",
    "Batch Processing",
    "Poster Design",
  ],
  Design: [
    "UI/UX Design",
    "Branding",
    "Typography",
    "Layout Design",
    "Color Theory",
    "Social Media Graphics",
  ],
  Tools: [
    "Adobe Creative Suite",
    "Figma",
    "OBS Studio",
    "Blender",
    "Canva Pro",
  ],
};
```

---

### 6️⃣ Update Your About Section

**File**: `src/components/About.tsx`

Find the About component and update:

**Before**:

```typescript
<p>
  I'm a creative professional specializing in video editing and photo manipulation.
  // ... rest of bio
</p>
```

**After** (customize with your personal bio):

```typescript
<p>
  I'm a professional video editor and photo designer with 5+ years of experience
  creating engaging content for YouTube creators and brands. Specializing in
  high-quality video editing, custom thumbnails, and eye-catching promotional content.
</p>
```

---

### 7️⃣ Update About Section Info

In the same `About.tsx` file, update the info items:

```typescript
<div className="info-item">
  <span className="label">Email:</span>
  <span className="value">vihangajayakody16@gmail.com</span>  // ← Already set
</div>
<div className="info-item">
  <span className="label">Phone:</span>
  <span className="value">+94 76 050 3745</span>  // ← Already set
</div>
<div className="info-item">
  <span className="label">Location:</span>
  <span className="value">Sri Lanka</span>  // ← Update if needed
</div>
```

---

### 8️⃣ Change Portfolio Theme Colors (Optional)

**File**: `src/style.css`

At the very top, change the CSS variables:

```css
:root {
  --primary-red: #dc2626; /* Primary color - change if needed */
  --dark-red: #991b1b; /* Dark accent - change if needed */
  --black: #0f0f0f; /* Background - leave as is for dark theme */
  --dark-gray: #1f1f1f; /* Secondary background */
  --light-gray: #f5f5f5; /* Text color */
  --white: #ffffff; /* White text */
}
```

---

## 🔄 After Making Changes

1. **Save the file** (Ctrl+S)
2. **Check the browser** - changes should appear automatically (hot reload)
3. **If nothing changes**, try:
   - Refreshing the browser (Ctrl+R or F5)
   - Restarting the dev server: Press `q` in terminal, then run `npm run dev` again

---

## 📋 Checklist for Complete Portfolio Setup

- [ ] Updated social media links (LinkedIn, GitHub)
- [ ] Added your actual work experience
- [ ] Added your featured projects with descriptions
- [ ] Updated education and certifications
- [ ] Updated your skills with tools you actually use
- [ ] Updated your bio in the About section
- [ ] Verified all links work correctly
- [ ] Tested on mobile devices
- [ ] Ready for deployment

---

## 🚀 Deploy Your Portfolio

Once you're happy with the content:

```bash
# Build for production
npm run build

# This creates a 'dist' folder ready to deploy
```

Then upload to:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **Any traditional web hosting**

---

## 💡 Tips

- Keep your content updated regularly
- Add new projects as soon as you complete them
- Update experience when you take on new roles
- Keep the design consistent (don't change colors too much)
- Test all links work before deploying
- Ask friends/colleagues to review before sharing

---

**You're all set to customize your portfolio! Start with the social links and work your way through the checklist.**
