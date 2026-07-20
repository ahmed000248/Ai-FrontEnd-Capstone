# RentEase — Frontend AI Capstone

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Latest-646CFF)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Planned-3178C6)](https://www.typescriptlang.org/)

A modern rental property platform built as the **capstone project** for the **FlyRank Frontend AI Engineering Internship**.

This project is being developed incrementally throughout the internship using an **AI-assisted software engineering workflow**. Instead of relying entirely on AI-generated code, every feature is planned, reviewed, tested, verified, and understood before becoming part of the project.

---

# Project Overview

RentEase is a responsive web application that connects **tenants** looking for rental properties with **property owners** who want to advertise and manage their listings.

The application focuses entirely on frontend engineering while demonstrating professional AI-assisted development practices including:

- Structured prompting
- Planning before coding
- Verification loops
- Testing
- Accessibility
- Code review
- Git workflow
- Conventional Commits

This repository serves as both the internship capstone and a professional frontend portfolio project.

---

# Current Status

🚧 **Currently in active development**

The project begins with authentication and gradually expands into a complete rental platform throughout the internship.

Current milestone:

- Repository initialized
- Development workflow established
- Login page implementation (Assignment 2)

---

# Internship Goal

The primary objective of this project is **not only to build a rental website**, but also to demonstrate the ability to work effectively with AI as a frontend engineer.

Each feature follows a structured workflow:

```text
Understand Requirements
        ↓
Explore Existing Project
        ↓
Create Implementation Plan
        ↓
Generate Code with AI
        ↓
Review Generated Code
        ↓
Test Functionality
        ↓
Fix Issues
        ↓
Commit Changes
```

---

# Planned Features

## Authentication

- [ ] Login page
- [ ] Register page
- [ ] Forgot password
- [ ] Tenant / Owner role selection
- [ ] Form validation
- [ ] Loading and error states

---

## Property Discovery

- [ ] Property listings
- [ ] Property details
- [ ] Search
- [ ] Advanced filters
- [ ] Sorting
- [ ] Favorites

---

## Tenant Features

- [ ] Save favorite properties
- [ ] Contact owner
- [ ] Inquiry form
- [ ] View submitted inquiries

---

## Owner Features

- [ ] Dashboard
- [ ] Add property
- [ ] Edit property
- [ ] Delete property
- [ ] Property statistics
- [ ] Manage inquiries

---

## UI & UX

- [ ] Fully responsive
- [ ] Accessible
- [ ] Keyboard navigation
- [ ] Smooth animations
- [ ] Modern UI
- [ ] Dark mode (optional)

---

## Quality

- [ ] TypeScript
- [ ] Unit tests
- [ ] Accessibility testing
- [ ] Performance optimization
- [ ] Production deployment

---

# Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Component-based frontend |
| **Vite** | Fast development environment |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Styling |
| **React Router** | Routing |
| **React Hook Form** *(planned)* | Form management |
| **Zod** *(planned)* | Validation |
| **Vitest** *(planned)* | Testing |
| **Git & GitHub** | Version control |
| **Cursor / Claude Code** | AI-assisted development |
| **Vercel** | Deployment |

---

# Development Workflow

This project follows an AI-first engineering workflow rather than AI code generation alone.

Every feature is developed using the following process:

1. Define requirements.
2. Inspect the existing project.
3. Create an implementation plan.
4. Generate code with AI.
5. Review every generated change.
6. Test the feature.
7. Verify accessibility.
8. Run linting.
9. Run type checking.
10. Commit using Conventional Commits.

AI is treated as a development assistant—not as an autonomous developer.

---

# Assignment 2

The first practical assignment compares two different AI workflows.

## Round One

A login page is generated using only a vague prompt.

Example:

```text
Create a login page for my rental website.
```

The output is accepted with minimal review.

Branch:

```text
vague-prompt
```

---

## Round Two

The same login page is implemented using a professional workflow.

The AI is instructed to:

- inspect the project
- create an implementation plan
- reuse components
- follow accessibility
- write tests
- verify the implementation

Branch:

```text
precise-prompt
```

The two implementations are compared inside:

```text
WORKFLOW.md
```

---

# Git Branches

| Branch | Description |
|----------|-------------|
| **main** | Stable project |
| **vague-prompt** | Login page generated using a vague prompt |
| **precise-prompt** | Login page generated using a detailed engineering workflow |

---

# Project Roadmap

## Phase 1

- [x] Repository setup
- [x] README
- [x] License
- [x] CLAUDE.md
- [ ] React initialization
- [ ] Tailwind setup

---

## Phase 2

- [ ] Login page
- [ ] Register page
- [ ] Validation
- [ ] Tests

---

## Phase 3

- [ ] Property cards
- [ ] Search
- [ ] Filters
- [ ] Property details

---

## Phase 4

- [ ] Favorites
- [ ] Inquiry forms
- [ ] Owner dashboard

---

## Phase 5

- [ ] Accessibility improvements
- [ ] Performance optimization
- [ ] Testing
- [ ] Deployment

---

# Folder Structure

```text
RentEase/

├── public/

├── src/
│
├── assets/
│
├── components/
│   ├── auth/
│   ├── layout/
│   ├── property/
│   ├── dashboard/
│   └── ui/
│
├── hooks/
│
├── lib/
│
├── pages/
│   ├── Login/
│   ├── Register/
│   ├── Home/
│   ├── Property/
│   └── Dashboard/
│
├── routes/
│
├── services/
│
├── styles/
│
├── tests/
│
├── types/
│
├── App.tsx
├── main.tsx
│
├── CLAUDE.md
├── WORKFLOW.md
├── README.md
├── package.json
└── vite.config.ts
```

---

# Getting Started

## Clone Repository

```bash
git clone https://github.com/ahmed000248/Ai-FrontEnd-Capstone.git
cd Ai-FrontEnd-Capstone
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Development Server

```bash
npm run dev
```

Visit:

```text
http://localhost:5173
```

---

## Production Build

```bash
npm run build
```

---

## Preview Build

```bash
npm run preview
```

---

# Available Commands

| Command | Description |
|-----------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Type checking |
| `npm test` | Run tests |

---

# AI Development Principles

This project follows these principles:

- Understand generated code before committing.
- Never merge unreviewed AI output.
- Prefer reusable components.
- Accessibility is mandatory.
- Every form must include validation.
- Every feature must be tested.
- Keep components small and reusable.
- Follow Conventional Commits.
- Verify before pushing.

Additional project rules are maintained inside:

```text
CLAUDE.md
```

---

# Documentation

Project documentation includes:

| File | Purpose |
|------|----------|
| README.md | Project overview |
| CLAUDE.md | AI project rules |
| WORKFLOW.md | AI workflow comparison |
| LICENSE | MIT License |

---

# Future Enhancements

- Firebase Authentication
- Cloud Firestore
- Property image uploads
- Maps integration
- AI property recommendations
- Chat between tenants and owners
- Booking appointments
- Owner analytics
- Notifications
- Progressive Web App (PWA)

---

# License

Distributed under the **MIT License**.

See [LICENSE](LICENSE) for more information.

---

# Author

## Ahmed Raza

Frontend AI Engineering Intern @ FlyRank

**GitHub**

https://github.com/ahmed000248

**Repository**

https://github.com/ahmed000248/Ai-FrontEnd-Capstone

---

## Acknowledgements

This project is developed as part of the **FlyRank Frontend AI Engineering Internship**, demonstrating modern frontend engineering practices, AI-assisted software development, accessibility, testing, and production-ready workflows.