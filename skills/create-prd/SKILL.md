---
name: create-prd
description: Generates a detailed Product Requirements Document (PRD) by asking clarifying questions and then producing a structured markdown file in /specs/prds/.
---

# Create a Product Requirements Document (PRD)

This skill guides you through creating a detailed PRD based on an initial feature description. The PRD is written to be clear, actionable, and suitable for a junior developer to understand and implement.

## When to Use This Skill

- Planning a new feature or functionality
- Documenting requirements before implementation
- Aligning on scope and goals for a piece of work

## Process

1. **Receive Initial Prompt:** The user provides a brief description or request for a new feature.
2. **Ask Clarifying Questions:** Before writing the PRD, ask only the most essential clarifying questions (3-5 max) needed to write a clear PRD. Focus on understanding the "what" and "why", not the "how". Provide options in letter/number lists so the user can respond easily with selections.
3. **Generate PRD:** Based on the initial prompt and answers, generate a PRD using the structure below.
4. **Save PRD:** List existing files in the `/specs/prds` directory to find the highest number prefix. Increment by 1 (start at `1` if the directory is empty). Save the generated document as `N-prd-[feature-name].md` inside the `/specs/prds` directory (e.g., `1-prd-user-auth.md`, `2-prd-billing.md`).

## Clarifying Questions Guidelines

Ask only the most critical questions where the initial prompt is ambiguous or missing essential context. Common areas:

- **Problem/Goal:** If unclear — "What problem does this feature solve for the user?"
- **Core Functionality:** If vague — "What are the key actions a user should be able to perform?"
- **Scope/Boundaries:** If broad — "Are there any specific things this feature *should not* do?"
- **Success Criteria:** If unstated — "How will we know when this feature is successfully implemented?"

Only ask questions when the answer isn't reasonably inferable from the initial prompt. Prioritize questions that would significantly impact the PRD's clarity.

### Question Formatting

- Number all questions (1, 2, 3, etc.)
- List options for each question as A, B, C, D, etc.
- Make it simple for the user to respond with selections like "1A, 2C, 3B"

### Example

```
1. What is the primary goal of this feature?
   A. Improve user onboarding experience
   B. Increase user retention
   C. Reduce support burden
   D. Generate additional revenue

2. Who is the target user for this feature?
   A. New users only
   B. Existing users only
   C. All users
   D. Admin users only
```

## PRD Structure

The generated PRD must include the following sections:

1. **Introduction/Overview:** Briefly describe the feature and the problem it solves. State the goal.
2. **Goals:** List the specific, measurable objectives for this feature.
3. **User Stories:** Detail the user narratives describing feature usage and benefits.
4. **Functional Requirements:** List the specific functionalities the feature must have. Use clear, concise language (e.g., "The system must allow users to upload a profile picture."). Number these requirements.
5. **Non-Goals (Out of Scope):** Clearly state what this feature will *not* include to manage scope.
6. **Design Considerations (Optional):** Link to mockups, describe UI/UX requirements, or mention relevant components/styles if applicable.
7. **Technical Considerations (Optional):** Mention any known technical constraints, dependencies, or suggestions (e.g., "Should integrate with the existing Auth module").
8. **Success Metrics:** How will the success of this feature be measured?
9. **Open Questions:** List any remaining questions or areas needing further clarification.

## Output

- **Format:** Markdown (`.md`)
- **Location:** `/specs/prds/`
- **Filename:** `N-prd-[feature-name].md` (where N is an incrementing number based on existing files)

## Important

1. Do NOT start implementing the PRD
2. Make sure to ask the user clarifying questions first
3. Take the user's answers to the clarifying questions and improve the PRD
