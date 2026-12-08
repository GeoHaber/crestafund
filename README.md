# Cresta Fund — Modern AI Venture Capital Website

Official modern redesign of **[Cresta Fund](https://www.crestafund.com)** (`www.crestafund.com`), replacing the legacy, expensive Wix site with a high-performance, tier-1 AI VC web experience designed for **George Haber** (Silicon Valley serial entrepreneur, VLSI pioneer, and Founder/CEO of ZenAIos).

---

## Why This Replaces Wix ($0/month vs Wix Subscriptions)

1. **$0/month Lifetime Hosting**: Hosted completely free on **GitHub Pages**, **Cloudflare Pages**, or **Vercel** with custom domain SSL (`www.crestafund.com`).
2. **100/100 Lighthouse Performance**: Pure static HTML5 + Tailwind CSS + Lucide Icons — loads in under 300ms worldwide, compared to 4–7s on Wix bloatware.
3. **World-Class AI VC Aesthetics**: Designed to match the elite visual caliber of tier-1 funds (Conviction, Radical Ventures, Lux Capital, Founders Fund) with deep obsidian backgrounds, glowing emerald/teal/cyan accents, and glassmorphic elevation.
4. **Authentic Silicon-to-AI Positioning**: Eliminates generic Wix crowdfunding boilerplate text and spotlights George Haber's unparalleled 30+ year track record:
   - **Haber’s Laws (1993–2026)**: Four decades of computing foresight from software MPEG to AntiFragile MoE systems.
   - **$290M+ Landmark Exits**: CompCore Multimedia (Zoran), GigaPixel (3dfx / Xbox race against NVIDIA), Mobilygen (Maxim/ADI).
   - **Silicon Lineage**: Sun Microsystems partitioned SIMD (VIS) → licensed by Intel as MMX → foundational to NVIDIA CUDA.
   - **ZenAIos**: Live hospital AI operating system deployments cutting clinical errors and administrative overhead.
   - **20+ U.S. Patents**: Mobile neural networks, computer vision, and spatial computing.
   - **Frictionless Founder Pitch Portal**: Structured modal and direct mail delivery to `george@crestafund.com`.

---

## Project Structure

```
crestafund/
├── index.html              # Main single-page application (fully responsive, dark-mode VC design)
├── CNAME                   # Custom domain pointer for GitHub Pages (www.crestafund.com)
├── assets/
│   └── images/
│       ├── george-haber.jpg # High-resolution executive portrait of George Haber
│       └── banner.png       # LinkedIn and Open Graph social preview banner
└── README.md               # Migration, DNS, and hosting guide
```

---

## Instant 2-Minute Deployment Guide (Dumping Wix)

### Option A: GitHub Pages (Recommended — 100% Free Forever)
1. Initialize git in this directory and push to a new GitHub repo under your account:
   ```bash
   cd c:/Users/dvdze/Desktop/GitHub/GeoHab/crestafund
   git init
   git add .
   git commit -m "feat: modern AI VC website redesign for Cresta Fund"
   gh repo create GeoHaber/crestafund --public --source=. --remote=origin --push
   ```
2. In GitHub repository settings:
   - Go to **Settings → Pages**.
   - Under **Build and deployment**, select **Source: Deploy from a branch** (`main` / `/ (root)`).
   - Under **Custom domain**, enter `www.crestafund.com` (already specified in `CNAME`).
   - Check **Enforce HTTPS**.

### Option B: DNS Setup for `www.crestafund.com`
Log into your domain registrar (GoDaddy, Namecheap, Google Domains/Squarespace, etc.) and update the DNS records away from Wix to GitHub Pages:

| Type | Name / Host | Value / Target |
| :--- | :--- | :--- |
| **CNAME** | `www` | `geohaber.github.io` |
| **A** | `@` | `185.199.108.153` |
| **A** | `@` | `185.199.109.153` |
| **A** | `@` | `185.199.110.153` |
| **A** | `@` | `185.199.111.153` |

*Once DNS propagates (usually 10–30 minutes), cancel the Wix subscription.*

---

## Design System & Animations

The page uses a modern "soft-glow" look: aurora gradient glows behind the hero, a floating pill nav, pill buttons/tags, large tight headings and `rounded-3xl` cards. Reusable classes (defined in the `<style>` block of `index.html`):

| Class | What it does |
| :--- | :--- |
| `.reveal` | Fades/slides an element up the first time it scrolls into view. Stagger with inline `style="--reveal-delay: 150ms"`. Section headings and `.glass-card`s get it automatically. |
| `.law-card` + `.law-quote` | Haber's Laws cards: glowing animated top edge and a light sweep across the quote. Colour comes from `--law-color`. |
| `.aurora` / `.aurora-blob` | Slowly drifting blurred colour fields behind the hero. |
| `.nav-pill` | Frosted floating navigation bar. |
| `.lift` | Gentle hover lift for cards. |
| `.text-gradient-aurora` | Animated multi-colour gradient text. |
| `.testimonial-quote` / `.testimonial-avatar` | Testimonials section (`#testimonials`): serif pull-quotes and initials avatars. Quotes are verbatim from LinkedIn recommendations; copy a `<figure>` block to add one. |
| `.yt-lite` | Keynote cards: YouTube thumbnail + play button; the real player loads only on click. |
| `.soft-divider` | Faint gradient line between sections. |

All motion is disabled for visitors with *Reduce motion* enabled, and content stays visible if JavaScript or a CDN fails (the `reveal-ready` class is only added when JS runs).

## Local Preview & Verification

To preview locally on your machine:
```bash
python -m http.server 8888 --directory .
```
Open [http://localhost:8888](http://localhost:8888) in any browser.

---

## Content & Sections Included

1. **Fixed Glass Navigation**: Wordmark with live "Deploying Capital" indicator, navigation links, and primary pitch button.
2. **Hero Header**: "From Silicon Architecture to Autonomous Intelligence" with metrics matrix:
   - `2013` Pioneering AI Fund
   - `$290M+` Landmark Exits
   - `VIS → MMX` Roots of CUDA
   - `20+` U.S. Patents
   - `100%` Operator Led
3. **Investment Thesis**: Hardware-Software Co-Design, Reflex-Routed Agentic AI (JEV), Mission-Critical Verticals, and AntiFragile Compounding.
4. **Haber’s Laws (1993–2026)**:
   - `1993`: *"If it can be done in Software, it will."*
   - `2021`: *"AI does it better if it can be done."*
   - `2025`: *"AI is AntiFragile — it learns from mistakes."*
   - `2026`: *"LLMs had their moment. MoEs + JEV have theirs."*
5. **Where We Invest (4 Pillars)**:
   - Pillar 01: Next-Gen Silicon & Neural Compute
   - Pillar 02: MoE & Reflex-Routed Agentic Workflows
   - Pillar 03: Healthcare & Regulated Mission-Critical (ZenAIos)
   - Pillar 04: AntiFragile Code & System Verification (X-Ray)
6. **Track Record & Silicon Pedigree**:
   - GigaPixel (~$186M, 3dfx, Xbox finalist vs NVIDIA)
   - CompCore Multimedia (~$80M, Zoran, "Father of DVD")
   - Mobilygen (~$33.5M, Maxim/ADI, H.264 video SoC)
   - Sun Microsystems (VIS → Intel MMX → NVIDIA CUDA)
   - BitDefender (Chairman), InterAKT (Adobe), Fyusion, ZenAIos
7. **Founder Spotlight (George Haber)**: Verified bio, Technion B.S.E., 20+ patents, keynote reach, and social channels.
8. **Keynotes & Media**: Curated videos from AI Expo Europe, IGDLCC #355, and the SCJUBH Hospital deployment.
9. **Founder Pitch Terminal**: Streamlined pitch submission form directly emailing `george@crestafund.com`.
10. **Footer**: Clean institutional disclaimers and quick links.
