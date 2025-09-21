<br>
<p align="center">
  <img src="https://raw.githubusercontent.com/oedotme/generouted/main/logo.svg" alt="generouted" width="280"/>
</p>

<p align="center">
  <a href="https://npmjs.com/package/generouted"><img src="https://img.shields.io/npm/v/generouted.svg" alt="npm version"/></a>
  <a href="https://npmjs.com/package/generouted"><img src="https://img.shields.io/npm/l/generouted.svg?color=blue" alt="license"/></a>
  <a href="https://stackblitz.com/github/csc290-2025/generouted-vite-example/tree/main/explorer?file=package.json"><img src="https://img.shields.io/badge/Explorer-StackBlitz-blue" alt="StackBlitz Explorer"/></a>
  <a href="https://stackblitz.com/github/csc290-2025/generouted-vite-example/tree/main/example?file=package.json"><img src="https://img.shields.io/badge/Example-Live-green" alt="Live Example"/></a>
</p>

<p align="center">
  <a href="https://npmjs.com/package/generouted"><img src="https://img.shields.io/npm/dm/generouted.svg" alt="downloads per month"/></a>
  <a href="https://npmjs.com/package/generouted"><img src="https://img.shields.io/npm/dt/generouted.svg" alt="total downloads"/></a>
</p>

# Generouted

