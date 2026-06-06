# 🎓 Amazon ML Summer School 2026 — Landing Page

> A professional, responsive landing page for Amazon ML Summer School 2026 (MLSS 2026), built to help students find and register for the program.

![MLSS 2026](https://img.shields.io/badge/Amazon-MLSS%202026-FF9900?style=for-the-badge&logo=amazon&logoColor=black)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## ✨ Features

- 🖼️ **Auto-advancing Image Slider** with touch swipe, keyboard navigation, and progress bar
- ⏱️ **Live Countdown Timer** to the registration deadline (14 June 2026, 12:00 PM IST)
- 📱 **Fully Responsive** — works on mobile, tablet, and desktop
- 🎨 **Amazon-themed dark UI** with orange accents and animated backgrounds
- 🧭 **Sticky Navigation** with mobile hamburger menu
- 🔍 **Scroll Reveal Animations** with staggered entrance effects
- 📋 **All Sections:** About, Timeline, Rewards, Eligibility, Important Dates, Contact, CTA
- ⬆️ **Back to Top** button
- 📎 **Downloadable Attachment** link for Module Delivery Timeline
- 📧 **Contact Section** with Unstop + email links

---

## 📁 Project Structure

```
amazon-mlss-2026/
├── index.html          # Main HTML file
├── style.css           # All styles (responsive)
├── script.js           # Slider, countdown, scroll effects
                        #Amazon ML summer School 2026.pdf
├── assets/
│   ├── img1.png        # Slider image 1
│   ├── img2.png        # Slider image 2
│   └── img3.png        # Slider image 3
└── README.md           # This file
```

---

## 🚀 Running Locally

### Option 1: Open directly

Just double-click `index.html` to open in your browser.

### Option 2: VS Code Live Server (recommended)

1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Browser opens at `http://127.0.0.1:5500`

### Option 3: Python HTTP server

```bash
# Python 3
python -m http.server 8080
# Then open http://localhost:8080
```

---

## 📤 Pushing to GitHub

### Step 1: Create a GitHub repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** button → **New repository**
3. Name it `amazon-mlss-2026` (or any name)
4. Leave it **Public** or **Private** as preferred
5. Do **NOT** initialize with README (you already have one)
6. Click **Create repository**

### Step 2: Initialize Git in your project folder

Open a terminal in your project folder (`D:\Semseter4\amazon-mlss-2026`) and run:

```bash
git init
git add .
git commit -m "🎓 Initial commit: Amazon MLSS 2026 landing page"
```

### Step 3: Connect to GitHub and push

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual values:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages (optional — free hosting!)

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Choose **main** branch, **/ (root)** folder
5. Click **Save**
6. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## 🔧 Customization

### Changing colors

Edit the `:root` variables in `style.css`:

```css
:root {
  --amazon-orange: #FF9900;  /* Main accent color */
  --amazon-dark: #131921;    /* Background */
  --accent-warm: #FF6B00;    /* Hover accent */
  --green: #4ADE80;          /* Success/program color */
}
```

### Updating the deadline

In `script.js`, find and update the deadline date:

```js
const deadline = new Date('2026-06-14T06:30:00Z'); // 14 Jun 2026, 12PM IST
```

### Adding/replacing slider images

Replace `assets/img1.png`, `assets/img2.png`, `assets/img3.png` with your own images.

### Changing registration count

In `index.html`, find `48,102+` and update to the current number.

---

## 📱 Responsive Breakpoints

| Breakpoint   | Layout                           |
| ------------ | -------------------------------- |
| > 900px      | Full desktop with nav links      |
| 768px–900px | Hamburger menu, 2-col grids      |
| < 768px      | Single column, compact spacing   |
| < 480px      | Mobile optimized, touch-friendly |

---

## ⚠️ Disclaimer

This is **not an official Amazon page**. All Amazon trademarks and logos belong to Amazon.com, Inc. This page is made for informational purposes to help students find and register for Amazon ML Summer School 2026.

**Official Registration Link:** [unstop.com/hackathons/crp-amazon-ml-summer-school-2026-amazon-1688859](https://unstop.com/hackathons/crp-amazon-ml-summer-school-2026-amazon-1688859)

---

## 👨‍💻 Made by

**AdminXpert** — Helping students register for Amazon ML Summer School 2026

---

*© 2026 AdminXpert · For educational purposes only*
