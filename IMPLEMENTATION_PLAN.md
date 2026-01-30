# IM8 Health Landing Page Clone - Implementation Plan

## Overview

Clone the IM8 Health product page: https://im8health.com/products/essentials
**Deadline**: 23:59, 31/01/2026 (2 ngày)

---

## Technology Stack

| Technology      | Version | Purpose           |
| --------------- | ------- | ----------------- |
| **Vite**        | Latest  | Build tool        |
| **React**       | 18+     | UI Framework      |
| **TypeScript**  | 5+      | Type safety       |
| **TailwindCSS** | v4      | Styling framework |

### Project Setup Command

```bash
npm create vite@latest . -- --template react-ts
npm install tailwindcss @tailwindcss/vite
```

---

## Scope

✅ **In Scope:**

- Visual clone của trang product
- Các hiệu ứng animation/transition
- Responsive design
- Interactive UI states (hover, active, selected)
- Placeholder images với comments cho user thay thế

❌ **Out of Scope:**

- Backend functionality
- E-commerce (cart, checkout)
- User authentication
- Database/API integration

---

## Component Breakdown (15 Components)

### 1. Header & Navigation

- Announcement bar (promotional text)
- Logo + Navigation menu
- Login/Cart icons
- **Sticky on scroll**

### 2. Hero Section

- Product image (placeholder)
- Title: "Daily Ultimate Essentials"
- Key selling points badges
- Star rating display

### 3. Clinical Results Cards

- 4 stat cards (85%, 80%, 80%, 70%)
- Icons + percentages
- Animated on scroll

### 4. Product Configuration

- Format selector (Jar/Sachets) - radio card behavior
- Subscription options với dynamic pricing
- "Best Value" badge
- **Interactive selection state**

### 5. Transformation Program

- Banner section
- Expert profile cards (3 experts)
- Premium access highlights

### 6. Ingredients Accordion

- Expandable sections: Ingredients, Third-Party Tested, How to Enjoy, Tasting Notes
- **Smooth expand/collapse animation**

### 7. Ambassador Section

- Video testimonial grid
- Play button overlays

### 8. Reviews Section

- "10,000+ 5 Star Reviews" header
- Review cards carousel
- Star ratings
- **Auto-scroll or manual navigation**

### 9. Clinical Details

- Red cellular background
- Study results
- NSF Certified badge

### 10. Organ Systems Interactive

- 9 organ icons
- **Tab switching behavior**
- Content panels

### 11. Value & Comparison

- Annual savings infographic
- Comparison table

### 12. Expert Team

- Profile cards
- Credentials từ Cedars-Sinai, NASA, Mayo Clinic

### 13. Footer

- Link sections
- Social media icons
- Legal text

### 14. Sticky CTA Bar

- Product selector dropdown
- "Add to Cart" button
- **Appears on scroll past hero**

### 15. Lead Capture Modal

- "Claim Your Free Gift" popup
- Email input form
- Preference buttons
- **Triggered after page load**

---

## Design Tokens (TailwindCSS v4)

```css
/* tailwind.config.ts hoặc CSS variables */
@theme {
  --color-primary: #7d1d1d; /* Deep Maroon */
  --color-primary-dark: #5c1414;
  --color-bg-cream: #faf6f1;
  --color-bg-white: #ffffff;
  --color-text-dark: #1a1a1a;
  --color-text-light: #666666;
  --color-success: #2d5a27; /* Forest Green */
  --color-gold: #c4a052;

  --font-heading: "Playfair Display", serif;
  --font-body: "Inter", sans-serif;
}
```

---

## File Structure

```
im8health-landing/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── AnnouncementBar.tsx
│   │   ├── Hero/
│   │   │   └── Hero.tsx
│   │   ├── ClinicalResults/
│   │   │   └── ClinicalResults.tsx
│   │   ├── ProductConfig/
│   │   │   ├── ProductConfig.tsx
│   │   │   ├── FormatSelector.tsx
│   │   │   └── SubscriptionOptions.tsx
│   │   ├── TransformationProgram/
│   │   │   └── TransformationProgram.tsx
│   │   ├── Ingredients/
│   │   │   ├── Ingredients.tsx
│   │   │   └── AccordionItem.tsx
│   │   ├── Reviews/
│   │   │   ├── Reviews.tsx
│   │   │   └── ReviewCard.tsx
│   │   ├── OrganSystems/
│   │   │   └── OrganSystems.tsx
│   │   ├── ExpertTeam/
│   │   │   └── ExpertTeam.tsx
│   │   ├── Comparison/
│   │   │   └── Comparison.tsx
│   │   ├── Footer/
│   │   │   └── Footer.tsx
│   │   ├── StickyBar/
│   │   │   └── StickyBar.tsx
│   │   └── Modal/
│   │       └── LeadCaptureModal.tsx
│   ├── assets/
│   │   └── images/
│   │       └── .gitkeep
│   └── types/
│       └── index.ts
```

---

## 2-Day Timeline

### Day 1 (30/01/2026)

| Time        | Task                                                           | Hours |
| ----------- | -------------------------------------------------------------- | ----- |
| 09:00-11:00 | Project setup (Vite + React + TS + Tailwind v4), Design tokens | 2h    |
| 11:00-13:00 | Header + Announcement Bar + Sticky behavior                    | 2h    |
| 14:00-16:00 | Hero Section + Clinical Results Cards                          | 2h    |
| 16:00-18:00 | Product Configuration (Format + Subscription)                  | 2h    |
| 19:00-22:00 | Transformation Program + Ingredients Accordion                 | 3h    |

### Day 2 (31/01/2026)

| Time        | Task                                          | Hours |
| ----------- | --------------------------------------------- | ----- |
| 09:00-11:00 | Reviews Section + Carousel                    | 2h    |
| 11:00-13:00 | Organ Systems Interactive Tabs                | 2h    |
| 14:00-16:00 | Expert Team + Comparison Table                | 2h    |
| 16:00-18:00 | Footer + Sticky CTA Bar                       | 2h    |
| 19:00-21:00 | Lead Capture Modal + Animations polish        | 2h    |
| 21:00-23:59 | Responsive testing + Bug fixes + Final review | 3h    |

---

## Asset Placeholders

Các vị trí cần thay thế asset (sẽ có comment trong code):

```tsx
// TODO: Replace with actual product image
<img src="/placeholder-product.jpg" alt="IM8 Forever Jar" />

// TODO: Replace with actual logo
<img src="/placeholder-logo.svg" alt="IM8 Logo" />

// TODO: Replace with expert photos
<img src="/placeholder-expert-1.jpg" alt="Dr. Expert Name" />

// TODO: Replace with ambassador videos
<video src="/placeholder-video.mp4" />
```

---

## Animations & Effects

1. **Scroll Animations**: Fade-in elements khi scroll vào viewport
2. **Hover Effects**: Scale, shadow, color transitions trên buttons/cards
3. **Accordion**: Smooth height transition
4. **Carousel**: Auto-slide với dots/arrows navigation
5. **Sticky Header**: Slide down với shadow khi scroll
6. **Modal**: Fade-in với backdrop blur
7. **Tab Switching**: Content fade transition

---

## Verification Checklist

- [ ] Project builds without errors (`npm run build`)
- [ ] All 15 components render correctly
- [ ] Interactive states work (selection, accordion, tabs)
- [ ] Sticky elements appear on scroll
- [ ] Modal triggers after page load
- [ ] Responsive at 1440px, 1024px, 768px, 375px
- [ ] Animations smooth (60fps)
- [ ] Color scheme matches original
- [ ] Typography matches original
