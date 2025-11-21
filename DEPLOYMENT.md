# Deployment Guide

This guide covers different deployment options for your portfolio website.

## Pre-Deployment Checklist

- [ ] All placeholder content has been replaced
- [ ] All images are added and optimized
- [ ] Resume PDF is added
- [ ] All links are tested and working
- [ ] Contact form is configured (optional)
- [ ] Mobile responsiveness is tested
- [ ] Browser compatibility is checked

## Option 1: GitHub Pages (Free)

### Steps:

1. **Create a GitHub Repository**
   ```bash
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial portfolio commit"
   ```

2. **Push to GitHub**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository Settings
   - Navigate to Pages section
   - Select `main` branch as source
   - Select `/ (root)` folder
   - Click Save

4. **Access Your Site**
   - Your site will be available at: `https://yourusername.github.io/portfolio`
   - It may take a few minutes to go live

### Custom Domain (Optional)
- Add a `CNAME` file in the root with your domain name
- Update DNS settings with your domain provider

## Option 2: Netlify (Free, Recommended)

### Method 1: Drag & Drop

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up/Login
3. Drag and drop your `portfolio` folder onto the Netlify dashboard
4. Your site is live instantly!

### Method 2: Git Integration

1. Push your code to GitHub/GitLab/Bitbucket
2. In Netlify, click "New site from Git"
3. Connect your repository
4. Build settings:
   - Build command: (leave empty for static site)
   - Publish directory: `portfolio` (or root if files are in root)
5. Deploy!

### Custom Domain on Netlify
- Go to Site settings > Domain management
- Add your custom domain
- Follow DNS configuration instructions

## Option 3: Vercel (Free)

1. Go to [Vercel](https://vercel.com/)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework Preset: Other
   - Root Directory: `portfolio` (if applicable)
6. Deploy!

Your site will be live at: `https://your-project-name.vercel.app`

## Option 4: Render (Free)

1. Go to [Render](https://render.com/)
2. Sign up/Login
3. Click "New +" > "Static Site"
4. Connect your repository or upload files
5. Configure:
   - Name: Your portfolio name
   - Build Command: (leave empty)
   - Publish Directory: `portfolio` (or root)
6. Deploy!

## Option 5: AWS S3 + CloudFront

### Steps:

1. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create bucket with your domain name
   - Enable static website hosting
   - Set index document: `index.html`

2. **Upload Files**
   - Upload all portfolio files to S3 bucket
   - Make files public (or use bucket policy)

3. **Configure CloudFront** (Optional, for CDN)
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain and SSL

## Option 6: Firebase Hosting (Free)

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login:
   ```bash
   firebase login
   ```

3. Initialize:
   ```bash
   firebase init hosting
   ```

4. Configure:
   - Public directory: `portfolio` (or `.` if in root)
   - Single-page app: No
   - GitHub Actions: Optional

5. Deploy:
   ```bash
   firebase deploy
   ```

## Post-Deployment

### 1. Test Your Live Site
- [ ] All pages load correctly
- [ ] Images display properly
- [ ] Links work (internal and external)
- [ ] Contact form works (if configured)
- [ ] Resume downloads correctly
- [ ] Mobile view is responsive
- [ ] Loading speed is acceptable

### 2. SEO Optimization

Add to `<head>` in `index.html`:
```html
<meta name="description" content="Your professional portfolio description">
<meta name="keywords" content="Java Developer, FullStack, Spring Boot, React">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta property="og:image" content="https://yoursite.com/images/profile.jpg">
```

### 3. Analytics (Optional)

Add Google Analytics:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 4. Performance Optimization

- Compress images (use TinyPNG or similar)
- Enable GZIP compression (usually automatic on hosting platforms)
- Minify CSS/JS (optional, for production)
- Use CDN for assets (Font Awesome, Google Fonts already use CDN)

## Troubleshooting

### Images Not Loading
- Check file paths (use relative paths)
- Verify image files exist
- Check file names (case-sensitive on some servers)

### Styles Not Applied
- Clear browser cache
- Check CSS file path
- Verify file is uploaded

### 404 Errors
- Check all internal links use `#section-id` format
- Verify all external links are correct

### Contact Form Not Working
- Check EmailJS/Formspree configuration
- Verify API keys are correct
- Check browser console for errors

## Continuous Deployment

### GitHub Actions (for GitHub Pages)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy Portfolio

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./portfolio
```

## Updating Your Portfolio

1. Make changes locally
2. Test changes
3. Commit and push:
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push
   ```
4. Changes will auto-deploy (if using Git integration)

## Support

For deployment issues:
- Check hosting platform documentation
- Review error logs
- Test locally first
- Check browser console for errors

Happy deploying! 🚀
