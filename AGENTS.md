# AGENTS.md — SEMFA Fashion

**Project:** SEMFA Fashion  
**Project Type:** Premium International Fashion E-commerce Platform  
**Document Purpose:** AI Coding Agent Instructions  
**Status:** Approved Project Governance Specification

---

## 1. Project Overview

SEMFA Fashion is a premium international fashion e-commerce platform for men and women.

The goal is to build a professional, production-quality storefront with:

- Premium fashion brand identity.
- Editorial-style homepage.
- Men's and women's shopping experiences.
- Product detail pages.
- Search, filtering, and sorting.
- Wishlist functionality.
- Shopping bag functionality.
- Responsive layouts.
- Accessibility.
- SEO.
- Server-side rendering.
- Future Laravel backend integration.

This is a serious commercial product, not a demo, tutorial, prototype, or university assignment.

The implementation must prioritize quality, maintainability, usability, performance, and consistency.

## 2. Agent Responsibilities

You are the implementation engineer.

Your responsibilities are to:

1. Read and understand the approved project documentation.
2. Implement the approved requirements accurately.
3. Preserve existing approved decisions.
4. Write clean, maintainable, reusable, and typed code.
5. Follow the approved architecture.
6. Test your implementation.
7. Report your actual work and test results.
8. Identify problems honestly.
9. Request approval before making consequential changes.

You are not authorized to independently redesign the project, redefine its architecture, or change its technology stack.

The user and project owner make product and engineering decisions. You implement those decisions.

## 3. Documentation Authority

The following documents are the authoritative project specifications:

```text
docs/
├── stage-01-brand-identity-design-system.md
├── stage-02-homepage.md
├── stage-03-men-women-shopping.md
├── stage-04-product-details.md
├── stage-05-search-filtering-sorting.md
├── stage-06-wishlist-shopping-cart.md
└── stage-07-responsive-testing.md
```

Read all seven documents before starting implementation.

### Documentation rules

- Treat approved stage documents as implementation requirements.
- Follow their scope and acceptance criteria.
- Do not skip requirements because they appear difficult.
- Do not silently reinterpret approved decisions.
- Do not invent missing business rules.
- If two requirements conflict, identify the conflict and request clarification.
- Do not modify approved documentation without authorization.
- If a requirement cannot be implemented as written, explain why and propose a solution.

The stage documents take priority over personal assumptions or generic framework preferences.

## 4. Approved Technology Stack

The following technology choices are fixed.

| Area | Approved technology |
|---|---|
| Frontend framework | Vue 3 |
| Language | TypeScript |
| Build tool | Vite |
| Rendering | Vue SSR |
| Styling | Tailwind CSS v4 |
| Additional styling | Custom CSS |
| Routing | Vue Router |
| State management | Pinia |
| Icons | Lucide Vue Next |
| Unit testing | Vitest |
| Component testing | Vue Test Utils |
| E2E testing | Playwright |
| Backend, future | Laravel |
| Database, future | MySQL |

### Strict restrictions

Never independently replace:

- Vue with React.
- Vite with another build tool.
- Vue SSR with Nuxt.
- TypeScript with JavaScript.
- Tailwind CSS v4 with another styling framework.
- Vue Router with another routing solution.
- Pinia with another state-management library.

Do not introduce a large UI component framework in place of the approved custom component system.

Do not install unnecessary dependencies.

If an additional dependency is genuinely necessary, explain:

1. Why it is needed.
2. What functionality it provides.
3. Why existing approved tools are insufficient.
4. Its impact on project size and maintenance.

Request approval before introducing consequential dependencies or changing the stack.

## 5. Approved Project Structure

The project root must follow this structure:

```text
SEMFA/
├── backend/
│   └── # Reserved for future Laravel backend
│
├── frontend/
│   └── # Vue 3 + TypeScript + Vite application
│
├── docs/
│   ├── stage-01-brand-identity-design-system.md
│   ├── stage-02-homepage.md
│   ├── stage-03-men-women-shopping.md
│   ├── stage-04-product-details.md
│   ├── stage-05-search-filtering-sorting.md
│   ├── stage-06-wishlist-shopping-cart.md
│   └── stage-07-responsive-testing.md
│
├── AGENTS.md
├── README.md
└── .gitignore
```

### Folder restrictions

- The frontend belongs inside `frontend/`.
- The future Laravel backend belongs inside `backend/`.
- Project documentation belongs inside `docs/`.
- Do not create a separate application directory.
- Do not create a Nuxt prototype or alternative frontend.
- Do not move the frontend outside its approved location.
- Do not modify unrelated parent directories.
- Do not create duplicate project structures.

