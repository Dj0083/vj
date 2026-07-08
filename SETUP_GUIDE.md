# Vihangaa Jayakody - Portfolio Setup & Deployment Guide

## ✅ Project Status

Your professional React portfolio with red and black theme has been successfully created and is running!

---

## 📋 Project Structure

```
vihangaa-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header with smooth scrolling
│   │   ├── Hero.tsx            # Hero section with CTA buttons
│   │   ├── About.tsx           # About me section with contact info
│   │   ├── Skills.tsx          # Skills & expertise showcase
│   │   ├── Experience.tsx      # Timeline of work experience
│   │   ├── Education.tsx       # Education & certifications
│   │   ├── Projects.tsx        # Featured projects showcase
│   │   ├── Contact.tsx         # Contact form & social links
│   │   └── Footer.tsx          # Footer with links
│   ├── App.tsx                 # Main App component
│   ├── main.tsx                # Entry point
│   └── style.css               # Red & black theme styling
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration with React plugin
└── README.md                   # This file
```

---

## 🎨 Theme Details

- **Primary Color**: Red (`#dc2626`)
- **Dark Color**: Black (`#0f0f0f`)
- **Accent**: Dark Red (`#991b1b`)
- **Background**: Black and Dark Gray gradient
- **Text**: Light Gray & White for contrast

---

## 👤 Your Personal Information Included

- **Name**: Vihangaa Jayakody
- **Email**: vihangajayakody16@gmail.com
- **Phone**: +94 76 050 3745
- **Location**: Sri Lanka
- **YouTube Channel**: https://www.youtube.com/@vihangamusic
- **Skills**: Video Editing, Photo Editing (Thumbnails/Posters)
- **Social Links**: YouTube, LinkedIn, GitHub (ready to update)

---

## 🚀 Running the Project Locally

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation & Development

```bash
# Navigate to project directory
cd "e:\vj portfolio\vihangaa-portfolio"

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# The server will start at http://localhost:5175
```

---

## 🏗️ Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

The build output will be in the `dist/` folder, ready for deployment.

---

## 📱 Sections Included

### 1. **Header & Navigation**

- Sticky navigation with smooth scrolling
- Mobile-responsive menu toggle
- Logo (VJ)
- Links to all sections

### 2. **Hero Section**

- Professional headline
- Subtitle showcasing your specialties
- Call-to-action buttons (View Work / Get In Touch)
- Animated gradient background

### 3. **About Section**

- Professional bio
- Quick contact information
- Email, phone, location display

### 4. **Skills Section**

- Video Editing tools
- Photo Editing tools
- Design skills
- Software expertise
- Interactive hover effects

### 5. **Experience Section**

- Timeline view of work history
- 4 sample positions (customize with your actual experience)
- Period, company, role, and description for each

### 6. **Education Section**

- Grid of education/certification cards
- Degree/certification name
- Institution
- Year badge
- Details about each qualification

### 7. **Projects Section**

- Featured projects showcase
- Categories (Video Editing, Photo Editing, etc.)
- Project descriptions
- Technology tags
- Hover animations

### 8. **Contact Section**

- Contact information display
- Social media links (YouTube, LinkedIn, GitHub)
- Contact form with email integration
- Responsive two-column layout

### 9. **Footer**

- Quick links
- Social media links
- Copyright information

---

## 🎯 Customization Guide

### Updating Social Links

Edit the **Contact** component (`src/components/Contact.tsx`):

```typescript
const socialLinks = [
  { icon: "▶", label: "YouTube", url: "https://www.youtube.com/@vihangamusic" },
  { icon: "🔗", label: "LinkedIn", url: "https://linkedin.com/in/yourprofile" },
  { icon: "🐙", label: "GitHub", url: "https://github.com/yourprofile" },
  // ... more links
];
```

### Customizing Experience

Edit the **Experience** component (`src/components/Experience.tsx`):

```typescript
const experiences = [
  {
    role: "Your Job Title",
    company: "Company Name",
    period: "YYYY - Present",
    description: "Your job description...",
  },
  // Add more experiences
];
```

### Adding Your Projects

Edit the **Projects** component (`src/components/Projects.tsx`):

```typescript
const projects = [
  {
    title: "Project Name",
    category: "Category",
    description: "Project description...",
    tags: ["Tag1", "Tag2"],
  },
  // Add more projects
];
```

### Updating Education

Edit the **Education** component (`src/components/Education.tsx`):

```typescript
const education = [
  {
    degree: "Degree Name",
    institution: "Institution Name",
    year: "2024",
    details: "Brief details about the education...",
  },
  // Add more education entries
];
```

---

## 🌐 Deployment Options

### **Option 1: Vercel (Recommended)**

1. Push your project to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Click Deploy
5. Your site will be live!

### **Option 2: Netlify**

1. Build the project: `npm run build`
2. Go to https://netlify.com
3. Drag and drop the `dist` folder
4. Instant deployment!

### **Option 3: Traditional Hosting**

1. Build: `npm run build`
2. Upload the `dist` folder to your web hosting server
3. Configure your server to serve `index.html` for all routes

### **Option 4: GitHub Pages**

1. Build the project
2. Push to GitHub repository
3. Enable GitHub Pages in repository settings

---

## 📧 Contact Form Integration

The contact form uses `mailto:` which opens the default email client. To add backend email functionality:

1. Install a form service (Formspree, EmailJS, etc.)
2. Update the `handleSubmit` function in `Contact.tsx`
3. Configure API credentials

Example with Formspree:

```typescript
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
  const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    body: formData,
  });

  if (response.ok) {
    // Success message
  }
};
```

---

## 🎓 Technologies Used

- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool
- **CSS3**: Professional styling with gradients and animations
- **Responsive Design**: Mobile-first approach

---

## 📊 Performance & SEO

- ⚡ Fast loading with Vite
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible HTML structure
- 🎯 SEO-friendly with proper headings
- 🎨 Smooth animations and transitions

---

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install --legacy-peer-deps
```

---

## ⚠️ Important Notes

1. **Update Social Links**: Replace placeholder GitHub and LinkedIn URLs with your actual profiles
2. **Customize Content**: Update all experience, education, and project information with your actual data
3. **Add Images**: Consider adding profile picture and project screenshots (use image hosting services)
4. **Update Colors**: If needed, modify color variables in `style.css`
5. **Domain Setup**: Once deployed, point your custom domain to the hosting platform

---

## 📞 Support & Maintenance

- Review and update portfolio content regularly
- Add new projects as you complete them
- Update experience section when changing jobs
- Keep dependencies updated: `npm update`

---

## 🎉 You're All Set!

Your professional portfolio is ready to showcase your video editing and photo editing skills. Start by:

1. ✅ Update your social media links
2. ✅ Customize your experience and projects
3. ✅ Deploy to Vercel or Netlify
4. ✅ Share your portfolio with potential clients!

**Local Development**: http://localhost:5175  
**Ready to Deploy**: Run `npm run build` and upload the `dist` folder

---

## 📝 Notes

- The portfolio includes sample data that you should customize
- All components are modular and easy to update
- Mobile responsive design works great on all devices
- Contact form can be enhanced with backend integration
- Portfolio follows modern design best practices

---

**Created**: July 8, 2026  
**Portfolio Version**: 1.0.0  
**Theme**: Red & Black Professional Design
