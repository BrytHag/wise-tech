# Section Transitions System

A comprehensive, scroll-triggered transition system for elegant and premium section dividers across your website.

## Overview

This system provides sophisticated, subtle visual cues that guide users between major sections while scrolling. The effects are cinematic, lightweight, and designed to maintain the premium modern tech-agency aesthetic.

## Components

### 1. **CinematicTransitionEnhanced**
Premium animated section divider with multiple elegant effects.

**Features:**
- Animated gradient line
- Dual glow orbs (blue and purple)
- Floating particles
- Smooth scroll-triggered animations
- Main text indicator with chevron

**Usage:**
```jsx
<CinematicTransitionEnhanced />
```

**Props:** None

**Best For:** Major section transitions (e.g., Hero to Services)

---

### 2. **GlowDivider**
Elegant animated gradient line with soft glow and blur effects.

**Features:**
- Customizable variants (default, intense, subtle)
- Animated gradient line
- Optional label
- Floating particles on trigger
- Minimal and clean

**Usage:**
```jsx
<GlowDivider 
  variant="default" 
  showLabel 
  label="Next section" 
/>
```

**Props:**
- `variant?: 'default' | 'intense' | 'subtle'` - Visual intensity level
- `showLabel?: boolean` - Show/hide label (default: false)
- `label?: string` - Custom label text

**Best For:** Subtle transitions between sections (Works with all sections)

---

### 3. **ParticleTransition**
Subtle floating particles that guide the eye downward.

**Features:**
- Configurable particle density
- Multiple color options
- Smooth falling animation
- Performance optimized

**Usage:**
```jsx
<ParticleTransition 
  density="normal" 
  color="blue" 
/>
```

**Props:**
- `density?: 'sparse' | 'normal' | 'dense'` - Particle count
- `color?: 'blue' | 'purple' | 'neutral'` - Particle color

**Best For:** Elegant, minimal transitions with directional guidance

---

### 4. **BlurToClear**
Progressive clarity transition as user scrolls - elegant vignette effect.

**Features:**
- Blur-to-clear progressive effect
- Configurable intensity levels
- Subtle gradient vignette
- Text indicator with clarity enhancement

**Usage:**
```jsx
<BlurToClear intensity="medium" />
```

**Props:**
- `intensity?: 'light' | 'medium' | 'strong'` - Effect intensity

**Best For:** Transitions emphasizing clarity and discovery

---

### 5. **MotionIndicator**
Subtle directional animation guiding users downward.

**Features:**
- Stacked animated arrows
- Multiple glow orbs on sides
- Smooth directional guidance
- Optional label

**Usage:**
```jsx
<MotionIndicator 
  direction="down" 
  animated 
/>
```

**Props:**
- `direction?: 'down' | 'down-subtle'` - Animation direction
- `animated?: boolean` - Enable/disable animation

**Best For:** Subtle guidance without being intrusive

---

### 6. **LightStreak**
Elegant animated light rays suggesting movement and direction.

**Features:**
- Configurable streak direction
- Multiple parallel light rays
- Smooth gliding animation
- Center glow effect

**Usage:**
```jsx
<LightStreak 
  direction="horizontal" 
  count={3} 
/>
```

**Props:**
- `direction?: 'horizontal' | 'vertical' | 'diagonal'` - Streak direction
- `count?: number` - Number of light rays (default: 3)

**Best For:** Adding premium, cinematic feeling to transitions

---

### 7. **SectionOverlap**
Creates subtle layered effect suggesting next section emerging.

**Features:**
- Gradient overlay effect
- Multiple glow orbs
- Revealing accent line
- Customizable section colors

**Usage:**
```jsx
<SectionOverlap nextSectionColor="blue" />
```

**Props:**
- `nextSectionColor?: 'blue' | 'purple' | 'dark'` - Next section color theme

**Best For:** Section transitions suggesting visual continuity

---

## Hooks

### **useScrollTrigger**
Advanced scroll-triggered animations with precise control.

**Features:**
- Intersection Observer based
- Threshold and root margin configuration
- Optional "trigger once" behavior
- Callbacks on enter/exit

**Usage:**
```jsx
const { ref, isTriggered, isVisible } = useScrollTrigger({
  threshold: 0.3,
  rootMargin: '100px',
  triggerOnce: true,
  onEnter: () => console.log('Element entered!'),
  onExit: () => console.log('Element exited!'),
});

return <div ref={ref}>{isTriggered && 'Triggered!'}</div>;
```

