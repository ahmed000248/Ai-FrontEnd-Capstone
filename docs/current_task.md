# CURRENT_TASK.md

Version: 1.0

---

# Current Sprint

Sprint 01

Branch

precise-prompt

Status

Planning

Priority

High

---

# Objective

Implement the first production-quality feature of RentEase:

An accessible, responsive and fully tested login page for tenants and property owners.

This implementation will be compared against the implementation produced using a vague AI prompt.

The purpose of this task is to demonstrate the value of structured AI-assisted software engineering.

---

# Current Milestone

Milestone 1

Authentication Interface

Current Scope

Frontend only

No backend integration.

No Firebase.

No database.

Authentication should be simulated.

---

# Project Context

RentEase is a rental property platform.

Users will eventually be able to

Search properties

Manage listings

Save favourites

Send enquiries

Manage dashboards

The login page is the first production feature.

---

# Feature Goal

Build a login experience that is

Accessible

Responsive

Reusable

Well structured

Testable

Production ready

The emphasis is on engineering quality rather than visual complexity.

---

# Required Workflow

The AI must follow this workflow.

Phase 1

Repository Exploration

Read

README

CLAUDE

ARCHITECTURE

DECISIONS

package.json

Current folder structure

Do not implement yet.

---

Phase 2

Planning

Create

Implementation plan

File structure

Component structure

Validation strategy

Testing plan

Accessibility strategy

Verification strategy

Wait for approval.

---

Phase 3

Implementation

Follow the approved plan.

Remain inside scope.

Avoid unnecessary abstractions.

Do not redesign unrelated areas.

---

Phase 4

Testing

Perform

Manual testing

Automated testing

Accessibility verification

Responsive verification

---

Phase 5

Verification

Run

npm run lint

npm run build

npm test

Fix every issue before completion.

---

Phase 6

Documentation

Report

Files added

Files changed

Dependencies

Commands executed

Verification results

Known limitations

Future improvements

---

# Functional Requirements

The page must include

RentEase branding

Welcome heading

Supporting description

Tenant role

Owner role

Email field

Password field

Password visibility toggle

Remember Me checkbox

Forgot Password link

Login button

Create Account link

---

# Validation Requirements

Email

Required

Valid format

Trim whitespace

Password

Required

Minimum eight characters

Maximum reasonable length

Role

Exactly one role selected

No submission without a selected role

---

# Submission Behaviour

Authentication should be simulated.

Submission should

Disable the login button

Show loading indicator

Prevent duplicate submissions

Preserve entered values

Return success or failure

Allow retry

---

# Accessibility Requirements

The page must use semantic HTML.

Every input requires

Visible label

Unique id

Matching htmlFor

Validation messages

aria-describedby

Invalid fields

aria-invalid

Important messages

role="alert"

or

aria-live

Keyboard navigation must support

Tab

Shift + Tab

Space

Enter

Visible focus indicators must remain enabled.

The password toggle must have an accessible name.

---

# Responsive Requirements

Support

320px

375px

768px

1024px

1280px

1440px

The layout must

Not overflow

Not clip content

Maintain readable spacing

Support touch interaction

---

# UI Requirements

The interface should communicate

Professional

Minimal

Modern

Friendly

Accessible

Animations should remain subtle.

Avoid decorative effects that reduce usability.

---

# Error Handling

The interface must distinguish

Validation errors

Authentication errors

Unexpected errors

Validation errors

Appear beside fields.

Authentication failures

Appear inside the form.

Unexpected failures

Show a generic message.

Never expose technical information.

---

# Loading States

During authentication

Disable controls

Prevent duplicate clicks

Show loading state

Maintain layout stability

---

# Empty States

Future pages should always define

Loading

Empty

Success

Failure

The login page should define

Idle

Submitting

Success

Failure

---

# Folder Expectations

The implementation should remain consistent with the project architecture.

Expected structure

src/

components/

auth/

ui/

pages/

routes/

services/

hooks/

types/

No unnecessary folders.

---

# Files Expected

Possible implementation

LoginPage

LoginForm

RoleSelector

Input

Button

Alert

authService

auth types

AppRoutes

Do not generate unnecessary files.

---

# Out of Scope

Do NOT implement

Registration page

Dashboard

Firebase

Google login

Apple login

OAuth

Admin login

Forgot password backend

Email verification

User profile

Remember session

CAPTCHA

Analytics

Notifications

Property listings

Only visual placeholders are acceptable for links.

---

# Testing Requirements

Automated tests should verify

Rendering

Required validation

Invalid email

Short password

Role selection

Password visibility toggle

Loading state

Duplicate submission prevention

Failed submission

Successful submission

Accessible labels

Keyboard interaction

Manual testing should verify

Desktop

Tablet

Mobile

Keyboard

Touch

---

# Performance Requirements

Avoid unnecessary re-renders.

Avoid unnecessary state.

Avoid unnecessary dependencies.

Do not optimize prematurely.

Readable code takes priority.

---

# Code Quality

TypeScript only.

Avoid

any

Avoid duplicated logic.

Prefer composition.

One responsibility per component.

No dead code.

No commented code.

No console logging.

---

# Verification Checklist

Before completion

✓ npm run lint

✓ npm run build

✓ npm test

✓ Responsive verification

✓ Keyboard verification

✓ Accessibility verification

✓ Manual testing completed

---

# Deliverables

By the end of this task the repository should contain

A production-quality login page

Reusable authentication components

Typed models

Simulated authentication service

Automated tests

Updated documentation if required

---

# Definition of Done

The task is complete only when

All requirements implemented

All tests pass

Lint passes

Build passes

Manual testing completed

Accessibility verified

Responsive layout verified

Code reviewed

Documentation updated

No critical bugs remain

No unnecessary TODO comments remain

The implementation is ready for comparison against the vague-prompt branch.

---

# Notes

The objective of this sprint is not to create the largest amount of code.

The objective is to demonstrate disciplined AI-assisted software engineering.

Quality is valued above quantity.

Engineering quality is valued above visual complexity.

The implementation should be understandable, maintainable and suitable for production.

---

# Next Planned Sprint

Sprint 02

Property Listings

After completion of Sprint 01, CURRENT_TASK.md should be replaced with the requirements for the next feature while the remaining documentation files remain unchanged.