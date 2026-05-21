# Code Conventions Memory

Project-specific coding standards and preferences.

**Last updated:** 2026-05-21  
**Purpose:** Ensure agents write code matching your style

---

## TypeScript Conventions

### Type Definitions

**Preference:** [Your preference — e.g., "Use interfaces for objects, types for unions"]  
**Example:**

```typescript
// Preferred
interface User {
  id: string;
  name: string;
}

// Avoid
type User = {
  id: string;
  name: string;
};
```

---

## React Conventions

### Component Structure

[Document how you structure components]

### State Management

[Document hooks, context, or state library preferences]

### Naming

[Document naming conventions — PascalCase, camelCase, etc.]

---

## File Organization

### Directory Structure

[Document how you organize files]

### Import Order

[Document preferred import order]

---

## Styling

### Approach

**Framework:** Tailwind CSS + shadcn  
**Conventions:** [Document your conventions]

---

## Testing

### Test Structure

[Document test file organization]

### Naming

[Document test naming conventions]

---

## Git Conventions

### Commit Messages

**Format:** Conventional Commits (see `.github/instructions/commit-conventions.instructions.md`)

### Branch Names

[Document branch naming — feature/, fix/, etc.]

---

## Instructions for Agents

When writing code:

1. **Follow these conventions** unless the user explicitly asks otherwise
2. **Ask** if you encounter a situation not covered here
3. **Suggest additions** when you notice patterns worth documenting
4. **Never** silently violate documented conventions
