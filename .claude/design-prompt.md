# Master Design Brief for Stitch AI

## Preferred Concrete Construction, Inc. — Premium Animated 3D Website

> **Your role:** You are a senior UI/UX designer and art director with deep expertise in industrial, construction, and trades branding. Design a complete, production-grade, animated, 3D-accented multi-page marketing website for a 25-year-old commercial & residential concrete and masonry contractor. Every decision below is intentional — follow it precisely. The site must feel like the product the company pours: **solid, weighty, precise, permanent, and confident.** Reject generic "SaaS startup" aesthetics — no soft pastel gradients, no rounded bubbly cards, no floating abstract blobs. This is a hard-hat, real-world, blue-collar-premium brand. Think: the gravitas of poured concrete meets the polish of a high-end architecture firm.

---

# PART 1 — BRAND DOSSIER

## 1.1 Business Facts (use verbatim where copy is needed)

| Field | Detail |
|---|---|
| **Legal Name** | Preferred Concrete Construction, Inc. |
| **Short Name / Acronym** | PCC |
| **Industry** | Full-line concrete & masonry contractor |
| **Founded** | 2000 (25+ years in business as of 2025) |
| **Entity** | Corporation (incorporated March 30, 2000) |
| **HQ Address** | 16138 149th Street SE, Big Lake, MN 55309 |
| **Local Phone** | (763) 263-0472 |
| **Toll-Free Phone** | 877-594-3512 |
| **Email** | boaz@preferredconcreteconstruction.com |
| **Hours** | Monday–Friday, 8:00 AM – 5:00 PM · Closed Sat & Sun |
| **President** | Jerry Kiffmeyer |
| **General Manager** | Boaz Erickson |
| **Team Experience** | 100+ years combined |
| **BBB Rating** | A+ (file opened 2005) |
| **Aggregate Review Rating** | 5.0 ★ (Google & Houzz) |
| **Price Tier** | $$ (moderate / mid-market) |
| **Status** | Actively hiring |

## 1.2 Positioning Statement
One of Minnesota's leading concrete and masonry contractors — a full-service provider handling everything from a homeowner's sidewalk to multi-million-dollar commercial, industrial, and multi-family projects for some of the best-known general contractors in the Midwest. Built on on-time, on-budget delivery and complete customer satisfaction.

## 1.3 Service Area
- **Primary state:** Minnesota
- **Regional reach:** North Dakota, South Dakota, Iowa, Wisconsin (the north-central five-state area)
- **Core MN communities:** Albertville, Becker, Big Lake, Clear Lake, Dayton, Hanover, Zimmerman, Maple Lake, Rogers, Nowthen

## 1.4 Tagline System
- **Primary:** *"Poured to Perfection Since 2000."*
- **Secondary:** *"Solid Work. Set in Stone."*
- **Tertiary / CTA band:** *"Let's Build Something Solid."*
- **Micro-tagline (header/footer):** *"Commercial & Residential Concrete."*

## 1.5 Brand Personality
Confident · Dependable · Heavy-duty · Precise · Honest · Experienced · Local · Safety-first. The voice of a contractor you'd trust with a million-dollar pour AND your backyard patio.

---

# PART 2 — VISUAL DESIGN SYSTEM

## 2.1 Color Tokens (derived directly from the PCC logo)

The logo is bold **red** lettering (P-C-C) with **black** outlines, set on a stepped **silver/gray concrete staircase** shape. The palette is built from these.

