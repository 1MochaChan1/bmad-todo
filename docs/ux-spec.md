# UX Specification — Todo App (Calm Pastel, Minimal, Bubbly)

## 1. Brand Voice & Mood

* **Mood:** Calm, minimal, pastel, with touches of melancholy.
* **Typography:** Bubbly, approachable, friendly.
* **Interaction tone:** Gentle and deliberate, with small bursts of spring-like energy for delight.

---

## 2. Color Palette

* **Primary (action / focus):** Lavender `#8B5CF6`
* **Secondary (soft support):** Sky Blue `#60A5FA`
* **Accent (alerts/high priority):** Soft Red `#FB7185`
* **Success (done tasks):** Muted Teal `#4ADE80`
* **Background:** Off-White `#F9FAFB`
* **Surface / Cards:** White `#FFFFFF` with soft shadow
* **Text Primary:** Slate `#0F172A`
* **Text Secondary:** Cool Gray `#64748B`
* **Disabled/Muted:** Gray `#CBD5E1`

---

## 3. Typography

* **Font family:** Fredoka or Quicksand (round, playful sans-serif).
* **Headings:** 22–28px, semi-bold (600), letter-spacing –0.5px.
* **Body text:** 15–16px, regular (400), line-height 1.6.
* **Small / Muted text:** 13px, color `#64748B`.
* **Microcopy:** Italic/lighter; used in empty states or hints.

---

## 4. Spacing & Layout

* **Spacing scale:** 8 / 16 / 24 / 32 / 48 / 64 px (more generous).
* **Border radius:** 16px (cards), 12px (inputs), 24px (buttons, modals).
* **Shadow layers:** Multi-layered for depth and bubbly feel.
* **Layout:** Generous whitespace, breathing room between elements.
* **Card spacing:** 24px internal padding, 32px between cards.

---

## 5. Components

### Buttons (Bubbly & Impressive)

* Shape: Rounded, pill-like with subtle 3D effect.
* Primary: Gradient background, elevated shadow, slight scale on hover.
* Secondary: Glass-morphism effect with backdrop blur.
* States: Bounce animation on press, gentle glow on hover.
* Disabled: Faded with reduced shadow depth.

### Inputs & Forms

* Rounded (12px) with floating labels.
* Soft inner shadow for depth.
* Focus: Animated border expansion + soft glow.
* Validation: Smooth color transitions with icons.

### Cards & Panels (Impressive & Bubbly)

* **Primary cards:** 16px radius, layered shadows for floating effect.
* **Shadow stack:** 
  - Base: `0 4px 12px rgba(0,0,0,0.04)`
  - Elevation: `0 8px 24px rgba(0,0,0,0.06)`
  - Hover: `0 12px 32px rgba(0,0,0,0.08)`
* **Backdrop:** Subtle gradient borders, glass-like effects.
* **Internal spacing:** 24px padding, 16px between elements.
* **Dividers:** Soft gradient lines instead of hard borders.

### Toasts & Feedback

* Rounded 12px.
* Pastel backgrounds with darker text.
* Success = green, error = red.
* Motion: fade + slide.

---

## 6. Motion & Micro-interactions

### Principles

* Subtle melancholy baseline (fades, lifts).
* Occasional springy delight (Add success, Undo, checkbox toggle).
* Respect `prefers-reduced-motion`.

### Motion Tokens

* Durations: 120–180ms (fast), 240–320ms (medium), 400–600ms (slow).
* Easing: `cubic-bezier(0.4, 0.0, 0.2, 1)` for smooth, `cubic-bezier(0.68, -0.55, 0.265, 1.55)` for bounce.
* Spring physics: tension 280, friction 24 for delightful bounces.

### Patterns

* **Card hover:** Gentle lift with shadow expansion (180ms).
* **Button press:** Quick scale-down + bounce-back (120ms + 240ms).
* **Modal/Toast:** Slide + scale with backdrop blur (320ms).
* **Loading states:** Gentle pulse and skeleton gradients.
* **Success actions:** Celebratory micro-bounce with color shift.

### Accessibility

* Reduced motion = instant changes.
* Ensure visible focus outlines.
* Avoid layout-shifting animations.

---

## 7. Accessibility Principles

* Semantic HTML (`ul/li` for lists, etc.).
* Keyboard navigable (tab, enter, space).
* ARIA for roles (`dialog`, `aria-checked`, `aria-live`).
* Maintain WCAG AA contrast.

---

## 8. Interaction Examples

* **Add Todo:** Opens modal, Save = optimistic add with subtle spring on button.
* **Mark Done:** Checkbox → strikethrough instantly, small bounce.
* **Undo:** Toast slides in with spring, available 4–8s.
* **Filter/Sort:** Quick client-side transitions, fade in/out.

---

## 9. Deliverables

* Design tokens (colors, motion, typography) in Tailwind config.
* Component guidelines (Buttons, Inputs, Cards, Toasts).
* Motion guidelines (fades + selective springs).
* Accessibility rules (keyboard, ARIA, contrast).

---

This spec provides a **bubbly, calm, pastel UX system** with clear rules for designers and developers to implement consistently in Next.js + Tailwind + shadcn/ui.
