# Portfolio Website - Next.js

A modern, fully optimized portfolio website built with Next.js 14, React 18, and TypeScript. This portfolio features a beautiful dark theme with smooth animations and is fully responsive.

## Features

- 🚀 **Next.js 14** with App Router
- ⚡ **Optimized Performance** with SWC minification and CSS optimization
- 🎨 **Modern Dark Theme** with beautiful gradients and animations
- 📱 **Fully Responsive** design
- ♿ **Accessible** with proper ARIA labels and semantic HTML
- 🔤 **Next/Font** for optimized font loading
- 🖼️ **Next/Image** for optimized images
- 📦 **TypeScript** for type safety

## Installation

### Prerequisites

Make sure you have Node.js 18.x or higher installed on your system.

### Steps

1. **Install dependencies:**

```bash
npm install
```

This will install:
- `next` - Next.js framework
- `react` & `react-dom` - React library
- `typescript` - TypeScript compiler
- `@types/node`, `@types/react`, `@types/react-dom` - TypeScript definitions

2. **Run the development server:**

```bash
npm run dev
```

3. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production-ready application
- `npm run start` - Start production server (requires build first)
- `npm run lint` - Run ESLint

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page component
│   └── globals.css     # Global styles
├── components/
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Skills.tsx      # Skills section
│   ├── Services.tsx    # Services section
│   ├── Projects.tsx    # Projects section
│   ├── Experience.tsx  # Experience timeline
│   ├── Testimonials.tsx# Testimonials section
│   ├── Blog.tsx        # Blog articles section
│   ├── FAQ.tsx         # FAQ accordion
│   ├── Newsletter.tsx  # Newsletter signup
│   ├── About.tsx       # About section
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer
├── next.config.js      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies and scripts
```

## Customization

### Update Your Information

1. **Hero Section:** Edit `components/Hero.tsx` to change your name and title
2. **About Section:** Edit `components/About.tsx` to update your bio and avatar
3. **Skills:** Modify `components/Skills.tsx` to add/remove skills
4. **Projects:** Update `components/Projects.tsx` with your actual projects
5. **Experience:** Edit `components/Experience.tsx` to update your work history
6. **Contact & Social Links:** Update footer links in `components/Footer.tsx`

### Styling

All styles are in `app/globals.css`. You can modify:
- Color scheme (CSS variables in `:root`)
- Typography
- Spacing and layouts
- Animations and transitions

## Performance Optimizations

This portfolio includes several performance optimizations:

1. **Next.js Image Optimization** - Automatic image optimization and lazy loading
2. **Font Optimization** - Using Next.js font optimization for Google Fonts
3. **CSS Optimization** - Enabled experimental CSS optimization
4. **SWC Minification** - Faster builds and smaller bundles
5. **Code Splitting** - Automatic code splitting for optimal loading
6. **Prefetching** - Automatic prefetching of linked pages

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy this Next.js portfolio is with [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy!

### Other Deployment Options

You can also deploy to:
- **Netlify** - Drag & drop the `.next` folder after building
- **AWS Amplify** - Connect your GitHub repository
- **DigitalOcean App Platform** - Configure as a Node.js app
- **Any Node.js hosting** - Build with `npm run build` and run with `npm run start`

## Build for Production

```bash
npm run build
npm run start
```

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **CSS3** - Styling with modern features

## License

MIT License - feel free to use this for your own portfolio!

## Support

For issues or questions, please open an issue on the repository or contact the maintainer.
