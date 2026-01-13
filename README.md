# Martial Arts Student PWA

A modern, fully responsive Progressive Web App for martial arts school students. Built with Next.js, React, and TypeScript.

![Martial Arts PWA](public/placeholder-logo.png)

## Overview

This project is a comprehensive student management application for martial arts schools, featuring:

- **Phone Authentication** - Secure login with OTP verification
- **Multi-Organization Support** - Students can select and switch between martial arts schools
- **Student Dashboard** - Comprehensive overview of training progress
- **Belt Progress Tracking** - Monitor advancement through belt ranks
- **Class Schedule** - View and manage upcoming classes
- **Payment Management** - Track tuition and fees
- **PWA Features** - Installable app experience on mobile and desktop

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Radix UI** - Accessible primitives
- **Vercel Analytics** - Performance monitoring

## Features

- ⚡ Server-side rendering with Next.js
- 📱 Fully responsive design
- 🌗 Dark mode support
- 🔐 Phone-based authentication with OTP
- 🏫 Multi-organization support
- 🥋 Belt progress tracking
- 📅 Class schedule management
- 💳 Payment tracking
- 📲 Installable PWA (iOS & Android)
- ♿ Accessible components
- 🎨 Modern, professional UI

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd martial-arts-pwa
```

2. Install dependencies
```bash
npm install
# or
pnpm install
```

3. Run the development server
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
martial-arts-pwa/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home/login page
│   ├── phone-login/       # Phone authentication page
│   ├── select-organization/ # Organization selection
│   ├── dashboard/         # Student dashboard
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── theme-provider.tsx # Theme configuration
├── hooks/                # Custom React hooks
├── lib/                  # Utilities
├── public/               # Static assets (images, icons)
└── styles/               # Additional styles
```

## Usage

1. **Login**: Enter your phone number on the home page
2. **Verify**: Enter the OTP code sent to your phone
3. **Select School**: Choose your martial arts organization
4. **Dashboard**: Access your profile, belt progress, schedule, and payments

## PWA Installation

### iOS (Safari)
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Tap "Add"

### Android (Chrome)
1. Open the app in Chrome
2. Tap the menu (three dots)
3. Select "Add to Home Screen" or "Install App"
4. Confirm installation

## License

MIT License - see [LICENSE](LICENSE) file for details

## Contact

Andreas Palaikythritis - andreas.pale12@gmail.com

Project Link: [https://github.com/pAndreas3/martial-arts-pwa](https://github.com/pAndreas3/martial-arts-pwa)
