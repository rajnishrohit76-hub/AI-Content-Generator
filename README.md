# ✨ AI SaaS Content — Frontend

A production-ready, premium AI-powered content generation platform built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Features a full dark/light theme system, protected dashboard routes, usage analytics, billing management, and a suite of polished public marketing pages.

---

## 🖥️ Live Demo

> _Deploy link here (e.g. Vercel / Netlify)_

---

## 📸 Screenshots

> _Add screenshots or GIFs of the Landing Page, Dashboard, and AI Generator here_

---

## 🚀 Features

### 🌐 Public Marketing Pages
| Route | Page |
|-------|------|
| `/` | Landing Page — hero, features overview, CTA |
| `/features` | Detailed features showcase |
| `/pricing` | Pricing tiers & plan comparison |
| `/integrations` | Third-party integrations gallery |
| `/blog` | Blog listing page |
| `/changelog` | Product changelog & release notes |
| `/about` | Team & mission page |
| `/careers` | Open positions |
| `/contact` | Contact form (full-stack integrated) |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

### 🔐 Auth Pages
- `/login` — JWT-based authentication
- `/register` — New user registration

### 📊 Protected Dashboard (requires login)
| Route | Page |
|-------|------|
| `/dashboard` | Main dashboard with stats, analytics & activity |
| `/dashboard/generate` | AI Content Generator |
| `/dashboard/history` | Generated content history |
| `/dashboard/billing` | Subscription & billing management |

### ✨ UX & Design Highlights
- 🌗 **Dark / Light Theme** — System-aware with persistent toggle via `ThemeContext`
- 🎞️ **Framer Motion** animations — page transitions, micro-animations, scroll reveals
- 📈 **Usage Analytics** — Recharts-powered bento-style dashboard widgets
- 🤖 **3D Illustrations** — Spline 3D scenes integrated into hero sections
- 🔔 **Toast Notifications** — `react-hot-toast` for instant user feedback
- ♿ **Accessible** — Semantic HTML, ARIA labels, keyboard navigation

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 + Vanilla CSS |
| **State Management** | Redux Toolkit + React-Redux |
| **Routing** | React Router DOM v7 |
| **Animations** | Framer Motion v12 |
| **Charts** | Recharts |
| **Icons** | Lucide React + React Icons |
| **HTTP Client** | Axios |
| **3D Graphics** | @splinetool/react-spline |
| **Notifications** | React Hot Toast |
| **Linting** | ESLint 9 |
| **Deployment** | Vercel (SPA routing configured) |

---

## 📁 Project Structure

```
Frontend/
├── public/                  # Static assets
├── src/
│   ├── api/                 # Axios instance & API config
│   ├── assets/              # Images, SVGs, fonts
│   ├── components/
│   │   ├── blocks/          # Section-level reusable blocks
│   │   ├── layout/          # Navbar, Footer, Sidebar
│   │   └── ui/              # Atomic UI components (buttons, cards, etc.)
│   ├── context/
│   │   └── ThemeContext.jsx # Global dark/light theme provider
│   ├── layouts/
│   │   └── AppLayout.jsx    # Protected dashboard shell layout
│   ├── lib/                 # Utility helpers
│   ├── pages/
│   │   ├── AI/              # AI Content Generator
│   │   ├── Auth/            # Login & Register
│   │   ├── public/          # Marketing pages
│   │   ├── Dashboard.jsx
│   │   ├── History.jsx
│   │   ├── Billing.jsx
│   │   └── LandingPage.jsx
│   ├── services/            # Abstracted API service calls
│   ├── store/               # Redux store, slices & thunks
│   ├── App.jsx              # Root component with routing
│   ├── main.jsx             # App entry point
│   └── index.css            # Global styles & CSS variables
├── .env.example             # Environment variable template
├── vercel.json              # Vercel SPA routing config
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher
- A running instance of the [AI SaaS Content Backend](../Backend/)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-saas-content.git
cd ai-saas-content/Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Run the development server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

---

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

---

## 🌍 Deployment (Vercel)

This project includes a `vercel.json` that configures all routes to serve `index.html` for client-side routing:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

To deploy:

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy
vercel --prod
```

Make sure to add your `VITE_API_BASE_URL` as an environment variable in your Vercel project settings.

---

## 🔗 Related

- **Backend Repository**: [AI SaaS Content — Backend](../Backend/)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](../LICENSE) file for details..

---

<p align="center">Built with ❤️ using React + Vite</p>
