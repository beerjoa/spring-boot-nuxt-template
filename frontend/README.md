# Frontend Implementation Guidelines

This document outlines the architecture, coding standards, and best practices for our Nuxt 3 application.

## 1. Tech Stack & Environment

| Component            | Technology                 | Note                           |
| -------------------- | -------------------------- | ------------------------------ |
| **Framework**        | [Nuxt 3](https://nuxt.com) | SSR Enabled                    |
| **Language**         | TypeScript                 | Strict mode enabled            |
| **Styling**          | Tailwind CSS               | Utility-first CSS              |
| **Icon Set**         | Nuxt Icon / Lucide         | (Recommended)                  |
| **State Management** | Pinia                      | (Recommended for global state) |
| **Package Manager**  | npm                        |                                |

---

## 2. Directory Structure

We follow the standard Nuxt 3 directory conventions with explicit organization rules:

```text
frontend/
├── app.vue                  # Root component
├── components/              # Reusable UI components (Auto-imported)
│   ├── base/                # Atomic components (Buttons, Inputs)
│   └── domain/              # Business-specific components
├── composables/             # Shared logic (Auto-imported)
├── layouts/                 # Page layouts (default.vue, auth.vue)
├── pages/                   # File-based routing
├── public/                  # Static assets (images, fonts)
├── server/                  # Nitro server logic (API routes)
├── types/                   # TypeScript interfaces/types
└── utils/                   # Helper functions (Auto-imported)
```

---

## 3. Data Fetching & Integration

To maintain harmony with the Spring Boot backend, we strictly follow specific fetching patterns.

### Type-Safe API Wrapper

We do **not** use raw `fetch` or `axios`. We use the Nuxt built-in `useFetch` wrapped in a custom composable to enforce type safety and standardized response handling.

- **API Interface**: Must match the backend's `ApiResponse<T>`.
  - See implementation: [api.ts](types/api.ts)
- **Composable**: encapsulating standard headers and error handling.
  - See implementation: [useBackendFetch.ts](composables/useBackendFetch.ts)

**Usage Example:**

```typescript
// Inside a script setup
const { data, error } = await useBackendFetch<HelloResponse>("/api/hello");

if (data.value?.success) {
  console.log(data.value.data.message);
}
```

### Proxy Configuration (CORS Handling)

To avoid CORS issues and simplify environment management, we use **Nitro Proxy**.
requests to `/api/**` are proxied to the backend container.

- See configuration: [nuxt.config.ts](nuxt.config.ts)

```typescript
export default defineNuxtConfig({
  routeRules: {
    "/api/**": { proxy: "http://backend:8080/api/**" },
  },
});
```

---

## 4. Coding Standards

### Composition API

- Use `<script setup lang="ts">` for all components.
- Avoid `Options API`.

### SSR & Hydration

- **No Window Access**: Never access `window`, `document`, or `localStorage` directly in the top-level `setup` script. It will crash the server.
- Use `onMounted` lifecycle hook if browser-specific API is needed.
- Use `useCookie` for token storage (works on both Server & Client).

### Styling

- Use **Tailwind CSS** utility classes for layout and spacing.
- Avoid standard CSS files unless for global resets or complex animations.

### component naming

- Multi-word names: `UserCard.vue`, `NavBar.vue` (PascalCase).
- Base components: `BaseButton.vue`, `BaseInput.vue`.

---

## 5. Development Workflow

1.  **Backend Alignment**: Check `backend/README.md` to understand the DTO structure.
2.  **Define Type**: Add the response interface to `types/api.ts`.
3.  **Implement Page/Component**: Use `useBackendFetch` to retrieve data.
4.  **Handle States**: Handle `pending`, `error`, and `data.success` states explicitly.
