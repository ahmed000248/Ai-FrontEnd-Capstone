# RentEase System Architecture

Version: 1.0

---

# Purpose

This document defines the software architecture of the RentEase project.

Its purpose is to ensure every contributor and AI assistant understands:

- how the application is organized
- how features should be implemented
- where new code belongs
- how data flows
- how components communicate
- which responsibilities belong to which layer

This document should rarely change.

Task-specific information belongs inside CURRENT_TASK.md.

---

# System Overview

RentEase is a modern rental property platform.

The system connects:

- Tenants
- Property Owners
- Administrators (Future)

through a scalable frontend architecture.

Current scope focuses on frontend engineering.

Backend services will be integrated in later milestones.

---

# High-Level Goals

The architecture should prioritize

✓ Scalability

✓ Maintainability

✓ Reusability

✓ Accessibility

✓ Testability

✓ Predictability

✓ Performance

✓ Separation of Concerns

---

# Technology Stack

Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router

Testing

- Vitest
- React Testing Library
- user-event

Linting

- ESLint

Deployment

- Vercel

Future Backend

- Firebase Authentication
- Firestore
- Firebase Storage

Future Integrations

- Maps
- Email
- Payments
- Notifications

---

# Architectural Style

RentEase follows a layered frontend architecture.

```
Browser

↓

React Application

↓

Pages

↓

Feature Components

↓

Reusable UI Components

↓

Hooks

↓

Services

↓

External APIs
```

Each layer has one responsibility.

Communication should only move downward.

---

# Design Principles

Every architectural decision should satisfy at least one of these goals.

Simple

Readable

Reusable

Predictable

Independent

Testable

Accessible

Avoid unnecessary abstraction.

Avoid tightly coupled modules.

---

# Separation of Concerns

Separate

UI

Business Logic

Data Access

Utilities

Types

Routing

Testing

No file should perform multiple unrelated responsibilities.

---

# Folder Structure

```
src/

├── assets/
│
├── components/
│   ├── auth/
│   ├── dashboard/
│   ├── property/
│   ├── common/
│   └── ui/
│
├── hooks/
│
├── lib/
│
├── pages/
│
├── routes/
│
├── services/
│
├── styles/
│
├── types/
│
├── App.tsx
│
├── main.tsx
│
└── index.css
```

---

# Folder Responsibilities

## assets

Contains

Images

Icons

Illustrations

Fonts

Animations

Static JSON

No business logic.

---

## components

Contains reusable interface components.

Split into

Feature Components

Reusable UI Components

Feature components may depend on reusable UI.

Reusable UI must remain independent.

---

## pages

Represents complete application screens.

Responsibilities

Compose layouts

Coordinate state

Trigger services

Coordinate navigation

A page should not contain reusable UI implementation.

---

## hooks

Contains reusable React hooks.

Examples

useAuth

usePagination

useSearch

useDebounce

Hooks should expose logic.

Hooks should never render JSX.

---

## services

Responsible for communication with external systems.

Examples

Authentication

Database

Storage

REST APIs

GraphQL

Services should

Return data

Throw typed errors

Remain UI independent

Services should never

Navigate

Render

Display notifications

---

## lib

Contains

Validators

Formatters

Date helpers

Constants

Utility functions

Pure functions belong here.

---

## types

Contains

Interfaces

Enums

Shared Types

Request Types

Response Types

Do not define duplicate interfaces.

---

## routes

Contains routing configuration.

Responsibilities

Application routes

Protected routes

Future route guards

Navigation structure

---

## styles

Contains

Global CSS

Tailwind extensions

Animation utilities

Theme variables

Most styling should remain inside Tailwind utilities.

---

# Layer Responsibilities

Layer 1

Application

App.tsx

Owns

Providers

Global Layout

Application Bootstrap

Nothing else.

---

Layer 2

Routes

Owns

Navigation

Route hierarchy

Lazy loading

Protected routes

---

Layer 3

Pages

Owns

Page composition

Data coordination

High-level state

Page layout

---

Layer 4

Feature Components

Owns

Feature-specific UI

Examples

Login Form

Property Card

Dashboard Sidebar

Search Filters

---

Layer 5

Reusable Components

Owns

Button

Input

Modal

Spinner

Card

Alert

Badge

Avatar

Tooltip

Should remain framework-independent whenever possible.

---

Layer 6

Hooks

