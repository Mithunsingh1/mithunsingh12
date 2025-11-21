# Portfolio Customization Guide

This guide will help you quickly customize your portfolio with your personal information.

## Quick Start Checklist

### 1. Personal Information (index.html)

Search and replace these placeholders:

- `Your Name` → Your actual name
- `Java FullStack Developer` → Your professional title
- `your.email@gmail.com` → Your email address
- `https://linkedin.com/in/yourprofile` → Your LinkedIn URL
- `https://github.com/yourusername` → Your GitHub URL
- `https://leetcode.com/yourprofile` → Your LeetCode URL (or remove if not applicable)

### 2. About Section

Update the following in the About section:

```html
<!-- Find this section and update: -->
<p>I am a dedicated Java FullStack Developer with X years of experience...</p>
```

Replace:
- `X years` with your actual years of experience
- Update domains you've worked in
- Update key tools you've used

### 3. Projects Section

For each project card, update:

1. **Project Image**: Replace `images/project1.jpg` with your actual project screenshot
2. **Project Name**: Update the `<h3>` tag content
3. **Description**: Update the `<p>` tag with project description
4. **Tech Stack**: Update the tech badges
5. **GitHub Link**: Replace `https://github.com/yourusername/project1`
6. **Live Demo Link**: Replace `https://project1-demo.netlify.app`

### 4. Skills Section

Add or remove skills as needed. Each skill item follows this format:

```html
<div class="skill-item">
    <i class="fab fa-java"></i>  <!-- Icon class -->
    <span>Java (J2SE/J2EE)</span>  <!-- Skill name -->
</div>
```

### 5. Certifications

For each certification card, update:

- Certification name
- Certification number
- Date obtained
- Link to certificate (Google Drive or image URL)

### 6. Blog Section

Update blog cards with:

- Blog post image
- Publication date
- Article title
- Description
- Tags
- Link to your article (Dev.to, Medium, etc.)

Or remove the entire blog section if you don't have articles yet.

### 7. Resume

1. Add your resume PDF to `resume/resume.pdf`
2. The download link in the hero section will automatically work

### 8. Profile Picture

1. Add your professional photo to `images/profile.jpg`
2. Recommended: Square image, 400x400px or larger
3. Use a professional headshot

## Color Scheme Customization

Edit `css/style.css` and modify these variables:

```css
:root {
    --primary-color: #6366f1;      /* Change to your brand color */
    --primary-dark: #4f46e5;
    --secondary-color: #8b5cf6;
}
```

Popular color schemes:
- Blue: `#6366f1` (current)
- Green: `#10b981`
- Purple: `#8b5cf6`
- Orange: `#f59e0b`
- Red: `#ef4444`

## Removing Sections

If you want to remove a section (e.g., Blog):

1. Remove the entire `<section id="blog">` block from `index.html`
2. Remove the corresponding nav link from the navigation menu
3. The section will no longer appear

## Adding Sections

To add a new section:

1. Add a new `<section>` in `index.html`
2. Add a corresponding nav link
3. Style it in `css/style.css`
4. Add scroll animations in `js/script.js` if needed

## Contact Form Setup

### Option 1: EmailJS (Recommended for beginners)

1. Sign up at https://www.emailjs.com/
2. Create an email service
3. Create an email template
4. Get your Public Key, Service ID, and Template ID
5. Update `js/script.js`:

```javascript
// Add EmailJS script to index.html head:
// <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>

// Update contact form handler:
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm, 'YOUR_PUBLIC_KEY')
        .then(() => {
            alert('Message sent successfully!');
            contactForm.reset();
        }, (error) => {
            alert('Failed to send message. Please try again.');
            console.error(error);
        });
});
```

### Option 2: Formspree

1. Sign up at https://formspree.io/
2. Create a new form
3. Get your form endpoint
4. Update the form tag in `index.html`:

```html
<form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## Testing Before Deployment

1. ✅ All links work correctly
2. ✅ Images load properly
3. ✅ Contact form works (if configured)
4. ✅ Resume downloads correctly
5. ✅ Responsive design works on mobile
6. ✅ All placeholder text is replaced
7. ✅ Social media links are correct

## Deployment Tips

- Test locally first by opening `index.html` in a browser
- Use relative paths for images (already done)
- Compress images before uploading
- Test on multiple browsers
- Check mobile responsiveness

## Need Help?

- Check the main README.md for detailed instructions
- Review the code comments in HTML, CSS, and JS files
- Test changes incrementally

Happy customizing! 🚀
