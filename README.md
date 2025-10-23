# React Dev Sandbox

A fully-featured modern React development environment with all the latest tools and best practices.

## Tech Stack

- **React 19** - Latest React with concurrent features
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Vitest** - Fast unit testing framework
- **Testing Library** - React component testing utilities
- **ESLint** - Code linting with React best practices
- **Prettier** - Code formatting

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components for routing
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
└── test/           # Test setup and utilities
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open http://localhost:5173 to view the app in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## VS Code Setup

This project includes VS Code configuration for an optimal development experience:

### Recommended Extensions

The project includes a `.vscode/extensions.json` file with recommended extensions. Install them when prompted by VS Code:

- ESLint
- Prettier
- ES7+ React Snippets
- Auto Rename Tag
- Path Intellisense
- Import Cost
- GitLens
- Error Lens
- Console Ninja
- Thunder Client
- Tailwind CSS IntelliSense
- Color Highlight
- Pretty TS Errors
- Code Spell Checker

### Auto-formatting

The workspace is configured to:
- Format on save using Prettier
- Auto-fix ESLint issues on save
- Use consistent tab spacing (2 spaces)

## Features

- Hot Module Replacement (HMR) for instant updates
- Component-based architecture
- Client-side routing with React Router
- Tailwind CSS for rapid UI development
- Comprehensive test setup with Vitest
- Code quality enforcement with ESLint and Prettier
- Custom hooks for reusable logic
- Sample components and pages to get started

## Sample Pages

- `/` - Home page with interactive counter
- `/about` - About page showcasing the tech stack

## Next Steps

1. Explore the sample components in `src/components/`
2. Check out the routing setup in `src/App.jsx`
3. Run the tests with `npm run test`
4. Build something awesome!

## Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
- [Vitest Documentation](https://vitest.dev)
