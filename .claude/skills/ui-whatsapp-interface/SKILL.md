# Skill: UI WhatsApp Interface

## Colores
```css
/* WhatsApp-inspired — definir en globals.css */
--wa-green-primary: #25D366;    /* Acciones principales */
--wa-green-dark: #128C7E;       /* Header, sidebar */
--wa-teal: #075E54;             /* Texto sobre fondo oscuro */
--wa-light-green: #DCF8C6;      /* Burbuja mensaje propio (light) */
--wa-chat-bg: #ECE5DD;          /* Fondo chat light */
--wa-chat-bg-dark: #0B141A;     /* Fondo chat dark */
--wa-panel-bg-dark: #111B21;    /* Panel dark */

/* Estados agente IA */
--ai-active: #25D366;    /* Verde */
--ai-paused: #FFA500;    /* Naranja */
--ai-disabled: #8696A0;  /* Gris */
--ai-responding: #34B7F1; /* Azul */
```
Agregar como custom colors en tailwind.config.ts (`wa.*` y `ai.*`).

## Jerarquia de Componentes (Vista Conversaciones)
```
ConversationsPage (Server)
├── ConversationSidebar (Client) — w-[380px] desktop, drawer mobile
│   ├── SearchBar
│   └── ConversationItem[] — avatar, nombre, preview, timestamp, unread badge, ai status dot
└── ChatPanel (Client)
    ├── ChatHeader — contacto info, AiToggle (switch), acciones
    ├── MessageList (ScrollArea)
    │   └── MessageBubble[] — contenido, timestamp, status ticks, ai label
    └── ChatInput — textarea auto-resize, Enter envia, Shift+Enter newline
```

## MessageBubble
- Props: `content, timestamp, isOwn, status?, isAiGenerated?, senderName?`
- Propio: derecha, fondo wa-light-green. Recibido: izquierda, fondo blanco/gris
- Ticks: gris (sent), azul doble (delivered), azul relleno (read)
- IA: badge "IA" con icono robot

## AiToggle
- Switch shadcn con colores custom: verde=activa, naranja=pausada
- Confirmacion al pausar: "Tendras que responder manualmente"

## shadcn/ui a usar
Button, Input, Textarea, Avatar, Badge, Card, Dialog, DropdownMenu, ScrollArea, Separator, Sheet, Skeleton, Switch, Tabs, Sonner (toast), Tooltip

## Responsive
- Mobile (<768px): solo lista O chat, navegacion con drawer
- Tablet (768-1024px): sidebar 300px + chat
- Desktop (>1024px): sidebar 380px + chat

## Accesibilidad
- ARIA roles en listas, labels en botones de icono, navegacion teclado, sr-only para ticks
