# Stitchly — Designed by you, stitched by experts

> **Atelier Tagline:** Designed by you, stitched by experts.  
> **One-liner:** A two-sided online marketplace where customers create custom outfits with AI, customize them, pick a matched independent tailor, and track the order live until delivery, with zero shop visits.  
> **Focus:** Indian ethnic, bridal, and festival wear; group wedding orders; regional-language voice input.  
> **Role Architectures:** Customer, Tailor, Admin.

---

## Project Location & Workspace

```
C:\Users\DEVVANSH GUPTA\.gemini\antigravity-ide\scratch\stitchly
```

*To open directly in VS Code:*
```bash
code "C:\Users\DEVVANSH GUPTA\.gemini\antigravity-ide\scratch\stitchly"
```

---

## Technology Stack

- **Framework:** React 18 + Vite
- **Routing:** React Router v6 (Data Router with Route Guards & Layouts)
- **Styling:** Tailwind CSS with custom Atelier Design Tokens
- **Animations:** Framer Motion (`cubic-bezier(0.22, 1, 0.36, 1)`, 0.4s–0.9s fabric-like curves)
- **State Management:** Zustand (`useAuth`, `useUI`)
- **Icons & Doodles:** Lucide React + Bespoke Atelier SVGs (Needles, Thread Spools, Scissors, Chalk Underlines, Measuring Tape)
- **Charts:** Recharts (Tailor earnings, Admin order flow, Regional demand)
- **Deployment:** Vercel SPA Rewrite (`vercel.json`)
- **Persistence:** High-fidelity mock backend in `/src/services/*` powered by `localStorage`

---

## Atelier Design System

- **Mood:** Soft dreamy atelier — pastel fabric swatches, chalk marks, thread, pins, tape measures. Airy, warm, calm, premium.
- **Palette Tokens:**
  - `--cream` (`#FFF9F5`): Primary atelier backdrop
  - `--blush` (`#F9D5DC`): Soft silk accent & Customer role signature
  - `--mint` (`#D5EFE3`): Tailor role signature & craft verification
  - `--sky` (`#D8E8F8`): Admin control room signature
  - `--peach` (`#FFE2CF`): Warm swatch accent
  - `--butter` (`#FFF1B8`): Measuring tape background
  - `--lavender` (`#E4DAF6`): Organza & AI studio glow
  - `--plum` (`#4A3F5C`): Deep readable charcoal-plum typography
  - `--rose-deep` (`#D9718A`): Primary CTA & thread focus color
- **Typography:**
  - Headings: `Fraunces` (Google Fonts, serif, variable optical sizing)
  - Body/UI: `Manrope` (Google Fonts, geometric sans-serif)
- **Accessibility:**
  - Full `prefers-reduced-motion` compliance
  - Thread-underlined input focus outlines
  - Semantic ARIA roles and keyboard trap dialogs

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build Validation
```bash
npm run build
npm run preview
```

---

## Demo Credentials & One-Click Login

On the `/login` page, you can use the **One-Click Demo Buttons** to instantly log in, or use these credentials:

| Role | Name | Email | Password | Demo OTP |
| :--- | :--- | :--- | :--- | :--- |
| **Demo Customer** | Priya Sharma | `priya@example.com` | `customer123` | `123456` |
| **Demo Tailor** | Master Rahmatullah Khan | `rahmatullah@atelier.stitchly.in` | `tailor123` | `123456` |
| **Demo Admin** | Devanshi Shah | `admin@stitchly.in` | `admin123` | `123456` |

*Note:* Any 6-digit OTP code `123456` always succeeds in the login flow.

---

## Route & Feature Map (Part 1 Implemented)

