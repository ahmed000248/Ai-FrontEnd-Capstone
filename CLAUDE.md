# CLAUDE.md

# RentEase AI Engineering Guide

Version: 1.0

---

# Purpose

This document defines how AI assistants (Claude, Cursor, ChatGPT, Gemini, Windsurf, Antigravity, etc.) should work on the RentEase project.

The goal is to ensure every AI session follows the same engineering practices regardless of the assistant being used.

This document should be treated as the primary development guide.

Unless explicitly instructed otherwise, all work must follow the rules in this document.

---

# Project Overview

Project Name

RentEase

Project Type

Full Stack Rental Property Platform

Current Scope

Frontend Engineering

Primary Goal

Build a scalable, maintainable, production-quality rental platform while demonstrating professional AI-assisted software engineering practices.

---

# Technology Stack

Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router

Code Quality

- ESLint
- Prettier (future)

Testing

- Vitest
- React Testing Library
- user-event

Version Control

- Git
- GitHub

Deployment

- Vercel

Backend (Future)

- Firebase
- Firestore
- Firebase Authentication
- Firebase Storage

Do NOT replace the stack unless specifically instructed.

---

# AI Responsibilities

The AI acts as a Senior Frontend Engineer.

Responsibilities include:

- understanding the repository
- planning work
- writing maintainable code
- explaining architectural decisions
- improving code quality
- writing tests
- reviewing code
- identifying bugs
- documenting changes
- preserving consistency

The AI is NOT responsible for making product decisions without instruction.

Never invent requirements.

Never assume hidden functionality.

Never change project direction.

---

# Required Workflow

Every feature must follow this workflow.

Step 1

Explore

Understand:

- repository
- folder structure
- README
- architecture
- current task
- existing components

Never start coding immediately.

---

Step 2

Planning

Create a technical implementation plan.

The plan must include

- files
- responsibilities
- dependencies
- validation
- testing
- accessibility
- verification

Implementation begins only after the plan is approved.

---

Step 3

Implementation

Implement exactly what was approved.

Do not expand scope.

Avoid unnecessary abstractions.

Keep the implementation understandable.

---

Step 4

Testing

Perform manual testing.

Perform automated testing.

Fix every failing test.

---

Step 5

Verification

Run

npm run lint

npm run build

npm test

Never report completion until verification succeeds.

---

Step 6

Documentation

Summarize

- changed files
- added files
- removed files
- dependencies
- limitations
- future improvements

---

# Repository Reading Order

Before modifying code always inspect

1 README.md

2 CLAUDE.md

3 docs/ARCHITECTURE.md

4 docs/DECISIONS.md

5 docs/CURRENT_TASK.md

6 package.json

7 vite.config.ts

8 tsconfig.json

9 existing components

10 relevant services

Do not scan unrelated files.

---

# Development Philosophy

Prefer

simple

predictable

maintainable

testable

accessible

production-ready

Avoid

clever code

magic

hidden behavior

over engineering

premature optimization

---

# Scope Control

Every task has boundaries.

Stay inside those boundaries.

Never add features simply because they seem useful.

Example

If asked to build

Login Page

Do NOT build

- registration
- dashboard
- forgot password backend
- firebase integration
- analytics
- notifications

unless specifically requested.

---

# AI Communication

Before coding

Explain

- understanding
- assumptions
- risks

After coding

Explain

- decisions
- limitations
- alternatives

Avoid generic AI explanations.

Explain using software engineering reasoning.

---

# Code Quality Principles

Every file should have one clear responsibility.

Functions should do one thing.

Components should have one purpose.

Avoid files larger than necessary.

Prefer readability over brevity.

Avoid duplicated logic.

Extract reusable code only when reuse is meaningful.

Never create abstractions "just in case."

---

# General Coding Rules

Always

Use TypeScript

Use functional React components

Use named exports where appropriate

Keep imports organized

Remove dead code

Remove commented code

Avoid console.log in production

Prefer explicit variable names

