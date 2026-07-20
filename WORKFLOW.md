# WORKFLOW.md

# Assignment 2 – AI Workflow Comparison

This assignment compares two approaches to implementing the RentEase login page using AI-assisted development.

## Branches

- **vague-prompt** – Implemented using a short prompt with minimal context.
- **precise-prompt** – Implemented after repository exploration, architecture review, implementation planning, and documented project rules.

## Comparison

The **vague-prompt** branch produced an attractive login page quickly, but the implementation required significantly more manual review. The generated code lacked clear engineering constraints, making it difficult to verify whether accessibility, validation, and edge cases were handled correctly.

The **precise-prompt** branch followed a structured workflow before any code was written. The AI first explored the repository, reviewed `README.md`, `CLAUDE.md`, `ARCHITECTURE.md`, `DECISIONS.md`, and `CURRENT_TASK.md`, then generated an implementation plan that was reviewed and refined before coding. This resulted in a more consistent architecture and code organization.

### Correctness

The precise implementation introduced reusable UI components, a simulated authentication service, typed models, structured validation, and a clear separation between pages, components, and services. Validation rules, loading states, and duplicate submission prevention were explicitly planned instead of being generated implicitly.

### Accessibility

The precise branch emphasized semantic HTML, explicit labels, keyboard navigation, visible focus indicators, ARIA attributes, and accessible password visibility controls. These requirements were defined before implementation, making the resulting code easier to audit and maintain.

### Edge Cases

The precise workflow considered cases such as invalid email formats, empty fields, simulated authentication failures, loading states, password visibility toggling, and preventing duplicate submissions. These scenarios were included in both the implementation plan and the testing strategy rather than being added afterward.

### AI Mistake Caught

During review, I identified a generated validation issue where the password field displayed a value while simultaneously showing the message **"Password is required."** This indicated inconsistent validation state management. Reviewing the implementation before acceptance allowed this issue to be detected and corrected rather than being merged into the project.

Another improvement made during planning was requiring the user to explicitly choose either **Tenant** or **Property Owner** instead of assigning a default role, ensuring the validation requirement could actually be tested.

## Lessons Learned

This assignment demonstrated that precise prompting is not primarily about generating a better-looking interface. Instead, it produces code that is easier to review, more maintainable, more accessible, and more predictable. While the vague prompt generated a visually appealing first draft, the structured workflow reduced review effort, improved correctness, and resulted in a stronger engineering foundation for future development.