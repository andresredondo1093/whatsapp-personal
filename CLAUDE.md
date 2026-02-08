# WhatsApp AI Agent SaaS

## Stack Tecnologico
- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript (strict mode)
- **UI:** shadcn/ui + Tailwind CSS
- **Base de datos:** Supabase (PostgreSQL + Realtime + Auth + Storage)
- **IA:** OpenAI API (GPT-4o / GPT-4o-mini)
- **Mensajeria:** WhatsApp Cloud API (Meta Business Platform)
- **Estado UI:** Zustand (solo estado de UI, nunca datos del servidor)
- **Hosting:** Vercel

## Comandos del Proyecto
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de produccion
npm run lint         # ESLint + TypeScript check
npm run type-check   # Solo TypeScript
npx supabase gen types typescript --project-id $PROJECT_ID > src/types/database.ts
```

## Convenciones de Codigo

### TypeScript
- Strict mode habilitado siempre
- No `any` — usar `unknown` si es necesario y hacer type narrowing
- Interfaces para objetos, types para uniones y utilidades
- Nombres: PascalCase componentes, camelCase funciones/variables, UPPER_SNAKE_CASE constantes

### Componentes React
- Server Components por defecto. Solo usar `"use client"` cuando se necesite interactividad
- Colocar componentes de pagina en `src/app/`, componentes reutilizables en `src/components/`
- Props con interface nombrada: `interface MessageBubbleProps {}`
- Un componente por archivo. Nombre del archivo = nombre del componente en kebab-case

### Imports
- Usar alias `@/` para imports desde `src/`
- Orden: 1) React/Next, 2) Librerias externas, 3) Componentes `@/components`, 4) Libs `@/lib`, 5) Types `@/types`, 6) Estilos

### Server Actions
- Definir en `src/actions/` agrupadas por dominio (conversations.ts, agents.ts, etc.)
- Siempre validar input con Zod
- Retornar `{ success: boolean; data?: T; error?: string }`

### Error Handling
- Usar `error.tsx` y `loading.tsx` en cada ruta del App Router
- Server Actions: try/catch con respuesta tipada
- Cliente: toast notifications para feedback al usuario

## Variables de Entorno
Ver `.env.example` para la lista completa. Criticas:
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — cliente Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — solo server-side, nunca exponer
- `OPENAI_API_KEY` — solo server-side
- `WHATSAPP_*` — configuracion de Meta/WhatsApp Cloud API
- `WHATSAPP_VERIFY_TOKEN` — token personalizado para verificar webhook

## Arquitectura

### Estructura de Carpetas
```
src/
├── app/
│   ├── (auth)/          — login, signup, callback
│   ├── (dashboard)/     — dashboard, conversations, agents, settings, team
│   └── api/webhook/whatsapp/ — webhook endpoint
├── components/
│   ├── ui/              — shadcn/ui (no modificar directamente)
│   ├── chat/            — interfaz WhatsApp-like
│   ├── dashboard/       — estadisticas y overview
│   ├── layout/          — sidebar, header, nav
│   └── shared/          — loading, empty-state, error
├── lib/
│   ├── supabase/        — client, server, middleware, admin
│   ├── whatsapp/        — client, webhook-handler, validators
│   └── openai/          — client, agent, prompts
├── hooks/               — custom React hooks
├── actions/             — server actions por dominio
├── types/               — database.ts (auto-gen) + tipos por dominio
└── stores/              — zustand stores (solo UI state)
```

### Flujo de Datos Principal
1. WhatsApp Cloud API envia mensaje al webhook (`/api/webhook/whatsapp`)
2. Webhook valida firma, persiste mensaje en Supabase
3. Supabase Realtime notifica al dashboard del tenant
4. Si agente IA activo: OpenAI procesa y genera respuesta
5. Respuesta se envia via WhatsApp Cloud API y se persiste
6. Dashboard muestra conversacion en tiempo real

### Multitenancy
- Cada tabla tiene `tenant_id` (FK a `tenants`)
- RLS policies filtran por `tenant_id` del usuario autenticado
- Middleware de Next.js verifica sesion y tenant en cada request

## Skills Disponibles
Consultar `.claude/skills/` para guias detalladas:
- `project-architecture` — estructura, boundaries, data flow
- `react-nextjs-patterns` — Server/Client Components, data fetching, forms
- `ui-whatsapp-interface` — diseno del chat, componentes, colores
- `supabase-integration` — auth, schema, RLS, realtime
- `whatsapp-cloud-api` — webhooks, mensajes, validacion
- `openai-integration` — pipeline IA, prompts, costes
- `saas-multitenancy` — aislamiento, roles, onboarding

## Reglas Importantes
- NUNCA hardcodear secrets o API keys
- NUNCA exponer `SUPABASE_SERVICE_ROLE_KEY` u `OPENAI_API_KEY` en el cliente
- Validar SIEMPRE el `tenant_id` en operaciones de datos
- Usar `next/image` para imagenes, nunca `<img>` directo
- Preferir Server Components; solo `"use client"` cuando sea necesario
- No instalar dependencias sin justificacion clara
