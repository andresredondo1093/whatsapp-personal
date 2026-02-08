# Skill: Supabase Integration

## Clientes Supabase (4 variantes)
| Archivo | Uso | Funcion |
|---------|-----|---------|
| `lib/supabase/client.ts` | Client Components | `createBrowserClient<Database>()` de `@supabase/ssr` |
| `lib/supabase/server.ts` | Server Components + Actions | `createServerClient<Database>()` con `cookies()` de next/headers |
| `lib/supabase/middleware.ts` | Middleware Next.js | `createServerClient` que refresca sesion y redirige si no auth |
| `lib/supabase/admin.ts` | Webhooks/cron (salta RLS) | `createClient<Database>()` con `SUPABASE_SERVICE_ROLE_KEY` |

## Schema DB

**tenants:** id, name, slug (unique), whatsapp_phone_id, whatsapp_token, plan (free/pro/enterprise), created_at, updated_at

**profiles:** id (FK auth.users), tenant_id (FK tenants), full_name, role (owner/admin/member), avatar_url, created_at

**contacts:** id, tenant_id, phone (E.164), name, avatar_url, metadata (jsonb). UNIQUE(tenant_id, phone)

**conversations:** id, tenant_id, contact_id, agent_id, ai_enabled (bool), status (active/archived/closed), unread_count, last_message_at, created_at, updated_at

**messages:** id, conversation_id, tenant_id, direction (inbound/outbound), content, media_url, media_type, whatsapp_message_id, status (sent/delivered/read/failed), is_ai_generated, sender_type (contact/agent/operator), sender_id, created_at

**agents:** id, tenant_id, name, system_prompt, model (default gpt-4o-mini), temperature, max_tokens, is_active, created_at, updated_at

**Indices:** messages(conversation_id, created_at), conversations(tenant_id, updated_at DESC), contacts(tenant_id, phone), profiles(tenant_id)

## RLS
- Todas las tablas con RLS habilitado
- Helper: `get_user_tenant_id()` retorna tenant_id del usuario via `auth.uid()`
- Policies: SELECT/INSERT/UPDATE filtran por `tenant_id = get_user_tenant_id()`

## Realtime
- Habilitar en tablas `messages` y `conversations` (`ALTER PUBLICATION supabase_realtime ADD TABLE`)
- Hook `useRealtimeMessages`: subscribe a INSERT/UPDATE en messages filtrado por conversation_id
- Patron: Server Component pasa `initialMessages`, Client Component escucha cambios

## Tipos
- Auto-generar: `npx supabase gen types typescript --project-id $ID > src/types/database.ts`
- Tipos de dominio envuelven los generados: `type Message = Database['public']['Tables']['messages']['Row']`

## Reglas
1. NUNCA exponer SUPABASE_SERVICE_ROLE_KEY al cliente
2. Browser → `createClient()`, Server → `createServerClient()`, Webhooks → `createAdminClient()`
3. RLS obligatorio en todas las tablas con datos de tenant
4. Regenerar tipos despues de cada cambio de schema