Owns reusable behavior.

Examples

Authentication

Pagination

Search

Filtering

Theme

Window size

Hooks should not know visual presentation.

---

Layer 7

Services

Owns

API communication

Firebase

Storage

Authentication

Caching

Mock APIs

Services should remain stateless.

---

Layer 8

Utilities

Contains

Validation

Formatting

Parsing

Calculation

Transformation

Utilities should contain no React code.

---

# Dependency Direction

Allowed

```
Page

↓

Feature Component

↓

Reusable Component

↓

Utility
```

Allowed

```
Page

↓

Hook

↓

Service
```

Forbidden

```
Reusable Component

↓

Page
```

Forbidden

```
Utility

↓

React Component
```

Lower layers should never depend on higher layers.

---

# Communication Rules

Pages communicate with

Components

Hooks

Services

Feature Components communicate with

Reusable Components

Hooks

Utilities

Services communicate with

External APIs

Only.

---

# Data Ownership

Every piece of data has exactly one owner.

Avoid duplicate state.

Avoid unnecessary synchronization.

The closest component that needs the data should own it.

Lift state only when multiple components require it.

---

# Feature Isolation

Every feature should remain as independent as possible.

Example

```
auth/

components/

hooks/

services/

types/

utils/
```

A feature should be removable with minimal impact on unrelated features.

---

# Architecture Checklist

Before adding a new feature ask

✓ Which layer owns this responsibility?

✓ Does this belong in a page?

✓ Is this reusable?

✓ Should this become a hook?

✓ Should this become a service?

✓ Is this business logic or UI?

✓ Does it violate dependency direction?

If uncertain,

prefer the simplest architecture.

---

# Feature Architecture

RentEase is organized around **feature modules**.

Each feature should encapsulate its own:

- components
- hooks
- services
- types
- utilities
- tests

A feature should not depend on unrelated features.

Example

```
src/

features/

    auth/

        components/

        hooks/

        services/

        types/

        utils/

        tests/

    property/

    dashboard/

    search/
```

As the application grows, features become easier to maintain because their implementation is localized.

---

# Feature Lifecycle

Every feature should pass through these stages.

Research

↓

Planning

↓

Architecture

↓

Implementation

↓

Testing

↓

Verification

↓

Documentation

↓

Deployment

Never skip planning.

---

# Feature Responsibilities

Every feature should answer four questions.

1

What data does this feature own?

2

What UI does it render?

3

What external services does it need?

4

What state belongs here?

---

# Authentication Module

Current Scope

Frontend simulation only.

Future Scope

Firebase Authentication.

Responsibilities

- login
- logout
- registration
- password reset
- session management
- role management

The authentication feature should never directly control routing.

Instead it exposes authentication state.

Pages decide navigation.

---

# Property Module

Responsibilities

- property cards
- property details
- listing forms
- images
- amenities
- pricing
- filtering
- pagination

Property components should never communicate directly with Firebase.

They should communicate through services.

---

# Search Module

Responsibilities

- keyword search
- filters
- sorting
- pagination

Search state belongs inside the search feature.

Search should not be duplicated across unrelated pages.

---

# Dashboard Module

Dashboard owns

analytics

charts

statistics

owner actions

quick links

notifications

The dashboard should compose existing feature components.

It should not duplicate them.

---

# Settings Module

Responsible for

profile

preferences

password

notifications

appearance

account management

Keep each settings section independent.

---

# Messaging Module

Future

Responsibilities

conversation

message list

message thread

attachments

read status

Messages should use optimistic updates where appropriate.

---

# Notification Module

Future

Notifications should be centralized.

Notification types

Success

Warning

Error

Information

Never scatter notification logic throughout the application.

---

# Data Flow

Data should always move predictably.

```
User Action

↓

Page

↓

Hook

↓

Service

↓

API

↓

Service

↓

Hook

↓

Component

↓

User Interface
```

Never bypass layers.

---

# Unidirectional Flow

State should move downward.

Events move upward.

This keeps debugging simple.

---

# State Ownership

Every state must have exactly one owner.

Examples

Current page

↓

Page State

Login fields

↓

Login Form

Modal visibility

↓

Modal

Authenticated user

↓

Authentication Context

Avoid duplicated state.

---

# Local State

Use local state whenever possible.

Examples

- modal open
- dropdown
- accordion
- input values
- active tab

Local state is preferred.

---

