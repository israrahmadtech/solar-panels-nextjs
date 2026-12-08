# Project Rules (Next.js)

> **Purpose:** This document is the authoritative development guide for the Next.js project. Every developer or AI agent working on this codebase **must** read this file before writing any code. The existing codebase is the source of truth. Do not invent architecture. Do not refactor without strong reason.
>
> **Note:** Sections marked `(adjust)` contain defaults. Update them to match the real codebase once confirmed.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Folder Structure](#2-folder-structure)
3. [File and Naming Conventions](#3-file-and-naming-conventions)
4. [Server vs Client Component Rules](#4-server-vs-client-component-rules)
5. [Component Rules](#5-component-rules)
6. [Custom Hooks Rules](#6-custom-hooks-rules)
7. [State Management Rules](#7-state-management-rules)
8. [Data Fetching, TanStack Query and API Rules](#8-data-fetching-tanstack-query-and-api-rules)
9. [Forms and Validation](#9-forms-and-validation)
10. [TypeScript Rules](#10-typescript-rules)
11. [Styling Rules](#11-styling-rules)
12. [Next.js Built-ins (Routing, Image, Fonts, Metadata)](#12-nextjs-built-ins)
13. [Environment Variables and Security](#13-environment-variables-and-security)
14. [Imports and Dependencies](#14-imports-and-dependencies)
15. [Error and Loading Handling](#15-error-and-loading-handling)
16. [Rules for Adding New Features](#16-rules-for-adding-new-features)
17. [Do Not Do This (Anti-Patterns)](#17-do-not-do-this-anti-patterns)

---

## 1. Project Overview

This project is built with the Next.js **App Router**. Describe the product here in a few lines (what it does, who the user roles are, major modules such as auth, dashboards, chat, bookings, payments, notifications).

### Main Technologies `(adjust)`

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Framework — routing, rendering, metadata, middleware |
| React 18/19 | UI library |
| TypeScript | Type safety |
| TanStack Query v5 | Server state for client-side data fetching, caching, mutations |
| Zustand v5(only if must needed) | Global **client** UI state only (auth, modals, sheets, sockets, stepper) |
| React Hook Form v7 | Form state and registration |
| Yup | Form validation schemas |
| Axios | HTTP client (with interceptors) |
| Socket.IO Client | Real-time messaging (client-only) |
| Tailwind CSS | Utility-first styling |
| shadcn/ui (Radix UI) | Headless UI primitives (dialog, drawer, avatar, etc.) |
| class-variance-authority (cva) | Variant-driven component classes |
| tailwind-merge + clsx | Safe class merging via `cn()` utility |
| next-themes | Dark/light theme (no flash on load) |
| Firebase | Push notifications (FCM) — client-only |
| Framer Motion / Motion | Animations (client-only) |
| Lucide React | Icon library |
| react-hot-toast | Toast notifications |
| date-fns / Luxon | Date manipulation |

---

## 2. Folder Structure

The project uses the **App Router** inside `src/`. The `app/` folder holds routing only; real UI and logic live in `components/`, `hooks/`, `lib/`, etc.

```
src/
├── app/                              # Routing layer ONLY (App Router)
│   ├── layout.tsx                    # Root layout — <html>, <body>, fonts, <Providers>
│   ├── providers.tsx                 # "use client" — QueryClientProvider, ThemeProvider, Toaster
│   ├── globals.css                   # Global CSS + Tailwind directives + CSS variables
│   ├── not-found.tsx                 # Global 404
│   ├── error.tsx                     # Global error boundary ("use client")
│   ├── loading.tsx                   # Global loading fallback
│   │
│   ├── (landing)/                    # Route group — public landing pages
│   │   └── page.tsx
│   ├── (auth)/                       # Route group — login, signup, forgot password
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (main)/                       # Route group — protected area
│   │   ├── layout.tsx                # Header, Footer, guards
│   │   ├── (seeker)/                 # Seeker-only routes
│   │   │   ├── home/page.tsx
│   │   │   └── bookings/
│   │   │       ├── page.tsx
│   │   │       └── loading.tsx
│   │   ├── (practitioner)/           # Practitioner-only routes
│   │   └── chats/page.tsx
│   ├── (legal)/                      # Policies, terms, contact
│   └── api/                          # Route handlers (route.ts) — only if truly needed
│
├── components/
│   ├── ui/                           # Reusable generic primitives (shadcn-style)
│   ├── modals/                       # Modal components (dialog-based)
│   ├── Skeletons/                    # Skeleton loading components
│   ├── main/                         # Feature-specific components
│   │   ├── userFlow/
│   │   ├── professionalFlow/
│   │   ├── chats/
│   │   └── notification/
│   ├── auth/                         # Auth-specific components
│   ├── landingPage/                  # Landing page components
│   └── shared/                       # Cross-feature shared components (InactivityChecker, TimePicker...)
│
├── hooks/                            # Custom hooks (all "use client" territory)
│   ├── auth/
│   ├── main/
│   └── (generic utility hooks)
│
├── store/                            # Zustand stores (client UI state ONLY)
├── types/                            # Shared TypeScript types
├── lib/                              # Utilities, helpers, config, validation
│   ├── axiosRequest.ts               # Axios instance with interceptors (client)
│   ├── serverFetch.ts                # fetch wrapper for Server Components (if used)
│   ├── authValidation.ts             # Yup schemas and form input types
│   ├── utils.ts                      # cn() and general helpers
│   ├── constants.ts
│   └── config.ts                     # Public config (socket URL, etc.)
├── firebase/                         # Firebase init (client-only)
└── middleware.ts                     # Route guards at the edge (named proxy.ts in Next.js 16+)

public/                               # Static files served as-is (favicon, firebase-messaging-sw.js, images)
```

### Where to Place New Files

| Type of File | Location |
|---|---|
| New route / page | `src/app/<route-group>/<segment>/page.tsx` (thin) |
| Route-specific loading UI | `loading.tsx` next to that `page.tsx` |
| Route-specific error UI | `error.tsx` next to that `page.tsx` |
| New layout | `layout.tsx` inside the route group/segment |
| New generic UI component | `src/components/ui/` |
| New modal component | `src/components/modals/` |
| New skeleton loader | `src/components/Skeletons/` |
| New feature component | `src/components/main/<flow>/<feature>/` |
| New auth hook | `src/hooks/auth/` |
| New feature hook | `src/hooks/main/` |
| New Zustand store | `src/store/` (only if truly necessary global UI state) |
| New shared TypeScript type | `src/types/` |
| New form validation schema | `src/lib/authValidation.ts` |
| New utility function | `src/lib/utils.ts` or a new named file in `src/lib/` |
| New static constant | `src/lib/constants.ts` |
| Route handler (API endpoint) | `src/app/api/<name>/route.ts` — only if the backend cannot do it |

**Rule:** Do not place components, hooks, or business logic inside `src/app/`. Only Next.js special files (`page`, `layout`, `loading`, `error`, `not-found`, `template`, `route`) belong there. The only exception is a private folder (`_components/`) for a component used by exactly one route.

---

## 3. File and Naming Conventions

### Next.js Special Files
- Must use the exact reserved names, lowercase: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`, `template.tsx`
- Route folder names are **kebab-case**: `forgot-password/`, `my-bookings/`
- Dynamic segments: `[id]`, `[slug]`; catch-all: `[...slug]`
- Route groups use parentheses: `(auth)`, `(main)` — they do not affect the URL
- Private folders use underscore: `_components/` — they are not routable

### Components
- **PascalCase** file names: `BookingCard.tsx`, `UpdateServiceModal.tsx`
- Component function name **must match** the file name
- Use `.tsx` only when the file contains JSX

### Hooks
- **camelCase** prefixed with `use`: `useMe.ts`, `useBookings.ts`
- Use `.ts` for hooks with no JSX, `.tsx` only if JSX is returned
- Returned values use descriptive names: `userData`, `isLoading`, `userError`, `isSuccess`

### Pages
- Always named `page.tsx` inside the route folder
- The default-exported function is named after the page: `export default function BookingsPage() {}`

### Stores (Zustand)
- Follow the existing convention: `useAuthStore.ts`, `modalStore.ts`, `sheetStore.ts`
- Maintain the existing mixed prefix convention; do not rename stores

### Types and Interfaces
- **PascalCase**: `BookingResponse`, `AuthState`, `TypedModal`
- Type-only files use `.ts`

### Utilities / Lib
- **camelCase** for utility functions and files: `parseDate`, `axiosRequest.ts`
- Exported constant arrays use **camelCase**

### Assets
- Images that are imported go in `src/assets/` and are imported as modules (`import logo from "@/assets/logo.png"`) and rendered with `next/image`
- Static files referenced by URL (favicon, service workers, OG images) go in `public/`

### Folder Names
- Feature folders inside `components/` use **camelCase**: `userFlow/`, `bookings/`
- Exception: `Skeletons/` uses PascalCase — preserve this convention

---

## 4. Server vs Client Component Rules

This is the most important Next.js-specific section.

### Default: Server Components
Every component in the App Router is a **Server Component** unless the file starts with `"use client"`. Keep components on the server whenever possible.

### Add `"use client"` ONLY When the File Uses
- `useState`, `useEffect`, `useReducer`, `useRef`, `useContext`
- Event handlers (`onClick`, `onChange`, `onSubmit`)
- Browser APIs (`window`, `document`, `localStorage`, `navigator`)
- TanStack Query hooks, Zustand stores, React Hook Form
- Socket.IO, Firebase, Framer Motion, Radix interactive primitives
- `useRouter`, `usePathname`, `useSearchParams` from `next/navigation`

### Push the Client Boundary Down
Do **not** put `"use client"` on a whole page when only one button needs it. Extract the interactive part into a small client component and keep the page a Server Component.

```tsx
// app/(main)/(seeker)/bookings/page.tsx  — Server Component (no directive)
import BookingTabs from "@/components/main/userFlow/bookings/BookingTabs";

export default function BookingsPage() {
  return <BookingTabs />; // client component handles tabs + queries
}
```

```tsx
// components/main/userFlow/bookings/BookingTabs.tsx
"use client";
// uses useSearchParams + useBookings hook
```

### Rules
- `"use client"` must be the **first line** of the file (before imports)
- A file that imports a hook (`useQuery`, `useStore`, etc.) must itself be `"use client"` or be imported only by client components
- Server Components **cannot** import client-only hooks, and **cannot** be imported into a client component directly (pass them as `children` instead)
- Props passed from a Server to a Client Component must be **serializable** (no functions, class instances, or Dates — use strings/numbers/plain objects)
- Never read `localStorage`, `window`, or `document` during render. Access them inside `useEffect` or event handlers
- Never import server-only code (secrets, DB clients) into a client component. Use `import "server-only"` in such files

### Hydration Safety
- Server HTML and first client render must match. Do not render `Date.now()`, `Math.random()`, or persisted-store values directly during the first render
- For persisted Zustand values (token, role), read them only after mount (e.g., a `hasHydrated` flag or `useEffect`) to avoid hydration mismatch
- Do not use `suppressHydrationWarning` to hide a real mismatch; fix the cause (it is acceptable only on `<html>` for theme class)

---

## 5. Component Rules

### Structure Pattern

Components are named functions exported as default:

```tsx
const ComponentName = () => {
  // hooks
  // local state
  // derived values
  // handlers
  // return JSX
};

export default ComponentName;
```

For components with props:

```tsx
type DeleteModalProps = {
  title: string;
  onConfirm: () => void;
};

const DeleteAlertModal = ({ title, onConfirm }: DeleteModalProps) => {
  // ...
};

export default DeleteAlertModal;
```

Next.js `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, and `not-found.tsx` **must** use a default export.

### Page Components (`app/**/page.tsx`)
- Pages are **thin** — compose feature components and nothing else
- No inline business logic, no API calls, no `useQuery` directly in a page
- Prefer pages as Server Components; delegate interactivity to client components
- Tab/filter state lives in URL search params (see Section 7)

### Layouts (`layout.tsx`)
- Must accept and render `children`
- Layouts persist across navigation and do not re-render — never put per-page state in a layout
- Route guards and shells (Header, Footer) live in route-group layouts
- The root layout is the **only** place with `<html>` and `<body>`

### Reusable UI Components (`src/components/ui/`)
- Built on Radix UI primitives using the shadcn/ui pattern
- Use `cva` for variants
- Always expose and merge `className` via `cn()`
- Interactive primitives need `"use client"`
- Use `React.forwardRef` (or the `ref` prop in React 19) for DOM-forwarding components (Input, Button)

### Modal Components (`src/components/modals/`)
- All modals use the shared `<Modal>` wrapper, which connects internally to `useModalStore`
- All modal components are client components (`"use client"`)
- Each modal is self-contained — reads its own data from the store or props

```tsx
"use client";

const MyModal = () => {
  const { closeModal } = useModalStore((state) => state);
  return (
    <Modal title="..." description="...">
      {/* content */}
    </Modal>
  );
};
```

- To open: `useModalStore.getState().openModal("modal-type-key")` or from the hook
- To pass data: `setModalData(data)` before opening

### Skeleton Components (`src/components/Skeletons/`)
- Pure presentational — no hooks, so they can be Server Components
- Use `animate-pulse` and `bg-gray-300` blocks
- Named as `<FeatureName>Skeleton.tsx`

### Component Composition
- Complex pages break into subcomponents placed in a feature folder under `src/components/main/`
- Example: `app/(main)/(seeker)/bookings/page.tsx` uses `components/main/userFlow/bookings/Upcoming.tsx`, `Completed.tsx`, `BookingCard.tsx`

### Lazy Loading / Code Splitting
- Next.js automatically code-splits per route. Do **not** use `React.lazy()` for pages
- For heavy client-only components (charts, video meeting, rich editors), use `next/dynamic`:

```tsx
import dynamic from "next/dynamic";
const VideoMeeting = dynamic(() => import("@/components/main/chats/VideoMeeting"), {
  ssr: false,
  loading: () => <MeetingSkeleton />,
});
```

- `ssr: false` is allowed only inside a client component
- Do not dynamically import small sub-components

---

## 6. Custom Hooks Rules

### When to Create a Custom Hook
- When a client component needs API data (always wrap TanStack Query in a hook)
- When logic needs to be shared across multiple components
- When socket events need to be registered and cleaned up
- When a component has significant local state + side effects that can be extracted

### Hooks Are Client-Only
Any file that defines or calls a React hook must run on the client. Hooks are called from client components only. Never call a hook inside a Server Component, `page.tsx` (when it is a Server Component), or a `route.ts`.

Add `"use client"` to hook files that are imported directly by Server Components' client wrappers where needed; otherwise ensure the importing component already has the directive.

### Where Hooks Live

| Hook Type | Location |
|---|---|
| Auth and user-related queries | `src/hooks/auth/` |
| Feature queries, mutations, socket hooks | `src/hooks/main/` |
| Generic utility hooks (window size, scroll, etc.) | `src/hooks/` |

### Naming Convention
- Always prefixed with `use`: `useMe`, `useBookings`, `useMessages`, `useSocket`
- Named after what they encapsulate

### Hook Return Pattern
Always return a plain object with named keys:

```tsx
return {
  userData: data,
  isLoading,
  userError: error,
  isSuccess,
};
```

Do NOT return arrays (unless mimicking a React state tuple for very simple cases).

### What Belongs Inside Hooks
- `useQuery`, `useInfiniteQuery`, `useMutation` calls
- Local state that supports the hook
- Socket event registrations and cleanup
- Form logic combined with mutations
- Derived data (e.g., `data?.pages.flatMap(...)`)
- Debounce search logic

### Hook Composition
Hooks can call other hooks. This is the correct pattern (e.g., `useMessages` → `useGlobalSocket` + `useChatSocketEvents`).

### Browser-Only Hooks
Hooks that touch `window`, `localStorage`, or `navigator` (window size, inactivity, clear cache) must only access those APIs inside `useEffect` / handlers and must return a safe default during SSR (e.g., `width: 0` until mounted).

---

## 7. State Management Rules

### 1. Local Component State (`useState`)
For UI-only state that does not need to leave the component.

### 2. URL / Search Params State
Use `useSearchParams` (from `next/navigation`) for tab selection and filter state that should be bookmarkable. To change it, use `router.push` / `router.replace` with a new query string.

```tsx
"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

const searchParams = useSearchParams();
const router = useRouter();
const pathname = usePathname();
const currentTab = searchParams.get("tab") || "upcoming";

const setTab = (tab: string) => {
  const params = new URLSearchParams(searchParams.toString());
  params.set("tab", tab);
  router.replace(`${pathname}?${params.toString()}`);
};
```

**Rule:** A component using `useSearchParams` must be rendered inside a `<Suspense>` boundary (or the route needs `loading.tsx`), otherwise the production build can fail or deopt to client rendering.

On Server Component pages, you may read `searchParams` from page props instead (it is a Promise in recent Next.js versions — `await` it).

### 3. Server State — TanStack Query
**All client-side API data, loading/error states, caching, and mutations MUST go through TanStack Query.** Never manually manage API response data in Zustand or `useState`.

### 4. Global UI State — Zustand (Strictly Scoped)
Zustand is used ONLY for truly global **client** UI state: auth/session flags, modals, sheets, socket instance, stepper progress.

**Rules:**
- Do NOT create a new Zustand store unless there is a clear, cross-component UI concern that cannot be solved with local state, URL params, props, or TanStack Query
- Stores are only used inside client components and hooks
- Never mutate or read a global store inside a Server Component
- Persisted stores (`persist` middleware) must handle hydration: do not render persisted values on first paint without a `hasHydrated` guard

### Typed Modal and Sheet Pattern
When adding a new modal or sheet:
1. Add the new string to `TypedModal` in `modalStore` or `sheetType` in `sheetStore`
2. Create the modal component in `src/components/modals/`
3. Register it in the modal renderer (mounted once inside `providers.tsx` or the main layout)

---

## 8. Data Fetching, TanStack Query and API Rules

### Choose the Right Fetching Strategy

| Situation | Use |
|---|---|
| Public/SEO content, initial page data that needs no user interaction | Server Component with `fetch` (via `lib/serverFetch.ts`) |
| Authenticated, interactive, paginated, polling, or real-time data | TanStack Query in a custom hook (client) |
| Mutations (create, update, delete) | `useMutation` in a custom hook |
| Data needed on the server **and** reused on the client | Prefetch on the server + `HydrationBoundary` (only if already adopted in the project) |

**Rule:** Match the existing pattern for the feature. Do not mix server fetching and TanStack Query for the same data without a reason.

### QueryClient Setup
The `QueryClient` is created **once per browser session inside a client `Providers` component** using `useState` (never at module level, which would leak cache between requests on the server):

```tsx
// app/providers.tsx
"use client";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
```

### Axios Instance
**Always use `axiosRequest` from `src/lib/axiosRequest.ts`** for authenticated client requests. Never import raw `axios` for authenticated calls.

- `baseURL` comes from `NEXT_PUBLIC_API_BASE_URL`
- Request interceptor auto-attaches `Bearer ${token}` from `useAuthStore`
- Response interceptor handles account-inactive / account-deleted / 401 globally
- Exception: initial unauthenticated calls (e.g., first signup step) may use raw `axios` — only where already established

### Server-Side Fetching
- Use the native `fetch` in Server Components (not Axios)
- Set caching explicitly: `{ cache: "no-store" }` for user-specific data, `{ next: { revalidate: N } }` for public cached data
- Never forward a user token from client storage to the server by hand; use cookies if the project authenticates server-side

### Query Pattern (Read Data)

```tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["query-key"],
  queryFn: async () => {
    const response = await axiosRequest.get("/endpoint");
    return response.data?.data;
  },
  enabled: !!someCondition,
});
```

### Infinite Query Pattern (Cursor-Based Pagination)

```tsx
const { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
  queryKey: ["query-key"],
  queryFn: async ({ pageParam = null }) => {
    const response = await axiosRequest.get(`/endpoint?cursor=${pageParam}`);
    return response.data;
  },
  getNextPageParam: (lastPage) => lastPage?.data?.nextCursor ?? undefined,
  initialPageParam: null,
});

const items = data?.pages.flatMap((page) => page.data?.items) ?? [];
```

### Mutation Pattern

```tsx
const myMutation = useMutation({
  mutationFn: (formData: MyPayload) => axiosRequest.put("/endpoint", formData),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["related-key"] });
    toast.success("Success message");
  },
  onError: (error: any) => {
    toast.error(error?.response?.data?.message || "Something went wrong");
  },
});

myMutation.mutate(payload);
myMutation.isPending; // use for loading state
```

### Query Key Conventions `(adjust)`

| Data | Query Key |
|---|---|
| Current logged-in user | `["user"]` |
| All professionals/users | `["all-user"]` |
| Bookings | `["bookings", status, currentPage]` |
| Chat conversations | `["chat-users"]` |
| Messages | `["messages", chatId]` |
| Notifications | `["notifications"]` |
| Notification count | `["notification-count"]` |
| Reviews | `["reviews"]` |
| Single user by ID | `["user", id]` |
| Earnings | `["finance"]` |
| Wallet | `["wallets"]` |
| Withdrawal requests | `["requests", requestStatus, page]` |

**Rule:** Query keys that include filter parameters (status, page, id) must include them in the key array.

### Cache Invalidation
Always invalidate the relevant query key after a successful mutation. When a mutation changes data that a **Server Component** rendered, also call `router.refresh()` so the server-rendered part updates.

### Optimistic Updates
For real-time features (chat), use `queryClient.setQueryData` to update the cache directly. Follow the existing pattern in the codebase.

### Prefetching
Use `queryClient.prefetchInfiniteQuery` / `prefetchQuery` for data needed soon (e.g., chat users prefetched in the header). Next.js `<Link>` also prefetches routes automatically.

### Server Actions
Do **not** introduce Server Actions (`"use server"`) unless the team has agreed to adopt them. The default write path is `useMutation` + `axiosRequest`.

### Route Handlers (`app/api/**/route.ts`)
- Use only when a server-side proxy, webhook receiver, or secret-holding operation is required (e.g., Stripe webhook, hiding a private key)
- Do not duplicate backend endpoints that already exist
- Validate input and return proper status codes with `NextResponse.json(...)`

### Server State Rules
- Do NOT store API data in Zustand
- Do NOT use `useState` for API response data
- Do NOT duplicate server state — use the existing `useQuery` return value directly

---

## 9. Forms and Validation

### Form Library
**React Hook Form v7** is used for all forms. Form components are **client components** (`"use client"`).

```tsx
const {
  register,
  handleSubmit,
  setValue,
  watch,
  formState: { errors },
} = useForm<MyFormInputs>({
  resolver: yupResolver(mySchema),
  defaultValues: { /* ... */ },
});
```

### Validation Library
**Yup** is used for all validation schemas.

- Shared schemas and their TypeScript input types are in `src/lib/authValidation.ts`
- Modal-specific schemas may be defined locally
- Schema naming: `<formName>Schema` (e.g., `loginSchema`)
- Input type naming: `<FormName>Inputs` (e.g., `LoginFormInputs`)

### Schema Pattern

```ts
export type MyFormInputs = {
  fieldName: string;
};

export const mySchema = yup.object({
  fieldName: yup.string().trim().required("Field is required"),
});
```

### Form Submission Pattern

```tsx
const onSubmit = (data: MyFormInputs) => {
  myMutation.mutate(data);
};

<form onSubmit={handleSubmit(onSubmit)}>
  <Input {...register("fieldName")} />
  {errors.fieldName && (
    <p className="mt-1 text-sm text-red-500">{errors.fieldName.message}</p>
  )}
  <Button type="submit" disabled={myMutation.isPending}>Submit</Button>
</form>
```

### FormData for File Uploads
When a form includes files, convert to `FormData` before sending:

```tsx
const formData = new FormData();
formData.append("fieldName", value.fieldName ?? "");
if (file) formData.append("profileImage", file);
myMutation.mutate(formData);
```

### Multi-Step Forms
Multi-step flows (e.g., signup) track the current step with a Zustand store. Each step component is a self-contained client form that calls `next()` after a successful mutation. Step data persisted between steps must not break SSR (guard with hydration check).

### Navigation After Submit
Use `useRouter().push()` / `replace()` from `next/navigation` after success. Use `replace` after login/logout so the user cannot go "back" into a protected/guest screen.

---

## 10. TypeScript Rules

### Types vs Interfaces
- **Interfaces** for object shapes, props, API responses
- **Types** for unions, discriminated unions, simple aliases

```tsx
interface BookingResponse {
  id: string;
  status: string;
}

export type TypedModal = "forgot-password" | "update-service";
export type Status = "upcoming" | "completed" | "cancelled";
```

### Props Typing
- Inline type definitions for component-specific props
- Shared types in `src/types/`
- Children typing: `children: React.ReactNode`

### Next.js Typing
- Page props with dynamic params: in recent Next.js versions `params` and `searchParams` are **Promises**; type and `await` them accordingly
- Metadata: `import type { Metadata } from "next"`
- Layout props: `{ children: React.ReactNode }`

```tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
}
```

### API Response Typing
- Where specific types exist, use them
- In new code, prefer specific types over `any`

### `@ts-ignore` / `@ts-expect-error`
Only for third-party library issues. Always add a comment explaining why. Prefer `@ts-expect-error`.

### Strictness
Do not disable `strict` mode or silence the build with `ignoreBuildErrors` / `ignoreDuringBuilds` in `next.config`.

---

## 11. Styling Rules

### Primary System: Tailwind CSS
All styling uses Tailwind utility classes directly in JSX. Tailwind `content` paths must include `./src/**/*.{ts,tsx}`.

### Custom Color Tokens `(adjust)`

| Token | Usage |
|---|---|
| `bg-purpleColor` | Primary brand purple (`#712A8F`) |
| `bg-background` | Page background (dark/light via CSS var) |
| `bg-card` | Card background |
| `bg-muted` | Muted/subtle backgrounds |
| `bg-softBackground` | Soft page background |
| `bg-purpleAccentSoft` | Soft purple tint |
| `text-foreground` | Primary text |
| `text-muted-foreground` | Secondary/muted text |
| `border-border` | Standard border |
| `bg-destructive` | Error/destructive red |

**Always use semantic tokens instead of hardcoded colors.**

### Dark Mode
Dark mode uses the `dark` class on `<html>`, managed by **next-themes** (`ThemeProvider` inside `providers.tsx`, with `attribute="class"`). Add `suppressHydrationWarning` to `<html>` in the root layout. CSS variables in `globals.css` have both `:root` and `.dark` variants. Use semantic tokens for automatic dark mode support.

Components that depend on the current theme value (`useTheme`) must wait until mounted before rendering theme-specific UI to avoid mismatch.

### Typography
- Load fonts with **`next/font`** (e.g., `next/font/google`), never with a `<link>` tag or CSS `@import`
- Apply the font class in the root layout `<body>`

```tsx
import { Outfit } from "next/font/google";
const outfit = Outfit({ subsets: ["latin"] });
// <body className={outfit.className}>
```

### The `cn()` Utility
Always use `cn()` from `src/lib/utils.ts` for merging conditional Tailwind classes:

```tsx
import { cn } from "@/lib/utils";
<div className={cn("base-classes", condition && "conditional-class", className)} />
```

### Custom Breakpoints
Use the project's custom breakpoints (e.g., `tb:` at `992px`) as defined in `tailwind.config`.

### Button Variants
The `Button` component (`src/components/ui/button.tsx`) has: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`, `purple`.

**Use `variant="purple"` for all primary CTAs.**

### Global CSS (`app/globals.css`)
- Tailwind directives at top
- CSS variable definitions in `@layer base`
- Third-party overrides at bottom
- Global CSS may only be imported in the root layout (`app/layout.tsx`)

Do NOT add utility-level styles to `globals.css`. Use Tailwind classes in JSX.

### CSS Modules / styled-jsx
Do not introduce CSS Modules, styled-components, or styled-jsx. Tailwind is the only styling system.

---

## 12. Next.js Built-ins

### Navigation
- Internal links: **always `next/link`** (`<Link href="/path">`) — never `<a href>` for internal routes
- Programmatic navigation: `useRouter()` from **`next/navigation`** (not `next/router`)
- Active link / current path: `usePathname()`
- Server-side redirects: `redirect()` from `next/navigation` (Server Components, Route Handlers)
- Do not use `window.location.href` for navigation (exception: forcing a full reload after clearing auth state)
- Never import from `next/router` — it belongs to the Pages Router

### Images
- Use **`next/image`** (`<Image>`) for all content images, with `width`/`height` or `fill` and a meaningful `alt`
- Remote image domains must be whitelisted in `next.config` (`images.remotePatterns`)
- Add `priority` only to above-the-fold hero/LCP images
- Plain `<img>` is allowed only for tiny inline SVG icons or user-uploaded blob previews

### Metadata and SEO
- Define metadata with the Metadata API: `export const metadata: Metadata = {...}` or `generateMetadata()` in `layout.tsx` / `page.tsx` (Server Components only)
- Every public page must have a `title` and `description`
- Do not use `next/head` (Pages Router) and do not put `<title>` or `<meta>` manually in components
- Client components cannot export metadata; put it in the parent server `page.tsx` or `layout.tsx`

### Loading, Error and Not Found UI
- `loading.tsx` — automatic Suspense fallback for a route segment (use the matching skeleton component)
- `error.tsx` — must be `"use client"`; receives `{ error, reset }`
- `not-found.tsx` — use with `notFound()` for missing resources

### Route Protection
- Route guards are enforced in `middleware.ts` (named `proxy.ts` in Next.js 16+) using the auth cookie, and again in the route-group layout / client guard component for role checks
- Middleware must stay lightweight: no heavy libraries, no database calls
- Define the `matcher` explicitly and exclude `_next/static`, `_next/image`, and `public` files
- Client-side hiding of a page is **not** security; the backend must still authorize

### Third-Party Scripts
Use `next/script` (`<Script>`) for external scripts with an appropriate `strategy`. Do not add raw `<script>` tags.

### Service Worker (FCM)
`firebase-messaging-sw.js` must live in `public/` so it is served from the site root. Firebase `getMessaging` and Notification APIs are called only inside client effects.

### Rendering Behavior
Do not add `export const dynamic`, `revalidate`, or `runtime` segment config unless required, and add a comment explaining why when you do.

---

## 13. Environment Variables and Security

- Variables exposed to the browser **must** start with `NEXT_PUBLIC_` (e.g., `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SOCKET_URL`)
- Secrets (private API keys, Stripe secret key, service account credentials) must **never** use the `NEXT_PUBLIC_` prefix and may only be read in Server Components, Route Handlers, or middleware
- Access env via `process.env.NAME` (not `import.meta.env` — that is Vite)
- Never hard-code API base URLs, keys, or tokens in source files; use `src/lib/config.ts` for public values
- `.env.local` is never committed; keep `.env.example` updated with variable names (no real values)
- Do not log tokens or user data to the console in production code
- Do not use `dangerouslySetInnerHTML` with unsanitized content
- Token storage: follow the existing auth approach (persisted Zustand/localStorage or cookies). Do not change the auth storage strategy without approval

---

## 14. Imports and Dependencies

### Import Ordering
1. `"use client"` directive (if needed) — always first line
2. React and React utilities
3. Next.js imports (`next/link`, `next/image`, `next/navigation`, ...)
4. Third-party libraries
5. Internal imports (stores, hooks, lib utilities)
6. Component imports
7. Type imports

### Path Aliases
Use the **`@/` alias** (mapped to `src/` in `tsconfig.json`) for all internal imports. Avoid long relative paths like `../../../`.

```tsx
// Correct
import axiosRequest from "@/lib/axiosRequest";

// Avoid
import axiosRequest from "../../../lib/axiosRequest";
```

Relative imports are acceptable only for files in the same folder (`./BookingCard`).

### Core Dependencies to Always Reuse

| Need | Existing Solution |
|---|---|
| Client HTTP requests | `axiosRequest` from `src/lib/axiosRequest.ts` |
| Server HTTP requests | Native `fetch` (via `src/lib/serverFetch.ts` if present) |
| Date formatting | `date-fns` or `Luxon` |
| Icons | `lucide-react` |
| Animations | `framer-motion` / `motion` |
| UI primitives | Radix UI (via `src/components/ui/`) |
| Toast notifications | `react-hot-toast` |
| Form management | `react-hook-form` + `yup` |
| Class merging | `cn()` from `src/lib/utils.ts` |
| Images | `next/image` |
| Links / navigation | `next/link`, `next/navigation` |
| Fonts | `next/font` |
| Theme | `next-themes` |
| Pagination | Existing `PaginationComponent` |

Do NOT add a new dependency if an existing one already solves the problem.

### Libraries That Need Client-Only Care
Packages that use `window`/`document` on import (Socket.IO client init, Firebase messaging, some chart/video libraries, antd components in some setups) must be imported only in client components and, if they crash on import during SSR, loaded with `next/dynamic` and `ssr: false`.

---

## 15. Error and Loading Handling

### Loading States
- Route-level: add `loading.tsx` next to `page.tsx` that renders the matching skeleton
- Component-level (TanStack Query): check `isLoading` and render a skeleton from `src/components/Skeletons/`

```tsx
if (isLoading) return <BookingSkeleton />;
```

- For inline cases, render `null` or a `LucideLoaderCircle` spinner in buttons

### Error States
- Mutation errors: `toast.error(error?.response?.data?.message || "Fallback")`
- 401 / account-status errors: handled globally via the axios interceptor → unauthorized modal
- Route-level unexpected errors: `error.tsx` (client component with a retry button calling `reset()`)
- Missing resource: call `notFound()` and provide `not-found.tsx`

### User Feedback
All async actions must provide feedback:
- Success: `toast.success("...")`
- Error: `toast.error("...")`
- `Toaster` is mounted once in `providers.tsx`

### Disabled States During Loading
Always disable buttons during pending mutations:

```tsx
<Button disabled={myMutation.isPending} type="submit">Submit</Button>
```

### Empty States
Handle empty arrays inline in rendering components.

### Authentication Guards
- Edge-level: `middleware.ts` / `proxy.ts` (redirect unauthenticated users, redirect logged-in users away from auth pages)
- Layout-level: route-group layouts / guard client components for role checks (seeker vs practitioner)
- Guards use `useMe` (TanStack Query) + `useAuthStore` (Zustand) on the client
- Inactivity is monitored by a client `InactivityChecker` component mounted in the main layout

---

## 16. Rules for Adding New Features

### Step 1: Analyze Existing Similar Functionality
Find the closest existing feature and understand the full flow: route → page → component → hook → API call → store interaction.

### Step 2: Identify What Can Be Reused
- Existing hook for similar data?
- Existing skeleton, modal, or UI component?
- Existing validation schema?
- Existing query key?
- Existing layout / route group?

### Step 3: Decide Server vs Client
- Does this part need state, effects, events, or browser APIs? → client component
- Is it static/SEO content or a plain data display? → keep it a Server Component
- Keep the client boundary as small as possible

### Step 4: Add TypeScript Types (if new)
- New API response shapes → `src/types/`
- New form type + schema → `src/lib/authValidation.ts` (or locally if single-use)

### Step 5: Create the Custom Hook
- In `src/hooks/auth/` or `src/hooks/main/`
- Use `useQuery`, `useInfiniteQuery`, or `useMutation` via `axiosRequest`
- Follow query key conventions from Section 8
- Implement `onSuccess` (invalidate + toast) and `onError` (toast)
- Return a clean named object

### Step 6: Create the UI Component(s)
- Place in the correct subfolder under `src/components/main/`
- Add `"use client"` where required
- Modals → `src/components/modals/` + add type to `modalStore`
- Sheets → appropriate feature folder + add type to `sheetStore`
- Create a skeleton in `src/components/Skeletons/` if a loading state is needed
- Use `<Button variant="purple">` for primary actions
- Use semantic color tokens

### Step 7: Create the Route (if new page)
- Create `page.tsx` in the correct route group under `src/app/`
- Keep it thin — compose feature components only
- Add `loading.tsx` (and `error.tsx` if needed) for the segment
- Add metadata (`metadata` or `generateMetadata`) for public pages
- Update `middleware.ts` / `proxy.ts` matcher or guard logic if the route is protected
- Add navigation links with `next/link`

### Step 8: Wire Up Modal/Sheet (if applicable)
- Modal → add to `TypedModal`, open via `openModal("type")`
- Sheet → add to `sheetType`, open via `openSheet("type")`

### Step 9: Handle Loading, Errors, and Empty States
- Skeleton during loading
- `toast.error` on failure
- `toast.success` on success
- Disable buttons during `isPending`
- Handle empty array case in list renderings

### Step 10: Verify Build
- Run `npm run lint` and `npm run build` — `next build` catches server/client boundary errors, missing Suspense for `useSearchParams`, and type errors that `next dev` may not show
- Test with a hard refresh (SSR) and with client-side navigation; check the console for hydration warnings
- Do NOT refactor unrelated files as part of the feature

---

## 17. Do Not Do This (Anti-Patterns)

### Do Not Put `"use client"` on Everything
Marking whole pages or layouts as client components throws away Server Component benefits. Extract only the interactive leaf.

### Do Not Use Hooks or Browser APIs in Server Components
No `useState`, `useEffect`, `useQuery`, Zustand, `window`, or `localStorage` in a file without `"use client"`.

### Do Not Use the Pages Router APIs
No `next/router`, `getServerSideProps`, `getStaticProps`, `next/head`, or a `pages/` folder. This project uses the App Router only.

### Do Not Introduce Unnecessary Global State
Zustand is only for cross-cutting UI concerns. Use TanStack Query, local state, URL params, or props instead.

Bad:
```tsx
const useBookingStore = create((set) => ({
  bookings: [],
  setBookings: (bookings) => set({ bookings }),
}));
```

Good:
```tsx
const useBookings = ({ status }) => useQuery({ queryKey: ["bookings", status], ... });
```

### Do Not Create the QueryClient at Module Level
It will be shared across server requests. Create it with `useState` inside the client `Providers` component.

### Do Not Duplicate Server State Outside TanStack Query
Never copy API data into `useState` or Zustand.

### Do Not Create Duplicate Components
Before creating anything, check if it already exists. Reuse `Modal`, `PaginationComponent`, skeletons, etc.

### Do Not Import Axios Directly for Authenticated Requests
Always use `axiosRequest`. Raw `axios` bypasses the auth token interceptor and global error handling.

### Do Not Add Query Logic Directly Inside Page or UI Components
All `useQuery`, `useInfiniteQuery`, and `useMutation` calls belong inside custom hooks.

### Do Not Put Components or Logic Inside `src/app/`
`app/` is for routing files. Components go to `src/components/`, hooks to `src/hooks/`.

### Do Not Use `<a>` for Internal Links or `<img>` for Content Images
Use `next/link` and `next/image`.

### Do Not Use `React.lazy` for Pages
Next.js splits routes automatically. Use `next/dynamic` for heavy client-only components.

### Do Not Read `localStorage` / Persisted Store During Render Without a Hydration Guard
This causes hydration mismatches and flicker.

### Do Not Expose Secrets
Never prefix secrets with `NEXT_PUBLIC_`. Never import server-only code into client components.

### Do Not Hard-Code Base URLs
Use `process.env.NEXT_PUBLIC_API_BASE_URL` (via `axiosRequest`) or `src/lib/config.ts`.

### Do Not Use `import.meta.env`
That is Vite syntax. Use `process.env.NEXT_PUBLIC_*`.

### Do Not Change the Folder Architecture Without Strong Reason
The existing structure is deliberate. Adding new top-level folders or moving files requires a compelling reason.

### Do Not Perform Unrelated Refactoring While Implementing a Feature
Document issues in unrelated files separately.

### Do Not Add Dependencies for Things Already Covered
Verify the existing stack before installing anything.

### Do Not Skip Error Handling in Mutations
Every `useMutation` must have an `onError` handler that calls `toast.error(...)`.

### Do Not Use `any` Unnecessarily in New Code
Prefer specific TypeScript types.

### Do Not Silence Build Errors
No `ignoreBuildErrors`, `ignoreDuringBuilds`, or blanket `eslint-disable` to make the build pass.

### Do Not Register Socket Event Listeners Without Cleanup
Listeners in `useEffect` must return a cleanup function calling `socket.off(...)`. Initialize sockets only on the client.

### Do Not Open Modals With Local `isOpen` State
The project uses the centralized `useModalStore` for all modal management.

### Do Not Rely on Client-Side Guards for Security
Hiding a route in the UI does not protect data. Enforce access in middleware and on the backend.

---

*Update this file whenever significant architectural decisions are made. Replace every `(adjust)` section and `[PROJECT_NAME]` placeholder with the real project details after reviewing the codebase.*
