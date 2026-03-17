---
name: generate-tasks
description: Generates a detailed, step-by-step task list in Markdown format based on user requirements, feature requests, or existing documentation. The task list guides a developer through implementation.
---

# Generate a Task List from User Requirements

This skill creates a detailed, step-by-step task list based on user requirements, feature requests, or existing documentation. The task list is designed to guide a junior developer through implementation.

## When to Use This Skill

- Breaking down a feature request into actionable tasks
- Creating an implementation plan from a PRD or requirements document
- Organizing development work into trackable steps

## Process

1. **Request PRD File:** Ask the user to provide the path to a PRD (Product Requirements Document) file. PRD files are located in the `/specs/prds/` directory and are prefixed with a number (e.g., `specs/prds/1-prd-feature-name.md`). If the user has not already provided one, prompt them: "Please provide the path to the PRD file for this feature (e.g., `specs/prds/1-prd-feature-name.md`)." Do not proceed until a PRD file path is provided.
2. **Read and Analyze PRD:** Read the provided PRD file and analyze the functional requirements, user needs, and implementation scope from it.
3. **Generate Tasks:** Based on the requirements analysis, generate the main high-level tasks and their sub-tasks in one pass. Use your judgement on how many high-level tasks to use (typically about 5). Break down each parent task into smaller, actionable sub-tasks necessary to complete it. Ensure sub-tasks logically follow from the parent task and cover the implementation details implied by the requirements.
4. **Identify Relevant Files:** Based on the tasks and requirements, identify potential files that will need to be created or modified. List these under the `Relevant Files` section, including corresponding test files if applicable.
5. **Generate Final Output:** Combine the parent tasks, sub-tasks, relevant files, and notes into the final Markdown structure.
6. **Save Task List:** Extract the number prefix N from the referenced PRD filename (e.g., `5-prd-billing.md` → N is `5`). Save the generated document in the `/specs/tasks/` directory with the filename `N-tasks-[feature-name].md` (e.g., `5-tasks-billing.md`).

## Output Format

The generated task list _must_ follow this structure:

```markdown
## Relevant Files

- `path/to/potential/file1.ts` - Brief description of why this file is relevant (e.g., Contains the main component for this feature).
- `path/to/file1.test.ts` - Unit tests for `file1.ts`.
- `path/to/another/file.tsx` - Brief description (e.g., API route handler for data submission).
- `path/to/another/file.test.tsx` - Unit tests for `another/file.tsx`.
- `lib/utils/helpers.ts` - Brief description (e.g., Utility functions needed for calculations).
- `lib/utils/helpers.test.ts` - Unit tests for `helpers.ts`.

### Notes

- Unit tests should typically be placed alongside the code files they are testing (e.g., `MyComponent.tsx` and `MyComponent.test.tsx` in the same directory).
- Use `npx jest [optional/path/to/test/file]` to run tests. Running without a path executes all tests found by the Jest configuration.

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, you must check it off in this markdown file by changing `- [ ]` to `- [x]`. This helps track progress and ensures you don't skip any steps.

Example:
- `- [ ] 1.1 Read file` → `- [x] 1.1 Read file` (after completing)

Update the file after completing each sub-task, not just after completing an entire parent task.

## Tasks

- [ ] 1.0 Parent Task Title
  - [ ] 1.1 [Sub-task description 1.1]
  - [ ] 1.2 [Sub-task description 1.2]
- [ ] 2.0 Parent Task Title
  - [ ] 2.1 [Sub-task description 2.1]
- [ ] 3.0 Parent Task Title (may not require sub-tasks if purely structural or configuration)
```

## Target Audience

Assume the primary reader of the task list is a **junior developer** who will implement the feature.

## Output

- **Format:** Markdown (`.md`)
- **Location:** `/specs/tasks/`
- **Filename:** `N-tasks-[feature-name].md` (where N matches the referenced PRD's number prefix)

## Important

1. Do NOT start implementing the tasks