# Shared State

Use shared state only when multiple features require the same data.

Examples

Current user

Theme

Language

Permissions

Authentication

---

# Server State

Server state should never be treated like local state.

Server state

may fail

may change

may become stale

Always handle

Loading

Error

Success

Empty

---

# API Layer

All communication with external systems belongs inside services.

Never call

fetch()

inside pages.

Never call

Firebase

inside reusable components.

---

# Service Responsibilities

Services should

fetch

create

update

delete

transform

cache (future)

Services should remain independent from React.

---

# Error Propagation

Errors should move upward.

API

↓

Service

↓

Hook

↓

Page

↓

UI

Do not swallow errors.

Provide meaningful messages.

---

# Validation Flow

Validation should occur in stages.

Input

↓

Validator

↓

Form

↓

Submission

↓

Service

↓

Backend (future)

Do not rely on frontend validation alone.

---

# Form Architecture

Every form should contain

Fields

Validation

Submission

Loading

Success

Failure

Reset

Each responsibility should remain isolated.

---

# Reusable Form Components

Reusable

Input

Textarea

Checkbox

Select

Radio

Switch

Password Input

Button

Avoid creating dozens of specialized inputs.

---

# Modal Architecture

Every modal should

Trap focus

Restore focus

Close with Escape

Support keyboard navigation

Prevent background interaction

Never duplicate modal logic.

---

# Table Architecture

Tables should support

Sorting

Pagination

Filtering

Loading

Empty state

Error state

Responsive overflow

Avoid huge table components.

Compose functionality.

---

# Pagination

Pagination logic belongs inside hooks.

Example

```
usePagination()
```

Pages should not implement pagination repeatedly.

---

# Filtering

Filtering should remain reusable.

Avoid duplicating filter logic.

Prefer reusable filter utilities.

---

# Sorting

Sorting utilities should remain pure.

Sorting should not mutate original arrays.

Always return new collections.

---

# Routing Architecture

Routes represent pages.

Never use routes as feature containers.

Protected routes belong inside routing configuration.

---

# Lazy Loading

Large pages should be lazy loaded.

Examples

Dashboard

Settings

Analytics

Avoid lazy loading tiny components.

---

# Code Splitting

Split by

Route

Large feature

Heavy dependency

Not by individual buttons.

---

# File Growth Rules

If a file exceeds roughly 300 lines

ask

Can responsibility be separated?

Do not split solely because of length.

Split because of ownership.

---

# Scalability Rules

Architecture decisions should support

10 pages

100 pages

1000 components

without redesign.

Do not optimize for today's size only.

---

# Future Architecture

Planned future additions

Firebase

Payments

Maps

Reviews

Favorites

Messaging

Push Notifications

Analytics

Dark Mode

Internationalization

Role Permissions

The architecture should already be capable of supporting these additions without major restructuring.

---

# Architecture Review Checklist

Before approving a feature

✓ Correct folder?

✓ Correct ownership?

✓ Correct data flow?

✓ Correct dependency direction?

✓ No duplicated logic?

✓ Service isolated?

✓ State minimized?

✓ Feature independent?

✓ Future scalable?

✓ Easy for another developer to understand?

If any answer is "No"

improve the architecture before implementation.

---

---

# Naming Conventions

Consistency is more important than personal preference.

## Components

Use PascalCase.

Examples

```
LoginForm.tsx
PropertyCard.tsx
OwnerDashboard.tsx
```

---

## Hooks

Always begin with "use".

Examples

```
useAuth.ts
usePagination.ts
useSearch.ts
```

---

## Services

Use camelCase with Service suffix.

Examples

```
authService.ts
propertyService.ts
storageService.ts
```

---

## Types

Use PascalCase.

Examples

```
Property
LoginRequest
AuthResponse
OwnerProfile
```

---

## Constants

Use UPPER_SNAKE_CASE.

Examples

```
MAX_IMAGE_UPLOAD
DEFAULT_PAGE_SIZE
API_TIMEOUT
```

---

# Directory Evolution Rules

As the project grows, do not continue adding files into existing folders indefinitely.

Instead, split by responsibility.

Bad

```
components/

    80 component files...
```

Good

```
components/

    auth/

    dashboard/

    property/

    search/

    ui/
```

Folders should remain understandable.

---

# File Growth Strategy

When a file becomes difficult to navigate:

Extract

↓

Reuse

