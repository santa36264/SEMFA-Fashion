# SEMFA Fashion

**The Art of Modern Style.**

SEMFA Fashion is a premium international fashion e-commerce platform designed for men and women. It combines contemporary fashion, refined editorial presentation, and a modern online shopping experience.

The platform is being developed as a serious commercial product, with a frontend-first approach and an architecture prepared for future Laravel backend integration.

---

## 1. Project Overview

### Vision

Build a premium fashion storefront that provides customers with an elegant, intuitive, responsive, and reliable shopping experience.

### Core objectives

- Establish a distinctive premium fashion brand experience.
- Present men's and women's fashion collections.
- Provide detailed product information and professional imagery.
- Make product discovery easy through search, filtering, and sorting.
- Allow customers to save favorite products.
- Provide a reliable shopping bag experience.
- Deliver excellent mobile, tablet, and desktop experiences.
- Maintain accessibility, performance, and SEO standards.
- Prepare for future backend and e-commerce integrations.

### Brand identity

| Element | Approved value |
|---|---|
| Brand | SEMFA Fashion |
| Tagline | THE ART OF MODERN STYLE. |
| Personality | Elegant, confident, refined, contemporary |
| Theme | Light |
| Primary color | `#171717` |
| Background color | `#F5F2EC` |
| Accent color | `#C5B8A5` |
| Secondary text | `#77736C` |
| Heading font | Playfair Display |
| Body font | Inter |

---

## 2. Project Technology Stack

The project uses the following approved technologies.

| Technology | Purpose |
|---|---|
| Vue 3 | Frontend framework |
| TypeScript | Application language |
| Vite | Development and build tooling |
| Vue SSR | Server-side rendering |
| Tailwind CSS v4 | Utility-first styling |
| Custom CSS | Brand-specific styling |
| Vue Router | Application routing |
| Pinia | State management |
| Lucide Vue Next | Icons |
| Vitest | Unit testing |
| Vue Test Utils | Component testing |
| Playwright | End-to-end testing |
| Laravel | Future backend |
| MySQL | Future database |

**Important:** The frontend uses Vue SSR with Vite. Nuxt and React are not part of the approved architecture.

---

## 3. Project Structure

The repository follows this structure:

```text
SEMFA/
│
├── backend/
│   └── README.md                  # Reserved for future Laravel backend
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── composables/
│   │   ├── config/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── styles/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── repositories/
│   │   ├── entry-client.ts
│   │   └── entry-server.ts
│   │
│   ├── tests/
│   ├── e2e/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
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

This is the intended organizational structure, not a requirement to create empty folders unnecessarily. The implementation agent may organize internal frontend files appropriately while preserving the approved project boundaries.

---

## 4. Seven Development Stages

The implementation follows seven approved stages.

| Stage | Name | Main objective |
|---|---|---|
| 01 | Brand Identity & Design System | Establish the brand and reusable design foundation |
| 02 | Homepage | Build the premium editorial homepage |
| 03 | Men & Women Shopping Pages | Build collection and category experiences |
| 04 | Product Details | Build complete product detail experiences |
| 05 | Search, Filtering & Sorting | Implement product discovery |
| 06 | Wishlist & Shopping Cart | Implement guest wishlist and shopping bag |
| 07 | Responsive Refinement & Testing | Validate quality and production readiness |

### Documentation authority

Each stage has a dedicated specification under `docs/`.

The stage documents define the detailed requirements, scope, technical expectations, and acceptance criteria.

The implementation agent must follow them in order.

---

## 5. Frontend Architecture

The frontend follows a modular, layered architecture.

### Presentation layer

Responsible for:

- Pages.
- Layouts.
- Shared components.
- Product cards.
- Navigation.
- Modals and drawers.
- Responsive user interfaces.

### State management layer

Pinia manages shared application state, including:

- Shopping bag.
- Wishlist.
- Search state where appropriate.
- Shared UI state.

### Business logic layer

Services handle application operations such as:

- Product discovery.
- Search.
- Filtering.
- Sorting.
- Cart operations.
- Wishlist operations.
- Product validation.
- Pricing presentation and calculations.

### Data access layer

Repositories provide a consistent interface for retrieving and managing data.

Initially, the application uses mock repositories and realistic development fixtures.

Future Laravel API repositories will replace the mock implementations without requiring a complete rewrite of the presentation layer.

### Type system

TypeScript contracts define shared application data structures, including:

- Products.
- Categories.
- Collections.
- Product variants.
- Search results.
- Filter definitions.
- Cart items.
- Wishlist items.
- Pricing information.
- API responses.

Strict typing is required throughout the application.

---

## 6. Server-Side Rendering

SEMFA Fashion uses Vue SSR with Vite.

The frontend must support:

- Server entry point.
- Client entry point.
- Server-rendered public pages.
- Client hydration.
- SSR-compatible routing.
- Appropriate metadata generation.
- Safe client-side state restoration.
- Production server runtime.

Browser-only APIs must not execute during server rendering.

The application must avoid hydration mismatches, especially when restoring guest cart and wishlist data.

The production hosting environment must support the chosen SSR runtime.

---

## 7. Application Routes

The following route structure represents the approved storefront experience.

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/men` | Men's collection |
| `/women` | Women's collection |
| `/men/:category` | Men's category |
| `/women/:category` | Women's category |
| `/products/:slug` | Product detail |
| `/search` | Search results |
| `/wishlist` | Customer wishlist |
| `/cart` | Shopping bag |
| `/:pathMatch(.*)*` | Not-found handling |

