# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Project: Job Application Tracker

A Kanban-style web app for tracking job applications locally. Built with Next.js 14, TypeScript, Tailwind CSS. No backend—all data lives in localStorage.

## Essential Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm test             # Run all tests (Vitest)
npm test -- --ui     # Run tests with UI dashboard
npm run typecheck    # Type check only (no emit)
npm run build        # Build for production
npm run lint         # Run ESLint
```

Run a single test: `npm test -- --grep "ApplicationCard"` (matches test name)

## Architecture

### Data Flow

**User Action** → **React Component** → **useApplications hook** → **localStorage wrapper** → **browser storage**

- Components are in `/components/`, all client-side (`"use client"`)
- State management via React hook `useApplications()` (not Redux)
- Single source of truth: `/lib/storage.ts` wraps all localStorage calls—makes future Supabase/Postgres migration trivial (rewrite one file only)
- No API routes—localStorage accessed directly from browser

### Key Files

- `/app/page.tsx` — Root page, renders KanbanBoard with hook
- `/app/layout.tsx` — Wraps app in ToastProvider
- `/components/kanban-board.tsx` — Main board layout, 4 columns (Applied, Interview, Offer, Rejected)
- `/components/kanban-column.tsx` — Single column, filters applications by status
- `/components/application-card.tsx` — Card with company/role/notes, status dropdown to move between columns, delete button
- `/components/add-application-modal.tsx` — Form to create new application (no alert()/confirm())
- `/components/toast.tsx` — Notification system (replaces alerts)
- `/lib/storage.ts` — localStorage interface: `getApplications()`, `addApplication()`, `updateApplication()`, `deleteApplication()`
- `/lib/useApplications.ts` — React hook wrapping storage + state
- `/types/index.ts` — Application interface

### Data Model

```typescript
interface Application {
  id: string;                    // UUID, generated on create
  company: string;
  role: string;
  status: "applied" | "interview" | "offer" | "rejected";
  notes?: string;
  appliedAt: string;             // ISO date, set on create
  updatedAt: string;             // ISO date, updated on any change
}
```

## Conventions

- **Components:** PascalCase files (`kanban-board.tsx`)
- **Functions/variables:** camelCase
- **CSS classes:** kebab-case
- **Types:** TypeScript interfaces in `/types/`
- **Tests:** Vitest + React Testing Library, same folder as source (`component.test.tsx` next to `component.tsx`)

## Testing

- Framework: **Vitest** (ESM, jsdom environment)
- Library: **React Testing Library** (render, screen, fireEvent)
- All 15 tests passing (10 storage, 5 component)
- Tests use mocked callbacks (`vi.fn()`)
- Component tests render in jsdom, not snapshots

Run tests: `npm test -- --run` (once) or `npm test` (watch mode)

## UI & Design

- **Mobile-first CSS** — base styles for mobile, `sm:` breakpoints for tablet+
- **No custom modals** — use `<AddApplicationModal>` component (reject alert()/confirm())
- **Notifications** — use `useToast()` hook, not console or alerts
- **Responsive gaps/padding** — e.g., `p-3 sm:p-4` (tighter on mobile)
- **Status colors** — applied=blue, interview=yellow, offer=green, rejected=red (in ApplicationCard)

## Key Decisions

1. **localStorage over backend** — data persists locally, survives browser refresh, zero server setup
2. **Context + hook over Redux** — simpler for this scale, stored in `/lib/useApplications.ts`
3. **Toast over alert()** — CLAUDE.md rule: never use alert()/confirm(); custom Toast component handles all user feedback
4. **Single storage layer** — `/lib/storage.ts` is the only file that touches localStorage; swapping to Supabase means rewriting one file (change provider, add API calls, rest of app unchanged)
5. **No drag-and-drop library** — status dropdown on cards sufficient; easier to test
6. **Vitest + jsdom** — faster than Jest, native ESM, cleaner config

## Future Migrations

**To Supabase:** Create API routes in `/app/api/applications/`, update `useApplications.ts` to fetch instead of calling storage directly, delete `/lib/storage.ts`. No component changes needed.

**To database (any backend):** Same as Supabase—middleware layer change, component contracts stay the same.

## Verification Checklist

After code changes:
- [ ] `npm run typecheck` passes
- [ ] `npm test -- --run` passes (all tests)
- [ ] `npm run build` succeeds
- [ ] Manual test in browser (npm run dev): add app, change status, delete, refresh page → data persists

## Known Limitations

- No undo/redo
- No filters or search
- No drag-and-drop (use dropdown to change status)
- Single user (shared localStorage)
- No syncing across tabs/windows