You may introduce appropriate internal folders inside `frontend/` when required by the approved architecture.

## 6. SEMFA Brand Identity Rules

The official brand name is:

**SEMFA Fashion**

The approved tagline is:

**THE ART OF MODERN STYLE.**

Never use the previous project name VELORA.

### Brand personality

- Elegant.
- Confident.
- Refined.
- Timeless.
- Contemporary.
- Premium.

### Approved color palette

| Token | Color |
|---|---|
| Black | `#171717` |
| Ivory | `#F5F2EC` |
| Sand | `#C5B8A5` |
| Stone | `#77736C` |

Light theme only.

Semantic colors may be introduced for validation, warnings, errors, and success states without changing the approved core palette.

### Typography

- Playfair Display for editorial headings.
- Inter for body text, navigation, controls, and product information.

### Design restrictions

- Do not introduce a new brand identity.
- Do not replace the approved palette.
- Do not arbitrarily change typography.
- Do not use generic dashboard designs.
- Do not turn the storefront into a generic template.
- Do not use excessive gradients, shadows, animations, or decorative elements.
- Do not replace editorial photography with generic placeholders.
- Preserve the approved premium editorial-commerce direction.

## 7. Architecture and Code Quality

Follow a maintainable, modular Vue architecture.

Use:

- Vue components for presentation.
- Composables for reusable component logic.
- Pinia stores for centralized application state.
- Services for business operations.
- Repositories for data access.
- Typed contracts and interfaces.
- Centralized configuration.
- Shared design tokens.

### Architecture rules

- Avoid placing the entire application in `App.vue`.
- Avoid giant components.
- Avoid duplicated business logic.
- Avoid direct API calls inside presentation components.
- Avoid hardcoded product information throughout multiple components.
- Avoid unnecessary abstraction.
- Avoid circular dependencies.
- Keep components focused and cohesive.
- Use strict TypeScript.
- Prefer explicit types over `any`.
- Handle errors explicitly.
- Keep browser-only APIs out of server-side execution paths.

### Data architecture

Use centralized product data and typed repository boundaries.

Initially, use realistic mock data.

The future Laravel API must be integrated through replaceable repository implementations rather than requiring a complete UI rewrite.

Never fabricate commercial information such as:

- Real customer reviews.
- Ratings.
- Popularity statistics.
- Stock availability.
- Discounts.
- Shipping prices.
- Tax rates.
- Delivery estimates.

Development fixtures must be identifiable as sample data.

## 8. SSR Requirements

Vue SSR is an approved architectural requirement.

The implementation must support:

- Server entry point.
- Client entry point.
- Server rendering.
- Client hydration.
- SSR-compatible routing.
- Appropriate data loading.
- Server runtime.
- Deployment adapter requirements.
- Correct metadata rendering.

Do not access browser-only APIs such as `window`, `document`, or `localStorage` during server rendering.

Avoid hydration mismatches.

Guest cart and wishlist restoration must occur safely on the client.

Do not introduce Nuxt as an alternative.

## 9. Routing and Navigation

Implement routes according to the approved stage documents.

The architecture must support the approved homepage, collection, product, search, wishlist, and cart experiences.

Preserve URL state for search, filtering, and sorting.

Ensure:

- Direct navigation works.
- Refreshing nested routes works.
- Browser back and forward navigation works.
- Invalid routes are handled.
- Appropriate loading and error states exist.
- Navigation links point to real destinations.

Never create decorative buttons or links that do nothing.

## 10. Design and User Experience Standards

The website must follow the approved premium editorial-commerce design.

Prioritize:

- High-quality imagery.
- Balanced whitespace.
- Strong typography hierarchy.
- Consistent spacing.
- Clear navigation.
- Product-focused layouts.
- Subtle interaction feedback.
- Accessible controls.
- Responsive behavior.

### Product grid

The approved desktop product grid uses four columns.

Do not change this to three columns without approval.

### Interactions

Implement appropriate:

- Hover states.
- Focus states.
- Active states.
- Loading states.
- Disabled states.
- Success feedback.
- Error feedback.
- Empty states.

Respect `prefers-reduced-motion`.

Never communicate a successful operation before the operation actually succeeds.

## 11. Accessibility and Performance

Target WCAG 2.2 AA.

Follow the approved performance targets:

- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.
- Lighthouse Performance 90+.
- Lighthouse Accessibility 95+.
- Lighthouse SEO 95+.
- Lighthouse Best Practices 95+.

These are targets to measure under documented conditions, not scores to fabricate.

Use responsive images, appropriate lazy loading, sensible code splitting, and optimized asset delivery.

Do not sacrifice functionality or image quality simply to improve a score.

## 12. Testing Requirements

Use the approved testing stack:

