# Todo/Finance Next.js Application

A comprehensive full-stack Next.js application combining task management with financial tracking, built with TypeScript and modern React patterns.

## Technology Stack

- **Framework**: Next.js 16.0.5 with App Router
- **Language**: TypeScript
- **Authentication**: Clerk
- **Database**: MongoDB with Mongoose ODM
- **State Management**: Zustand + TanStack Query
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **UI Components**: Radix UI primitives
- **Form Handling**: React Hook Form + Zod validation

## Core Features

- **Authentication System**: Clerk-based auth with protected routes
- **Todo Management**: Task creation, editing, and organization
- **Finance Tracking**: Expense management and financial reporting
- **User Profile**: Settings and profile management
- **Reports**: Data visualization and analytics
- **Responsive Design**: Mobile-optimized UI with dark mode support

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (protected)/       # Protected application routes
│   └── api/               # API endpoints
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui component library
│   ├── auth/             # Authentication components
│   ├── todo/             # Todo feature components
│   └── finance/          # Finance feature components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and configurations
├── stores/               # Zustand state stores
├── models/               # Data models
├── services/             # Service layer
├── contexts/             # React contexts
└── types/                # TypeScript type definitions
```

## Key Architecture Patterns

- **Feature-based organization** in components directory
- **Protected routes** using Clerk middleware
- **State management** separation between client (Zustand) and server (TanStack Query)
- **Type safety** throughout with comprehensive TypeScript usage
- **Component composition** using Radix UI primitives
- **Database abstraction** through Mongoose models and service layer

## Development Commands

```bash
yarn dev        # Start development server
yarn build      # Build for production
yarn start      # Start production server
yarn lint       # Run ESLint
```

## Environment Setup

Requires Clerk authentication keys and MongoDB connection URI in `.env.local`.