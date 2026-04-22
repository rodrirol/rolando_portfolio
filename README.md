# Portfolio — Rolando Rodriguez Henriquez

Personal portfolio website for Professor Rolando Rodriguez Henriquez, Instructor of Database Application Development & Programming at Lorenzo Walker Technical College.

## 🚀 Publishing to GitHub Pages

### Step 1 — Create a GitHub Repository
1. Go to [github.com](https://github.com) and sign in
2. Click the **+** icon → **New repository**
3. Name it `rodrirol.github.io` (using your exact GitHub username)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Upload your files
You can do this two ways:

**Option A — Drag & Drop (easiest)**
1. Open your repository on GitHub
2. Click **Add file** → **Upload files**
3. Drag the entire portfolio folder contents
4. Click **Commit changes**

**Option B — Git command line**
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/rodrirol/rodrirol.github.io.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repository → **Settings**
2. Scroll to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Choose **main** branch and **/ (root)** folder
5. Click **Save**

Your site will be live at: **https://rodrirol.github.io** (within 1-2 minutes)

---

## 📁 Project Structure

```
portfolio/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Interactions & animations
├── images/
│   └── profile.jpg     ← ⚠️ Add YOUR photo here!
└── README.md
```

## 🖼️ Adding Your Profile Photo

1. Rename your photo to `profile.jpg`
2. Place it in the `images/` folder
3. Recommended size: **400×533px** (3:4 ratio), JPG or PNG

## ✏️ Customizing Your Name

Open `index.html` and find the hero section:

```html
<h1 class="hero-name">
  <span class="line">Your Name</span>
  <span class="line accent-line">Here</span>
</h1>
```

Replace `Your Name` and `Here` with your actual first and last name (split across two lines for visual effect).

## 📬 Enabling the Contact Form

The contact form currently simulates sending. To make it actually send emails:

**Option A — Formspree (free, no code)**
1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and get your form endpoint
3. In `index.html`, change:
   ```html
   <form class="contact-form" onsubmit="handleForm(event)">
   ```
   to:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Remove the `onsubmit` attribute and the submit button simulation in `main.js`

**Option B — EmailJS (more control)**
Visit [emailjs.com](https://emailjs.com) for setup instructions.

---

Built with pure HTML, CSS & JavaScript — no frameworks needed.