The implementation may refine route matching to support the approved category hierarchy and product URL structure.

### URL state

Search, filtering, and sorting must synchronize with URL query parameters.

Example:

`/women/dresses?color=black&size=M&sort=newest`

Refreshing or sharing the URL must preserve the corresponding restorable discovery state.

Wishlist and shopping bag routes must use appropriate noindex metadata.

---

## 8. Development Data and Backend Strategy

### Current approach: Frontend-first

The initial development uses realistic mock data.

The frontend must be functional without requiring a live Laravel backend.

Mock data must support:

- Men's and women's products.
- Categories and collections.
- Product images.
- Product variants.
- Sizes and colors.
- Prices.
- Availability fixtures.
- Search.
- Filters and sorting.
- Cart operations.
- Wishlist operations.

All sample commercial information must be identifiable as development data.

### Future approach: Laravel integration

The future backend is planned with:

- Laravel.
- MySQL.
- REST API architecture.

Potential backend capabilities include:

- Product catalog management.
- Category and collection management.
- Inventory and variant management.
- Customer accounts.
- Wishlist synchronization.
- Shopping bag synchronization.
- Pricing and promotions.
- Checkout and order management.
- Payment integration.
- Administrative management.

These are future development capabilities, not part of the current frontend implementation scope.

---

## 9. Design and User Experience Standards

SEMFA Fashion follows a premium editorial-commerce design direction.

Key design principles:

- High-quality fashion photography.
- Strong editorial typography.
- Elegant whitespace.
- Consistent component spacing.
- Clear product information.
- Refined interactions.
- Subtle animations.
- Responsive layouts.
- Consistent navigation.

### Product grid

The approved desktop baseline uses four columns.

Tablet and mobile layouts adapt to available space while maintaining readable product cards.

### Accessibility

Target WCAG 2.2 AA.

Support:

- Keyboard navigation.
- Screen readers.
- Visible focus indicators.
- Semantic HTML.
- Accessible forms.
- Dialog and drawer focus management.
- Reduced-motion preferences.

---

## 10. Performance and SEO Standards

### Performance targets

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |

### Lighthouse targets

| Category | Target |
|---|---:|
| Performance | 90+ |
| Accessibility | 95+ |
| SEO | 95+ |
| Best Practices | 95+ |

These targets must be measured under documented testing conditions.

### SEO requirements

- Unique page titles and descriptions.
- Canonical URLs.
- Open Graph metadata.
- Product structured data when valid.
- Breadcrumb structured data.
- Sitemap.
- Robots.txt.
- Correct indexing directives.
- Server-rendered metadata.

Public homepage, collection, and product pages should be indexable.

Search results must follow the approved noindex policy unless separately approved.

Wishlist and cart pages must not be indexed.

---

## 11. Installation and Development Setup

### Prerequisites

Before starting development, ensure the environment has:

- Node.js version compatible with the selected Vite release.
- npm.
- Git.
- A supported code editor or AI development environment.

The exact Node.js version and package manager assumptions must be documented after the implementation environment and dependency versions are verified.

### Repository setup

Clone the repository:

```bash
git clone <repository-url>
cd SEMFA
```

### Frontend setup

All frontend dependencies and commands must be executed from:

```bash
cd frontend
```

