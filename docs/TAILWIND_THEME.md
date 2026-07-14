# Haven Estate — Tailwind Theme Configuration

Tailwind CSS v4 uses CSS-first configuration. All design tokens are defined in `src/app/globals.css` via `@theme inline`.

## Brand Colors

| Token | Hex | Tailwind Class |
|-------|-----|----------------|
| Primary | `#818263` | `bg-brand-primary`, `text-brand-primary` |
| Secondary | `#C2C395` | `bg-brand-secondary` |
| Blush | `#DDBAAE` | `bg-brand-blush` |
| Peach | `#EFD7CF` | `bg-brand-peach` |
| Oat | `#DCD4C1` | `bg-brand-oat` |
| Cream | `#F6EAD4` | `bg-brand-cream` |
| Background | `#FFFAF2` | `bg-brand-background` |

## Semantic Colors (shadcn)

Mapped via CSS variables in `:root`:

| Variable | Maps To | Usage |
|----------|---------|-------|
| `--primary` | `#818263` | Buttons, links, focus rings |
| `--secondary` | `#C2C395` | Secondary actions |
| `--background` | `#FFFAF2` | Page background |
| `--foreground` | `#2C2A24` | Body text |
| `--muted` | `#F6EAD4` | Subtle backgrounds |
| `--accent` | `#EFD7CF` | Hover states, highlights |
| `--border` | `#DCD4C1` | Borders, dividers |
| `--destructive` | `#B44A3C` | Error states |

## Typography

| Role | Font | CSS Variable | Tailwind Class |
|------|------|--------------|----------------|
| Body | Inter | `--font-inter` | `font-sans` |
| Headings | Cormorant Garamond | `--font-cormorant` | `font-heading` |

Fonts are loaded in `src/app/layout.tsx` via `next/font/google`.

## Custom Utilities

| Class | Description |
|-------|-------------|
| `section-padding` | Responsive section spacing |
| `text-balance` | Balanced text wrapping |
| `shadow-soft` | Subtle brand-tinted shadow |
| `shadow-elevated` | Elevated card shadow |

## Dark Mode

Dark mode tokens are defined under `.dark` class. Toggle by adding `class="dark"` to `<html>`.

## TypeScript Reference

Design tokens are also exported as constants in `src/config/theme.ts` for programmatic access.

## shadcn Integration

shadcn/ui reads semantic CSS variables from `:root`. The `components.json` file includes brand color references under `theme.colors.brand`.

To add new shadcn components:

```bash
npx shadcn@latest add <component>
```

Components automatically inherit the Haven Estate theme via CSS variables.
