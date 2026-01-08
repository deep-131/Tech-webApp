# Radiance Tech - Production-Ready Career Acceleration Platform

A stunning, production-ready website built with Next.js 14, featuring advanced UI components inspired by ReactBits, Magic UI, and 21st.dev.

## 🚀 Features

### Advanced UI Components
- **Animated Backgrounds**: Aurora, Particles, Gradient animations
- **Interactive Cards**: Shiny cards with mouse tracking, Spotlight cards
- **Text Effects**: Animated text with stagger animations
- **Border Effects**: Animated border beams
- **Glassmorphism**: Modern glass effects with backdrop blur
- **Smooth Animations**: Framer Motion powered transitions

### Tech Stack
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **shadcn/ui** components
- **Lucide React** for icons
- **Radix UI** primitives

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎨 Component Library

### Magic Components (`/components/magic/`)

#### AnimatedText
Animated text with word-by-word stagger effect.

```tsx
import { AnimatedText } from '@/components/magic/animated-text'

<AnimatedText 
  text="Your amazing text here" 
  className="text-4xl font-bold"
  delay={0.2}
/>
```

#### AuroraBackground
Animated gradient background with pattern overlay.

```tsx
import { AuroraBackground } from '@/components/magic/aurora-background'

<AuroraBackground />
```

#### Particles
Animated particle system for backgrounds.

```tsx
import { Particles } from '@/components/magic/particles'

<Particles count={80} />
```

#### ShinyCard
Interactive card with mouse-tracking shine effect.

```tsx
import { ShinyCard } from '@/components/magic/shiny-card'

<ShinyCard className="p-6">
  Your content here
</ShinyCard>
```

#### SpotlightCard
Card with spotlight effect that follows mouse.

```tsx
import { SpotlightCard } from '@/components/magic/spotlight-card'

<SpotlightCard className="p-6">
  Your content here
</SpotlightCard>
```

#### BorderBeam
Animated border effect.

```tsx
import { BorderBeam } from '@/components/magic/border-beam'

<div className="relative">
  <BorderBeam size={250} duration={12} />
  Your content
</div>
```

### UI Components (`/components/ui/`)

#### Button
Fully customizable button component with variants.

```tsx
import { Button } from '@/components/ui/button'

<Button variant="default" size="lg">
  Click me
</Button>
```

#### Card
Card component with header, content, and footer.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

## 🎯 Usage Examples

### Homepage Hero Section
```tsx
import { AuroraBackground } from '@/components/magic/aurora-background'
import { AnimatedText } from '@/components/magic/animated-text'
import { Button } from '@/components/ui/button'

<div className="relative min-h-screen">
  <AuroraBackground />
  <AnimatedText text="Welcome" />
  <Button>Get Started</Button>
</div>
```

### Feature Cards
```tsx
import { ShinyCard } from '@/components/magic/shiny-card'
import { BorderBeam } from '@/components/magic/border-beam'

<ShinyCard className="p-8">
  <BorderBeam size={250} />
  <h3>Feature Title</h3>
  <p>Feature description</p>
</ShinyCard>
```

## 🎨 Customization

### Colors
Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 262.1 83.3% 57.8%;
  --secondary: 330.4 81.2% 60.4%;
  /* ... */
}
```

### Animations
Adjust animation timing in component props or Tailwind config.

## 📱 Responsive Design

All components are fully responsive and mobile-optimized.

## 🚀 Performance

- Optimized animations with Framer Motion
- Lazy loading for images
- Code splitting with Next.js
- Minimal bundle size

## 📄 License

Proprietary - Radiance Tech

## 🤝 Contributing

This is a private project. For questions or suggestions, contact the development team.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
