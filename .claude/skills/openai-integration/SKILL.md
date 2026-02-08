# Skill: OpenAI Integration

## Setup
- `npm install openai`
- Cliente en `lib/openai/client.ts`: `new OpenAI({ apiKey: process.env.OPENAI_API_KEY })`

## Pipeline del Agente (`lib/openai/agent.ts`)
1. Obtener config del agente (system_prompt, model, temperature, max_tokens)
2. Cargar ultimos 20 mensajes de la conversacion
3. Obtener info del contacto
4. Construir: system prompt + reglas + contexto contacto + mensajes como user/assistant
5. Llamar `openai.chat.completions.create()`
6. Retornar `completion.choices[0].message.content`

## Prompts (`lib/openai/prompts.ts`)
- `buildSystemPrompt(agent, contact)`: system_prompt del agente + reglas obligatorias + datos contacto + fecha
- `buildConversationMessages(messages)`: inbound→user, outbound→assistant
- Reglas obligatorias en system prompt: responder en idioma del usuario, ser conciso, no markdown, no inventar, ofrecer humano si lo piden

## Modelos y Costes
| Modelo | Uso | ~Coste/respuesta |
|--------|-----|-----------------|
| gpt-4o-mini (default) | Mayoria de agentes | ~$0.0002 |
| gpt-4o | Razonamiento complejo | ~$0.005 |

- 1000 respuestas/dia con mini ≈ $6/mes

## Control de Costes
- Default: gpt-4o-mini, max_tokens=500, context=20 mensajes
- Rate limiting por tenant/plan: free=50/hora, pro=500/hora, enterprise=5000/hora
- Verificar limite antes de llamar a OpenAI (contar messages con is_ai_generated en ultima hora)

## Templates de Prompts
- `customer_support`: atencion al cliente, escalar a humano
- `sales`: comercial, guiar hacia compra
- `appointments`: reservas, confirmar fecha/hora/servicio
- `faq`: solo responder con info proporcionada

## Manejo de Errores
- `RateLimitError` → no reintentar inmediatamente
- `AuthenticationError` → API key invalida, no reintentar
- Siempre try/catch, retornar null si falla (no bloquear webhook)

## Reglas
1. NUNCA exponer OPENAI_API_KEY al cliente
2. Validar que agente existe y esta activo antes de llamar
3. No bloquear el webhook — respuesta IA es asincrona
4. Limitar context window — max 20 mensajes
