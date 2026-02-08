import type { Contact, Conversation, Message } from "@/types/chat";

function minutesAgo(minutes: number): Date {
  return new Date(Date.now() - minutes * 60 * 1000);
}

const contacts: Contact[] = [
  { id: "c1", name: "María García", phone: "+34 612 345 678", initials: "MG" },
  { id: "c2", name: "Carlos López", phone: "+34 623 456 789", initials: "CL" },
  { id: "c3", name: "Ana Martínez", phone: "+34 634 567 890", initials: "AM" },
  { id: "c4", name: "Pedro Sánchez", phone: "+34 645 678 901", initials: "PS" },
  { id: "c5", name: "Laura Fernández", phone: "+34 656 789 012", initials: "LF" },
  { id: "c6", name: "Diego Ruiz", phone: "+34 667 890 123", initials: "DR" },
  { id: "c7", name: "Sofia Torres", phone: "+34 678 901 234", initials: "ST" },
];

function createMessages(
  conversationId: string,
  msgs: Array<{
    content: string;
    sender: "user" | "contact";
    minutesAgo: number;
    isAiGenerated?: boolean;
    status?: "sent" | "delivered" | "read";
  }>
): Message[] {
  return msgs.map((msg, i) => ({
    id: `${conversationId}-m${i + 1}`,
    conversationId,
    content: msg.content,
    sender: msg.sender,
    timestamp: minutesAgo(msg.minutesAgo),
    status: msg.status ?? "read",
    isAiGenerated: msg.isAiGenerated ?? false,
  }));
}

const conv1Messages = createMessages("conv1", [
  { content: "Hola, me interesa el plan empresarial", sender: "contact", minutesAgo: 45 },
  { content: "¡Hola María! 👋 Gracias por tu interés en nuestro plan empresarial. Incluye hasta 10 agentes IA simultáneos, integración con CRM y soporte prioritario 24/7. ¿Te gustaría agendar una demo?", sender: "user", minutesAgo: 44, isAiGenerated: true },
  { content: "Sí, me gustaría ver una demo. ¿Tienen disponibilidad esta semana?", sender: "contact", minutesAgo: 40 },
  { content: "¡Por supuesto! Tenemos disponibilidad el miércoles a las 10:00 o el jueves a las 15:00. ¿Cuál te viene mejor?", sender: "user", minutesAgo: 39, isAiGenerated: true },
  { content: "El jueves a las 15:00 perfecto", sender: "contact", minutesAgo: 35 },
  { content: "Excelente, María. Queda agendada tu demo para el jueves a las 15:00. Te enviaré un enlace de Zoom por este medio 30 minutos antes. ¿Alguna pregunta adicional?", sender: "user", minutesAgo: 34, isAiGenerated: true },
  { content: "No, por ahora está bien. ¡Gracias!", sender: "contact", minutesAgo: 30 },
  { content: "¡Perfecto! Nos vemos el jueves. Que tengas un excelente día 😊", sender: "user", minutesAgo: 29, isAiGenerated: true, status: "read" },
]);

const conv2Messages = createMessages("conv2", [
  { content: "Buenas, necesito ayuda con la configuración", sender: "contact", minutesAgo: 120 },
  { content: "¡Hola Carlos! Estoy aquí para ayudarte. ¿Qué problema tienes con la configuración?", sender: "user", minutesAgo: 119, isAiGenerated: true },
  { content: "No me deja conectar el número de WhatsApp Business", sender: "contact", minutesAgo: 115 },
  { content: "Entiendo. Para conectar tu número de WhatsApp Business, necesitas:\n\n1. Ir a Configuración → WhatsApp\n2. Hacer clic en \"Conectar número\"\n3. Escanear el código QR con tu teléfono\n\n¿En qué paso te estás quedando?", sender: "user", minutesAgo: 114, isAiGenerated: true },
  { content: "En el paso 2, no aparece el código QR", sender: "contact", minutesAgo: 110 },
  { content: "Esto puede ocurrir si el navegador bloquea las ventanas emergentes. ¿Podrías verificar que no estén bloqueadas e intentar de nuevo?", sender: "user", minutesAgo: 109, isAiGenerated: true },
  { content: "¡Sí! Era eso. Ya pude conectarlo. Gracias 🙏", sender: "contact", minutesAgo: 100 },
  { content: "¡Excelente! Me alegra que se haya resuelto. Si necesitas ayuda con algo más, no dudes en escribir.", sender: "user", minutesAgo: 99, isAiGenerated: true, status: "delivered" },
]);