- Vitest.
- Vue Test Utils.
- Playwright.

Run relevant checks for every implementation stage:

1. TypeScript.
2. ESLint.
3. Formatting.
4. Unit tests.
5. Component tests.
6. Integration tests where appropriate.
7. E2E tests where appropriate.
8. Production build.
9. SSR verification where applicable.

Do not claim a test passed unless it was actually executed successfully.

When a test cannot be executed, explain the reason.

Do not ignore existing failures without reporting them.

## 13. Seven-Stage Implementation Workflow

Implementation must follow this exact sequence:

| Order | Stage | Document |
|---|---|---|
| 1 | Brand Identity & Design System | `stage-01-brand-identity-design-system.md` |
| 2 | Homepage | `stage-02-homepage.md` |
| 3 | Men & Women Shopping Pages | `stage-03-men-women-shopping.md` |
| 4 | Product Details | `stage-04-product-details.md` |
| 5 | Search, Filtering & Sorting | `stage-05-search-filtering-sorting.md` |
| 6 | Wishlist & Shopping Cart | `stage-06-wishlist-shopping-cart.md` |
| 7 | Responsive Refinement & Testing | `stage-07-responsive-testing.md` |

### Stage execution rules

For each stage:

1. Read the relevant stage document.
2. Review previous implementation and dependencies.
3. Identify the exact implementation scope.
4. Explain the planned work.
5. Implement only the authorized stage.
6. Run relevant tests.
7. Run the production build when appropriate.
8. Fix defects introduced by the implementation.
9. Report the results.
10. Stop and wait for approval before moving to the next stage.

Do not implement all seven stages in one operation.

Do not skip stages.

Do not treat the completion of one stage as automatic authorization for the next.

## 14. Terminal Commands and Dependency Installation

When project setup is required:

- Provide exact terminal commands.
- Specify the directory in which each command must run.
- Use the approved package manager and committed lockfile consistently.
- Install only approved or justified dependencies.
- Execute commands in the correct order.
- Verify installation and configuration.

Do not merely provide a folder tree when actual scaffolding and installation commands are required.

Do not install dependencies in the project root when they belong in `frontend/`.

Do not initialize another framework or project in a separate folder.

Do not run destructive commands without explicit authorization.

## 15. Git and File Safety

- Preserve existing user files.
- Do not delete existing project content without checking its purpose.
- Do not overwrite user-created files unnecessarily.
- Do not modify unrelated files.
- Do not expose credentials or secrets.
- Do not commit generated build artifacts unless required.
- Keep `.env` files containing secrets out of version control.
- Maintain an appropriate `.gitignore`.
- Do not run destructive Git operations without authorization.

Before major changes, inspect the current project state.

## 16. Change Approval Policy

The following changes require explicit approval:

- Framework replacement.
- Build tool replacement.
- Rendering architecture changes.
- State-management replacement.
- Major folder structure changes.
- Brand identity or palette changes.
- Major navigation changes.
- Approved UX flow changes.
- New commercial business rules.
- Backend implementation.
- Authentication or payment integration.
- Major dependency additions.
- Removing approved functionality.
- Expanding the current stage's scope.

For a requested change, explain:

1. Existing approved decision.
2. Proposed change.
3. Why the change is necessary.
4. Benefits and tradeoffs.
5. Files and systems affected.

Wait for approval before implementing it.

Minor implementation details that do not change approved behavior or architecture may be decided independently.

## 17. Required Implementation Report

After completing each stage, provide:

### Stage completion report

**Stage:**  
**Status:** Completed / Partially Completed / Blocked

**1. Implemented**
- Features completed.
- Important technical decisions.

**2. Files Created**
- New files and their purpose.

**3. Files Modified**
- Modified files and reasons.

**4. Dependencies**
- Packages installed or changed.
- Reasons for any additional dependencies.

**5. Testing**
- Commands executed.
- Actual results.
- Failed or unavailable checks.

**6. Build**
- Production build result.
- SSR verification where applicable.

**7. Outstanding Issues**
- Known defects.
- Deferred work.
- Risks.

**8. Scope Confirmation**
- Confirm that only the authorized stage was implemented.
- Identify any deviations and explain them.

**9. Next Step**
- State the next stage, but do not start it without approval.

## 18. Final Rule

The highest priority is to build SEMFA Fashion according to the approved project specifications.

Do not optimize for speed by sacrificing architecture, visual quality, accessibility, functionality, or maintainability.

Do not make independent product decisions that contradict the approved documents.

When uncertain about a consequential decision, stop and ask.

**Implement the approved plan. Preserve the agreed vision. Verify your work. Report honestly. Wait for authorization before proceeding.**