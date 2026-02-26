# Project Gatekeeper

Frontend prototype for SkyLine Analytics’ interactive login dashboard.

## Overview

The UI is built with modern React (hooks + ES6+) and styled with simple CSS. Since
the backend APIs are not yet available, authentication is mocked.

### Key Features

- **Controlled components:** Inputs tied to state via `useState`.
- **Component architecture:** Reusable `Input`, `Button`, `Card`, `LoginForm`,
  `Dashboard` components.
- **Modern syntax:** Arrow functions, destructuring, template literals used
  throughout.
- **Conditional rendering:** Switch between login form and welcome dashboard
  based on auth state.
- **Form feedback:** Errors shown inline with dynamic CSS classes.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

Use **username** `admin` and **password** `password` to simulate a successful
login. Any other combination displays an error message.

## File Structure

```
src/
├── components/
│   ├── Button.js
│   ├── Card.js
│   ├── Dashboard.js
│   ├── Input.js
│   └── LoginForm.js
├── App.css
├── App.js
├── index.css
└── index.js
```

Additional CSS rules support dynamic classes like `.border-red` and utility
styles.

## Next Steps

- Hook up real authentication when the backend is ready.
- Add form validation, accessibility improvements, and responsive design.

---

This prototype satisfies the Mission "Project Gatekeeper" and demonstrates a
clean, maintainable React structure ready for augmentation.