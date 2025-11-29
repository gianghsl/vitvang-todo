# Development Instructions

## Getting Started

1. Install dependencies:
   ```bash
   yarn install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Add Clerk authentication keys
   - Add MongoDB connection URI

3. Run development server:
   ```bash
   yarn dev
   ```

## Code Style & Patterns

### General Rules
- Use TypeScript for all new code
- Follow existing naming conventions
- Maintain the established folder structure
- Write clear, self-documenting code

### Component Development
- Use functional components with hooks
- Implement proper prop interfaces
- Use shadcn/ui components when available
- Follow accessibility best practices
- Include proper error boundaries where needed

### State Management
- **Zustand**: For client-side state (UI state, form state, etc.)
- **TanStack Query**: For server state (API calls, caching, etc.)
- **React Context**: Only when truly needed for component tree state

### API Development
- Follow RESTful conventions
- Use proper HTTP methods and status codes
- Implement error handling
- Validate input data with Zod schemas
- Return consistent JSON responses

### Database Operations
- Use Mongoose models for data structure
- Implement proper indexing for performance
- Handle database errors gracefully
- Use transactions for multi-document operations

## Feature Development Workflow

### 1. Planning Phase
- Define requirements and user stories
- Plan component structure
- Identify necessary API endpoints
- Consider state management needs

### 2. Implementation Phase
- Create TypeScript types first
- Implement backend (models, services, API)
- Build UI components
- Integrate with state management
- Add error handling and loading states

### 3. Testing Phase
- Test component functionality
- Verify API endpoints
- Check responsive design
- Validate form submissions
- Test error scenarios

### 4. Integration Phase
- Update navigation if needed
- Add to main layout if required
- Update user permissions if needed
- Add documentation comments

## Common Pitfalls to Avoid

### Performance
- Avoid unnecessary re-renders
- Use React.memo and useMemo appropriately
- Implement proper loading states
- Optimize database queries

### Security
- Never expose environment variables
- Validate all user inputs
- Implement proper authentication checks
- Sanitize database queries

### Accessibility
- Use semantic HTML elements
- Implement keyboard navigation
- Add ARIA labels where needed
- Ensure color contrast compliance
- Test with screen readers

## Code Review Checklist

### Components
- [ ] Proper TypeScript interfaces
- [ ] Responsive design implementation
- [ ] Error handling
- [ ] Loading states
- [ ] Accessibility compliance
- [ ] Dark mode support

### API Routes
- [ ] Input validation
- [ ] Error handling
- [ ] Proper HTTP status codes
- [ ] Consistent response format
- [ ] Rate limiting if needed

### Database
- [ ] Proper model definitions
- [ ] Indexes for performance
- [ ] Error handling
- [ ] Transaction usage where appropriate
- [ ] Data validation

## Debugging Guidelines

### Frontend Issues
- Use React Developer Tools
- Check browser console for errors
- Verify network requests in DevTools
- Test component isolation

### Backend Issues
- Check server logs
- Verify database connections
- Test API endpoints directly
- Check environment variables

### Common Issues
- **CORS**: Verify Next.js API configuration
- **Authentication**: Check Clerk setup and middleware
- **Database**: Verify connection string and permissions
- **Environment**: Ensure all required variables are set