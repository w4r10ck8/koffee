# Backlog Ledger — Status Tracker

Single source of truth for item status, scheduling, and deferrals.

**Schema version:** 1.0.0  
**Last updated:** 2026-05-21

---

## Summary

| Status    | Count |
| --------- | ----- |
| Open      | 0     |
| Assigned  | 0     |
| Done      | 0     |
| Killed    | 0     |
| **Total** | **0** |

**Escalations:** 0 items with Def ≥ 3

---

## Table

| ID  | Type | Source | Age | Def | Sprint | Status | Blocked | Draft | Notes |
| --- | ---- | ------ | --- | --- | ------ | ------ | ------- | ----- | ----- |

<!-- Entries below this line -->

---

## Ledger Rules

- **ID:** Sequential ITEM-NNN, zero-padded to 3 digits
- **Type:** bug | debt | feature | carry-over | audit-finding | research | rejection
- **Source:** Reference to origin (BUG-NNN, REJ-NNN, etc.)
- **Age:** Sprint number when first appeared
- **Def:** Deferral count (increments each sprint not resolved)
- **Sprint:** Assigned sprint, or `—` if unscheduled
- **Status:** open | assigned | done | killed
- **Blocked:** Blocking ITEM reference or `—`
- **Draft:** Link to draft plan if exists, or `—`
- **Notes:** Free-text context

### Escalation Rules

| Condition                       | Effect                                                    |
| ------------------------------- | --------------------------------------------------------- |
| Def ≥ 3                         | Escalates to P0 — mandatory inclusion in next composition |
| Def ≥ 5                         | Must resolve or kill — no further deferral                |
| Age ≥ 10 sprints (Status: open) | Flag as stale — review for kill or schedule               |

### Cross-References

- Ledger entries reference detail stores via **Source** column (e.g., BUG-003, REJ-001)
- Detail store entries reference back via **Ledger:** field (e.g., ITEM-007)
