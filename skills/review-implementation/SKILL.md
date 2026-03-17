---
name: review-implementation
description: Verifies a completed implementation against its plan, task list, PRD, and project standards. Produces a structured review document saved to /specs/reviews/.
---

# Review Implementation

This skill verifies that a completed implementation conforms to its plan, task list, PRD, and project standards. It produces a structured review document that captures task completion status, standards compliance, test results, issues found, and recommendations.

## When to Use This Skill

- After completing implementation with `/implement-plan`
- Before creating a pull request or merging a feature branch
- When you want a systematic quality check of completed work

## Process

1. **Receive Plan File Path:** The user provides the path to a plan file (e.g., `specs/plans/1-plan-legal-pages-and-footer.md`). If the user has not provided one:
   - List all `.md` files in the `specs/plans/` directory, sorted by modification time (most recent first).
   - Present the list as a numbered menu and suggest the most recently modified plan as the default.
   - Example prompt: "Which plan would you like to review?\n1. `specs/plans/2-plan-foo.md` (most recent)\n2. `specs/plans/1-plan-bar.md`\n\nPress Enter or type `1` for the suggested plan, or type the number of your choice."
   - Do not proceed until the user confirms a plan file.
2. **Read All Source Documents:**
   - Read the plan file to understand architectural decisions and the list of files to create/modify.
   - Read the linked task file (from the plan's `**Tasks:**` header) to get the full checklist.
   - Read the linked PRD (from the plan's `**PRD:**` header) to understand requirements and goals.
   - Read ALL files in `.claude/standards/` to understand project conventions:
     - Frontend architecture (`refactor-v1.md`)
     - SCSS and CSS Modules patterns (`refactor-scss-v1.md`)
     - Playwright E2E testing (`playwright-testing-guide.md`)
     - Backend .NET testing (`test-generation-guide.md`)
3. **Verify Task Completion:** Parse the task file and check that every task and sub-task is marked `- [x]`. Record any unchecked items as incomplete.
4. **Read All Created/Modified Files:** Using the plan's "Files to Create/Modify" section, read every file listed. If a file listed as new does not exist, record it as missing. If a file listed as modified appears unchanged, note it.
5. **Verify Standards Compliance:** For each file read in step 4, check conformance against the relevant project standards:
   - **Component structure:** Named exports, page components as orchestrators, hook extraction for logic (per `refactor-v1.md`)
   - **SCSS/CSS Modules:** Correct use of `.module.scss` vs global SCSS, `:global()` for Bootstrap classes inside modules, proper `@use` imports (per `refactor-scss-v1.md`)
   - **Test files:** Correct patterns for page objects, locator strategies, API mocking, and test structure (per `playwright-testing-guide.md` and `test-generation-guide.md`)
   - **General:** TypeScript types, accessibility attributes, consistent naming
6. **Run Tests:** Execute the relevant test suites and capture results:
   - Frontend E2E tests: `cd frontend/cognaisant-frontend && npx playwright test 2>&1`
   - Backend tests (if backend files were modified): `cd backend && dotnet test 2>&1`
   - Record pass/fail counts and any failure messages.
7. **Cross-Check Against PRD:** Verify that each functional requirement in the PRD has a corresponding implementation. Note any requirements that appear unaddressed or partially addressed.
8. **Compile Findings:** Categorize all findings by severity:
   - **Critical:** Missing files, unchecked tasks, failing tests, missing functional requirements
   - **Major:** Standards violations that affect maintainability or correctness
   - **Minor:** Style inconsistencies, minor deviations from conventions
   - **Suggestion:** Improvements that go beyond the current scope but would add value
9. **Generate Review Document:** Produce the review using the structure defined below.
10. **Save Review:** Extract the number prefix N and feature name from the plan filename (e.g., `1-plan-legal-pages-and-footer.md` → N is `1`, feature is `legal-pages-and-footer`). Save as `specs/reviews/N-review-{feature-name}.md`. Create the `specs/reviews/` directory if it does not exist.

## Review Document Structure

The generated review must follow this structure:

```markdown
# Review: {Feature Name}

**Plan:** `specs/plans/{plan-file}`
**Tasks:** `specs/tasks/{task-file}`
**PRD:** `specs/prds/{prd-file}`
**Date:** {YYYY-MM-DD}
**Status:** {PASS | PASS WITH NOTES | FAIL}

## Task Completion

- Total tasks: {count}
- Completed: {count}
- Incomplete: {count}

{If any incomplete, list them:}
- [ ] {task number and description}

## Standards Compliance

### Frontend Architecture (refactor-v1)
- {Finding or "All files conform."}

### SCSS / CSS Modules (refactor-scss-v1)
- {Finding or "All files conform."}

### Playwright E2E Testing
- {Finding or "All files conform." or "N/A — no test files created."}

### Backend .NET Testing
- {Finding or "N/A — no backend files modified."}

## Test Results

### Frontend E2E Tests
- Result: {PASS | FAIL | N/A}
- Passed: {count}, Failed: {count}, Skipped: {count}
- {If failures, list each failing test name and a one-line summary of the error}

### Backend Tests
- Result: {PASS | FAIL | N/A}
- Passed: {count}, Failed: {count}, Skipped: {count}
- {If failures, list each failing test name and a one-line summary of the error}

## PRD Requirements Coverage

| # | Requirement | Status | Notes |
|---|-------------|--------|-------|
| 1 | {requirement text} | {Met / Partially Met / Not Met} | {brief note} |

## Issues

### Critical
- {description, file path, and what needs to change — or "None."}

### Major
- {description, file path, and what needs to change — or "None."}

### Minor
- {description, file path, and what needs to change — or "None."}

## Recommendations
- {Actionable suggestion for improvement — or "None."}

## Summary

{2-3 sentence overall assessment. State the overall status and the most important findings.}
```

## Guidelines

- **Read everything before judging.** Do not flag issues until you have read the plan, PRD, standards, and all implementation files.
- **Be specific.** Every finding must reference a file path and line range. Vague findings like "code could be better" are not acceptable.
- **Use the standards as the authority.** Only flag standards violations that contradict a specific rule in `.claude/standards/`. Do not invent new rules.
- **Severity must be justified.** Critical means the feature is broken or incomplete. Major means a real standards violation. Minor means a style nit. Suggestion means an out-of-scope improvement.
- **Tests must actually run.** Do not skip test execution. If tests cannot run (e.g., dependencies not installed), record that as a Critical issue.
- **Overall Status logic:**
  - **PASS** — All tasks complete, all tests pass, no Critical or Major issues.
  - **PASS WITH NOTES** — All tasks complete, all tests pass, but Minor issues or Suggestions exist.
  - **FAIL** — Any incomplete tasks, any failing tests, or any Critical/Major issues.
- **No fixes.** This skill only reviews. Do not modify any code or check off any tasks. The review document is the sole output.

## Output

- **Format:** Markdown (`.md`)
- **Location:** `/specs/reviews/`
- **Filename:** `N-review-{feature-name}.md` (where N matches the plan/task/PRD number prefix)

## Important

1. Do NOT modify any source code, test files, or task files
2. Do NOT ask clarifying questions — analyze the implementation and produce the review directly
3. Always read `.claude/standards/` before evaluating any code
4. Always run tests — do not skip test execution
5. Every finding must reference a specific file path
