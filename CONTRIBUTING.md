---


## 📄 `CONTRIBUTING.md`


```markdown
# 🧑‍💻 Contributing Guide – Pokémon Price Tracker


Welcome! This guide outlines how code should be written and structured to maintain consistency across the Pokémon Price Tracker project.


---


## 🛠️ Coding Standards


### ✅ Functional Programming
- Favor **pure functions**, avoid side effects
- Use **composition** and **immutability** where possible
- Abstract logic into utility functions or custom hooks


### 📦 Code Structure
- Separate:
 - UI components
 - Data-fetching
 - Business logic
- Use a clean folder structure:
 - `app/` for routes and views
 - `lib/` for utility functions and scraping logic
 - `components/` for shared UI elements
 - `types/` for global TypeScript types


### 🧠 Type Safety
- Written entirely in **TypeScript**
- Avoid `any` unless absolutely necessary
- Use interfaces and types for all functions, API responses, and props
- Prefer utility types like `Partial`, `Pick`, `Record` to keep types clean


### 🎨 Naming and Formatting
- **camelCase** for variables and functions
- **PascalCase** for components and types
- Use **ESLint + Prettier** for formatting consistency
- File and folder names should match their content

## 🎨 UI/UX Style Guide
- Use **Tailwind CSS** for all layout and styling
- Prioritize **clean, minimal design** with readable spacing
- Support **mobile responsiveness** by default
- Use **standard Tailwind color palette** (e.g., `gray`, `blue`, `yellow`) for UI
- Buttons should be **rounded, medium size**, and use consistent padding
- Cards and modals should have **soft shadows** and **2xl rounded corners**
- Typography:
  - Headings: `text-xl` or `text-2xl`, bold
  - Body text: `text-sm` to `text-base`, normal
- Use **icons or emojis** where helpful (but minimal)

## 🤝 Contributing
This is currently a solo project, but you can review the [CONTRIBUTING.md](./CONTRIBUTING.md) for code standards and future collaboration options.
---


## 🚫 What We’re Skipping (for now)
- No tests required for MVP
- No formal Git workflow (since this is a solo project)
