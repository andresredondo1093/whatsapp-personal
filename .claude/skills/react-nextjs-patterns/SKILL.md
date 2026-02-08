# Skill: React & Next.js Patterns

## Server vs Client Components
- **Server Components (defecto):** pages, layouts, cualquier componente que solo renderiza datos
- **Client Components (`"use client"`):** solo cuando se necesite useState, useEffect, event handlers, browser APIs, Supabase Realtime

## Patron principal
Server Component (fetch data) → pasa props → Client Component (interactividad)

## Data Fetching
- **Server Components:** `createServerClient()` de Supabase directamente (no useEffect)
- **Client Components:** solo para Realtime subscriptions. El fetch inicial viene como props del Server Component
- **Mutaciones:** siempre via Server Actions en `src/actions/`

## Server Actions
- Definir en `src/actions/` con `'use server'`
- Validar input con Zod
- Retornar `{ success: boolean; data?: T; error?: string }`
- Usar `revalidatePath()` o `revalidateTag()` despues de mutaciones

## Forms
- Usar `useTransition` para pending state (no useFormStatus)
- `startTransition(async () => { const result = await myAction(formData) })`
- Feedback con toast (sonner)

## Error/Loading por ruta
- `error.tsx` — siempre `"use client"`, recibe `{ error, reset }`
- `loading.tsx` — Server Component con skeleton/spinner

## Layouts
- Root layout: font, metadata, globals.css
- Dashboard layout: verificar sesion con `supabase.auth.getUser()`, redirect si no auth, renderizar sidebar + header + children

## Reglas
1. No fetch en useEffect — Server Components o Server Actions
2. No `React.FC` — function declarations con props tipadas
3. Named exports para componentes reutilizables, default export solo para page/layout/error/loading
4. `next/image` siempre, nunca `<img>`
5. `next/link` siempre, nunca `<a>` interno
6. Definir `metadata` o `generateMetadata` en cada page.tsx
