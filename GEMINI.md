# Project Overview

This is a modern, scalable React application built with Vite, TypeScript, and Tailwind CSS. It uses Zustand for state management, TanStack Query for data fetching, and React Router for routing. The UI is built with shadcn/ui components and the application is a Progressive Web App (PWA).

# Building and Running

### Prerequisites

- Node.js 18+
- Yarn package manager

### Getting Started

1.  **Install dependencies**:
    ```bash
    yarn install
    ```

2.  **Set up environment variables**:
    ```bash
    cp .env.example .env.local
    ```
    Edit `.env.local` with your configuration:
    ```env
    VITE_API_BASE_URL=http://localhost:3000/api
    VITE_APP_NAME=React App
    VITE_APP_VERSION=1.0.0
    VITE_ENABLE_DEVTOOLS=true
    ```

3.  **Start development server**:
    ```bash
    yarn dev
    ```

4.  **Open your browser** and navigate to `http://localhost:5173`

### Available Scripts

-   `yarn dev` - Start development server
-   `yarn build` - Build for production
-   `yarn preview` - Preview production build
-   `yarn lint` - Run ESLint
-   `yarn lint:fix` - Fix ESLint issues
-   `yarn type-check` - Run TypeScript type checking
-   `yarn format` - Format code with Prettier
-   `yarn format:check` - Check code formatting

# Development Conventions

-   **Styling**: Tailwind CSS v4 for utility-first styling.
-   **State Management**: Zustand for global state and TanStack Query for server state.
-   **Components**: Reusable UI components are located in `src/components`.
-   **Pages**: Page components are located in `src/pages`.
-   **Features**: Feature-based modules are located in `src/features`.
-   **Hooks**: Custom React hooks are located in `src/hooks`.
-   **Services**: API and external services are located in `src/services`.
-   **Stores**: Zustand stores are located in `src/stores`.
-   **Types**: TypeScript type definitions are located in `src/types`.
-   **Utils**: Utility functions are located in `src/utils`.
-   **Linting**: ESLint is used for linting.
-   **Formatting**: Prettier is used for code formatting.
-   **PWA**: The application is a Progressive Web App (PWA).
-   **Contributing**: Fork the repository, create a feature branch, make your changes, run tests and linting, and submit a pull request.