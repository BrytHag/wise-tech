# WISE TECH - Development Guide

## Project Overview

WISE TECH is a modern, premium digital agency website built with React, Vite, and Tailwind CSS. The site showcases the agency's services, portfolio, and expertise with a sleek, professional dark design.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Workflow

### Running the Dev Server

```bash
npm run dev
```

- Starts on `http://localhost:5173` (or next available port)
- Hot Module Replacement (HMR) enabled for instant updates
- TypeScript compilation in real-time

### Building for Production

```bash
npm run build
```

- Bundles the application with Vite
- Optimizes CSS and JavaScript
- Output in `dist/` folder
- Ready for deployment

### Linting

```bash
npm run lint
```

- ESLint checks TypeScript/JavaScript files
- Ensures code quality and consistency

## Project Architecture

### Component Structure

All React components are in `src/components/`:

| Component | Purpose |
|-----------|---------|
| `Navbar.tsx` | Fixed navigation header with mobile menu |
| `Hero.tsx` | Landing hero section with CTA |
| `Services.tsx` | Service offerings showcase (4 services) |
| `WhyChooseUs.tsx` | Competitive advantages (6 reasons) |
| `Portfolio.tsx` | Project showcase (6 projects) |
| `Testimonials.tsx` | Client testimonials (6 reviews) |
| `CTA.tsx` | Call-to-action section |
| `Footer.tsx` | Footer with contact info and links |

### Adding New Components

1. Create a new `.tsx` file in `src/components/`
2. Use existing components as templates
3. Import and use in `App.tsx` or other components
4. Leverage Tailwind CSS classes for styling

Example:
```typescript
import { IconName } from 'lucide-react';

export default function ComponentName() {
  return (
    <section className="py-20 md:py-32">
      {/* Component content */}
    </section>
  );
}
```

### Styling Guide

#### Tailwind CSS Classes

Common utility classes used in the project:

- **Colors**: `bg-dark-950`, `text-blue-400`, `border-blue-500/50`
- **Spacing**: `py-20`, `px-4`, `gap-6`, `mb-4`
- **Sizing**: `w-full`, `max-w-7xl`, `h-screen`
- **Effects**: `transition-all`, `hover:scale-110`, `shadow-lg`
- **Responsive**: `md:grid-cols-2`, `lg:px-8`, `sm:flex-row`

#### Custom Tailwind Configuration

Edit `tailwind.config.js` to:
- Add custom colors
- Modify animation timing
- Adjust breakpoints
- Add new utilities

#### Custom CSS Components

Defined in `src/index.css`:

```css
.btn-primary      /* Primary button style */
.btn-secondary    /* Secondary button style */
.btn-ghost        /* Ghost button style */
.section-title    /* Section heading style */
.section-subtitle /* Section subheading style */
.card             /* Card component style */
```

### Icons

Using **Lucide React** for icons:

```typescript
import { IconName, AnotherIcon } from 'lucide-react';

// Use in JSX
<IconName size={24} className="text-blue-400" />
```

Common icons used:
- Navigation: `Menu`, `X`, `ChevronDown`
- Social: `Linkedin`, `Twitter`, `Instagram`, `Github`
- Utilities: `ExternalLink`, `Star`, `CheckCircle2`, `Award`
- Services: `Globe`, `Smartphone`, `TrendingUp`, `Palette`

## Content Management

### Updating Text Content

- **Hero headline**: Edit `Hero.tsx` line ~30
- **Services descriptions**: Edit `Services.tsx` line ~7-25
- **Portfolio projects**: Edit `Portfolio.tsx` line ~3-28
- **Testimonials**: Edit `Testimonials.tsx` line ~3-46
- **Contact info**: Edit `Footer.tsx` line ~100+

### Replacing Images

1. Place images in `public/` or `src/assets/`
2. Update image URLs in components
3. Example: `src="https://images.unsplash.com/..."`

### Adding New Projects to Portfolio

1. Edit `Portfolio.tsx`
2. Add new object to `projects` array:

```typescript
{
  id: 7,
  title: 'Your Project Name',
  category: 'Web Development',
  description: 'Project description',
  image: 'image-url',
  tags: ['Technology', 'Stack'],
}
```

## Performance Optimization

### Current Metrics

- JS Bundle: ~222 KB (gzipped: 68 KB)
- CSS Bundle: ~19.7 KB (gzipped: 4.4 KB)
- Build time: ~7.6 seconds

### Best Practices

1. **Lazy load images**: Use `loading="lazy"`
2. **Code splitting**: Vite handles automatically
3. **Minification**: Enabled in production build
4. **Tree shaking**: Unused code removed automatically

## Deployment

### Recommended Platforms

1. **Vercel** (recommended)
   ```bash
   vercel deploy
   ```

2. **Netlify**
   - Connect GitHub repo
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **GitHub Pages**
   - Update `vite.config.ts` with base path
   - Push to gh-pages branch

4. **Traditional Hosting**
   - Run `npm run build`
   - Upload `dist/` folder to server
   - Configure server for SPA (all routes → index.html)

### Environment Variables

Create `.env` files for environment-specific variables:

```env
VITE_API_URL=https://api.example.com
VITE_GA_ID=UA-123456789-1
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Responsive Design Breakpoints

```css
sm: 640px    /* Tablets */
md: 768px    /* Small desktops */
lg: 1024px   /* Large desktops */
xl: 1280px   /* Extra large displays */
```

## Animation System

### Available Animations

Defined in `tailwind.config.js`:

- `animate-fade-in`: Fade in effect
- `animate-slide-up`: Slide up from bottom
- `animate-glow`: Pulsing glow effect

### Using Animations

```html
<!-- Fade in -->
<div class="animate-fade-in">Content</div>

<!-- Slide up with delay -->
<div class="animate-slide-up" style="animation-delay: 0.2s">Content</div>

<!-- Glow effect -->
<button class="animate-glow">Glowing button</button>
```

## Troubleshooting

### Port Already in Use

```bash
npm run dev -- --port 3000
```

### Build Errors

1. Clear cache: `rm -rf dist node_modules/.vite`
2. Reinstall dependencies: `npm install`
3. Check TypeScript: `npx tsc --noEmit`

### Hot Module Replacement (HMR) Not Working

- Restart dev server: `npm run dev`
- Check firewall/network settings
- Verify `vite.config.ts` configuration

## Contributing

### Code Style

- Use TypeScript for type safety
- Follow existing component patterns
- Use Tailwind CSS for all styling
- Add comments for complex logic

### Commit Messages

Format: `type: description`

```
feat: Add testimonials section
fix: Fix mobile menu alignment
docs: Update README
style: Format code with Prettier
```

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Support

For issues or questions:
1. Check existing documentation
2. Review component examples
3. Test with `npm run build`
4. Verify dependencies are installed

---

**Last Updated**: May 2026
