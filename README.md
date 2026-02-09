# Monorepo Architecture Template

> Generic monorepo architecture template with NestJS API, Next.js web app, and shared packages.
> Ready to use for any new project.

## 🏗️ Architecture Overview

```
├── apps/
│   ├── api/          # NestJS Backend API
│   └── web/          # Next.js Frontend
├── packages/
│   ├── ui/           # Shared UI Components
│   ├── eslint-config/# Shared ESLint Configuration
│   └── typescript-config/ # Shared TypeScript Configuration
├── package.json      # Root package.json (workspace scripts)
├── pnpm-workspace.yaml
└── turbo.json        # Turborepo configuration
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Monorepo** | pnpm workspaces + Turborepo |
| **API** | NestJS, Prisma, PostgreSQL |
| **Web** | Next.js 15 (App Router), React 19 |
| **Styling** | Tailwind CSS |
| **Auth** | JWT + Refresh Tokens |
| **Shared** | TypeScript, ESLint |

---

## 📁 Directory Structure

### `apps/api/` - NestJS Backend

```
api/
├── src/
│   ├── main.ts              # Application entry point
│   ├── app.module.ts        # Root module
│   ├── common/              # Shared utilities, guards, decorators
│   │   ├── decorators/
│   │   ├── guards/
│   │   ├── filters/
│   │   └── interceptors/
│   ├── db/                  # Database configuration
│   │   └── prisma.service.ts
│   └── modules/
│       └── auth/            # Authentication module
│           ├── auth.module.ts
│           ├── auth.controller.ts
│           ├── auth.service.ts
│           ├── dto/
│           ├── guards/
│           └── strategies/
├── prisma/
│   └── schema.prisma
└── test/
```

### `apps/web/` - Next.js Frontend

```
web/
├── app/
│   ├── (auth)/              # Auth pages (login, signup)
│   ├── (dashboard)/         # Protected dashboard pages
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                  # UI components
│   └── providers/           # Context providers
├── lib/
│   ├── api.ts               # API client
│   └── auth.ts              # Auth utilities
├── hooks/                   # Custom hooks
├── types/                   # TypeScript types
└── middleware.ts            # Auth middleware
```

### `packages/` - Shared Packages

| Package | Purpose |
|---------|--------|
| `ui` | Reusable UI components |
| `eslint-config` | Shared ESLint rules |
| `typescript-config` | Shared tsconfig |

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 9.0.0
- PostgreSQL

### Installation

```bash
# Clone the repository
git clone https://github.com/zylex-io/monorepo-architecture.git
cd monorepo-architecture

# Install dependencies
pnpm install

# Setup environment variables
cp apps/api/.env.example apps/api/.env

# Run database migrations
pnpm --filter api prisma migrate dev

# Start development servers
pnpm dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all apps |
| `pnpm lint` | Lint all apps |
| `pnpm test` | Run tests |

---

## 🔐 Auth Module

The included auth module provides:

- **JWT Authentication** with access & refresh tokens
- **User Registration** with email verification
- **Login/Logout** with secure cookie handling
- **Password Reset** flow
- **Guards** for protected routes

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/logout` | Logout user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password` | Reset password |

---

## 📦 Adding New Modules

### Backend Module

```bash
# Navigate to API app
cd apps/api

# Generate new module
npx nest g module modules/your-module
npx nest g controller modules/your-module
npx nest g service modules/your-module
```

### Frontend Page

```bash
# Create new page in app router
mkdir -p apps/web/app/(dashboard)/your-page
touch apps/web/app/(dashboard)/your-page/page.tsx
```

---

## 📄 License

MIT License - Feel free to use this template for your projects.

---

**Built with ❤️ by [Zylex](https://zylex.io)**