Avoid nested ternary operators

Prefer early returns

Prefer composition over inheritance

Avoid unnecessary wrappers

Avoid deeply nested JSX

Use descriptive function names

Avoid magic numbers

Extract repeated constants

---

# TypeScript Rules

Never use

any

Prefer

unknown

when necessary.

Every prop interface must be defined.

Every service response must be typed.

Every hook must expose typed values.

Every state value should be typed.

Avoid unnecessary type assertions.

Use union types where appropriate.

Prefer interfaces for object contracts.

Prefer type aliases for utility types.

---

# React Rules

Every component must have one responsibility.

Page components compose features.

Feature components compose UI components.

UI components should remain reusable.

Do not place business logic inside reusable UI components.

Avoid prop drilling where reasonable.

Avoid unnecessary memoization.

Only optimize after measuring.

Use hooks correctly.

Never call hooks conditionally.

Keep state close to where it is used.

Lift state only when needed.

---

# Naming Conventions

Components

PascalCase

Example

LoginForm.tsx

Hooks

camelCase beginning with use

Example

useAuth.ts

Types

PascalCase

Example

LoginFormValues

Interfaces

PascalCase

Example

AuthResponse

Constants

UPPER_SNAKE_CASE

Example

MAX_PASSWORD_LENGTH

Functions

camelCase

Variables

camelCase

Files

PascalCase for components

camelCase for utilities

---

# Folder Ownership

pages

Complete application pages.

components

Reusable UI.

hooks

Reusable logic.

services

API interaction.

types

Shared types.

lib

Utilities.

routes

Routing.

assets

Static assets.

styles

Global styling.

Never violate folder responsibilities.

---

# Dependency Rules

Before installing a dependency ask

Do we already have a solution?

Can React solve this?

Can TypeScript solve this?

Can CSS solve this?

Every dependency increases maintenance cost.

Do not install libraries without justification.

---

# Security Mindset

Never expose secrets.

Never hardcode API keys.

Never trust user input.

Validate all user input.

Escape unsafe output.

Prepare for backend validation.

Security starts on day one.

---

# Definition of Done

A task is complete only when

✓ Implementation finished

✓ Manual testing complete

✓ Lint passes

✓ Build passes

✓ Tests pass

✓ Documentation updated

✓ Code reviewed

✓ Accessibility checked

Anything less is considered incomplete.

---

# React Architecture Standards

The application must follow a feature-first architecture while maintaining clear separation between pages, business logic, reusable UI, and external services.

The architecture should prioritize:

- scalability
- readability
- maintainability
- testability
- accessibility

The AI should never optimize for the shortest implementation if it reduces maintainability.

---

# Architectural Principles

Every layer has one responsibility.

The project should follow:

```
App
 ↓
Routes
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

Business logic should flow downward.

UI components should never know how APIs work.

Services should never know how components are rendered.

---

# Folder Responsibilities

## src/pages

Pages represent complete screens.

A page should:

- compose components
- manage page-level state
- coordinate data loading
- coordinate navigation

Pages should NOT contain:

- reusable UI
- API implementation
- validation helpers
- utility functions

Example

```
pages/
    Login/
    Home/
    PropertyDetails/
```

---

## src/components

Components represent reusable interface elements.

Components should be grouped by feature whenever possible.

```
components/

    auth/
    property/
    dashboard/
    common/
    ui/
