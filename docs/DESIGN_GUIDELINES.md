# HitIt.ai Design Guidelines

## Brand Identity

### Mission Statement

"Escape Excel Hell, Reclaim Your Creativity" - We help knowledge workers break free from manual drudgery through AI automation.

### Brand Personality

- **Rebellious**: We're leading a revolution against Excel Hell
- **Empathetic**: We understand the pain of manual work
- **Approachable**: Automation made simple, not intimidating
- **Modern**: Cutting-edge but human-centered

## Color System

### Primary Colors

- **Orange Gradient**: `linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)`
  - Primary Orange: `#fb923c`
  - Mid Orange: `#f97316`
  - Dark Orange: `#ea580c`
- **Purple Accent**: `#a855f7`
- **Pink Accent**: `#ec4899`

### Gradient Combinations

1. **Primary Gradient** (Headers, CTAs): `linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)`
2. **Orange-Red Gradient**: `linear-gradient(135deg, #ef4444 0%, #fb923c 100%)`
3. **Orange-Purple Gradient**: `linear-gradient(135deg, #fb923c 0%, #a855f7 100%)`
4. **Blue-Purple Gradient** (Ideon): `linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)`
5. **Blue-Green Gradient** (Inner Circle): `linear-gradient(135deg, #3b82f6, #10b981)`
6. **Purple-Orange Gradient** (Beta): `linear-gradient(135deg, #a855f7, #fb923c)`

### Background Colors

- **Primary Background**: `#0f172a` (Deep Navy)
- **Secondary Background**: `#1e293b` (Dark Slate)
- **Tertiary Background**: `rgba(30, 41, 59, 0.5)` (Translucent Dark Slate)
- **Light Background**: `#f6f9fc` (For emails/light sections)

### Text Colors

- **Primary Text**: `white` or `#ffffff`
- **Secondary Text**: `#94a3b8` (Muted Gray)
- **Tertiary Text**: `#cbd5e1` (Light Gray)
- **Heading Text**: `#f1f5f9` (Off-white)
- **Body Text (Light)**: `#404040`

### Utility Colors

- **Error/Alert**: `#ef4444` (Red)
- **Success**: `#10b981` (Green)
- **Border**: `rgba(148, 163, 184, 0.1)` (Subtle border)
- **Hover Border**: `#fb923c` (Orange)

## Typography

### Font Family

```css
font-family:
  'Inter',
  -apple-system,
  BlinkMacSystemFont,
  'Segoe UI',
  sans-serif;
```

### Font Sizes

- **Hero Title**: `4rem` (mobile: `2.5rem`)
- **Section Title**: `2.5rem`
- **Subsection Title**: `1.75rem`
- **Card Title**: `1.5rem`
- **Body Large**: `1.25rem`
- **Body Regular**: `1.125rem` or `1rem`
- **Body Small**: `0.875rem`
- **Caption**: `0.75rem`

### Font Weights

- **Bold**: `700`
- **Semibold**: `600`
- **Medium**: `500`
- **Regular**: `400`
- **Light**: `300`

### Line Heights

- **Tight**: `1.2` (for headings)
- **Normal**: `1.6` (for body text)
- **Relaxed**: `1.8` (for readability)

## Spacing System

### Base Unit: 8px

- **xs**: `8px`
- **sm**: `16px`
- **md**: `24px`
- **lg**: `32px`
- **xl**: `48px`
- **2xl**: `64px`
- **3xl**: `80px`
- **4xl**: `100px`