const conv3Messages = createMessages("conv3", [
  { content: "Hola! Quiero cancelar mi suscripción", sender: "contact", minutesAgo: 15 },
  { content: "Hola Ana, lamento escuchar eso. ¿Podrías contarme el motivo? Quizás podamos ayudarte a resolver cualquier inconveniente.", sender: "user", minutesAgo: 14, isAiGenerated: true },
  { content: "Es que el precio es muy alto para mi negocio pequeño", sender: "contact", minutesAgo: 10 },
  { content: "Entiendo tu preocupación, Ana. Tenemos un plan Starter diseñado para negocios pequeños a $29/mes con 1 agente IA y 1,000 mensajes. ¿Te interesaría migrar a ese plan?", sender: "user", minutesAgo: 9, isAiGenerated: true },
  { content: "Mmm no sabía que existía ese plan. ¿Qué incluye exactamente?", sender: "contact", minutesAgo: 5, status: "read" },
]);

const conv4Messages = createMessages("conv4", [
  { content: "Buenos días, ¿ofrecen integración con Salesforce?", sender: "contact", minutesAgo: 300 },
  { content: "¡Buenos días Pedro! Sí, ofrecemos integración nativa con Salesforce en nuestros planes Professional y Enterprise. La integración sincroniza contactos, conversaciones y permite crear leads automáticamente.", sender: "user", minutesAgo: 298, isAiGenerated: true },
  { content: "Perfecto, ¿y con HubSpot?", sender: "contact", minutesAgo: 290 },
  { content: "También tenemos integración con HubSpot. Sincroniza contactos, deals y tickets. ¿Usas alguno de estos CRMs actualmente?", sender: "user", minutesAgo: 289, isAiGenerated: true },
  { content: "Usamos Salesforce. Me gustaría probarlo", sender: "contact", minutesAgo: 280 },
  { content: "¡Genial! Te puedo activar una prueba gratuita de 14 días del plan Professional con la integración de Salesforce incluida. Solo necesito tu correo corporativo para crear la cuenta.", sender: "user", minutesAgo: 279, isAiGenerated: true },
  { content: "pedro@empresa.com", sender: "contact", minutesAgo: 270 },
  { content: "Listo, Pedro. He enviado las instrucciones de activación a pedro@empresa.com. Revisa tu bandeja de entrada (y spam por si acaso). El equipo de onboarding te contactará para ayudarte con la integración de Salesforce.", sender: "user", minutesAgo: 269, isAiGenerated: true, status: "read" },
]);

const conv5Messages = createMessages("conv5", [
  { content: "Hola!! Tengo un problema urgente con mi cuenta", sender: "contact", minutesAgo: 8 },
  { content: "¡Hola Laura! Cuéntame qué sucede con tu cuenta y lo resolveremos lo antes posible.", sender: "user", minutesAgo: 7, isAiGenerated: true },
  { content: "No puedo acceder desde hace 1 hora. Me dice credenciales inválidas", sender: "contact", minutesAgo: 6 },
  { content: "Lamento los inconvenientes. Voy a verificar el estado de tu cuenta. ¿Podrías confirmarme el correo asociado a tu cuenta?", sender: "user", minutesAgo: 5, isAiGenerated: true },
  { content: "laura.fernandez@gmail.com", sender: "contact", minutesAgo: 3, status: "read" },
  { content: "He encontrado tu cuenta. Parece que se bloqueó por múltiples intentos de acceso. Te he enviado un enlace de restablecimiento a tu correo. ¿Lo has recibido?", sender: "user", minutesAgo: 2, isAiGenerated: false, status: "delivered" },
]);

