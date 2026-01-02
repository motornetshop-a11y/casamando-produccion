# Design Guidelines for Casa Mando Importaciones

## Design Approach
**Reference-Based Approach**: Modern automotive/tech hybrid inspired by innovative corporate sites with emphasis on motion and visual depth. Breaking traditional automotive design patterns with a technology-forward aesthetic.

## Core Design Principles
- **Innovation Over Tradition**: Explicitly avoid standard automotive website patterns (no traditional top navigation bar, no fixed social buttons)
- **Dynamic Fluidity**: Everything moves with harmony and elegance - transitions, hover effects, scroll animations
- **Blue-Centric Identity**: Build entire visual language around blue variations
- **Technological Immersion**: Create an empirical, lightweight experience that feels fast and modern

## Color Palette

### Primary Colors (Blue Spectrum)
- **Deep Corporate Blue**: 220 70% 20% - Primary backgrounds, headers
- **Electric Blue**: 210 100% 50% - Interactive elements, CTAs, highlights
- **Metallic Blue**: 215 40% 45% - Secondary elements, borders
- **Soft Blue Accent**: 200 60% 70% - Hover states, glassmorphism overlays
- **Near Black Blue**: 220 50% 10% - Text, deep backgrounds

### Supporting Colors
- **Pure White**: 0 0% 100% - Text on dark backgrounds
- **Cool Gray**: 220 15% 85% - Secondary text
- **Transparent Overlays**: Use blue tints at 10-30% opacity for depth

## Typography
- **Headings**: Modern sans-serif, bold weights (700-800), large scale for impact
- **Body**: Clean, readable sans-serif (400-500 weight)
- **Spacing**: Generous letter-spacing for headings (0.02em), normal for body

## Layout System
Tailwind spacing: **4, 6, 8, 12, 16, 20, 24** for consistent rhythm. Larger spacing (32, 40, 48) for section separation.

## Key Sections & Components

### 1. Creative Header (Non-Traditional)
- Floating/expandable navigation with animation
- Casa Mando + MOBIS logos integrated visually
- Dynamic menu that appears on interaction (slide, fade, or circular reveal)
- Glassmorphism background with blur effect

### 2. Hero Section
- **Background**: Video or high-impact automotive image with parallax effect and subtle motion
- **Overlay**: Blue gradient overlay (220 60% 20% to transparent)
- **Content**: Bold slogan "Rendimiento garantizado, tecnología que mueve tu motor" with staggered animation entrance
- **Depth**: Multi-layer parallax with foreground elements

### 3. Dynamic Brands Section
- **Layout**: Grid showcasing Hyundai, Mando, XTeer, MOBIS, Durae, Seco
- **Interaction**: Hover reveals animated information cards with glassmorphism
- **Visual Unity**: Consistent treatment across all brand logos with blue tinted overlays
- **Effects**: Smooth scale, glow, or rotation on hover

### 4. Featured Products
- **Cards**: Glassmorphic containers with subtle blue borders
- **Animations**: Hover triggers zoom, light glow, or gentle rotation
- **Categories**: Aceites, amortiguadores, suspensión, componentes MOBIS
- **Visual**: Product images with blue accent lighting effect

### 5. Why Choose Us
- **Icons**: Modern animated icons with microanimations on scroll
- **Layout**: Grid or staggered card layout
- **Motion**: Icons pulse, float, or reveal on viewport entry

### 6. Contact Section
- **Layout**: Multi-column with vendor info, WhatsApp, email, physical addresses
- **Interactive Elements**: Animated contact buttons with blue glow effects
- **Social Integration**: Creative placement of social icons with hover animations

### 7. Footer
- **Content**: Full corporate info, embedded map, SEO links, social media
- **Style**: Dark blue background with organized grid layout
- **Visual**: Subtle animations on social icons

## Animation & Effects Strategy

### Core Effects
- **Glassmorphism**: Frosted glass effect on cards, navigation (backdrop-blur with semi-transparent blue)
- **Parallax**: Multi-layer scroll effects on hero and key sections
- **Blur Effects**: Strategic use for depth and focus
- **Motion UI**: Smooth transitions (0.3-0.5s cubic-bezier easing)

### Interaction Patterns
- **Hover**: Scale (1.02-1.05), glow effects, color shifts within blue spectrum
- **Scroll**: Fade-in, slide-up, stagger animations for content sections
- **Loading**: Smooth reveals, no jarring transitions

### Animation Principles
- Keep animations subtle and elegant (300-500ms duration)
- Use easing functions for natural movement
- Stagger elements for rhythmic reveals
- All animations should feel lightweight and fast

## Images
- **Hero**: Large automotive/technology themed background image or video with motion
- **Brand Logos**: High-quality logos for Hyundai, Mando, XTeer, MOBIS, Durae, Seco (provided)
- **Products**: Professional product photography for aceites, amortiguadores, suspensión
- **Backgrounds**: Subtle automotive textures with blue color overlays

## Responsive Behavior
- **Desktop**: Full animations, multi-column layouts, expansive spacing
- **Tablet**: Simplified animations, 2-column grids, medium spacing
- **Mobile**: Essential animations only, single column, compact spacing, touch-optimized interactions

## Technical Requirements
- HTML5 semantic structure for SEO
- Clean, optimized code with fast load times
- Compressed images with lazy loading
- Accessible contrast ratios and clear typography
- Modern CSS animations over JavaScript where possible