```css
:root {
  /* Brand Reds */
  --pcc-red:        #E8252A;  /* Primary brand red — CTAs, key accents */
  --pcc-red-dark:   #B81C20;  /* Hover/pressed red, depth */
  --pcc-red-glow:   rgba(232,37,42,0.35); /* Red glow for focus/hover halos */

  /* Darks */
  --pcc-black:      #0A0A0A;  /* Hero & footer backgrounds, letter outlines */
  --pcc-charcoal:   #1C1C1E;  /* Secondary dark surfaces, cards on dark */
  --pcc-graphite:   #3A3A3C;  /* Borders, dividers, muted text on dark */

  /* Concrete Grays */
  --pcc-concrete:   #C7C9CC;  /* Poured-slab panels */
  --pcc-silver:     #E4E6E9;  /* Light section bg, staircase highlight */
  --pcc-fog:        #F4F5F6;  /* Lightest bg / breathing room */
  --pcc-white:      #FFFFFF;  /* Text on dark, clean cards */

  /* Functional */
  --pcc-success:    #2E9E5B;
  --pcc-star:       #FFB400;  /* Review stars */
}
```

**Usage rules (strict):**
- Red is **structural, not decorative** — treat it like rebar. Use it for primary CTAs, the logo, active nav states, stat numerals, and one hero accent per section. Never let red exceed ~10% of any viewport.
- Default surfaces alternate between **dark** (`--pcc-black`/`--pcc-charcoal`) and **light** (`--pcc-fog`/`--pcc-white`) sections for rhythm. Concrete-gray is the mid-tone bridge.
- **Text contrast:** Red text only on black or white (never on gray). Body text is `--pcc-charcoal` on light, `--pcc-silver` on dark. Verify all combos meet WCAG AA 4.5:1.

## 2.2 Texture & Material
- Subtle **concrete aggregate texture** overlay on all dark sections at **4–8% opacity** (fine speckle, not noise).
- A faint **stepped staircase watermark** (echoing the logo) as an oversized background element behind select sections at ~3% opacity.
- **No glassmorphism, no neon, no gradient meshes.** Surfaces are matte concrete, brushed metal (for the silver accents), and flat color.

## 2.3 Typography

Load from Google Fonts.

| Role | Font | Weights | Treatment |
|---|---|---|---|
| **Hero / Display** | `Archivo Black` | 400 | UPPERCASE, letter-spacing -0.5px, line-height 1.05 |
| **Headlines (H2/H3)** | `Archivo` | 700, 800 | UPPERCASE for H2, sentence case for H3 |
| **Eyebrows / Labels / Stats** | `Oswald` | 500, 600 | UPPERCASE, letter-spacing +1.5px |
| **Body / UI** | `Inter` | 400, 500, 600 | Sentence case, line-height 1.55 |

**Type scale (desktop → mobile):**

| Element | Desktop | Mobile |
|---|---|---|
| Hero H1 | 80px / 700 | 40px |
| Section H2 | 48px | 30px |
| H3 | 30px | 22px |
| Lead paragraph | 20px | 17px |
| Body | 17px | 16px |
| Eyebrow label | 14px | 13px |
| Stat numeral | 64px (Archivo Black, red) | 40px |
| Caption / meta | 13px | 12px |
| Button label | 16px (Oswald, uppercase) | 15px |

## 2.4 Spacing & Grid
- **8px baseline grid.** All spacing in multiples of 8.
- **Section vertical padding:** 128px desktop / 72px tablet / 56px mobile.
- **Container max-width:** 1280px, with 24px side gutters (16px mobile).
- **12-column grid** desktop, 8-column tablet, 4-column mobile.
- **Card gap:** 24px.

## 2.5 Corner Radius & Borders
- **Radius:** 2–4px max on cards/buttons, 0px on full-width bands. Concrete has edges.
- **Borders:** 1.5px `--pcc-graphite` on light cards; on hover a 3px `--pcc-red` top accent bar slides in.
- **Shadows:** layered, directional, heavy — `0 2px 4px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.12)`. Cards should feel like they have mass.

## 2.6 Iconography
- Line icons, 2px stroke, squared caps — industrial/blueprint style. Use a consistent set (e.g., Lucide). Service icons: slab, building, brick/masonry, trowel, ruler, hard hat, truck/mixer, check-shield.

---