Generated file-based routes for [Vite](https://vitejs.dev)

This repository is based on [Generouted](https://github.com/oedotme/generouted) by [Omar Elhawary](https://github.com/oedotme). The authentication examples and documentation have been added to demonstrate protected route patterns with Generouted's file-based routing system.

## Quick Links

| Resource                  | Link                                                                                                             | Description                                                        |
|---------------------------|------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|
| **Explorer (StackBlitz)** | [Open →](https://stackblitz.com/github/csc290-2025/generouted-vite-example/tree/main/explorer?file=package.json) | Interactive playground to show how layout and file convention work |
| **Live Example**          | [Open →](https://stackblitz.com/github/csc290-2025/generouted-vite-example/tree/main/example?file=package.json)  | Actual implementation of Generouted in a real project              |


## Conventions

### File and directories naming and conventions

- Routes declaration at `src/pages`
- Supports `.tsx`, `.jsx` and `.mdx` file extensions
- Optional `src/pages/_app.tsx` for an **app level layout**
- Optional `src/pages/404.tsx` for a **custom not-found page**

#### Index routes

- `src/pages/index.tsx` → `/`
- `src/pages/posts/index.tsx` → `/posts`

#### Nested routes

- `src/pages/posts/2022/index.tsx` → `/posts/2022`
- `src/pages/posts/2022/resolutions.tsx` → `/posts/2022/resolutions`

#### Dynamic routes

- `src/pages/posts/[slug].tsx` → `/posts/:slug`
- `src/pages/posts/[slug]/tags.tsx` → `/posts/:slug/tags`
- `src/pages/posts/[...all].tsx` → `/posts/*`

#### Nested layouts

- By defining `_layout.tsx` in any nested directory → `src/pages/posts/_layout.tsx`
- **Requires** using an `<Outlet />` component to render layout children
- All the files within the `src/pages/posts/` directory in this case, will be wrapped with that layout

#### Nested URLs without nested layouts

- Route file should be outside of the nested layout directory
- Include **dots** `.` between the segments to be converted to forward slashes
- `src/pages/posts.nested.as.url.not.layout.tsx` → `/posts/nested/as/url/not/layout`

#### Pathless layouts

- Similar to nested layouts for layout definition
- By wrapping the parent directory with **parentheses** `()`
- `src/pages/(auth)/_layout.tsx`
- `src/pages/(auth)/login.tsx` → `/login`
- Layout parent directory name is not included in the routes paths

#### Global modals

- By **prefixing** the file name with a **plus sign** `+` _(thinking the modal is an extra route overlaying the current route)_
- Modals navigation available via the `useModals()` hook
- `src/pages/+info.tsx` → `/info`
- `src/pages/+checkout/+details.tsx` → `/checkout/details`
- `src/pages/+checkout/+payment.tsx` → `/checkout/payment`

#### Optional segments

- By **prefixing** a route segment with a **minus sign** `-` _(thinking the segment can be subtracted or removed from the route path)_
- `src/pages/-en/about.tsx` → `/en?/about` → `/en/about`, `/about`
- `src/pages/-[lang]/about.tsx` → `/:lang?/about` → `/en/about`, `/fr/about`, `/about`

#### Ignored routes

- Any directory or file starts with an **underscore** `_` will be **ignored**
- `src/pages/_ignored.tsx`
- `src/pages/posts/_components/button.tsx`
- `src/pages/posts/_components/link.tsx`

<br>

### Page exports

- **Required** page component `export default Component() {...}`
- Optional page loader function `export const Loader = () => {...}`
- Optional page action function `export const Action = () => {...}`
- Optional suspense-based pending component `export const Pending = () => {...}`
- Optional error boundary component `export const Catch = () => {...}`

<br>

### Example

<details>
<summary><b>Directory structure</b></summary>

<br>

```shell
src/pages
├── (auth)
│   ├── _layout.tsx
│   ├── login.tsx
│   └── register.tsx
├── blog
│   ├── _components
│   │   ├── button.tsx
│   │   └── comments.tsx
│   ├── [...all].tsx
│   ├── [slug].tsx
│   ├── _layout.tsx
│   ├── index.tsx
│   └── tags.tsx
├── docs
│   ├── -[lang]
│   │   ├── index.tsx
│   │   └── resources.tsx
│   └── -en
│       └── contributors.tsx
├── +info.tsx
├── 404.tsx
├── _app.tsx
├── _ignored.tsx
├── about.tsx
├── blog.w.o.layout.tsx
├── dashboard.tsx
├── profile.tsx
└── index.tsx
```

</details>

<details open="true">
<summary><b>Overview</b></summary>

<br>

| File                            | Path                     | Convention                            |
|:--------------------------------|:-------------------------|:--------------------------------------|
| `(auth)/_layout.tsx`            |                          | Pathless Layout group                 |
| `(auth)/login.tsx`              | `/login`                 | Regular route                         |
| `(auth)/register.tsx`           | `/register`              | Regular route                         |
| `blog/_components/button.tsx`   |                          | Ignored route by an ignored directory |
| `blog/_components/comments.tsx` |                          | Ignored route by an ignored directory |
| `blog/[...all].tsx`             | `/blog/*`                | Dynamic catch-all route               |
| `blog/[slug].tsx`               | `/blog/:slug`            | Dynamic route                         |
| `blog/_layout.tsx`              |                          | Layout for `/blog` routes             |
| `blog/index.tsx`                | `/blog`                  | Index route                           |
| `blog/tags.tsx`                 | `/blog/tags`             | Regular route                         |
| `docs/-[lang]/index.tsx`        | `/docs/:lang?/index`     | Optional dynamic route segment        |
| `docs/-[lang]/resources.tsx`    | `/docs/:lang?/resources` | Optional dynamic route segment        |
| `docs/-en/contributors.tsx`     | `/docs/en?/contributors` | Optional static route segment         |
| `+info.tsx`                     | `/info`                  | Modal route                           |
| `404.tsx`                       | `*`                      | Custom `404` _(optional)_             |
| `_app.tsx`                      |                          | Custom `app` layout _(optional)_      |
| `_ignored.tsx`                  |                          | Ignored route                         |
| `about.tsx`                     | `/about`                 | Regular route                         |
| `blog.w.o.layout.tsx`           | `/blog/w/o/layout`       | Route without `/blog` layout          |
| `dashboard.tsx`                 | `/dashboard`             | Protected route                       |
| `profile.tsx`                   | `/profile`               | Protected route                       |
| `index.tsx`                     | `/`                      | Index route                           |

</details>

<br>

## API

### Routing

Via [`@generouted/react-router`](/packages/react-router) or [`@generouted/solid-router`](/packages/solid-router)

- `<Routes />` — file-based routing component to be render in the app entry
- `routes` — file-based routes tree/object used by default at `<Routes />` component

### Plugins

Via `@generouted/react-router/plugin` or `@generouted/solid-router/plugin`

- Vite plugin for type generation and initializing type-safe components/hooks/utils
- Generates `src/router.ts` file
- Exports type-safe `<Link>`, `<Navigate>`, `useModals()`, `useNavigate()`, `useParams()`, `redirect()`, etc.
- Check out [`@generouted/react-router` docs](/packages/react-router) or [`@generouted/solid-router` docs](/packages/solid-router) for more details

<br>

## Examples

### Authentication with Protected Routes

This repository demonstrates how to implement authentication with protected routes using Generouted's file-based routing system.

#### Features

- **Protected Routes**: Routes that require authentication (`/dashboard`, `/profile`)
- **Public Routes**: Routes that redirect authenticated users (`/login`, `/register`)
- **Automatic Redirects**: Based on authentication state and current route
- **Type-Safe Routing**: Full TypeScript support with generated route types
- **Pathless Layout Groups**: Authentication pages grouped under `(auth)` folder

#### Implementation

The authentication example uses a centralized approach with a `Redirects` component that handles all route protection logic:

```typescript jsx
// src/config/redirects.tsx
const PRIVATE: Path[] = ['/dashboard', '/profile']
const PUBLIC: Path[] = ['/login', '/register']

export const Redirects = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth()
  const location = useLocation()

  const authenticatedOnPublicPath = auth.active && PUBLIC.includes(location.pathname as Path)
  const unAuthenticatedOnPrivatePath = !auth.active && PRIVATE.includes(location.pathname as Path)

  if (authenticatedOnPublicPath) return <Navigate to="/dashboard" replace />
  if (unAuthenticatedOnPrivatePath) return <Navigate to="/login" replace />

  return <>{children}</>
}
```

#### File Structure

```
src/
├── context/
│   └── auth.tsx              # Authentication context
├── config/
│   └── redirects.tsx         # Route protection logic
└── pages/
    ├── (auth)/               # Pathless layout group
    │   ├── _layout.tsx       # Shared auth layout
    │   ├── login.tsx         # /login (public route)
    │   └── register.tsx      # /register (public route)
    ├── _app.tsx              # Root layout with auth providers
    ├── index.tsx             # / (neutral route)
    ├── dashboard.tsx         # /dashboard (protected route)
    └── profile.tsx           # /profile (protected route)
```

#### Route Behavior

| Route        | Authenticated            | Unauthenticated             | Action      |
|--------------|--------------------------|-----------------------------|-------------|
| `/`          | Show home with user info | Show home with login prompt | No redirect |
| `/dashboard` | Show dashboard           | Redirect to `/login`        | Protected   |
| `/profile`   | Show profile             | Redirect to `/login`        | Protected   |
| `/login`     | Redirect to `/dashboard` | Show login form             | Public only |
| `/register`  | Redirect to `/dashboard` | Show register form          | Public only |

#### Demo

Both the `example/` and `explorer/` directories include working authentication demos:

- **Demo credentials**: `demo@example.com` / `password`
- **Interactive explorer**: Shows how file structure maps to route behavior
- **Live redirects**: Test authentication flow by navigating between routes

<br>

## FAQ

<details>
<summary><b>How to implement protected or guarded routes?</b></summary>

<br>

There are multiple approaches to achieve that. If you prefer handling the logic in one place, you can define the protected routes with redirection handling within a component:

```tsx
// src/config/redirects.tsx

import { Navigate, useLocation } from 'react-router'

import { useAuth } from '../context/auth'
import type { Path } from '../router'

const PRIVATE: Path[] = ['/logout']
const PUBLIC: Path[] = ['/login']

export const Redirects = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth()
  const location = useLocation()

  const authenticatedOnPublicPath = auth.active && PUBLIC.includes(location.pathname as Path)
  const unAuthenticatedOnPrivatePath = !auth.active && PRIVATE.includes(location.pathname as Path)

  if (authenticatedOnPublicPath) return <Navigate to="/" replace />
  if (unAuthenticatedOnPrivatePath) return <Navigate to="/login" replace />

  return children
}
```

Then use that component (`<Redirects>` ) at the root-level layout `src/pages/_app.tsx` to wrap the `<Outlet>` component:

```tsx
// src/pages/_app.tsx

import { Outlet } from 'react-router'

import { Redirects } from '../config/redirects'

export default function App() {
  return (
    <section>
      <header>
        <nav>...</nav>
      </header>

      <main>
        <Redirects>
          <Outlet />
        </Redirects>
      </main>
    </section>
  )
}
```

You can find a full example of this approach at [Render template](https://github.com/oedotme/render/blob/main/src/config/redirects.tsx)

<br>

</details>

<br>

## Credits

The core [Generouted](https://github.com/oedotme/generouted) functionality, explorer interface, and foundational examples are from the original repository. This fork adds comprehensive authentication examples to demonstrate how to implement protected routes using Generouted's conventions.

Special thanks to [Omar Elhawary](https://github.com/oedotme) for creating such an intuitive and well-documented routing solution, and for providing the authentication implementation guidance in the original FAQ section.

<br>

## License

MIT