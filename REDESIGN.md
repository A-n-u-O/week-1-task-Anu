# Week 2 Assessment — Task Tracker Redesign

**Program:** She Code Africa FutureHer AI — Software Engineering  
**Student:** Anuoluwapo Victor  
**Group:** Group 3 — FutureHer SWE  
**Repository:** https://github.com/A-n-u-O/week-1-task-Anu  
**Branch:** `week-2`

## 1. Project Overview

For this assessment, I redesigned the Task Tracker application from Week 1 while preserving its existing functionality.

The objective was to improve the user interface using a consistent design system agreed upon by my group, while practising AI-assisted development and reviewing AI-generated code.

## 2. Group Design Decisions

Our group discussed and agreed on the following design specifications:

| Element | Specification |
|---|---|
| Primary colour | Purple — `#6D28D9` |
| Secondary colour | Gold — `#F5B301` |
| Delete button | Red — `#DC2626` |
| Text colour | `#1F1B2E` |
| Table header | Light purple — `#F3EEFF` |
| Border colour | `#E5E7EB` |
| Typography | Inter |
| Spacing | 4px, 8px, 16px, 24px, 32px |
| Button radius | 8px |

Each group member was expected to implement the shared design in their individual repository.

## 3. Changes I Made

### CSS Styling

I created `client/src/App.css` to separate the application's visual styling from its component logic.

The redesign included:

- Purple page heading and primary action buttons.
- Gold All filter button.
- Red Delete buttons.
- Light purple table headers.
- Inter typography.
- Consistent spacing, borders, and rounded corners.
- Updated styling for forms, filters, action buttons, and task tables.
- Responsive styling for smaller screens.

### React Component

I updated `client/src/App.jsx` to use CSS classes instead of relying on inline styles.

I retained the existing task-management functions, including adding, editing, completing, deleting, and filtering tasks.

The backend and database were not intentionally modified as part of the redesign.

## 4. How I Used AI

**AI tool:** ChatGPT

I used ChatGPT to assist with implementing the group design system and separating the component's styling into a CSS file.

The context and instructions I shared with AI included:

- Our group's agreed colours, typography, spacing, and button styling.
- The existing task tracker project structure.
- The requirement to preserve the existing task management functionality.
- The need to create an external stylesheet.

AI assisted with generating the CSS classes and an updated React component. I reviewed the resulting code, investigated errors, and made corrections rather than accepting the output without checking it.

## 5. How I Checked AI-Generated Code

I reviewed the generated code in GitHub Codespaces and used the editor's error indicators and build process to identify problems.

After correcting the errors, I confirmed that the frontend built successfully.

I also checked the existing task-management functionality, including:

- Adding tasks.
- Editing task titles.
- Marking tasks as completed.
- Deleting tasks.
- Filtering tasks using All, Active, and Done.
- Refreshing the application to check data persistence.

The redesign was intended to change presentation without breaking these features.

## 6. One Mistake AI Made

One important mistake occurred when ChatGPT initially generated TypeScript code intended for an `App.tsx` file.

However, the project used JavaScript and JSX in `App.jsx`.

The generated code contained TypeScript-specific syntax, including type declarations and type annotations, which were incompatible with the JavaScript file.

### How I Identified the Problem

When I opened the code in Codespaces, the editor displayed multiple problems.

Reviewing the generated code revealed that it contained TypeScript syntax even though the project was configured to use JSX.

### How I Corrected It

I removed the TypeScript-specific declarations and annotations while preserving the original React component logic.

I then ran the frontend build again and confirmed that it completed successfully.

### What I Learned

AI can generate technically reasonable code that is still incompatible with a project's actual environment.

Before using AI-generated code, I need to verify the project's programming language, file structure, dependencies, and conventions.

This reinforced the importance of understanding and checking AI suggestions rather than copying them directly.

## 7. Reflection

This assessment helped me practise separating styling from application logic and applying a consistent design system.

I also gained more experience working with Git branches, committing changes, reviewing generated code, and debugging compatibility issues.

Working with my group's design specifications showed me the importance of collaboration and consistency, even when developers implement their work independently.

My biggest takeaway is that AI can speed up development, but I remain responsible for understanding, testing, and verifying the code I submit.