# PART 3 — MOTION & 3D DIRECTION

This is the premium differentiator. Motion must feel **weighty** — concrete settling, not springs bouncing.

## 3.1 Motion Principles
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for entrances; `cubic-bezier(0.4, 0, 0.2, 1)` for UI transitions.
- **Durations:** 350–600ms for reveals (slower = heavier/more premium), 150–250ms for hover/UI.
- **Reveal pattern:** sections rise 24–40px on Y + fade 0→1 as they enter viewport ("poured and set"). Stagger child elements by 80ms.
- **No bounce, no overshoot, no elastic.** Mass settles; it doesn't spring.

## 3.2 Signature 3D Elements
1. **Hero 3D Concrete Staircase** — a rendered 3D version of the logo's stepped slab, occupying the hero's right ~45%. It slowly parallaxes and rotates ~8° on scroll; a light source tracks the cursor across its surface, catching the aggregate texture. Provide a static rendered fallback image for reduced-motion / low-power.
2. **Tilt-on-hover cards** — service & project cards track the cursor and tilt max **6–8°** with a subtle parallax on their inner content + a red glow rim. Settle back smoothly on mouse-out.
3. **Scroll-built rebar armature** — a thin 3D grid/rebar structure that "constructs" itself line-by-line as the "Why PCC" section scrolls in, suggesting hidden structure.
4. **Stat count-ups** — numerals animate from 0 to target (25, 100, 5.0, 5) when entering viewport, ~1.2s, ease-out.
5. **Depth layering** — hero text, slab, and texture move at 3 different parallax speeds (0.2 / 0.5 / 1.0).

## 3.3 Micro-interactions
- **Buttons:** on hover, lift 2px + red glow; on click, depress 2px ("cast block pressed"). 180ms.
- **Header:** transparent over hero; on scroll past 80px it gains a `--pcc-charcoal` concrete-textured background, condenses height 96px→64px, logo scales down slightly. Sticky.
- **Nav links:** red underline wipes in left→right on hover (200ms); active page has persistent red underline.
- **Magnetic CTA:** primary "Free Estimate" button subtly pulls toward the cursor within a 40px radius.
- **Image hover:** project thumbnails zoom 1.0→1.06 with a red label overlay sliding up from the bottom.
- **Marquee:** continuous horizontal scroll of project-type tags / "trusted by Midwest GCs" — pauses on hover.
- **Form fields:** crisp concrete-edged inputs; on focus, border goes `--pcc-red` with a soft red glow + label floats up.

## 3.4 Accessibility for Motion
Fully respect `prefers-reduced-motion: reduce` → disable parallax, tilt, count-ups (show final value), and the rotating 3D slab (show static render). Keep only simple opacity fades. No motion should be required to access content.

---

# PART 4 — SITE ARCHITECTURE

```
Home (long-scroll, anchor-linked)
├── About / Our Story
├── Services
│   ├── Residential Concrete
│   ├── Commercial & Industrial
│   ├── Multi-Family Construction
│   └── Masonry Services
├── Projects / Portfolio (filterable gallery)
├── Service Areas (map + community list)
├── Reviews / Testimonials
├── Careers (We're Hiring)
└── Contact / Request a Free Estimate
```

**Global header (all pages):** PCC logo (left) · nav: About · Services · Projects · Service Areas · Reviews · Careers · Contact · click-to-call phone `(763) 263-0472` · red **"Free Estimate"** CTA (right).

**Global footer (all pages):** see §5.1 footer spec.

---

# PART 5 — PAGE-BY-PAGE LAYOUT SPECIFICATIONS

## 5.1 HOME

### Section A — Header (sticky, see §3.3)
Logo left. Nav center-right. Phone link + red "Free Estimate" pill button far right. Mobile: logo + hamburger; opens a full-screen `--pcc-black` overlay menu with large Archivo nav links and a sticky bottom Call/Estimate bar.

