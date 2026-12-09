# 3D + Motion Specification

## Principle
Motion is communication, not decoration.

## Scene
Create one coherent 3D world.

Recommended structure:
- primary hero object
- secondary structural elements
- background environment
- subtle particles only if they add depth
- controlled lighting

## Camera
Camera movement should be scroll-driven.
Use smooth interpolation rather than abrupt jumps.

## Scroll
Use GSAP ScrollTrigger for major choreography.
ScrollTrigger supports scrubbed animation and pinning; use these deliberately, not everywhere.

## Animation hierarchy
1. Camera movement
2. Primary object transformation
3. Typography
4. Secondary details
5. Micro-interactions

Do not animate everything at once.

## Timing
Prefer:
- long, smooth transitions
- restrained easing
- subtle inertia

Avoid:
- constant bouncing
- aggressive rotation
- random parallax
- excessive snapping

## Reduced motion
When prefers-reduced-motion is enabled:
- disable continuous camera movement
- reduce or remove scrubbed 3D transitions
- keep content and navigation fully usable
- use simple fades/position changes only where appropriate

## Mobile
Reduce:
- geometry
- particle count
- texture size
- shadow complexity
- animation amplitude

Never ship the exact desktop scene blindly to mobile.