**Hook Options:**
- `threshold?: number | number[]` - When to trigger (0-1)
- `rootMargin?: string` - Margin around viewport
- `triggerOnce?: boolean` - Trigger only once
- `onEnter?: () => void` - Callback when entering
- `onExit?: () => void` - Callback when exiting

---

### **useScrollProgress**
Calculates scroll progress within viewport for progressive animations.

**Features:**
- Real-time scroll progress calculation
- Optimal performance
- Works well with partial opacity changes

**Usage:**
```jsx
const { ref, progress } = useScrollProgress();

return (
  <div ref={ref} style={{ opacity: progress }}>
    Fades in as you scroll
  </div>
);
```

---

## Implementation Guidelines

### Best Practices

1. **Variety is Key:** Mix different transition types to avoid monotony
   ```jsx
   <Services />
   <GlowDivider />      // Simple divider
   <WhyChooseUs />
   <ParticleTransition />  // Particle effect
   <Portfolio />
   <LightStreak />      // Premium effect
   <Testimonials />
   ```

2. **Spacing:** Each transition needs adequate space for full animation
   - Minimum: `py-8 md:py-12`
   - Recommended: `py-12 md:py-16`
   - Premium feel: `py-16 md:py-24`

3. **Performance:** All transitions use:
   - Intersection Observer (not scroll listeners)
   - CSS animations where possible
   - GPU-accelerated properties (opacity, transform)
   - `pointer-events-none` to prevent interaction issues

4. **Mobile Responsiveness:** All transitions are mobile-optimized
   - Reduced animation complexity on smaller screens (handled automatically)
   - Touch-friendly timing (no jank)
   - Works seamlessly with scroll-snap

### Current Implementation

The homepage uses this strategy:

```
Hero
  ↓ CinematicTransitionEnhanced
Services
  ↓ GlowDivider + ParticleTransition
WhyChooseUs
  ↓ BlurToClear + MotionIndicator
Portfolio
  ↓ LightStreak + SectionOverlap
Testimonials
  ↓ GlowDivider
CTA
  ↓ Footer
```

This creates a varied, premium experience that guides users naturally through the website.

## Customization

### Creating Custom Transitions

All transitions use the `useScrollTrigger` hook. Create new ones by:

1. **Create component file** in `src/components/transitions/`
2. **Import hook:** `import { useScrollTrigger } from '../hooks/useScrollTrigger'`
3. **Use hook:** Wrap content with `ref` and use `isTriggered` state
4. **Add animations:** Use Tailwind classes and CSS animations

Example:

```jsx
import { useScrollTrigger } from '../hooks/useScrollTrigger';

export default function CustomTransition() {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.25,
    rootMargin: '100px',
  });

  return (
    <div ref={ref} className="py-12">
      <div className={`transition-opacity duration-1000 ${
        isTriggered ? 'opacity-100' : 'opacity-0'
      }`}>
        Your content
      </div>
    </div>
  );
}
```

### Adding New Animations to Tailwind

Edit `tailwind.config.js` to add custom animations:

```js
animation: {
  'your-animation': 'yourAnimation 2s ease-out infinite',
},
keyframes: {
  yourAnimation: {
    '0%': { /* start state */ },
    '100%': { /* end state */ },
  },
}
```

## Performance Optimization

1. **Intersection Observer** - Only 1-2 per page, not scroll listeners
2. **GPU Acceleration** - Uses `transform` and `opacity` only
3. **Lightweight** - No heavy animations on scroll
4. **Lazy** - Animations only start when elements are visible
5. **Mobile** - All effects maintain 60fps on mobile devices

## Accessibility

- All transitions use `pointer-events-none` to not interfere with interactions
- Text labels use semantic HTML
- No critical information in animations
- Works with `prefers-reduced-motion` (respects system preferences)

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (iOS 13+)
- Mobile browsers: Optimized for touch devices

## Troubleshooting

### Transitions not appearing?
1. Check scroll position - transitions trigger within viewport
2. Verify `rootMargin` is large enough
3. Ensure section has enough space below it

### Animation stuttering?
1. Check for heavy JavaScript on page
2. Verify GPU acceleration in DevTools
3. Reduce particle count if using ParticleTransition

### Mobile performance issues?
1. Reduce animation duration on mobile
2. Lower particle density on small screens
3. Use simpler transitions on mobile (GlowDivider, MotionIndicator)

## Future Enhancements

Potential additions:
- Parallax scroll-based transitions
- Texture overlays (noise, scanlines)
- Advanced morphing transitions
- Custom Bezier curves
- WebGL-based effects (for premium feel)
