# Sprint Plan — Coffee Ordering MVP

**Type:** feature  
**Scope:** Foundation + Core Feature  
**Complexity:** moderate  
**Target Sprint:** 001

---

## Summary

Build the foundational Next.js app structure and implement a minimal coffee ordering system for office use. Users can add coffee orders via a modal, view today's orders in a table, and export orders as styled copyable text for the coffee shop.

---

## Acceptance Criteria

- [x] Next.js app initialized with TypeScript, Tailwind CSS, App Router, and src directory
- [x] shadcn/ui configured and ready to use
- [x] Orders table displays today's coffee orders
- [x] "Add Order" button opens a modal to capture order details
- [x] Modal collects: coffee type/details and recipient name
- [x] Orders persist in browser (localStorage)
- [x] "Export Orders" feature generates styled, copyable text format
- [x] Only today's orders are shown (date filtering)
- [x] Minimal, clean design aesthetic

---

## Technical Tasks

### Task Group 1: Project Initialization

Files: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.js`, `components.json`

- [ ] Initialize Next.js with TypeScript, Tailwind, App Router, src-dir
- [ ] Configure shadcn/ui
- [ ] Set up project structure (components/, lib/, types/)
- [ ] Add base dependencies

**Estimated complexity:** straightforward

---

### Task Group 2: Data Model & Storage

Files: `src/types/order.ts`, `src/lib/storage.ts`, `src/lib/date-utils.ts`

- [ ] Define `CoffeeOrder` TypeScript interface (id, coffee details, recipient, timestamp)
- [ ] Create localStorage wrapper for order persistence
- [ ] Implement date filtering utilities (isToday helper)
- [ ] Add order CRUD operations (create, read, delete)

**Estimated complexity:** straightforward

---

### Task Group 3: Main Layout & Page

Files: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

- [ ] Set up root layout with minimal styling
- [ ] Create home page structure
- [ ] Add page header "Coffee Orders - Today"
- [ ] Configure global styles (Tailwind base, shadcn theme)

**Estimated complexity:** straightforward

---

### Task Group 4: Orders Table Component

Files: `src/components/orders-table.tsx`, `src/components/ui/table.tsx` (shadcn)

- [ ] Install shadcn Table component
- [ ] Build OrdersTable component to display orders
- [ ] Columns: Recipient, Coffee Details, Time, Actions (delete)
- [ ] Show empty state when no orders exist
- [ ] Filter to show only today's orders
- [ ] Auto-refresh on order changes

**Estimated complexity:** moderate

---

### Task Group 5: Add Order Modal

Files: `src/components/add-order-modal.tsx`, `src/components/ui/dialog.tsx`, `src/components/ui/button.tsx`, `src/components/ui/input.tsx`, `src/components/ui/label.tsx`, `src/components/ui/textarea.tsx`

- [ ] Install shadcn Dialog, Button, Input, Label, Textarea components
- [ ] Build AddOrderModal component with form
- [ ] Form fields: Recipient name (input), Coffee details (textarea)
- [ ] Validate required fields
- [ ] Handle form submission → save to storage
- [ ] Close modal on successful submission
- [ ] Clear form after submission

**Estimated complexity:** moderate

---

### Task Group 6: Export Orders Feature

Files: `src/components/export-button.tsx`, `src/lib/export-utils.ts`

- [ ] Build export formatting function (plain text, readable format)
- [ ] Format: "Coffee Orders - [Date]\n\n[Recipient]: [Coffee Details]\n..."
- [ ] Implement copy-to-clipboard functionality
- [ ] Add visual feedback on copy (toast/success message)
- [ ] Install shadcn Toast component if needed
- [ ] ExportButton component with copy icon

**Estimated complexity:** straightforward

---

### Task Group 7: Integration & Polish

Files: `src/app/page.tsx`, `src/components/orders-page.tsx`

- [ ] Integrate all components on main page
- [ ] Add responsive layout (mobile-friendly table)
- [ ] Add loading states if needed
- [ ] Polish spacing, typography, colors (minimal aesthetic)
- [ ] Test full user flow: add → view → export → delete
- [ ] Verify date filtering (only today's orders show)

**Estimated complexity:** straightforward

---

## Files to Create/Modify

### New Files

- `package.json` — Next.js dependencies
- `tsconfig.json` — TypeScript config
- `tailwind.config.ts` — Tailwind config
- `components.json` — shadcn config
- `src/app/layout.tsx` — Root layout
- `src/app/page.tsx` — Home page
- `src/app/globals.css` — Global styles
- `src/types/order.ts` — Order type definitions
- `src/lib/storage.ts` — localStorage wrapper
- `src/lib/date-utils.ts` — Date utilities
- `src/lib/export-utils.ts` — Export formatting
- `src/components/orders-table.tsx` — Orders table
- `src/components/add-order-modal.tsx` — Add order modal
- `src/components/export-button.tsx` — Export button
- `src/components/ui/*` — shadcn components (Table, Dialog, Button, Input, etc.)

### Modified Files

None — this is a greenfield project

---

## Quality Gates

- [x] standard (typecheck, lint, test, coverage, e2e)
- [ ] a11y (accessibility audit)
- [ ] perf (bundle size, dependencies)
- [ ] migrations (store schema migration verification)

**Rationale:**

- Standard gates ensure code quality
- a11y not critical for internal office tool MVP
- perf not critical for small team usage
- No migrations (first sprint)

---

## Dependencies

**External:**

- Next.js 16.x
- TypeScript 5.x
- Tailwind CSS 3.x
- shadcn/ui (Radix UI primitives)
- date-fns (optional, for date utilities)

**Internal:**
None — first sprint

---

## Risks & Unknowns

### Risk: Browser localStorage limitations

**Mitigation:** Document in README that orders are local-only. Future: add database if needed.

### Risk: Timezone issues with "today's orders"

**Mitigation:** Use client-side date filtering with user's local timezone.

### Unknown: Preferred coffee order format

**Mitigation:** Use flexible textarea for coffee details — users can enter however they like.

---

## Out of Scope (This Sprint)

- User authentication
- Multi-day order history
- Order editing (only add/delete for MVP)
- Database persistence (localStorage for now)
- Email/Slack notifications
- Multiple office locations
- Admin panel
- Order statistics/analytics

---

## Testing Strategy

### Unit Tests

- `storage.ts` — CRUD operations
- `date-utils.ts` — Date filtering
- `export-utils.ts` — Export formatting

### Component Tests

- OrdersTable — renders orders correctly
- AddOrderModal — form validation works
- ExportButton — copy to clipboard works

### E2E Tests

- Add a coffee order → verify it appears in table
- Export orders → verify correct format copied
- Delete order → verify it's removed
- Refresh page → verify orders persist (localStorage)

**Coverage Target:** 60% (web app)

---

## Documentation Updates

Post-sprint (handled by @docs):

- Update README with app overview and usage
- Document localStorage schema
- Add development setup instructions
- Create USER_GUIDE.md with screenshots

---

## Sprint Forecast

**Sprint Type:** feature  
**Expected Duration:** ~2-3 hours  
**Complexity Distribution:**

- 4 straightforward tasks
- 2 moderate tasks
- 0 complex tasks

### Per-Task Complexity Forecast

| Task                   | Expected Complexity | Reasoning                                           |
| ---------------------- | ------------------- | --------------------------------------------------- |
| Project Initialization | straightforward     | Standard Next.js setup, well-documented             |
| Data Model & Storage   | straightforward     | Simple TypeScript interfaces + localStorage wrapper |
| Main Layout & Page     | straightforward     | Minimal boilerplate                                 |
| Orders Table           | moderate            | Requires shadcn integration + state management      |
| Add Order Modal        | moderate            | Form handling + validation + modal UX               |
| Export Feature         | straightforward     | String formatting + clipboard API                   |
| Integration & Polish   | straightforward     | Assembly work, no new patterns                      |

### Risk Areas

1. **shadcn configuration** — First-time setup might have version compatibility issues
2. **localStorage edge cases** — Quota limits, private browsing mode

### Assumptions

- Next.js 15.x is stable and compatible with latest shadcn
- No existing coffee order data to migrate
- Single-user usage (no concurrent editing conflicts)

### Expected Gate Outcomes

- **TypeCheck:** PASS — TypeScript strict mode, all types defined
- **Lint:** PASS — ESLint + Prettier defaults
- **Tests:** PASS — Core utilities tested
- **Coverage:** 60%+ web (forms + table logic covered)

### Scope Estimate

- **Files to touch:** ~20 files (app structure + components)
- **Estimated lines:** ~800-1000 lines (including shadcn components)
- **Subagents expected:** 1 implementation subagent

### Watch Items

- **shadcn component dependencies** — Each component might pull in peer dependencies
- **Date handling** — Ensure consistent timezone behavior across browsers
- **Modal state management** — Form state vs modal open/close state

---

## Success Metrics

**Feature Complete When:**

- Can add a coffee order and see it in the table
- Can export today's orders as copyable text
- Orders persist across page refreshes
- Only today's orders are visible
- UI is clean and minimal

**User Experience:**

- Adding an order takes < 10 seconds
- Export text is ready to paste in Slack/WhatsApp
- No technical knowledge required to use

---

## Handoff Notes

For @sprint-lead:
across page refreshes

- Only today's orders are visible
- UI is clean and minimal

**User Experience:**

- Adding an order takes < 10 seconds
- Export text is ready to paste in Slack/WhatsApp
- No technical knowledge required to use

---

## Handoff Notes

For @sprint-lead:

- This is Sprint 001 — foundation sprint
- Start with Next.js initialization before any components
- Use `npx create-next-app@latest . --typescript --tailwind --app --src-dir` in project root
- shadcn setup: `npx shadcn@latest init` (choose default options)
- Focus on MVP — minimal features, clean execution
- localStorage is fine for now; can migrate to DB later if needed