### Public Routes (`PublicLayout` with Glass Navbar & Mobile Drawer)
- `/` — **Landing Page** featuring all 11 art-directed sections:
  1. **Hero:** Split layout with Fraunces headline and dynamic outfit morpher (`kurta` → `lehenga` → `blouse` → `sherwani`) every 3.8s, animated swatches, chips, and typing prompt bubble.
  2. **Trust Strip:** Animated count-ups for verified tailors (340+), outfits designed (14,200+), cities (48), and 4.96★ rating.
  3. **How It Works:** 6-step horizontal timeline (`Describe` → `AI designs` → `Customize` → `Match tailor` → `Track` → `Delivered`) with clickable detail modal.
  4. **AI Studio Teaser:** Real interactive mini-demo! Visitors click prompt chips to simulate 4 photorealistic perspectives with dipping needle animation.
  5. **Feature Grid:** Clickable cards opening detailed specification drawers.
  6. **Outfit Changer Strip:** Draggable before/after style slider comparing daytime rose silk vs. night velvet.
  7. **Tailor Spotlight:** Carousel featuring master artisans from Jaipur, Bengaluru, and Lucknow.
  8. **Inspiration Archive Preview:** Masonry grid with "Recreate this look" drawer.
  9. **Group Wedding Section:** Entourage palette coordination with per-person outfits and 18% group discount.
  10. **Testimonials:** Soft floating cards with auto-scroll and pause-on-hover.
  11. **CTA + Footer:** Newsletter with animated state, atelier links, and language switcher (English, Hindi, Gujarati, Tamil).
- `/how-it-works` — Comprehensive 6-step deep dive, Traditional vs Stitchly comparison table, and FAQ accordion.
- `/tailors` — Master artisan directory with search by name/craft, city filter (Jaipur, Delhi, Bengaluru, Mumbai), specialty filters, and modal portfolio inspector.
- `/inspiration` — 60+ curated looks archive with category filters (Bridal, Festive, Groom, Fusion) and AI studio recreation triggers.
- `*` — Global animated 404 page with snapped thread motif and navigation back to the atelier.

### Authentication & Onboarding
- `/login` — Email/phone + password, mock 6-box OTP with autofocus & 30s resend timer, and 3 one-click demo login buttons.
- `/signup` — Customer / Tailor illustrated choice cards. Tailor signup collects city, specialty, and workshop KYC document (saved as base64 in mock DB with `status=pending`).
- `/onboarding` — 3-step setup guide customized to customer or tailor role.

### Protected Customer Atelier (`/app/*` with Blush Signature)
- `/app` — Customer overview with active commission progress (`TapeMeasure` progress bar), live stage milestones, saved 14-point body dimensions, and past order ratings.
- `/app/orders` — Orders tracking list with stage-by-stage status.
- `/app/studio` — AI ethnic studio workspace with prompt input, regional voice note trigger, and 4-perspective render canvas.
- `/app/measurements` — 14-point dimension manager with Doorstep Measurement Kit tracker.
- `/app/profile` — Verified client credentials and doorstep delivery address.

### Protected Master Tailor Workshop (`/tailor/*` with Mint Signature)
- `/tailor` — Workshop dashboard showing active commission on the embroidery frame, client measurements sheet, and live milestone advancement.
- `/tailor/schedule` — Workshop cutting calendar and video basting fitting dates.
- `/tailor/kyc` — Workshop KYC verification status (`approved` or `pending` under review notice).
- `/tailor/earnings` — Payout history with Recharts monthly growth bar chart and escrow balance.

### Protected Admin Control Room (`/admin/*` with Sky Signature)
- `/admin` — Atelier operations dashboard with order volume telemetry and Recharts area graph.
- `/admin/tailors` — Tailor KYC audit table featuring real one-click approval/rejection of pending artisans (including pending tailor Rajeshwari Sharma).
- `/admin/orders` — Global marketplace orders fulfillment tracker.
- `/admin/analytics` — Regional city demand chart (Mumbai, Delhi, Bengaluru, Jaipur).

### Route Guards & Access Control
- `ProtectedRoute`: Verifies authentication and role eligibility.
- `WrongDoor`: Displays friendly atelier guidance when a user knocks on an unauthorized portal (e.g., tailor accessing `/admin`).

---

## What Later Phases Will Add

- **Part 2 (AI Studio & Customization Engine):**
  - Interactive multi-layer SVG outfit visualizer (neckline swaps, sleeve lengths, kalidar flares, border embroidery density).
  - Regional Speech Recognition using the Web Speech API (Hindi, Tamil, Gujarati, Hinglish).
  - Live video basting call scheduling and calendar booking engine.
  - Doorstep Fabric Swatch Box order & dispatch tracking.

- **Part 3 (Marketplace Operations, Payments & Delivery):**
  - Live courier partner integration (Blue Dart / Delhivery doorstep reverse-pickup for alterations).
  - Real-time chat & media sharing between clients and matched tailors.
  - Payment gateway escrow settlement (UPI, Netbanking, Credit Cards via Razorpay).
  - Supabase/Firebase production backend sync.
