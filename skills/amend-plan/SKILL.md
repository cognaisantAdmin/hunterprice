---
name: amend-plan
description: Amends an existing implementation plan by appending or updating an Amendments section with new changes, rationale, and affected files/tasks.
---

# Amend Plan

This skill takes an existing plan file and amendment details, then appends a new Amendments section or adds a new entry to an existing one. This keeps the original plan intact as a historical record while clearly documenting what changed and why.

## When to Use This Skill

- When requirements change after a plan has been created
- When implementation reveals a better approach that deviates from the plan
- When tasks need to be added, removed, or reordered
- When architectural decisions need to be revised

## Input

The user must provide two things:

1. **Plan file path** — e.g., `specs/plans/1-plan-legal-pages-and-footer.md`
2. **Amendment details** — a description of what is changing and why

If the plan file path is not provided:
- Do not proceed until the user confirms a plan file.

If the amendment details are not provided, ask: "What changes where made to this plan and why?"

## Process

1. **Read the Plan File:** Read the provided plan file in full to understand the current state of the plan and any existing amendments.
2. **Read Amendment Details:** Parse the user's amendment description to understand the scope and rationale.
3. **Determine Amendment Number:** If an `## Amendments` section already exists, count existing amendment entries and assign the next sequential number. If no section exists, start at Amendment 1.
4. **Write the Amendment:** Append or update the `## Amendments` section at the bottom of the plan file using the structure below.

## Amendment Entry Structure

Each amendment entry follows this format:

```markdown
### Amendment {N} — {Short Title}

**Date:** {YYYY-MM-DD}
```

If there is no `## Amendments` section yet, create one just before the end of the file:

```markdown
## Amendments

### Amendment 1 — {Short Title}

**Date:** {YYYY-MM-DD}
```

## Guidelines

- **Preserve the original plan.** Never modify content above the Amendments section. The original plan is a historical record.
- **Only write the title and date.** Each amendment entry is exactly the `### Amendment {N} — {Short Title}` heading and the `**Date:**` line. Do NOT add explanatory paragraphs, rationale, or commentary below the date — the short title is the entire record.
- **Multiple amendments accumulate.** Each new amendment is appended below previous ones, never replacing them.

## Output

- **Format:** The plan file is edited in place.
- **Location:** Same path as the input plan file.

## Important

1. Do NOT rewrite or restructure the existing plan content
2. Do NOT modify the linked task file or PRD — only document the impact
3. If unsure about the scope of the amendment, ask the user for clarification before writing