The initial project scaffolding, dependency installation, Tailwind configuration, Vue SSR configuration, and testing setup must follow the verified command sequence prepared in the implementation instructions.

Do not create a second frontend project.

Do not initialize Nuxt or React.

### Environment configuration

Create environment files according to the final frontend configuration.

Example:

```text
frontend/
├── .env.example
├── .env.development
└── .env.production
```

Only create files required by the implementation.

Never commit secrets or private credentials.

Public frontend environment variables must not contain confidential values.

---

## 12. Development Commands

The final commands must match the actual scripts configured in `frontend/package.json`.

The following are the expected command responsibilities:

| Command | Purpose |
|---|---|
| `npm run dev` | Start development environment |
| `npm run build` | Generate production build |
| `npm run preview` | Preview the production build, where supported |
| `npm run type-check` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Verify formatting |
| `npm run test` | Run unit and component tests |
| `npm run test:e2e` | Run Playwright tests |

The implementation must provide working scripts for the approved verification workflow.

Do not add scripts that claim to perform checks they do not actually execute.

SSR production startup must also be documented using the actual configured server command.

---

## 13. Testing Strategy

Testing is required throughout implementation, not only at the end.

### Unit tests

Use Vitest for:

- Utility functions.
- Product calculations.
- Search logic.
- Filtering and sorting.
- Cart calculations.
- Wishlist operations.
- Validation logic.
- Persistence services.

### Component tests

Use Vue Test Utils for:

- Product cards.
- Navigation.
- Search interfaces.
- Filter components.
- Product detail interactions.
- Wishlist controls.
- Cart controls.
- Drawers and dialogs.

### End-to-end tests

Use Playwright for:

- Main navigation.
- Shopping collection flows.
- Product detail interactions.
- Search and filtering.
- Wishlist operations.
- Cart operations.
- Responsive behavior.
- Direct route navigation.

### Production verification

The complete application must pass:

- TypeScript checks.
- Linting.
- Formatting verification.
- Relevant automated tests.
- SSR smoke tests.
- Production build.

Testing results must reflect commands actually executed.

---

## 14. Code Quality and Contribution Rules

Every implementation must follow `AGENTS.md`.

Important rules:

- Preserve the approved technology stack.
- Follow the approved stage specifications.
- Avoid unnecessary dependencies.
- Use strict TypeScript.
- Reuse components and services.
- Keep business logic out of presentation components.
- Maintain responsive behavior.
- Follow accessibility requirements.
- Avoid hardcoded duplicated data.
- Handle errors and loading states.
- Preserve existing approved functionality.
- Test changes before reporting completion.

Do not implement future backend, payment, checkout, or authentication features without authorization.

---

## 15. Git and Environment Safety

- Keep source code under the approved project structure.
- Maintain `.gitignore`.
- Do not commit secrets.
- Do not commit unnecessary build artifacts.
- Preserve existing user work.
- Review destructive operations before executing them.
- Keep dependency lockfiles committed.
- Use consistent package management.
- Avoid unrelated modifications.

---

## 16. Project Implementation Workflow

The development workflow is:

1. Read the approved project documentation.
2. Inspect the current repository.
3. Verify the development environment.
4. Scaffold the frontend in the approved directory.
5. Install approved dependencies.
6. Implement Stage 01.
7. Test and report Stage 01.
8. Wait for approval.
9. Continue with each subsequent stage in order.
10. Complete Stage 07 quality verification.
11. Deliver the final implementation and quality report.

No stage may be skipped or silently combined with another.

---

## 17. Project Documentation

The `docs/` directory contains the detailed requirements for all seven stages.

`AGENTS.md` contains the mandatory AI coding agent instructions.

This README provides the general project overview and development guide.

When documentation changes are required, update the appropriate document and preserve consistency across the project.

---

## 18. Project Status

**Current phase:** Documentation and implementation preparation.

**Approved stages:** 7 of 7.

**Frontend implementation:** Not started.

**Backend implementation:** Reserved for future development.

**Current priority:** Prepare the AI implementation workflow, verify the development environment and dependencies, and begin controlled frontend implementation stage by stage.

---

## 19. Final Project Principle

SEMFA Fashion must be developed as a serious premium e-commerce platform.

Every implementation decision must support:

- Brand consistency.
- Excellent customer experience.
- Maintainable architecture.
- Reliable functionality.
- Accessibility.
- Performance.
- Future scalability.

**Build with purpose. Design with elegance. Deliver with quality.**