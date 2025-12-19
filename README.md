# KoGidi Learning Platform - Frontend

Modern, performant React application for the KoGidi learning management system.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── dashboards/     # Dashboard components
│   ├── shared/         # Reusable components
│   ├── auth/           # Authentication components
│   └── ui/             # UI primitives (shadcn)
├── hooks/              # Custom React hooks
├── services/           # API services
├── contexts/           # React contexts
├── pages/              # Route pages
├── lib/                # Utilities & helpers
│   ├── validation.ts   # Zod schemas
│   ├── helpers.ts      # Utility functions
│   ├── constants.ts    # App constants
│   └── utils.ts        # UI utilities
└── App.tsx             # Main app component
```

## 🎯 Key Features

- ✅ **Code Splitting** - Lazy-loaded routes for optimal performance
- ✅ **TypeScript** - Full type safety with strict mode
- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Loading States** - Professional skeleton components
- ✅ **Input Validation** - Zod schemas for all forms
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Dark Mode Ready** - Theme support built-in

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** React Context + TanStack Query
- **Routing:** React Router v6
- **Forms:** React Hook Form + Zod
- **HTTP Client:** Axios
- **i18n:** react-i18next

## 📦 Key Libraries

```json
{
  "@tanstack/react-query": "State management & caching",
  "axios": "HTTP client",
  "zod": "Runtime validation",
  "react-router-dom": "Routing",
  "lucide-react": "Icons",
  "tailwindcss": "Styling"
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=KoGidi
VITE_APP_VERSION=1.0.0
```

### TypeScript Configuration

Located in `tsconfig.json` and `tsconfig.app.json`:
- Strict mode enabled
- Path aliases configured (`@/*`)
- ES2020 target

## 📝 Code Conventions

### File Naming
- Components: PascalCase (`StudentDashboard.tsx`)
- Hooks: camelCase with 'use' prefix (`useAuth.tsx`)
- Utils: camelCase (`helpers.ts`)
- Constants: UPPER_CASE in constants.ts

### Import Order
1. React & external libraries
2. UI components
3. Custom hooks
4. Services & utilities
5. Types
6. Styles

### Component Structure
```typescript
// 1. Imports
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// 2. Types/Interfaces
interface Props {
  title: string;
}

// 3. Component
export const MyComponent = ({ title }: Props) => {
  // 4. Hooks
  const [count, setCount] = useState(0);
  
  // 5. Handlers
  const handleClick = () => setCount(count + 1);
  
  // 6. Render
  return <div>{title}: {count}</div>;
};
```

## 🎨 Styling

Using Tailwind CSS with custom configuration:

```typescript
// Use utility classes
<div className="flex items-center gap-4 p-4">

// Use cn() helper for conditional classes
import { cn } from '@/lib/utils';
<div className={cn('base-class', isActive && 'active-class')}>
```

## 🧪 Testing (Coming Soon)

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory.

### Deploy to Vercel

```bash
vercel deploy
```

### Deploy to Netlify

```bash
netlify deploy --prod
```

## 📊 Performance

- **Initial Bundle:** ~600KB (gzipped)
- **Code Splitting:** Enabled for all routes
- **Tree Shaking:** Automatic with Vite
- **Image Optimization:** Lazy loading implemented

## 🔐 Security

- ✅ Input validation on all forms
- ✅ XSS protection
- ✅ CSRF tokens
- ✅ Secure cookie handling
- ✅ Environment variables for secrets

## 📚 Helpful Resources

- [Project Documentation](/docs)
- [API Documentation](http://localhost:8000/api/docs)
- [Component Library](http://localhost:6006) (Storybook)
- [Figma Designs](https://figma.com/...)

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Add tests
4. Submit PR

## 📄 License

Proprietary - KoGidi Platform

---

**Built with ❤️ by the KoGidi Team**
