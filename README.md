# Tswaledi Kabelo Makgolane - Portfolio Website

A modern, dark-themed portfolio website showcasing your full-stack development projects and skills.

## 🚀 Quick Start

### Step 1: Download Your Files
Download all files from this folder:
- `index.html`
- `style.css`
- `main.js`
- `README.md`

### Step 2: Your CV is Ready! ✅

Your CV is included as an HTML file: `Tswaledi_Kabelo_Makgolane_CV.html`

**The Download CV button will:**
- Open your CV in a new tab
- From there, users can print/save it as PDF (Ctrl+P / Cmd+P → Save as PDF)

**To create a traditional PDF version:**
1. Open `Tswaledi_Kabelo_Makgolane_CV.html` in your browser
2. Press Ctrl+P (Windows/Linux) or Cmd+P (Mac)
3. Select "Save as PDF" as the printer
4. Click Save
5. You'll have `Tswaledi_Kabelo_Makgolane_CV.pdf`

This PDF can then replace the HTML file if you prefer.

### Step 3: Open the Website
- Double-click `index.html` to open in your browser
- Or use a local development server (recommended):
  - VS Code: Install "Live Server" extension, right-click `index.html` → "Open with Live Server"
  - Python: Run `python -m http.server 8000` in the folder, then visit `http://localhost:8000`

## 🔗 Your Links

**GitHub Profile**: https://github.com/MilkandToast

Your projects are already linked to the correct repositories:
1. [QuickNotes](https://github.com/MilkandToast/QuickNotes)
2. [Storage Visualizer](https://github.com/MilkandToast/Storage-Visualizer-)
3. [Church Website](https://github.com/MilkandToast/project)
4. [QuickNotes POE](https://github.com/MilkandToast/QuickNotesPOE)

## 📁 File Structure

```
portfolio/
├── index.html                          # Main portfolio website
├── style.css                           # Stylesheet
├── main.js                             # JavaScript functionality
├── Tswaledi_Kabelo_Makgolane_CV.html  # Your CV (included!)
└── README.md                           # Setup instructions
```

## ✨ Features

- **5 Sections**: Home, About, Projects, Skills, Contact
- **Single-page navigation** with smooth transitions
- **Fully responsive** - works on desktop, tablet, and mobile
- **Dark theme** with red accent colors
- **Scroll-reveal animations** for engaging user experience
- **Mobile hamburger menu** for small screens
- **Working contact form** (client-side validation)

## 🛠️ Customization

### Update Social Links

In `index.html`, find the social links section (around line 690) and replace `#` with your actual URLs:

```html
<a href="https://github.com/MilkandToast" class="social-link">GitHub</a>
<a href="YOUR_LINKEDIN_URL" class="social-link">LinkedIn</a>
<a href="YOUR_TWITTER_URL" class="social-link">Twitter</a>
```

### Modify Colors

To change the color scheme, edit the CSS variables in `style.css` (lines 13-24):

```css
:root {
    --red:        #d63031;  /* Main accent color */
    --red-dark:   #a71c1c;  /* Darker accent */
    --bg:         #0a0a0a;  /* Background */
    --surface:    #111111;  /* Card backgrounds */
    /* ... */
}
```

### Add More Projects

Duplicate a project card in `index.html` (lines 274-297) and update:
- Project number
- Title
- Description
- Technologies (tags)
- GitHub link

## 📱 Mobile-Friendly

The site automatically adapts to smaller screens:
- Nav menu becomes a hamburger menu
- Two-column layouts stack into single columns
- Text sizes and spacing adjust for readability

## 🔗 Your GitHub Projects

The portfolio currently showcases:
1. **QuickNotes** - Android note-taking app (Kotlin, Jetpack Compose)
2. **Storage Visualizer** - Desktop disk usage app (Electron, JavaScript)
3. **Church Website** - Responsive HTML/CSS site
4. **QuickNotes POE** - Academic portfolio project

## 📧 Contact Form

The contact form includes:
- Client-side validation
- Visual feedback for required fields
- Success message on submission
- Automatic form reset

**Note**: This is a front-end demo. To actually send emails, you'll need to:
- Add a backend service (e.g., FormSpree, EmailJS)
- Or connect to your own server/API

## 🌐 Deployment Options

### GitHub Pages (Free)
1. Create a new repository
2. Upload all files
3. Go to Settings → Pages
4. Select "main" branch
5. Your site will be at `yourusername.github.io/repository-name`

### Netlify (Free)
1. Drag and drop your folder to Netlify
2. Instant deployment with custom domain support

### Vercel (Free)
1. Import your GitHub repository
2. Automatic deployments on every commit

## 📄 License

© 2025 Tswaledi Kabelo Makgolane. All rights reserved.

---

**Need help?** Open an issue on GitHub or contact makgolane80@gmail.com
