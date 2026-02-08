# Skill: Project Architecture

## Estructura de Carpetas
```
src/
├── app/
│   ├── (auth)/login, signup, callback (route.ts para OAuth)
│   ├── (dashboard)/layout.tsx + dashboard, conversations, conversations/[id], agents, agents/[id], settings, team
│   └── api/webhook/whatsapp/route.ts
├── components/
│   ├── ui/           — shadcn/ui (no editar)
│   ├── chat/         — message-bubble, chat-panel, chat-input, conversation-sidebar, conversation-item, ai-indicator, message-status
│   ├── dashboard/    — stats-card, conversations-chart, recent-activity
│   ├── layout/       — app-sidebar, app-header, nav-item, user-menu
│   └── shared/       — loading-spinner, empty-state, error-boundary
├── lib/
│   ├── supabase/     — client.ts (browser), server.ts (SSR), middleware.ts, admin.ts (service role)
│   ├── whatsapp/     — client.ts, webhook-handler.ts, validators.ts
│   └── openai/       — client.ts, agent.ts, prompts.ts
├── hooks/            — use-realtime-messages, use-conversation, use-conversations-list, use-agent-toggle
├── actions/          — conversations.ts, messages.ts, agents.ts, auth.ts, team.ts
├── types/            — database.ts (auto-gen supabase), conversations.ts, agents.ts, common.ts
└── stores/           — ui-store.ts, chat-store.ts (zustand, solo UI)
```

## Dependencias entre Modulos
- `components/` → lib/, hooks/, types/, stores/
- `hooks/` → lib/, types/, stores/
- `actions/` → lib/, types/
- `lib/` → types/ (nunca importa components, hooks, stores, actions)
- `stores/` → types/ (nunca hace fetch)
- `types/` → nada

## Nombrado
| Tipo | Convencion | Ejemplo |
|------|-----------|---------|
| Archivos | kebab-case | `message-bubble.tsx` |
| Componentes | PascalCase | `MessageBubble` |
| Hooks | camelCase + `use` | `useRealtimeMessages` |
| Actions | camelCase | `sendMessage` |
| Types | PascalCase | `ConversationWithContact` |
| Constantes | UPPER_SNAKE_CASE | `MAX_MESSAGE_LENGTH` |
| Stores | camelCase + `use` + `Store` | `useUiStore` |

## Flujo de Datos
- **Entrante:** WhatsApp API → POST webhook → validar firma → guardar en Supabase → Realtime notifica dashboard → si IA activa: OpenAI genera respuesta → enviar via WhatsApp → guardar
- **Saliente:** Usuario escribe → Server Action → guardar en Supabase → enviar via WhatsApp → Realtime actualiza status
- **Auth:** Supabase Auth → cookie → Middleware verifica → Server Components leen sesion

## Patron de Respuesta (Server Actions)
Siempre retornar `{ success: boolean; data?: T; error?: string }`. Validar input con Zod.
