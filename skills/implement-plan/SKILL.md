---
name: implement-plan
description: Executes an implementation plan by working through the linked task file sequentially, writing code and tests that conform to project standards.
---

# Implement Plan

This skill executes an implementation plan by working through its linked task file. It writes code and tests that conform to project standards and testing guides.

## When to Use This Skill

- After creating a plan with `/plan-tasks`
- When you're ready to implement a feature end-to-end

## Process

1. **Receive Plan File Path:** The user provides the path to a plan file (e.g., `specs/plans/1-plan-legal-pages-and-footer.md`). If the user has not provided one, prompt them: "Please provide the path to the plan file (e.g., `specs/plans/1-plan-legal-pages-and-footer.md`)." Do not proceed until a plan file path is provided.
2. **Read Everything Before Writing Code:**
   - Read the plan file to understand architectural decisions, files to modify, and task ordering.
   - Read the linked task file (from the plan's `**Tasks:**` header) to get the full checklist of work.
   - Read the linked PRD (from the plan's `**PRD:**` header) to understand requirements and goals.
   - Read ALL files in `.claude/standards/` to understand:
     - Coding conventions and architecture (`refactor-v1.md`)
     - SCSS patterns and CSS Modules rules (`refactor-scss-v1.md`)
     - Frontend E2E testing patterns (`playwright-testing-guide.md`)
     - Backend unit/integration testing patterns (`test-generation-guide.md`)
3. **Execute Tasks Sequentially:** Work through each parent task and its sub-tasks in the order specified by the plan's "Task Ordering & Dependencies" section.
4. **Check Off Sub-tasks:** After completing each sub-task, immediately update `- [ ]` → `- [x]` in the task file. Do not batch — check off each sub-task as soon as it is done.
5. **Run Tests After Each Parent Task:** After completing all sub-tasks of a parent task, run the relevant tests:
   - Frontend: `npx jest` for unit tests, `npx playwright test` for E2E tests
   - Backend: `dotnet test` for unit and integration tests
   - If tests fail, attempt to fix the issue. If the fix isn't straightforward, stop and ask the user.
6. **Follow Standards:** All code must conform to the project standards in `.claude/standards/`. Follow the plan's architectural decisions. Reference the testing guides when writing tests.

## Guidelines

- **Read first, code second.** Do not write any code until you have read the plan, task file, PRD, and all standards.
- **Follow the plan.** The plan contains architectural decisions made during the planning phase. Do not deviate without reason.
- **One sub-task at a time.** Complete and check off each sub-task before moving to the next. This keeps progress visible.
- **Tests are part of implementation.** When the task list includes test sub-tasks, follow the appropriate testing guide from `.claude/standards/`.
- **No branching or git.** Assume the user is already on the correct branch. Do not create branches, commit, or run any git commands.
- **Ambiguity resolution.** If a task is ambiguous, refer to the plan and PRD for clarification. Only ask the user if the answer cannot be inferred from the existing documents.
- **Do not skip tasks.** Execute all tasks in order. Do not reorder or skip tasks unless the plan explicitly allows it.

## Important

1. Always read `.claude/standards/` before writing any code
2. Check off sub-tasks in the task file as you complete them — do not batch
3. Run tests after each parent task and fix failures before proceeding
4. Do not create branches or run git commands
5. Do NOT ask clarifying questions unless the plan and PRD are insufficient to resolve ambiguity
