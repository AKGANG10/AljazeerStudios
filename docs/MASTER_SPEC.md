# ALJAZEER Studio — Master Specification

## 1. BRAND
Name: ALJAZEER Studio

Positioning:
A digital product and web development studio creating high-performance websites, web applications and interactive digital experiences.

Brand personality:
- precise
- premium
- technical
- experimental
- confident
- editorial
- modern

Avoid:
- childish
- noisy
- generic startup language
- fake futurism

## 2. REFERENCE
Primary reference:
https://www.12.studio/

Reference principle:
Match the level of craft and ambition, not the exact design.

12 Studio's experience-site approach explicitly combines strategy, UX/UI, WebGL 3D and modern technology. Use that as a quality benchmark, while keeping ALJAZEER original.

## 3. CORE CONCEPT
Concept name: DIGITAL ENGINE

The homepage should feel like entering a digital system that ALJAZEER designs and engineers.

Visual metaphor:
DESIGN → ENGINEER → EXPERIENCE → LAUNCH

The 3D environment is not decoration. It is the visual thread connecting the story.

## 4. HOMEPAGE STORY

SCENE 01 — INTRO
ALJAZEER
STUDIO
A controlled, cinematic 3D environment.
Small cue: SCROLL TO EXPLORE.

SCENE 02 — POSITIONING
Headline:
WE DESIGN AND ENGINEER DIGITAL EXPERIENCES.

The 3D environment begins transforming.

SCENE 03 — CAPABILITIES
Use large editorial typography:
DESIGN
BUILD
SCALE

Reveal:
Web Development
UI/UX
Digital Products
3D / WebGL Experiences
AI & Automation

SCENE 04 — SELECTED WORK
Large visual project compositions, not card-grid overload.
Use placeholder project data until approved portfolio assets exist.

SCENE 05 — PROCESS
DISCOVER
DESIGN
ENGINEER
LAUNCH
EVOLVE

SCENE 06 — STUDIO
Short studio statement + capabilities + technology.
No invented team biographies.

SCENE 07 — CONTACT
HAVE AN IDEA?
LET'S BUILD IT.
CTA: START A PROJECT

## 5. NAVIGATION
Desktop:
ALJAZEER mark/wordmark on left.
Minimal MENU control on right.

Menu overlay:
WORK
SERVICES
STUDIO
CONTACT

Navigation must remain usable without WebGL.

## 6. ROUTES
V1:
/
 /work
 /services
 /studio
 /contact
 /work/[slug]

For the POC, the homepage is the primary experience. Other routes should be clean, responsive and consistent rather than equally elaborate.

## 7. 3D DIRECTION
Use a coherent abstract architectural/digital object or environment.

Preferred visual ingredients:
- dark graphite environment
- restrained metallic/neutral materials
- subtle emissive accent
- soft volumetric feel
- depth
- perspective
- camera movement
- layered geometry

Do not use random futuristic objects.

The object/world should communicate:
structure, systems, engineering, movement and digital craft.

## 8. SCROLL CHOREOGRAPHY
Scrolling should drive:
- camera movement
- object position
- scale
- rotation
- depth
- text reveals
- scene transitions

Use pinned scenes sparingly.

Animations must be reversible and robust when scrolling backward.

## 9. VISUAL LANGUAGE
Typography:
- oversized display type
- clean modern sans-serif
- tight but readable tracking
- strong hierarchy

Layout:
- asymmetry
- negative space
- large visual fields
- editorial alignment
- limited UI chrome

Cards:
Use only when they genuinely improve information architecture.

## 10. COLOR
Base:
near-black / graphite
off-white

Accent:
one controlled signature accent, preferably a sophisticated electric blue/cyan or a similarly restrained digital accent.

Do not use many accent colors.

Create CSS variables so the palette can be changed centrally.

## 11. LOGO
Create an original geometric ALJAZEER Studio mark.

Direction:
- abstract A/J relationship
- architectural geometry
- forward movement
- subtle digital/circuit logic
- premium and minimal

Do not use:
generic code brackets, generic globe, generic AI brain, generic gear.

Use SVG so the logo remains crisp and lightweight.

## 12. TECH STACK
Primary:
- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- @react-three/drei
- GSAP + ScrollTrigger

Optional:
- Lenis only if it does not compromise accessibility or native scrolling.
- Use Framer Motion only for small UI interactions where it is clearly simpler than GSAP.

Backend:
No separate Node server is required for the POC.
Use Next.js server capabilities for the contact endpoint if needed.

Database:
Not required for the POC.

## 13. ARCHITECTURE
Recommended:
src/
  app/
    page.tsx
    work/
    services/
    studio/
    contact/
  components/
    layout/
    navigation/
    hero/
    scenes/
    sections/
    ui/
  three/
    Experience.tsx
    Scene.tsx
    camera/
    materials/
    objects/
  animation/
    scroll.ts
    timelines.ts
  content/
    projects.ts
    services.ts
  lib/
  styles/

Keep 3D code isolated from ordinary UI code.

## 14. PERFORMANCE
Mandatory:
- dynamic import for heavy 3D where appropriate
- compressed assets
- optimized images
- no huge textures
- lazy loading
- adaptive pixel ratio
- avoid unnecessary per-frame React state updates
- use refs / frame-loop patterns for animation
- dispose resources correctly
- mobile scene reduction
- reduced-motion mode
- loading state

Target:
A premium visual experience without turning the POC into a performance failure.

## 15. ACCESSIBILITY
- semantic HTML
- keyboard-accessible navigation
- visible focus states
- proper button/link semantics
- reduced-motion support
- readable contrast
- all important copy exists in HTML
- 3D canvas is enhancement, not the only source of information

## 16. SEO
Include:
- metadata
- Open Graph metadata
- semantic headings
- sitemap
- robots
- canonical strategy
- meaningful page titles
- descriptive image alt text

## 17. CONTACT
POC form:
- name
- email
- company
- project type
- message

No fake submission success.
If no email integration is configured, provide a clear development-mode success state and isolate the endpoint for later integration.

## 18. CONTENT RULE
Do not invent:
- client names
- revenue
- awards
- team sizes
- years of experience
- performance claims
- project results

Use clearly labeled placeholder content where required.

## 19. ACCEPTANCE CRITERIA
The POC passes when:
1. Homepage immediately feels premium.
2. 3D scene is intentional and coherent.
3. Scroll controls meaningful visual transitions.
4. Typography remains readable.
5. Navigation works without relying on WebGL.
6. Mobile works.
7. Reduced motion works.
8. Build passes.
9. No major console errors.
10. No obvious layout shifts.
11. 3D assets are not unnecessarily heavy.
12. The design does not resemble a generic agency template.
