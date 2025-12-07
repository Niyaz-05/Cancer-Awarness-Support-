# Cancer Awareness & Support

A responsive, modern web application built with React + Vite to raise awareness about cancer prevention, early detection, and support. This project features a clean hero section, inspirational quotes, and a contact form.

## 🚀 Features

- **Landing Page** with hero section and banner image
- **Real-Time Quotes** from quotable.io API
- **Contact Form** with validation
- **Fully Responsive** design (mobile-first)
- **Smooth Scrolling** navigation
- **Modern UI** with soft colors (pink, purple, white)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "D:\Interhshala Assignment"
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running Locally

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Building for Production

Create a production build:
```bash
npm run build
```

The optimized files will be in the `dist` directory.

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
cancer-awareness-support/
├── public/
├── src/
│   ├── assets/
│   │   ├── banner-placeholder.svg
│   │   └── banner.jpg (replace with your image)
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── QuoteSection.jsx
│   │   ├── ContactForm.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Customization

### Replace Banner Image

1. Add your banner image to `src/assets/banner.jpg`
2. Recommended size: 1920x600px
3. Update the import in `src/components/Hero.jsx` if using a different filename

### Colors

Edit `tailwind.config.js` to customize colors:
- `soft-pink`: #F8E8E8
- `soft-purple`: #E8E8F8
- Primary purple: #6B46C1 (purple-600)

## 📦 Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel:
1. Go to [vercel.com](https://vercel.com)
2. Import your repository
3. Vercel will auto-detect Vite and deploy

### Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

Or use Netlify's web interface:
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder
3. Or connect your GitHub repository

**Netlify Configuration** (create `netlify.toml` in root):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update `vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Replace with your repository name
})
```

4. Deploy:
```bash
npm run deploy
```

## 🧪 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Quotable API** - For inspirational quotes

## 📝 Features Breakdown

### Hero Section
- Full-width banner image
- Headline: "Together We Fight. Together We Heal."
- Subtext describing cancer awareness
- "Contact Us" button with smooth scroll

### Quote Section
- Fetches random quotes from quotable.io
- Displays quote text and author
- Refresh button to load new quotes
- Auto-loads on page load

### Contact Form
- Fields: Name, Email, Message
- Client-side validation
- Success alert on submission
- Responsive design

## 🤝 Contributing

This is a project for cancer awareness. Feel free to fork and customize for your needs.

## 📄 License

This project is open source and available for educational and awareness purposes.

## 💡 Notes

- The contact form currently shows an alert (no backend)
- Replace `banner-placeholder.svg` with an actual banner image
- All quotes are fetched from the public quotable.io API
- The design is mobile-first and fully responsive

---

**Together We Fight. Together We Heal.** 💜