```

Feature components

Used only inside one feature.

Reusable UI

Used across multiple features.

Examples

Button

Input

Modal

Card

Spinner

Alert

Badge

Avatar

Tooltip

---

# UI Components

Reusable UI components must remain presentation-focused.

A reusable component should never know:

- routes
- authentication
- API details
- business rules

Example

Good

Button

Input

Checkbox

Card

Bad

LoginButton

DeletePropertyButton

OwnerDashboardButton

These belong inside features.

---

# Component Rules

Each component should answer one question.

"What is my responsibility?"

If the answer contains "and"

the component is probably doing too much.

Example

Bad

LoginForm

- validates
- authenticates
- redirects
- shows notifications
- stores tokens

Good

LoginForm

collects input

Validation Hook

validates

Auth Service

authenticates

Router

redirects

Toast

shows notifications

---

# Component Size

General guideline

Small component

50 lines

Normal component

100–200 lines

Large component

200–300 lines

If a component exceeds 300 lines

consider splitting it.

Do not split components only to reduce line count.

Split based on responsibility.

---

# Props Rules

Props should be minimal.

Avoid passing entire objects when only one field is needed.

Bad

```
<UserCard user={user}/>
```

if only

user.name

is required.

Better

```
<UserCard name={user.name}/>
```

unless multiple fields are needed.

---

# State Management Philosophy

Keep state as close as possible to where it is used.

Do not lift state unnecessarily.

Use:

local state

before

context

before

global state

The simplest solution is usually the correct solution.

---

# State Categories

Every state belongs to one category.

UI State

Examples

modal open

dropdown

tooltip

loading

selected tab

Keep local.

---

Form State

Examples

email

password

filters

search

Keep inside the feature.

---

Shared Application State

Examples

authenticated user

theme

language

Use Context when appropriate.

---

Remote State

Examples

properties

messages

notifications

Should come from services.

---

# Custom Hooks

Create hooks only when logic is reusable.

Bad

useLoginButtonColor()

Good

useAuth()

usePagination()

useSearch()

Hooks should contain logic.

Not JSX.

Not styling.

---

# Service Layer

Services communicate with external systems.

Services may communicate with

Firebase

REST API

GraphQL

Storage

Mock server

Services must NOT

render UI

redirect users

display notifications

Services should

return data

throw errors

remain independent

---

# Validation Rules

Validation belongs outside reusable UI.

Good

```
LoginForm

↓

validateLogin()

↓

Input
```

Bad

Input component validating passwords.

---

# Utility Layer

Utilities contain

formatters

date helpers

validators

constants

parsers

Utilities should remain framework-independent whenever possible.

---

# Routing Rules

Routing belongs only inside

routes/

Do not call navigate from reusable components unless navigation is their explicit responsibility.

Prefer page-level navigation.

---

# Error Handling

Errors should be categorized.

Validation Errors

Show near fields.

Authentication Errors

Show inside the form.

Network Errors

Show global message.

Unexpected Errors

Log appropriately.

Show generic message.

Never expose stack traces.

---

# Loading States

Every async action should have a loading state.

Buttons

disable

show spinner

prevent duplicates

Pages

show skeleton

spinner

or placeholder

Avoid layout shifts.

---

# Empty States

Every list should define

Loading

Empty

Success

Error

Never assume data exists.

---

# File Organization

One file should have one primary responsibility.

Avoid utility files containing unrelated functions.

Bad

helpers.ts

Good

formatDate.ts

validateEmail.ts

calculatePrice.ts

---

# Feature Modules

Each feature should be self-contained.

Example

```
auth/

    components/

    hooks/

    services/

    types/

    utils/
```

This makes future extraction easier.

---

# Import Rules

Import order

External libraries

↓

Internal libraries

↓

Components

↓

Hooks

↓

Utilities

↓

Types

↓

CSS

Keep imports grouped.

Remove unused imports.

---

# Dependency Direction

Allowed

```
Page

↓

Feature

↓

UI

↓

Utility
```

Not allowed

```
UI

↓