↓

Simplify

Never split files only because of line count.

Split because responsibilities have changed.

---

# Component Growth Strategy

A component should evolve like this

Simple Component

↓

Reusable Component

↓

Feature Component

↓

Shared Design System Component

Do not jump directly to the final stage.

---

# Design System

Every reusable UI element should eventually belong to a small design system.

Examples

Button

Input

Textarea

Checkbox

Radio

Select

Card

Badge

Avatar

Modal

Alert

Spinner

Skeleton

Tooltip

Tabs

Dialog

Dropdown

These components should become the visual foundation of the application.

---

# Dependency Management

Every new dependency should answer:

Why is this needed?

Can React solve this?

Can TypeScript solve this?

Can CSS solve this?

Can an existing library already solve this?

Adding a dependency requires justification.

Avoid dependency duplication.

---

# Performance Architecture

Performance should improve through architecture rather than micro-optimizations.

Priorities

1. Good architecture

2. Efficient rendering

3. Optimized assets

4. Lazy loading

5. Code splitting

Only then consider memoization.

---

# Rendering Strategy

Render only what users need.

Examples

Virtualization

Pagination

Lazy images

Skeletons

Avoid rendering thousands of elements unnecessarily.

---

# Asset Strategy

Images

Compress

Lazy load

Responsive sizes

SVG icons where appropriate

Videos

Lazy load

Compress

Avoid autoplay unless essential

Fonts

Load only required weights.

---

# Security Architecture

Frontend responsibilities

Validate user input

Protect secrets

Sanitize displayed content

Prevent accidental exposure

Backend responsibilities (future)

Authentication

Authorization

Database validation

Rate limiting

Business rules

Never assume frontend validation is sufficient.

---

# Error Architecture

Errors should be categorized.

Validation

↓

Authentication

↓

Authorization

↓

Network

↓

Unexpected

Each category should have a consistent user experience.

---

# Logging Strategy

Development

Useful logging is acceptable.

Production

Avoid unnecessary console output.

Critical errors should eventually be reported to monitoring services.

---

# Testing Architecture

Every feature should include

Unit tests

Component tests

Accessibility verification

Manual testing

Eventually

Integration tests

End-to-end tests

Testing should grow with the project.

---

# Deployment Architecture

Development

↓

Testing

↓

Production Build

↓

Deployment

↓

Verification

↓

Monitoring

Never deploy without verification.

---

# Documentation Architecture

Documentation should remain separated.

README

Project overview

CLAUDE

AI operating instructions

ARCHITECTURE

System design

DECISIONS

Permanent technical decisions

CURRENT_TASK

Current implementation

Avoid duplicated documentation.

---

# AI Contribution Rules

Every AI assistant should

Read documentation

Understand architecture

Follow naming conventions

Respect folder ownership

Stay within scope

Verify implementation

Document changes

Never invent architecture.

---

# Architecture Decision Records

When major architecture changes occur

Document

Date

Decision

Reason

Alternatives

Consequences

Do not silently change architecture.

---

# Scalability Goals

The architecture should comfortably support

100+ pages

500+ reusable components

Thousands of properties

Multiple dashboards

Multiple user roles

Internationalization

Dark mode

Offline support

Mobile applications

without requiring a complete rewrite.

---

# Long-Term Roadmap

Phase 1

Frontend foundation

Phase 2

Authentication

Phase 3

Property management

Phase 4

Owner dashboard

Phase 5

Messaging

Phase 6

Payments

Phase 7

Maps

Phase 8

Reviews

Phase 9

Analytics

Phase 10

Enterprise features

Architecture decisions should support this roadmap.

---

# Architecture Principles

Before adding any feature ask

Does it belong here?

Can it be reused?

Does it violate separation of concerns?

Will another developer understand it?

Will it scale?

Can it be tested?

Is it accessible?

Is it maintainable?

If the answer to any question is "No"

improve the design before implementation.

---

# Architecture Definition of Success

The architecture is successful when

✓ Features can be added without restructuring existing code.

✓ Components remain reusable.

✓ Business logic is isolated.

✓ Data flows predictably.

✓ The application remains understandable as it grows.

✓ New developers or AI assistants can quickly understand the project.

✓ Features remain independently testable.

✓ Documentation stays synchronized with implementation.

The architecture should be stable enough that only incremental changes are needed as the project evolves—not wholesale rewrites.

---