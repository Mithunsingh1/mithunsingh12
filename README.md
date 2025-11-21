# Professional Portfolio Website

A modern, responsive portfolio website showcasing your skills, projects, certifications, and achievements as a Java FullStack Developer or QA Automation Tester.

## 🚀 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Sections Included**:
  - Hero/Home section with profile picture and social links
  - About Me with professional summary and experience
  - Featured Projects (3-5 projects with GitHub and live demo links)
  - Technical Skills (categorized by Frontend, Backend, Database, Testing, DevOps)
  - Certifications & Achievements
  - Blog/Articles section
  - Contact form and information

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styles
├── js/
│   └── script.js      # JavaScript functionality
├── images/
│   ├── profile.jpg    # Your profile picture
│   ├── project1.jpg   # Project screenshots
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   ├── project5.jpg
│   ├── blog1.jpg      # Blog post images
│   ├── blog2.jpg
│   └── blog3.jpg
├── resume/
│   └── resume.pdf     # Your resume/CV
└── README.md          # This file
```

## 🛠️ Setup Instructions

### 1. Clone or Download

Download this portfolio template to your local machine.

### 2. Customize Content

#### Update Personal Information

1. **Profile Information** (`index.html`):
   - Replace "Your Name" with your actual name
   - Update professional title (e.g., "Java FullStack Developer")
   - Add your bio and experience summary
   - Update social media links (LinkedIn, GitHub, LeetCode, Email)

2. **Profile Picture**:
   - Add your professional headshot to `images/profile.jpg`
   - Recommended size: 400x400px or square aspect ratio
   - Format: JPG or PNG

3. **Projects Section**:
   - Update project names, descriptions, and tech stacks
   - Add project screenshots to `images/` folder
   - Update GitHub repository links
   - Add live demo URLs (Netlify, Vercel, Render, etc.)

4. **Skills Section**:
   - Customize skills based on your expertise
   - Add or remove skill categories as needed

5. **Certifications**:
   - Add your certifications with:
     - Certification name
     - Certification number
     - Date obtained
     - Link to certificate (Google Drive or image)

6. **Blog Articles**:
   - Add links to your published articles (Dev.to, Medium, etc.)
   - Update blog post images
   - Add article titles and descriptions

7. **Resume**:
   - Add your updated resume PDF to `resume/resume.pdf`
   - Update the download link in the hero section

### 3. Image Requirements

- **Profile Picture**: `images/profile.jpg` (400x400px recommended)
- **Project Screenshots**: `images/project1.jpg` through `project5.jpg` (1200x600px recommended)
- **Blog Images**: `images/blog1.jpg` through `blog3.jpg` (800x400px recommended)

### 4. Color Customization

To change the color scheme, edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --primary-dark: #4f46e5;       /* Darker shade */
    --secondary-color: #8b5cf6;    /* Secondary color */
    /* ... other variables */
}
```

## 🌐 Deployment

### Option 1: GitHub Pages

1. Create a new repository on GitHub
2. Push your portfolio files to the repository
3. Go to Settings > Pages
4. Select the main branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify

1. Sign up/login to [Netlify](https://www.netlify.com/)
2. Drag and drop your portfolio folder or connect your GitHub repository
3. Your site will be automatically deployed
4. You can add a custom domain later

### Option 3: Vercel

1. Sign up/login to [Vercel](https://vercel.com/)
2. Import your GitHub repository or upload the folder
3. Deploy with one click
4. Your site will be live instantly

### Option 4: Render

1. Sign up/login to [Render](https://render.com/)
2. Create a new Static Site
3. Connect your repository or upload files
4. Deploy and get your live URL

## 📝 Customization Checklist

- [ ] Update name and professional title
- [ ] Add profile picture
- [ ] Update bio and experience summary
- [ ] Add 3-5 projects with screenshots
- [ ] Update GitHub links for all projects
- [ ] Add live demo links
- [ ] Customize skills section
- [ ] Add certifications with links
- [ ] Add blog articles or remove section
- [ ] Update contact information
- [ ] Add resume PDF
- [ ] Update social media links
- [ ] Test all links
- [ ] Test responsive design on mobile
- [ ] Customize colors (optional)

## 🎨 Features to Enhance (Optional)

- Add dark mode toggle
- Integrate contact form with EmailJS or Formspree
- Add Google Analytics
- Add blog posts directly in the site
- Add project filtering by technology
- Add testimonials section
- Add timeline for experience/education

## 📧 Contact Form Integration

The contact form is currently set up with a basic handler. To make it functional, you can:

1. **Use EmailJS** (Free):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Get your service ID and template ID
   - Update the JavaScript in `js/script.js`

2. **Use Formspree** (Free tier available):
   - Sign up at [Formspree](https://formspree.io/)
   - Get your form endpoint
   - Update the form action in `index.html`

3. **Backend API**:
   - Create your own backend endpoint
   - Update the form submission handler

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This portfolio template is free to use and customize for personal or commercial projects.

## 🙏 Credits

- Fonts: [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins)
- Icons: [Font Awesome](https://fontawesome.com/)
- Design inspiration from modern portfolio websites

## 📞 Support

If you have any questions or need help customizing your portfolio, feel free to reach out!

---

**Note**: Remember to replace all placeholder content with your actual information before deploying!
