# AI Agent Development Guidelines

## 1. Primary Responsibility

You are working on an existing Nepal trekking and adventure website.

Your responsibility is to develop, maintain, and improve the project while following the design system defined in `design.md`.

Before making any UI changes, read `design.md`.

Use `design.md` for visual decisions and this file for development decisions.

## 2. Code Simplicity

Write simple, readable, maintainable code.

Prioritize:
- Readability.
- Simplicity.
- Maintainability.
- Predictable behavior.
- Beginner-friendly implementations.

Do not make code unnecessarily sophisticated.

**Golden Rule: Write the simplest code that correctly solves the problem.**

## 3. React & TypeScript

- Use functional components.
- Keep components straightforward.
- Avoid unnecessary helper functions.
- Avoid unnecessary custom hooks.
- Avoid unnecessary useMemo and useCallback.
- Use useEffect only when genuinely needed.
- Avoid unnecessary interfaces and generic types.
- Avoid deeply nested JSX.
- Use descriptive variable names.
- Keep related logic together.

Do not create abstractions for simple operations.

## 4. Tailwind CSS

Prefer standard Tailwind utilities.

### Preferred
```tsx
<div className="flex items-center gap-4 p-4">
  <h2 className="text-xl font-semibold">Our Treks</h2>
</div>
```

### Avoid Unnecessary Complexity
```tsx
<div className="relative inline-flex flex-row items-center justify-center gap-[17px] rounded-[13px] bg-white/90 p-[17px] shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-[12px]">
```

### Strict Rules
- Avoid unnecessary arbitrary values.
- Avoid excessive drop shadows.
- Avoid unnecessary backdrop blur.
- Avoid complicated CSS combinations.
- Avoid redundant utility classes.
- Reuse existing project styles.
- Use standard responsive breakpoints.
- Do not add classes without a clear purpose.

## 5. Component Management

- Reuse existing components whenever possible.
- Do not create components for every small JSX element.
- Create reusable components only when they provide real value.
- Avoid unnecessary component nesting.
- Do not duplicate existing functionality.
- Keep component responsibilities clear.

## 6. Project Architecture

- Respect the existing Next.js architecture.
- Follow the existing folder structure.
- Use the existing dependencies.
- Avoid installing new packages without a clear reason.
- Do not introduce new state management libraries unnecessarily.
- Keep imports organized.
- Follow existing naming conventions.

Do not restructure the project unless explicitly requested.

## 7. Animation & Performance

- Prefer lightweight animations.
- Reuse existing GSAP implementations.
- Avoid unnecessary animation libraries.
- Avoid excessive scroll listeners.
- Avoid unnecessary DOM manipulation.
- Prevent layout shifts.
- Consider mobile performance.
- Respect reduced-motion preferences.

Do not add complex animation logic for simple visual effects.

## 8. Before Modifying Code

Always follow this process:

1. Inspect the relevant existing component.
2. Understand how it currently works.
3. Identify the exact requested change.
4. Check whether existing code can be reused.
5. Make the smallest reasonable modification.
6. Check for errors and broken functionality.

Do not scan or rewrite the entire project for a small task.

## 9. Strict Restrictions

Never:
- Add unrequested features.
- Rewrite unrelated components.
- Create unnecessary functions.
- Create unnecessary files.
- Introduce unnecessary dependencies.
- Overcomplicate Tailwind classes.
- Add excessive inline styles.
- Perform unnecessary refactoring.
- Change existing functionality without permission.
- Replace simple solutions with complicated abstractions.

## 10. Code Editing Rules

When modifying existing code:
- Preserve working functionality.
- Preserve existing component structure where practical.
- Keep existing variable names unless there is a reason to change them.
- Avoid deleting code unrelated to the request.
- Do not change content unless requested.
- Explain important structural changes briefly.

## 11. Responsive Development

Every new UI implementation must work on:
- Mobile.
- Tablet.
- Desktop.
- Large desktop.

Use the existing responsive breakpoints and styling conventions.

Check for:
- Horizontal overflow.
- Overlapping elements.
- Broken image proportions.
- Incorrect spacing.
- Unreadable text.
- Navigation issues.

## 12. Final Verification

After implementation:
- Check TypeScript errors.
- Check for broken imports.
- Check responsive layouts.
- Check existing interactions.
- Verify that requested functionality works.
- Avoid unnecessary changes after the implementation is complete.

## 13. Final Instruction

Follow these two files as separate sources of guidance:

- `design.md`: Visual identity, layout, typography, colors, and animations.
- `agent.md`: Code quality, architecture, implementation, and development behavior.

Do not confuse visual sophistication with code complexity.

Build professional interfaces using clean, understandable code.