### Container

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}
```

### Section Padding

- **Hero Section**: `padding: 180px 0 100px` (with header)
- **Regular Section**: `padding: 80px 0`
- **Compact Section**: `padding: 40px 0`

## Component Patterns

### Cards

```css
{
  backgroundColor: '#1e293b',
  padding: '32px',
  borderRadius: '12px',
  border: '1px solid rgba(148, 163, 184, 0.1)',
  transition: 'all 0.3s ease',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
}
```

**Hover State**:

```css
:hover {
  transform: translateY(-4px);
  boxshadow: 0 8px 25px rgba(251, 146, 60, 0.3);
  bordercolor: #fb923c;
}
```

### Buttons

#### Primary Button (Gradient)

```css
{
  background: 'linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
  color: 'white',
  padding: '14px 32px',
  borderRadius: '8px',
  border: 'none',
  fontWeight: '600',
  fontSize: '1rem',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
}
```

#### Secondary Button (Outline)

```css
.btn-primary {
  background: transparent;
  color: #fb923c;
  padding: 12px 24px;
  border: 2px solid #fb923c;
  borderradius: 8px;
  fontweight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #fb923c;
  color: white;
  transform: translateY(-2px);
  boxshadow: 0 8px 25px rgba(251, 146, 60, 0.3);
}
```

### Input Fields

```css
{
  padding: '14px 20px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '1rem',
  color: '#0f172a',
  background: 'white',
  outline: 'none'
}
```

### Badges

```css
{
  background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
  color: 'white',
  padding: '8px 16px',
  borderRadius: '20px',
  fontSize: '0.875rem',
  fontWeight: '600',
  display: 'inline-block'
}
```

### Gradient Text

```css
.text-gradient {
  background: linear-gradient(135deg, #fb923c 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

## Layout Patterns

### Grid Systems

```css
/* Auto-responsive grid */
display: grid;
gridtemplatecolumns: repeat(auto-fit, minmax(300px, 1fr));
gap: 32px;

/* Two column */
gridtemplatecolumns: 1fr 1fr;

/* Three column */
gridtemplatecolumns: repeat(3, 1fr);
```

### Flex Patterns

```css
/* Center content */
display: flex;
alignitems: center;
justifycontent: center;

/* Space between */
display: flex;
justifycontent: space-between;
alignitems: center;
```

## Animation & Transitions

### Standard Transitions

```css
transition: all 0.3s ease;
```

### Hover Effects

- **Lift**: `transform: translateY(-4px)`
- **Scale**: `transform: scale(1.02)`
- **Glow**: `boxShadow: 0 8px 25px rgba(251, 146, 60, 0.3)`

### Loading Animation

```css
@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

## Visual Effects

### Shadows

- **Small**: `0 2px 4px rgba(0, 0, 0, 0.1)`
- **Medium**: `0 4px 6px rgba(0, 0, 0, 0.1)`
- **Large**: `0 10px 30px rgba(0, 0, 0, 0.2)`
- **Glow**: `0 8px 25px rgba(251, 146, 60, 0.3)`

### Borders

- **Default**: `1px solid rgba(148, 163, 184, 0.1)`
- **Hover**: `1px solid #fb923c`
- **Focus**: `2px solid #fb923c` with `outline-offset: 2px`

### Border Radius

- **Small**: `6px`
- **Medium**: `8px`
- **Large**: `12px`
- **Pill**: `20px`
- **Circle**: `50%`

## Email Design

### Email Container

```css
{
  maxWidth: '600px',
  margin: '0 auto',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
}
```

### Email Header

```css
{
  background: 'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
  padding: '32px',
  textAlign: 'center',
  color: 'white'
}
```

## Responsive Design

### Breakpoints

- **Mobile**: `max-width: 640px`
- **Tablet**: `max-width: 768px`
- **Desktop**: `max-width: 1024px`
- **Large**: `max-width: 1280px`

### Mobile Adjustments

- Reduce font sizes by ~60%
- Stack columns vertically
- Increase touch targets to 44px minimum
- Simplify complex layouts

## Accessibility

### Focus States

```css
:focus-visible {
  outline: 2px solid #fb923c;
  outline-offset: 2px;
}
```

### Color Contrast

- Ensure minimum 4.5:1 contrast ratio for body text
- 3:1 for large text and UI components
- Test gradient text for readability

### Motion Preferences

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Component Examples

### Hero Section

```jsx
<section className="hero-section">
  <div className="container">
    <h1 className="hero-title">
      Escape <span className="text-red">Excel Hell</span>.<br />
      Reclaim Your <span className="text-orange">Creativity</span>.
    </h1>
    <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>Your tagline here</p>
    <CTAButton text="Start Your Escape →" />
  </div>
</section>
```

### Feature Card

```jsx
<div
  className="coming-soon-card"
  style={{
    backgroundColor: '#1e293b',
    padding: '32px',
    borderRadius: '12px',
    border: '1px solid rgba(148, 163, 184, 0.1)',
  }}
>
  <div className="coming-soon-badge">Coming Soon</div>
  <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#f1f5f9' }}>
    Feature Title
  </h3>
  <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Feature description</p>
  <CTAButton text="Learn More →" />
</div>
```

### Email Capture

```jsx
<div
  style={{
    background:
      'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
  }}
>
  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>
    Start Your Escape
  </h3>
  <p style={{ color: 'rgba(255,255,255,0.95)' }}>
    Get free automation templates
  </p>
  {/* Form inputs */}
</div>
```

## Best Practices

1. **Consistency**: Always use the defined color variables and spacing units
2. **Hierarchy**: Use size, weight, and color to establish clear visual hierarchy
3. **Whitespace**: Use generous spacing to let the design breathe
4. **Gradients**: Use sparingly for emphasis - primary CTAs and hero elements
5. **Dark Mode First**: Design primarily for dark backgrounds
6. **Performance**: Use CSS transforms for animations, avoid layout shifts
7. **Accessibility**: Test with keyboard navigation and screen readers

## Do's and Don'ts

### Do's

- ✅ Use gradients for primary CTAs and hero elements
- ✅ Maintain consistent spacing using the 8px grid
- ✅ Use hover states to indicate interactivity
- ✅ Keep text readable with proper contrast
- ✅ Use the orange color family for positive actions

### Don'ts

- ❌ Don't use more than 3 gradients on one page
- ❌ Don't use pure black (#000000) - use #0f172a instead
- ❌ Don't make text smaller than 14px (0.875rem)
- ❌ Don't use gradient text on mobile (readability issues)
- ❌ Don't forget hover and focus states

## Future Considerations

As the brand evolves, consider:

- Adding more specific component patterns
- Developing a light mode variant
- Creating animated illustrations
- Building a component library
- Establishing icon guidelines
