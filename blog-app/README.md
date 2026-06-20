# Personal Blog - Full Stack Application

A modern, animated, and fully responsive personal blog built with **Next.js 14**, **Tailwind CSS v4**, **MongoDB**, and **TypeScript**.

## Features

### Public Site
- **Homepage** - Hero section, latest posts, categories, newsletter
- **Blog Listing** - Category filtering, pagination
- **Single Post** - Full article view, comments section
- **Categories** - Browse by topic
- **About** - Author information
- **Contact** - Contact form
- **Search** - Full-text search
- **404 Page** - Animated error page

### Admin Panel
- **Dashboard** - Stats overview, recent posts & comments
- **Post Management** - Create, edit, delete posts (HTML editor)
- **Categories** - CRUD operations
- **Comments** - Approve, reject, delete moderation
- **Settings** - Site configuration, social links

### Technical Features
- Dark theme with glassmorphism UI
- Framer Motion animations throughout
- Fully responsive (mobile-first)
- NextAuth.js authentication (admin only)
- MongoDB with Mongoose ODM
- Image upload support
- SEO-friendly structure
- Protected admin routes via middleware

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
cd blog-app
npm install
```

3. Create `.env.local` file:
```bash
cp .env.example .env.local
```

4. Update environment variables in `.env.local`

5. Run the development server:
```bash
npm run dev
```

6. Seed the admin user by visiting:
```
http://localhost:3000/api/auth/seed
```

7. Login at `/admin/login` with your admin credentials

## Project Structure

```
src/
├── app/
│   ├── (site)/          # Public pages
│   │   ├── blog/
│   │   ├── categories/
│   │   ├── about/
│   │   ├── contact/
│   │   └── search/
│   ├── admin/           # Admin panel
│   │   ├── posts/
│   │   ├── categories/
│   │   ├── comments/
│   │   └── settings/
│   └── api/             # API routes
│       ├── auth/
│       ├── posts/
│       ├── categories/
│       ├── comments/
│       ├── upload/
│       ├── settings/
│       └── stats/
├── components/
│   ├── layout/          # Navbar, Footer, AdminSidebar
│   ├── ui/              # Button, Card, Modal, etc.
│   └── animations/      # FadeIn, Stagger, Parallax
├── lib/                 # MongoDB connection, auth config
├── models/              # Mongoose schemas
└── types/               # TypeScript interfaces
```

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS v4, Framer Motion
- **Backend**: Next.js API Routes, NextAuth.js
- **Database**: MongoDB, Mongoose
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom dark theme

## License

MIT
