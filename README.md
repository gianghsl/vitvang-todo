# React App - Modern Web Application

This is a modern, scalable React application built with Next.js, TypeScript, and Tailwind CSS. It uses Zustand for state management, TanStack Query for data fetching, and Shadcn UI for components.

## 🚀 Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Authentication**: Clerk
- **Database**: MongoDB (via Mongoose)
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router pages and layouts
│   ├── (auth)/          # Authentication routes
│   ├── (protected)/     # Protected routes
│   ├── api/             # API routes
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   └── ...              # Feature components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and libraries
│   ├── db.ts            # Database connection
│   └── utils.ts         # Common utilities
├── models/              # Mongoose models
├── services/            # Service layer
├── stores/              # Zustand stores
└── types/               # TypeScript type definitions
```

## 🛠️ Development

### Prerequisites

- Node.js 18+
- Yarn package manager

### Getting Started

1. **Install dependencies**:
   ```bash
   yarn install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration (Clerk keys, MongoDB URI, etc.).

3. **Start development server**:
   ```bash
   yarn dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn lint` - Run ESLint

## 🏗️ Architecture

### State Management

- **Zustand** for global state (UI state, user preferences)
- **TanStack Query** for server state and caching

### Authentication

- **Clerk** for authentication and user management
- Protected routes using Next.js Middleware and Layouts

### Data Fetching

- Server Actions (optional) and API Routes
- TanStack Query for client-side fetching and synchronization

### Styling

- Tailwind CSS v4 for utility-first styling
- CSS variables for theming
- shadcn/ui for consistent design system
- Dark mode support (via `next-themes`)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.
