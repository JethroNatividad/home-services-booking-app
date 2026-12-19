# Design System

## Register

Product. The app UI (dashboards, bookings, service management) is the instrument; the landing page is a brand surface that inherits the same palette.

## Color system

Tokens live in `resources/css/app.css` as HSL triplets and are wired through `tailwind.config.js`.

### Light

| Token | HSL | Hex | Role |
|---|---|---|---|
| `--background` | `40 33% 98%` | `#fcfaf8` | Warm paper canvas |
| `--foreground` | `195 24% 12%` | `#172226` | Primary text |
| `--card` | `0 0% 100%` | `#ffffff` | Surfaces |
| `--primary` | `174 62% 28%` | `#1b746b` | Brand teal, primary actions |
| `--primary-foreground` | `0 0% 100%` | `#ffffff` | Text on primary |
| `--secondary` | `172 24% 94%` | `#ecf3f2` | Secondary surfaces |
| `--secondary-foreground` | `174 40% 20%` | `#1f4743` | Text on secondary |
| `--muted` | `40 24% 95%` | `#f5f3ef` | Muted surfaces |
| `--muted-foreground` | `195 10% 42%` | `#607076` | Secondary text |
| `--accent` | `172 30% 92%` | `#e4f1ef` | Soft teal accent |
| `--accent-foreground` | `174 45% 20%` | `#1c4a45` | Text on accent |
| `--destructive` | `0 72% 45%` | `#c52020` | Errors, delete |
| `--border` | `190 16% 88%` | `#dce4e5` | Borders |
| `--input` | `190 16% 84%` | `#d0dbdd` | Input borders |
| `--ring` | `174 62% 28%` | `#1b746b` | Focus ring |
| `--sidebar-background` | `195 35% 13%` | `#16272d` | Sidebar canvas |
| `--sidebar-foreground` | `170 18% 90%` | `#e1eae9` | Sidebar text |
| `--sidebar-primary` | `174 62% 55%` | `#45d3c5` | Sidebar brand mark |
| `--sidebar-accent` | `190 28% 22%` | `#284348` | Sidebar active item |
| `--sidebar-accent-foreground` | `170 20% 96%` | `#f3f7f6` | Active item text |
| `--chart-1` | `174 62% 36%` | `#239589` | Bookings series |
| `--chart-2` | `38 92% 50%` | `#f59f0a` | Completed series |
| `--chart-3` | `8 78% 55%` | `#e64b33` | Canceled series |
| `--chart-4` | `205 70% 48%` | `#2589d0` | Supplementary series |
| `--chart-5` | `280 45% 55%` | `#9d59c0` | Supplementary series |

### Dark

A `.dark` block redefines the same tokens in `resources/css/app.css` with matched teal roles. No theme toggle is wired yet.

## Typography

- Family: `Figtree` (400, 500, 600, 700), loaded in `resources/views/app.blade.php`, wired as `font-sans`.
- Scale in use: `text-xs` (0.75rem), `text-sm` (0.875rem), `text-base` (1rem), `text-lg` (1.125rem), `text-xl` (1.25rem), `text-2xl` (1.5rem), `text-3xl` (1.875rem). Landing hero uses `text-4xl`–`text-6xl`.
- Headings use `font-semibold tracking-tight`; body copy uses `text-muted-foreground` for supporting text.

## Spacing scale

Tailwind default 4px base. Composition uses `gap-4` (16px) for component spacing, `gap-6` (24px) for sections, and `py-6`/`py-16`/`py-20` for page and section rhythm.

## Component tokens

- Radius: `--radius: 0.75rem`; cards use `rounded-xl`, controls `rounded-md`, category filter chips `rounded-full`.
- Shadows: cards `shadow-sm`; landing cards elevate on hover; modals use dialog defaults.
- Focus: `focus-visible:ring-1 focus-visible:ring-ring` on interactive elements.
- Inputs: `h-9`, `rounded-md`, `border-input`, `bg-transparent` (`resources/js/components/ui/input.tsx`).

## Button system

Defined in `resources/js/components/ui/button.tsx` (`default`, `destructive`, `outline`, `secondary`, `ghost`, `link`; sizes `sm`, `default`, `lg`, `icon`). Primary uses `bg-primary text-primary-foreground`.

## Status color

Booking statuses are shown via `resources/js/components/booking-status-badge.tsx`: pending amber, active sky, completed emerald, canceled/rejected rose, rescheduled violet. These are Tailwind palette literals on the badge, not CSS tokens (out of scope for this pass).

## Motion

No custom motion system. Transitions limited to `transition-colors`, `transition-shadow`, and image `transition-transform duration-300`. `prefers-reduced-motion` not yet handled.

## Anti-references

No purple-blue gradients, no glassmorphism, no pill-everything, no generic centered hero card stack. The palette is teal + warm paper with a dark ink-teal sidebar.

## Not yet tokenized

- Booking status badge colors and user status badge colors.
- Chart gradient stop opacities.
- Landing hero overlay gradient stops.