const conv6Messages = createMessages("conv6", [
  { content: "Quiero información sobre precios", sender: "contact", minutesAgo: 1440 },
  { content: "¡Hola Diego! Con gusto te comparto nuestros planes:\n\n🟢 Starter - $29/mes\n• 1 agente IA\n• 1,000 mensajes\n\n🔵 Professional - $99/mes\n• 5 agentes IA\n• 10,000 mensajes\n• Integraciones CRM\n\n🟣 Enterprise - $299/mes\n• 10 agentes IA\n• Mensajes ilimitados\n• Soporte prioritario\n\n¿Cuál se ajusta más a tus necesidades?", sender: "user", minutesAgo: 1438, isAiGenerated: true },
  { content: "El Professional se ve bien. ¿Tienen descuento anual?", sender: "contact", minutesAgo: 1430 },
  { content: "¡Sí! Con el plan anual obtienes 2 meses gratis, lo que significa $990/año en lugar de $1,188. Un ahorro del 17%.", sender: "user", minutesAgo: 1428, isAiGenerated: true, status: "read" },
]);

const conv7Messages = createMessages("conv7", [
  { content: "Hola, ¿el agente IA puede responder en inglés y español?", sender: "contact", minutesAgo: 60 },
  { content: "¡Hola Sofia! Sí, nuestros agentes IA son multilingües. Pueden detectar automáticamente el idioma del cliente y responder en el mismo idioma. Actualmente soportamos español, inglés, portugués, francés y alemán.", sender: "user", minutesAgo: 58, isAiGenerated: true },
  { content: "That's great! Can it switch languages mid-conversation?", sender: "contact", minutesAgo: 55 },
  { content: "Yes, absolutely! The AI agent can seamlessly switch languages within the same conversation. If a customer starts in Spanish and switches to English, the agent will follow along naturally.", sender: "user", minutesAgo: 54, isAiGenerated: true },
  { content: "Impresionante. Voy a hablar con mi equipo y les cuento", sender: "contact", minutesAgo: 50 },
  { content: "¡Perfecto, Sofia! Cuando estén listos, puedo coordinar una demo para todo el equipo. Escríbeme cuando quieras. 😊", sender: "user", minutesAgo: 49, isAiGenerated: true, status: "read" },
]);

export const mockConversations: Conversation[] = [
  {
    id: "conv3",
    contact: contacts[2],
    messages: conv3Messages,
    lastMessage: conv3Messages[conv3Messages.length - 1],
    unreadCount: 1,
    isAiActive: true,
  },
  {
    id: "conv5",
    contact: contacts[4],
    messages: conv5Messages,
    lastMessage: conv5Messages[conv5Messages.length - 1],
    unreadCount: 2,
    isAiActive: false,
  },
  {
    id: "conv1",
    contact: contacts[0],
    messages: conv1Messages,
    lastMessage: conv1Messages[conv1Messages.length - 1],
    unreadCount: 0,
    isAiActive: true,
  },
  {
    id: "conv7",
    contact: contacts[6],
    messages: conv7Messages,
    lastMessage: conv7Messages[conv7Messages.length - 1],
    unreadCount: 0,
    isAiActive: true,
  },
  {
    id: "conv2",
    contact: contacts[1],
    messages: conv2Messages,
    lastMessage: conv2Messages[conv2Messages.length - 1],
    unreadCount: 0,
    isAiActive: true,
  },
  {
    id: "conv4",
    contact: contacts[3],
    messages: conv4Messages,
    lastMessage: conv4Messages[conv4Messages.length - 1],
    unreadCount: 0,
    isAiActive: true,
  },
  {
    id: "conv6",
    contact: contacts[5],
    messages: conv6Messages,
    lastMessage: conv6Messages[conv6Messages.length - 1],
    unreadCount: 0,
    isAiActive: true,
  },
];
