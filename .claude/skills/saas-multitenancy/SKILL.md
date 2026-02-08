# Skill: SaaS Multitenancy

## Modelo
Schema compartido con `tenant_id` en cada tabla. Aislamiento via RLS. Un usuario = un tenant.

## Roles y Permisos
| Permiso | Owner | Admin | Member |
|---------|-------|-------|--------|
| Ver/responder conversaciones | Si | Si | Si |
| Pausar/activar IA | Si | Si | Si |
| CRUD agentes IA | Si | Si | No |
| Invitar/gestionar equipo | Si | Si | No |
| Config WhatsApp | Si | No | No |
| Facturacion | Si | No | No |
| Eliminar tenant | Si | No | No |

Implementar con `hasPermission(role, permission)` en `lib/auth/permissions.ts`.

## Verificacion de Permisos en Server Actions
1. `supabase.auth.getUser()` → obtener user
2. Query `profiles` → obtener role y tenant_id
3. `hasPermission(role, 'agents:write')` → verificar
4. Usar `profile.tenant_id` para operaciones, NUNCA del input del cliente

## Rutas
- Publicas: `/`, `/login`, `/signup`, `/callback`
- Protegidas (todos): `/dashboard`, `/conversations`, `/conversations/[id]`, `/agents`
- Admin+: `/agents/[id]` (editar), `/team`
- Owner: `/settings/whatsapp`, `/settings/billing`

## Onboarding (Owner)
1. Registro → crear tenant + perfil (role: owner)
2. Dashboard detecta tenant sin configurar → wizard:
   - Paso 1: Nombre del negocio
   - Paso 2: Conectar WhatsApp (phone_number_id + token)
   - Paso 3: Crear primer agente IA (template + personalizar)

## Invitaciones
- Tabla `invitations`: tenant_id, email, role, token (random hex), expires_at (7 dias), status (pending/accepted/expired)
- Flujo: invitar → email con link `/signup?invitation=TOKEN` → registro → asociar al tenant

## Limites por Plan
| Limite | Free | Pro | Enterprise |
|--------|------|-----|-----------|
| Agentes | 1 | 5 | Ilimitado |
| Miembros | 1 | 5 | Ilimitado |
| Conversaciones/mes | 100 | 1000 | Ilimitado |
| Respuestas IA/hora | 50 | 500 | 5000 |

Verificar limites con `checkPlanLimit(plan, limit, currentCount)` en `lib/plans.ts`.

## Reglas
1. SIEMPRE usar tenant_id del perfil del usuario, NUNCA del input
2. RLS primera linea de defensa + verificar permisos en Server Actions
3. Owner no se puede eliminar ni degradar
4. Slug del tenant: unico y URL-safe
