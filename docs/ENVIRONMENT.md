# Environment / Tooling

## Recommended runtime
Node.js 24 LTS or the current supported LTS available in the development environment.

## Package manager
Use the package manager already present in the repository.
If starting fresh, npm is acceptable.

## Core dependencies
next
react
react-dom
typescript
tailwindcss
three
@react-three/fiber
@react-three/drei
gsap

Optional:
lenis
framer-motion

Do not install both Lenis and another smooth-scroll system unless there is a clear reason.

## Version rule
Use current stable releases compatible with the project rather than inventing future versions.
Next.js should use an Active LTS release where possible.

## Deployment
Design for Vercel-compatible deployment unless the project specifies another host.

## Environment variables
Never hardcode secrets.
Create `.env.example` if environment variables become necessary.
