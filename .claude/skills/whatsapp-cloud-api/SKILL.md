# Skill: WhatsApp Cloud API

## Config
- Meta Business Platform: crear app → agregar producto WhatsApp → obtener phone_number_id y token
- Env vars: `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_API_VERSION` (v21.0)

## Webhook (`/api/webhook/whatsapp/route.ts`)
- **GET:** Verificacion de Meta. Comparar `hub.verify_token` con `WHATSAPP_VERIFY_TOKEN`. Responder con `hub.challenge`.
- **POST:** Recepcion de eventos. Validar `X-Hub-Signature-256` con HMAC SHA256 usando `WHATSAPP_APP_SECRET`. Responder 200 inmediatamente, procesar en background (Meta timeout: 5s).

## Validacion de Firma
`sha256=` + HMAC-SHA256(body, WHATSAPP_APP_SECRET). Comparar con header `x-hub-signature-256`.

## Payload Entrante
```
entry[].changes[].value.messages[] → mensajes (from, id, timestamp, type, text.body)
entry[].changes[].value.contacts[] → info contacto (profile.name, wa_id)
entry[].changes[].value.statuses[] → updates (id, status: sent|delivered|read|failed)
entry[].changes[].value.metadata.phone_number_id → para identificar tenant
```

## Flujo de Mensaje Entrante
1. Identificar tenant por `phone_number_id`
2. Upsert contacto (tenant_id + phone = unique)
3. Buscar/crear conversacion activa
4. Guardar mensaje en DB (→ Supabase Realtime notifica)
5. Si ai_enabled + agent_id: generar respuesta IA → enviar → guardar

## Envio de Mensajes
- URL: `https://graph.facebook.com/{version}/{phone_number_id}/messages`
- Auth: `Bearer {WHATSAPP_ACCESS_TOKEN}`
- Body: `{ messaging_product: "whatsapp", to: "34XXXXXXXXX" (sin +), type: "text", text: { body } }`
- Mark as read: POST con `{ status: "read", message_id: "wamid.xxx" }`

## Reglas
1. Responder webhook en <5s — procesar asincronamente
2. Validar SIEMPRE la firma antes de procesar
3. Formato telefono: E.164 internamente (+34...), sin + para la API de Meta
4. Rate limit: ~80 msgs/segundo por numero
5. Templates requeridos para mensajes iniciados por negocio (ventana 24h)
6. Usar `createAdminClient()` en webhook (salta RLS, no hay sesion de usuario)
