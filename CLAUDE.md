# Strategic Information Technology (VSB2006) — Midterm Presentation Website
## Professor Andreas Graesser | Spring 2026 | Villanova University (VSB)

---

## Goal of This Project

Build a **single-page scrolling website** to present what this MIS course is about (Strategic IT / MIS), in a way that looks modern and “real” (startup-grade polish) but reads like a **business-school presentation**, not a marketing site.

Audience:
- Class peers
- Professor
- Anyone viewing during the midterm presentation

Tone:
- Clear, academic, business-oriented
- Avoid hype/sales language
- Focus on systems, strategy, decision-making, integration, and real business value

---

## REQUIRED WORKFLOW (DO THIS EVERY TIME)

When the user provides a **reference image (screenshot)** and optionally some CSS classes or style notes:

1. **Generate** a single `index.html` using **Tailwind CSS via CDN**.
   - Include everything in one file: HTML + minimal inline JS
   - No build step
   - Avoid external assets unless needed (if needed, use simple inline SVG)
2. **Screenshot** the rendered page using an automated tool (Puppeteer or Playwright).
   - Produce `output.png` (full page)
3. **Compare** `output.png` against the reference image.
   Check mismatches in:
   - Spacing and padding (measure in px)
   - Font sizes, weights, and line heights
   - Colors (exact hex values)
   - Alignment and positioning
   - Border radii, shadows, and effects
   - Responsive behavior
   - Image/icon sizing and placement
4. **Fix** every mismatch found by editing the HTML/Tailwind classes.
5. **Re-screenshot** and compare again.
6. **Repeat** steps 3–5 until the result is within ~2–3px everywhere.

Rules:
- Do **NOT** stop after one pass.
- Always do at least **2 comparison rounds**.
- Only stop when the user says stop or when no visible differences remain.

---

## Dev Commands (USE THESE, DON’T INVENT NEW ONES)

### Local web server
Use ONE of these:
- `python -m http.server 8000`
- or `npx serve . -l 8000` (only if installed)

### Screenshot command
Preferred: use repo script `npm run screenshot` if it exists.
If not present, create it using **Playwright** (recommended in Codespaces) or Puppeteer.
Output file should be `output.png`.

### Where to point the screenshot tool
Default to: `http://localhost:8000`

---

## Site Structure (Must match this content)

This is a **single page** site with these sections in order:

1) **Hero**
   - Title: “Strategic Information Technology — VSB2006”
   - Subtitle: “How IT and Information Systems Drive Business Strategy”
   - Small line: “Midterm Presentation Site — Spring 2026”
   - One primary CTA: “Explore the Course”
   - Optional secondary CTA: “See Systems Map”

2) **What is MIS?**
   - MIS = people + processes + data + technology
   - Focus on decision-making and organizational performance
   - Emphasize business value, not “cool tech”

3) **Core Enterprise Systems**
   Show a clean integration view:
   - CRM (customer)
   - SCM (supply chain)
   - ERP (internal operations)
   Use a simple diagram or cards.

4) **Data → Insight → Decision**
   - Relational databases + SQL
   - BI / analytics
   - Dashboards and decision support

5) **Digital Transformation**
   - Technology enables new processes and models
   - Competitive advantage through speed, scale, automation, and better decisions

6) **AI in MIS**
   - Practical: automation, classification, forecasting, service
   - Include a small “how it works” pipeline visual:
     Input → Model → Output → Action

7) **Mini Demo (Simple + Impressive)**
   Must be self-contained JS, no external APIs.
   Examples:
   - A tiny “ticket classifier” demo (dropdown inputs → label output)
   - A “process automation” simulator (toggle steps → output time saved)
   Keep it reliable and explainable.

8) **Conclusion**
   - MIS connects strategy to execution
   - Systems integration, data, and IT governance matter
   - End with: “Technology is only strategic when it changes how the business operates.”

---

## Design System (Tailored to MIS Presentation)

This site should look like a premium modern product site, but with a business-school feel.

### Colors (use these exact hex)
- Background base: `#0B1220` (deep navy)
- Surface/card: `#101B33`
- Border: `#223152`
- Text primary: `#EAF0FF`
- Text secondary: `#B7C3E0`
- Accent (primary): `#3B82F6` (professional blue)
- Accent (secondary): `#22C55E` (used sparingly for “value/impact” metrics)
- Warning/attention (rare): `#F59E0B`

### Typography
- Use a clean sans font stack:
  `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial`
- Clear hierarchy:
  - H1: bold, large, tight
  - H2: strong section headers
  - Body: readable, not tiny
  - Use consistent line heights

### Layout
- Centered container, generous padding
- Clear section spacing
- Use cards/grids for systems and concepts
- Simple subtle animations only (optional)

### Visual Elements
- Use minimal icons (inline SVG) and diagrams
- Include a “Systems Map” style row (CRM ↔ ERP ↔ SCM)
- Include “metric chips” (e.g., faster cycle time, fewer errors) but keep it academic

---

## Content Rules (Important)

- Do NOT market a company. This is a course presentation site.
- Avoid claims like “we guarantee results” or “best in the world.”
- Prefer concrete MIS terms: integration, process, governance, data quality, decision support, ERP/CRM/SCM, analytics, transformation.
- Keep copy short and presentation-ready.

---

## Output Requirements

- Create `index.html` (single file)
- Tailwind via CDN
- Include minimal JS for the mini demo and small interactions (smooth scroll, nav highlight optional)
- Must be responsive
- Must look polished enough to show in class

---

## When User Provides a Reference Screenshot

If a reference screenshot is provided, the objective is **pixel-level similarity**.
Follow the REQUIRED WORKFLOW and iterate until it matches closely.