# Utils

## Purpose
Contain **utility functions** that provide common functionalities used across the application.

## Guidelines
- Keep functions pure and stateless.
- Ensure functions are reusable and well-documented.

## Example
```javascript
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US");
};
```
```

###Notes
- Use `camelCase` for function names.
- Include comments explaining the purpose of the function.
- Handle edge cases and errors gracefully.
- each utils functions related to a specific feature should be in the same file.

