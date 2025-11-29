# Development Context

## Current Project Status

This is a production-ready Todo/Finance application with comprehensive functionality. The codebase follows modern React and Next.js patterns with excellent TypeScript integration.

## Key Development Guidelines

### Code Organization
- **Feature-based components**: Organize components by feature (todo/, finance/, auth/)
- **Shared UI components**: Use shadcn/ui components in `components/ui/`
- **Custom hooks**: Place reusable logic in `hooks/`
- **State management**: Use Zustand for client state, TanStack Query for server state
- **Type safety**: All components and utilities should have proper TypeScript types

### Authentication & Security
- **Clerk integration**: All protected routes require authentication
- **Middleware**: Route protection handled by Clerk middleware
- **Environment variables**: Never commit sensitive credentials

### Database & API
- **MongoDB**: Use Mongoose models in `models/` directory
- **API routes**: Place in `app/api/` following RESTful patterns
- **Service layer**: Abstract database operations in `services/`

### Styling & UI
- **Tailwind CSS**: Use utility classes for styling
- **shadcn/ui**: Prefer existing components over custom implementations
- **Responsive design**: Mobile-first approach with breakpoint considerations
- **Dark mode**: Support dark/light theme switching

### File Naming Conventions
- **Components**: PascalCase (e.g., `TodoForm.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useTodos.ts`)
- **Utilities**: camelCase (e.g., `formatCurrency.ts`)
- **Types**: camelCase (e.g., `todoTypes.ts`)
- **API routes**: kebab-case (e.g., `app/api/todos/route.ts`)

## Common Development Tasks

### Adding New Features
1. Create types in `types/` directory
2. Add components in appropriate feature folder
3. Create Zustand store for state management
4. Add API routes if needed
5. Update navigation and layout if required

### Database Changes
1. Update Mongoose models in `models/`
2. Modify service layer functions
3. Update API endpoints
4. Refresh type definitions

### UI Component Development
1. Check existing shadcn/ui components first
2. Follow Radix UI patterns for accessibility
3. Use Tailwind for styling
4. Ensure responsive design
5. Add dark mode support

## Testing & Quality
- **TypeScript**: Strict mode enabled - maintain type safety
- **ESLint**: Follow existing linting rules
- **Component reusability**: Design components for reuse across features
- **Performance**: Optimize with React.memo and useMemo where appropriate

## Deployment Considerations
- **Environment variables**: Required for Clerk and MongoDB
- **Build process**: Standard Next.js build with static optimization where possible
- **Database**: MongoDB connection must be properly configured