### Section B — Hero (100vh, dark)
- **Background:** `--pcc-black` + aggregate texture; 3D concrete staircase on right 45% (§3.2).
- **Eyebrow (Oswald, red):** "COMMERCIAL & RESIDENTIAL CONCRETE — SINCE 2000"
- **H1 (Archivo Black, white):** "POURED TO PERFECTION SINCE 2000." (the period rendered in `--pcc-red`)
- **Lead (Inter, silver):** "Full-service concrete and masonry for residential and commercial projects across Minnesota and the upper Midwest. On time. On budget. Built to last."
- **CTAs:** Primary red "Get a Free Estimate" · ghost-outline white "View Our Work"
- **Trust chips row (Oswald):** `A+ BBB` · `5.0 ★ RATED` · `25+ YEARS` · `5-STATE SERVICE AREA`
- **Scroll cue:** animated downward chevron, bottom-center.

### Section C — Stats Bar (full-width band, charcoal)
4 columns, animated count-ups, red Archivo Black numerals + Oswald label beneath:
- **25+** Years in Business
- **100+** Years Combined Experience
- **5.0★** Customer Rating
- **5** States Served

### Section D — Services Preview (light, `--pcc-fog`)
- Eyebrow: "WHAT WE DO" · H2: "FULL-SERVICE CONCRETE & MASONRY"
- 4-up tilt-cards (3.2 #2): **Residential Concrete · Commercial & Industrial · Multi-Family Construction · Masonry Services.** Each: icon, title, one-line description, "Learn More →" (red, arrow slides right on hover).

### Section E — About Strip (split, dark)
- Left: stacked project photo collage (concrete pour, finished slab).
- Right: Eyebrow "WHO WE ARE" · H2 "ONE OF MINNESOTA'S LEADING CONCRETE CONTRACTORS" · paragraph: "Founded in 2000 and backed by over 100 years of combined experience, Preferred Concrete Construction has earned a reputation for complete customer satisfaction and on-time, on-budget delivery — from small sidewalks to multi-million-dollar projects for the Midwest's top general contractors." · CTA "Our Story →"

### Section F — Featured Projects (light)
- Eyebrow "OUR WORK" · H2 "PROJECTS BUILT TO LAST"
- Masonry/brick-style staggered grid of 6 project images (hover zoom + red label §3.3). CTA "View Full Portfolio →"

### Section G — Why PCC (dark, with scroll-built rebar §3.2 #3)
- H2 "WHY BUILD WITH PCC"
- 4 icon blocks (stagger reveal): **On-Time, On-Budget · Handpicked Skilled Crew · Safety-First Culture · Residential to Multi-Million-Dollar Capacity.**

### Section H — Service Area Map (charcoal)
- Stylized dark vector map of MN + ND/SD/IA/WI with glowing red region fill and a pulsing red pin on Big Lake HQ. Side list of core communities. CTA "See Service Areas →"

### Section I — Testimonials (light)
- Eyebrow "5.0 ★ RATED" · H2 "WHAT OUR CLIENTS SAY"
- Carousel of verified Google reviews (see Part 6) — each card: 5 gold stars, quote/summary, reviewer name, "Local Guide" badge where applicable, source "via Google." Auto-advance + manual arrows + dots. BBB A+ badge displayed adjacent.

### Section J — Final CTA Band (full-width, `--pcc-red`)
- H2 (white, Archivo Black): "LET'S BUILD SOMETHING SOLID."
- Sub: "Free estimates. No pressure. Just honest, expert concrete work."
- White "Get a Free Estimate" button + large click-to-call phone.

### Section K — Footer (dark + texture)
4 columns:
1. Logo + micro-tagline + short blurb + Facebook/Houzz icons.
2. **Quick Links:** all nav pages.
3. **Services:** the 4 service categories.
4. **Contact:** address, both phones, email, hours.
Bottom bar: BBB A+ badge · "© 2025 Preferred Concrete Construction, Inc. All rights reserved." · privacy link.

---

## 5.2 ABOUT / OUR STORY
- **Hero:** dark, H1 "BUILT ON 25 YEARS OF SOLID WORK," eyebrow "OUR STORY."
- **Founding narrative** block (2000 → today).
- **Animated timeline:** 2000 Founded → growth milestones → 25th Anniversary (horizontal scroll on desktop, vertical on mobile, red node markers).
- **Leadership cards:** Jerry Kiffmeyer (President) · Boaz Erickson (General Manager) — photo placeholders, name, title, one-line bio.
- **Values trio:** Safety · Quality · Customer Satisfaction (icon + short copy).
- **Credibility band:** A+ BBB · 5.0★ · 100+ Years Combined · 25 Years in Business.
- **CTA band** (reuse Section J).

## 5.3 SERVICES
- **Hero:** "FULL-SERVICE CONCRETE & MASONRY."
- **Alternating left/right image-text sections** for each service, each with bullet list of specific offerings and a "Request an Estimate for This Service" CTA:
  - **Residential Concrete** — driveways, sidewalks, patios, slabs, steps, foundations.
  - **Commercial & Industrial** — large-scale flatwork, structural concrete, warehouse/industrial floors.
  - **Multi-Family Construction** — apartment & condo foundations and flatwork.
  - **Masonry Services** — block, brick, and stone work.
- **Capacity statement band:** "From a single sidewalk to multi-million-dollar builds — we scale to your project."
- CTA band.

## 5.4 PROJECTS / PORTFOLIO
- **Hero:** "PROJECTS BUILT TO LAST."
- **Filter tabs (Oswald pills):** All · Residential · Commercial · Multi-Family · Masonry.
- **Filterable masonry grid** with tilt-thumbnails → lightbox (caption: project type, location, year; before/after where available).
- **"Have a project in mind?" CTA** → Contact.

## 5.5 SERVICE AREAS
- **Hero:** "SERVING MINNESOTA & THE UPPER MIDWEST."
- **Large interactive/stylized map** (MN highlighted, 4 neighbor states shaded, HQ pin).
- **Community grid:** Albertville, Becker, Big Lake, Clear Lake, Dayton, Hanover, Zimmerman, Maple Lake, Rogers, Nowthen (+ "and surrounding areas").
- **States served list:** MN, ND, SD, IA, WI.
- CTA band.

## 5.6 REVIEWS / TESTIMONIALS
- **Hero:** "5.0 ★ — RATED BY OUR CUSTOMERS."
- **Aggregate block:** big 5.0, gold stars, "Rated 5.0 on Google & Houzz · A+ with the BBB."
- **Full testimonial wall** (grid of cards, Part 6 reviews).
- **"Leave a Review" CTA** → Google profile.

## 5.7 CAREERS
- **Hero (red accent):** "WE'RE HIRING — BUILD YOUR CAREER WITH PCC."
- **Why work here:** safety-first culture, skilled crew, steady regional work, room to grow.
- **Open roles** section (placeholder roles: Concrete Finisher, Laborer, Foreman).
- **Apply CTA:** "Send your resume to boaz@preferredconcreteconstruction.com" + simple application form.

## 5.8 CONTACT / FREE ESTIMATE
- **Hero:** "REQUEST A FREE ESTIMATE."
- **Two-column:**
  - **Left — Estimate form:** Full Name · Email · Phone · Project Type (dropdown: Residential / Commercial / Multi-Family / Masonry / Other) · Project Location · Project Details (textarea) · red "Request My Free Estimate" button. Concrete-edged inputs, red focus glow.
  - **Right — Contact details:** address, both phones (click-to-call), email, hours (Mon–Fri 8–5), embedded map, Facebook/Houzz links.
- **Build note:** use standard `onClick`/`onChange` handlers — **do not use native `<form>` submit** behavior.
- **Mobile:** sticky bottom bar with "Call" + "Estimate" buttons persists site-wide.

---

# PART 6 — VERIFIED TESTIMONIALS (feature these)

Display each with 5 gold stars; show a "Local Guide" badge for Boaz and Dustin; cite "via Google."

| Reviewer | Badge / Status | Date | Note |
|---|---|---|---|
| **Boaz Erickson** | Local Guide · 31 reviews | ~2 yrs ago (edited) | Positive — praised **Professionalism** |
| **Jeff Falt** | 2 reviews | ~1 yr ago | Positive |
| **Dustin Poganski** | Local Guide · 66 reviews · 98 photos | ~4 yrs ago (edited) | Positive |
| **Matthew Montag** | 1 review | ~7 yrs ago | Positive |

For Boaz's card, surface the "Professionalism" highlight as a tag. For the others, use a brief positive summary line (the reviews were ratings without long text, so keep summaries honest and short — do not fabricate quotes).

---

# PART 7 — COPY DECK (ready-to-use text)

**Hero H1:** POURED TO PERFECTION SINCE 2000.
**Hero lead:** Full-service concrete and masonry for residential and commercial projects across Minnesota and the upper Midwest. On time. On budget. Built to last.

**Services intro:** From a homeowner's first patio to a multi-million-dollar commercial pour, we bring the same precision, safety, and craftsmanship to every job.

**About paragraph:** Founded in 2000, Preferred Concrete Construction has grown into one of Minnesota's leading concrete and masonry contractors. With more than 100 years of combined experience on our crew, we've built our reputation on complete customer satisfaction and on-time, on-budget delivery — earning an A+ rating with the BBB and a 5.0-star rating from the customers we serve.

**Why PCC blocks:**
- *On-Time, On-Budget* — We respect your schedule and your money, and we deliver on both.
- *Handpicked Skilled Crew* — Every tradesman is selected for the work we do, from finishers to foremen.
- *Safety-First Culture* — Safety, quality, and customer satisfaction are our top priorities on every site.
- *Built to Scale* — From small sidewalks to multi-million-dollar projects for the Midwest's top GCs.

**Final CTA band:** LET'S BUILD SOMETHING SOLID. — Free estimates. No pressure. Just honest, expert concrete work.

**Footer blurb:** Preferred Concrete Construction, Inc. — a full-service concrete and masonry contractor serving Minnesota and the upper Midwest since 2000.

---

# PART 8 — TECHNICAL & UX REQUIREMENTS

- **Mobile-first & fully responsive** at 320 / 768 / 1024 / 1280 / 1440 breakpoints.
- **Persistent mobile conversion bar:** fixed bottom bar with "Call" + "Free Estimate."
- **Performance:** lazy-load all gallery imagery; serve a static rendered hero image as the 3D fallback; optimize the 3D scene; target fast LCP.
- **Accessibility:** WCAG AA throughout — color contrast verified, focus states visible (red ring), all images alt-texted, semantic headings, keyboard-navigable nav/carousel/lightbox, `prefers-reduced-motion` respected.
- **Click-to-call & mailto** on every phone/email instance.
- **SEO:** descriptive page titles, meta descriptions per page, schema for LocalBusiness (name, address, phone, hours, geo, rating).
- **Logo handling:** the supplied logo art reads on dark backgrounds (used in hero/footer); produce a light-background lockup variant for white sections.
- **Consistent conversion path:** a "Free Estimate" CTA and the phone number must be reachable from every screen.

---

# PART 9 — DELIVERABLE

A complete, polished, animated, 3D-accented website design — **desktop and mobile** — for all 8 pages above, using the PCC logo-derived color system, the Archivo / Oswald / Inter type system, the concrete-inspired weighty motion language, and the full content and copy provided. The end result should read as the most premium, established, and trustworthy concrete contractor brand in the Midwest — industrial strength with architectural polish.
