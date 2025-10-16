# SMEMART E-Commerce Platform

## Overview

SMEMART is a full-stack e-commerce platform built with a modern tech stack. The application enables users to browse products, manage shopping carts, process payments via Razorpay, and complete orders. It features comprehensive admin capabilities for product and category management, along with user authentication powered by Replit's OAuth system.

The platform follows a monorepo structure with clear separation between client (React/Vite frontend) and server (Express backend) code, sharing common types and schemas through a dedicated shared directory.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing instead of React Router

**UI Framework & Styling**
- Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS with custom design tokens defined in `tailwind.config.ts`
- Custom theme system supporting light/dark modes via ThemeProvider context
- Design follows e-commerce patterns from Amazon (information density) + Flipkart (vibrant aesthetics) + Shopify (clean presentation)
- Typography uses Google Fonts: Inter (body), Poppins (headings), JetBrains Mono (prices)

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- Query client configured with custom fetch functions in `lib/queryClient.ts`
- Local component state using React hooks (useState, useEffect)
- Context API for theme and authentication state

**Key Design Patterns**
- Custom hooks pattern (`useAuth`, `useIsMobile`, `useToast`) for reusable logic
- Compound component pattern for UI components (Card, Dialog, etc.)
- Protected routes with authentication checks
- Optimistic updates and cache invalidation for mutations

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- Session-based authentication using express-session with PostgreSQL storage
- Middleware pipeline for logging, error handling, and request parsing

**Authentication System**
- Replit OAuth integration via OpenID Connect (OIDC)
- Passport.js strategy for authentication flow
- Session management with connect-pg-simple for persistent sessions in PostgreSQL
- User role-based access control (admin vs regular users)

**API Design**
- RESTful endpoints organized by resource (products, categories, cart, orders, etc.)
- Consistent error handling with appropriate HTTP status codes
- Request/response logging for debugging
- Middleware guards for protected routes (`isAuthenticated`, `isAdmin`)

**Key Architectural Decisions**
- Separation of concerns: routes.ts for endpoint definitions, storage.ts for data access layer
- Memoization of OIDC configuration for performance
- Custom error handling middleware for centralized error responses

### Data Layer

**Database**
- PostgreSQL via Neon serverless driver with WebSocket support
- Drizzle ORM for type-safe database queries and schema management
- Database schema defined in `shared/schema.ts` with Zod validation

**Schema Structure**
- **Auth Tables**: `sessions` (session storage), `users` (user profiles with admin flag)
- **E-commerce Tables**: `categories`, `products`, `reviews`, `addresses`, `orders`, `orderItems`, `cartItems`
- Relationships defined using Drizzle relations for joins
- UUID primary keys generated via PostgreSQL `gen_random_uuid()`
- Timestamps for audit trails (createdAt, updatedAt)

**Data Access Pattern**
- Storage abstraction layer (`storage.ts`) providing clean interface for CRUD operations
- Connection pooling for efficient database connections
- Type inference from schema definitions ensuring type safety across the stack

**Design Rationale**
- Drizzle chosen for better TypeScript integration compared to traditional ORMs
- Neon serverless for scalability and WebSocket support
- Separate sessions table required for express-session compatibility

### External Dependencies

**Payment Processing**
- Razorpay integration for payment gateway
- Server-side order creation and client-side checkout flow
- Payment verification using HMAC signature validation

**Authentication Provider**
- Replit OAuth (OIDC) for user authentication
- Issuer URL: `https://replit.com/oidc`
- Requires `REPL_ID`, `SESSION_SECRET`, and Replit domain configuration

**Database Service**
- Neon PostgreSQL serverless database
- Connection via `DATABASE_URL` environment variable
- WebSocket constructor override for serverless compatibility

**Asset Management**
- Product images hosted on Unsplash CDN
- Hero image and other static assets in `attached_assets` directory

**Third-Party UI Libraries**
- Radix UI primitives for accessible components
- Lucide React for icon system
- Google Fonts for typography
- cmdk for command palette pattern

**Build & Development Tools**
- Vite plugins: React, runtime error overlay, Replit cartographer and dev banner (development only)
- esbuild for server-side bundling in production
- tsx for TypeScript execution in development

**Environment Requirements**
- `DATABASE_URL`: PostgreSQL connection string
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: Payment gateway credentials
- `SESSION_SECRET`: Session encryption key
- `REPLIT_DOMAINS`: Allowed domains for OAuth
- `ISSUER_URL`: OIDC issuer (defaults to Replit)