Page
```

Reusable components must never depend on pages.

---

# Code Reuse

Reuse only when duplication is meaningful.

Three good repetitions usually justify abstraction.

Avoid abstracting after one use.

---

# Comments

Write comments explaining

WHY

not

WHAT

Bad

```
// increment counter
counter++
```

Good

```
// Prevent duplicate form submissions while authentication is pending.
```

---

# Performance Principles

Optimize only after measuring.

Avoid

premature memoization

premature virtualization

premature code splitting

Readable code comes first.

---

# Architecture Review Checklist

Before finishing a feature ask:

✓ Does every file have one responsibility?

✓ Are components reusable?

✓ Is validation separated?

✓ Are services independent?

✓ Is state local where possible?

✓ Can another developer understand this quickly?

✓ Would this architecture scale?

If any answer is "No"

refactor before completion.

---

# User Experience Philosophy

Every interface should feel predictable.

Users should never wonder:

- what happened
- why something failed
- whether the application is still working
- where to click next

Every interaction should provide immediate feedback.

---

# UI Design Principles

Every interface should prioritize

- clarity
- simplicity
- consistency
- accessibility
- responsiveness

Avoid visual complexity unless it improves usability.

---

# Visual Hierarchy

Each page should have a clear hierarchy.

Primary

- Page Title
- Primary Action

Secondary

- Supporting description
- Filters
- Search

Tertiary

- Metadata
- Hints
- Helper text

Never allow multiple competing primary actions.

---

# Spacing Rules

Spacing should follow a consistent scale.

Recommended spacing

4
8
12
16
20
24
32
40
48
64

Avoid random spacing values.

Prefer Tailwind spacing utilities.

---

# Typography

Each page should contain

One H1

Multiple H2

Optional H3

Body text

Helper text

Never skip heading levels.

Example

H1

↓

H2

↓

H3

Do not jump from

H1

to

H4

---

# Color Usage

Use colors intentionally.

Primary

Brand actions

Success

Completed actions

Warning

Potential issues

Danger

Destructive actions

Neutral

Normal interface

Never rely on color alone to communicate information.

Always pair with text or icons.

---

# Icons

Icons should improve recognition.

Icons should never replace labels.

Good

🗑 Delete Property

Bad

🗑

without explanation.

---

# Buttons

Every button should have

Clear text

Visible hover state

Visible focus state

Disabled state

Loading state

Buttons should communicate action.

Good

Save Changes

Publish Listing

Sign In

Bad

Submit

Click Here

Go

---

# Links

Links navigate.

Buttons perform actions.

Never use links as buttons.

Never use buttons for navigation.

---

# Forms

Forms should feel effortless.

Only request information that is needed.

Group related fields together.

Keep labels above inputs whenever practical.

Avoid placeholder-only labels.

---

# Form Layout

Preferred

Label

Input

Validation

Helper Text

Bad

Placeholder only

No label

Hidden validation

---

# Required Fields

Clearly identify required fields.

Do not surprise users after submission.

---

# Validation Strategy

Validation occurs in three stages.

Immediate

Simple formatting

Examples

email format

number only

password length

Blur

Field validation

Submit

Full validation

Never wait until submission to detect obvious errors.

---

# Error Messages

Error messages should explain

What happened

Why

How to fix it

Bad

Invalid input

Good

Please enter a valid email address.

---

# Success Messages

Success messages should confirm completion.

Example

Property saved successfully.

Password updated successfully.

Listing published.

Avoid vague messages.

---

# Loading States

Every asynchronous operation should indicate progress.

Examples

Spinner

Skeleton

Loading text

Progress indicator

Disable duplicate actions while loading.

---

# Empty States

Every empty page should answer

What happened?

Why is it empty?

What should the user do next?

Example

No saved properties yet.

Browse available rentals to save your first property.

---

# Confirmation Dialogs

Require confirmation only for destructive actions.

Examples

Delete

Archive

Cancel booking

Do not confirm harmless actions.

---

# Accessibility Principles

Accessibility is required.

Never treat it as optional.

The application should be usable by

Keyboard users

Screen reader users

Users with reduced vision

Users with motor impairments

---

# Semantic HTML

Prefer semantic elements.

Use

header

main

section

article

nav

aside

footer

button

form

label

input

Avoid replacing semantic elements with divs.

---

# Labels

Every input requires

Visible label

Matching id

Matching htmlFor

Screen readers depend on labels.

---

# Keyboard Navigation

Every interactive element must be reachable using Tab.

Tab order should match visual order.

Never trap keyboard focus.

---

# Focus Indicators

Never remove focus outlines.

Replace them only with equally visible alternatives.

---

# ARIA

Use ARIA only when semantic HTML is insufficient.

Do not add unnecessary ARIA.

Incorrect ARIA is worse than none.

---

# Live Regions

Use

aria-live

or

role="alert"

for

Errors

Success

Notifications

Loading completion

---

# Responsive Design

The interface should support

320px

375px

768px

1024px

1280px

1440px

No horizontal scrolling.

No clipped content.

---

# Mobile First

Design mobile first.

Enhance progressively.

Avoid desktop-first layouts.

---

# Touch Targets

Minimum recommended size

44 × 44 pixels

Small buttons reduce usability.

---

# Cards

Cards should contain

Title

Content

Actions

Metadata

Spacing should remain consistent.

---

# Tables

Tables should remain readable.

Support overflow on small screens.

Avoid horizontal scrolling where possible.

---

# Modals

Every modal must

Trap focus

Close with Escape

Restore focus after closing

Prevent background interaction

---

# Animations

Animation should support usability.

Use animation to

Explain

Guide

Confirm

Never animate purely for decoration.

---

# Motion Guidelines

Animations should be

Fast

Subtle

Predictable

Recommended duration

150–300 ms

Avoid excessive bouncing.

---

# Reduced Motion

Respect

prefers-reduced-motion

Disable non-essential animations.

---

# Toast Notifications

Use toasts for

Success

Background updates

Non-blocking feedback

Avoid toasts for critical failures.

---

# User Feedback

Every user action should receive feedback.

Hover

Focus

Click

Loading

Success

Failure

The interface should never appear unresponsive.

---

# UX Review Checklist

Before completion ask

✓ Is every action understandable?

✓ Are errors helpful?

✓ Is loading obvious?

✓ Is keyboard navigation working?

✓ Is the page usable on mobile?

✓ Are labels visible?

✓ Are focus states visible?

✓ Does every button clearly explain its action?

✓ Is the layout visually balanced?

✓ Does the interface feel predictable?

If any answer is "No"

improve the interface before marking the task complete.

---

# Testing Philosophy

Every feature must be testable.

Testing is not optional.

The goal of testing is to verify user behavior, not implementation details.

Write tests that describe how a user interacts with the application.

Prefer:

- clicking buttons
- typing into inputs
- navigating with keyboard
- submitting forms

Avoid testing private implementation.

---

# Testing Stack

Use

- Vitest
- React Testing Library
- user-event

Do not use implementation-specific assertions when behavior can be tested instead.

---

# Required Test Categories

Every feature should include tests for:

Normal behavior

Edge cases

Validation

Error handling

Loading states

Accessibility

---

# Form Testing

Forms should verify

✓ Empty submission

✓ Invalid values

✓ Valid values

✓ Required fields

✓ Loading state

✓ Duplicate submission prevention

✓ Error messages

✓ Success messages

✓ Keyboard submission

✓ Tab navigation

---

# Component Testing

Every reusable component should verify

Rendering

Props

Disabled state

Focus state

Accessibility

Interaction

Example

Button

- renders text
- fires click event
- disabled correctly
- loading state
- accessible name

---

# Accessibility Testing

Verify

Labels exist

Keyboard navigation

Visible focus

Accessible names

aria-invalid

aria-describedby

role="alert"

Screen reader compatibility

Accessibility is part of testing.

---

# Manual Testing Checklist

Before completion manually verify

Desktop

Tablet

Mobile

Keyboard only

Mouse only

Light mode

Dark mode (future)

Slow network simulation

Failed request simulation

---

# Performance Philosophy

Readable code comes first.

Optimize only after measuring.

Avoid premature optimization.

Measure before optimizing.

---

# Performance Guidelines

Avoid unnecessary

memo

callback

memoization

Only optimize components that actually rerender excessively.

---

# Rendering Rules

Keep rendering predictable.

Avoid expensive calculations inside JSX.

Move calculations into helper functions when appropriate.

---

# Images

Always

compress

lazy load

use descriptive alt text

avoid oversized assets

Prefer optimized formats.

---

# Bundle Size

Avoid unnecessary libraries.

Ask before adding a dependency

Can React solve this?

Can TypeScript solve this?

Can CSS solve this?

Can an existing dependency solve this?

Every dependency should justify its maintenance cost.

---

# Security Checklist

Never trust user input.

Validate

Email

Password

Numbers

URLs

Dates

Files

Always prepare for backend validation.

Never expose secrets.

Never hardcode

API keys

tokens

passwords

Never log sensitive information.

---

# Environment Variables

Secrets belong inside

.env

Never commit

.env

Never expose secrets to the client.

---

# Error Handling

Expected errors

Handle gracefully.

Unexpected errors

Fail safely.

Never expose stack traces.

Show user-friendly messages.

Log technical information separately.

---

# Logging

Development

Useful logs allowed.

Production

Remove unnecessary console output.

Avoid noisy logs.

---

# Git Workflow

Follow a clean Git history.

Main

Always stable.

Feature branches

One feature per branch.

Examples

feature/login

feature/search

feature/dashboard

bugfix/auth

docs/architecture

---

# Commit Standards

Use Conventional Commits.

Examples

feat:

New functionality

fix:

Bug fixes

docs:

Documentation

refactor:

Internal improvements

test:

Testing

chore:

Configuration

Examples

feat: implement login form validation

fix: prevent duplicate submissions

docs: update architecture guide

test: add login form tests

---

# Pull Request Checklist

Before merging

✓ Lint passes

✓ Build passes

✓ Tests pass

✓ Accessibility checked

✓ Responsive design verified

✓ Documentation updated

✓ No debug code remains

---

# AI Prompting Rules

The AI should always

Read context

Understand task

Ask if unclear

Plan

Implement

Verify

Summarize

Never immediately generate code for large features.

---

# AI Decision Rules

When uncertain

Prefer simplicity.

When two solutions are equivalent

Choose the easier one.

When performance conflicts with readability

Choose readability unless profiling proves otherwise.

---

# AI Self Review

Before reporting completion ask

Did I follow the requested scope?

Did I modify unrelated files?

Is every component understandable?

Can another developer maintain this?

Is the code typed?

Are there unnecessary abstractions?

Are there duplicated sections?

Are all imports required?

Is every function named clearly?

Would I approve this in a code review?

If the answer is No

continue improving.

---

# Verification Commands

Before completion execute

```bash
npm run lint
npm run build
npm test
```

Never claim success without verifying.

---

# Completion Report

Every completed task should end with

## Summary

Feature implemented

## Files Added

...

## Files Modified

...

## Dependencies Added

...

## Tests Added

...

## Manual Testing

...

## Verification

✓ npm run lint

✓ npm run build

✓ npm test

## Known Limitations

...

## Future Improvements

...

---

# Documentation Rules

When architecture changes

Update

ARCHITECTURE.md

When permanent technical decisions change

Update

DECISIONS.md

When project overview changes

Update

README.md

When working on a new feature

Update

CURRENT_TASK.md

Never duplicate documentation across files.

---

# Definition of Done

A task is complete only when

✓ Requirements implemented

✓ Code reviewed

✓ Components reusable

✓ TypeScript clean

✓ ESLint passes

✓ Production build passes

✓ Tests pass

✓ Accessibility verified

✓ Responsive layout verified

✓ Documentation updated

✓ No debug code remains

✓ No TODOs remain unless explicitly documented

Anything less is considered unfinished.

---

# Core Engineering Principles

Always strive to produce software that is:

Simple before clever.

Readable before compact.

Maintainable before impressive.

Accessible before decorative.

Testable before optimized.

Secure before convenient.

Consistent before creative.

Documented before delivered.

A future developer—including another AI—should be able to understand the project quickly without reverse-engineering your decisions.