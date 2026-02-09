/**
 * Script para insertar datos de prueba en la base de datos
 * Crea contactos, conversaciones y mensajes realistas
 */

const postgres = require('postgres');

const sql = postgres({
  host: 'aws-0-eu-central-1.pooler.supabase.com',
  port: 5432,
  database: 'postgres',
  username: 'postgres.idltnpenbafhsdlaojee',
  password: 'q8@a3BV-U-APhv8',
  ssl: 'require',
});

// ID del tenant demo
const TENANT_ID = '00000000-0000-0000-0000-000000000001';

// Datos de prueba
const contacts = [
  {
    whatsapp_id: 'wa_ana_martinez',
    phone_number: '+34 634 567 890',
    name: 'Ana Martínez',
  },
  {
    whatsapp_id: 'wa_laura_fernandez',
    phone_number: '+34 645 123 456',
    name: 'Laura Fernández',
  },
  {
    whatsapp_id: 'wa_maria_garcia',
    phone_number: '+34 678 901 234',
    name: 'María García',
  },
  {
    whatsapp_id: 'wa_sofia_torres',
    phone_number: '+34 612 345 678',
    name: 'Sofía Torres',
  },
  {
    whatsapp_id: 'wa_carlos_lopez',
    phone_number: '+34 698 765 432',
    name: 'Carlos López',
  },
  {
    whatsapp_id: 'wa_pedro_sanchez',
    phone_number: '+34 623 456 789',
    name: 'Pedro Sánchez',
  },
  {
    whatsapp_id: 'wa_diego_ruiz',
    phone_number: '+34 687 654 321',
    name: 'Diego Ruiz',
  },
];

const conversations = [
  {
    contact_whatsapp_id: 'wa_ana_martinez',
    is_ai_active: false, // Usuario desactivó el AI
    status: 'open',
    messages: [
      {
        content: '¡Hola! Quiero cancelar mi suscripción',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:24:00'),
      },
      {
        content: 'Hola Ana, lamento escuchar eso. ¿Podrías contarme el motivo? Quizás podamos ayudarte a resolver cualquier inconveniente.',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:25:00'),
      },
      {
        content: 'Es que el precio es muy alto para mi negocio pequeño',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:29:00'),
      },
      {
        content: 'Entiendo tu preocupación, Ana. Tenemos un plan Starter diseñado para negocios pequeños a $29/mes con 1 agente IA y 1,000 mensajes. ¿Te interesaría migrar a ese plan?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:30:00'),
      },
      {
        content: 'Mmm no sabía que existía ese plan. ¿Qué incluye exactamente?',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:34:00'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_laura_fernandez',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: 'Hola, he encontrado tu cuenta. Parece que se bloqueó. ¿Te ayudo con eso?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:32:00'),
      },
      {
        content: 'Sí por favor, no puedo acceder desde ayer',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:35:00'),
      },
      {
        content: 'He desbloqueado tu cuenta. Intenta acceder ahora y confirma si funciona correctamente.',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:36:00'),
      },
      {
        content: 'Perfecto! Ya puedo entrar, muchas gracias',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:37:00'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_maria_garcia',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: '¡Perfecto! Nos vemos el jueves. Que tengas un gran día 😊',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:05:00'),
      },
      {
        content: 'Gracias! Hasta el jueves',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:10:00'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_sofia_torres',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: 'Buenos días, necesito ayuda con el envío',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T18:48:00'),
      },
      {
        content: '¡Hola Sofía! Claro, con gusto te ayudo. ¿Qué necesitas saber sobre tu envío?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T18:49:00'),
      },
      {
        content: '¿Cuándo llega? Ya lleva 3 días',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T18:50:00'),
      },
      {
        content: 'Déjame revisar el estado de tu pedido. ¿Podrías proporcionarme tu número de orden?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T18:50:30'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_carlos_lopez',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: '¡Excelente! Me alegra que se haya resuelto. Si necesitas algo más, no dudes en escribir.',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T17:58:00'),
      },
      {
        content: 'Perfecto, muchas gracias por la ayuda',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T18:00:00'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_pedro_sanchez',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: 'Hola, quiero información sobre los planes',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T15:08:00'),
      },
      {
        content: '¡Hola Pedro! Encantado de ayudarte. Tenemos 3 planes disponibles: Starter ($29/mes), Professional ($79/mes) y Enterprise (personalizado). ¿Qué tipo de negocio tienes?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T15:09:00'),
      },
      {
        content: 'Listo, Pedro. He enviado las instrucciones de activación a tu email.',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T15:10:00'),
      },
    ],
  },
  {
    contact_whatsapp_id: 'wa_diego_ruiz',
    is_ai_active: true,
    status: 'open',
    messages: [
      {
        content: 'Hola, ¿tienen descuento por pago anual?',
        sender_type: 'contact',
        created_at: new Date('2024-02-08T19:50:00'),
      },
      {
        content: '¡Sí! Con el plan anual obtienes 2 meses gratis. Es decir, pagas 10 meses y disfrutas de 12. ¿Te interesa?',
        sender_type: 'ai',
        is_ai_generated: true,
        ai_model: 'gpt-4o-mini',
        created_at: new Date('2024-02-08T19:51:00'),
      },
    ],
  },
];

async function seedData() {
  try {
    console.log('🌱 Starting data seeding...\n');

    // 1. Insertar contactos
    console.log('📇 Inserting contacts...');
    for (const contact of contacts) {
      await sql`
        INSERT INTO wapp_contacts (tenant_id, whatsapp_id, phone_number, name)
        VALUES (${TENANT_ID}, ${contact.whatsapp_id}, ${contact.phone_number}, ${contact.name})
        ON CONFLICT (whatsapp_id, tenant_id) DO NOTHING
      `;
      console.log(`   ✓ ${contact.name}`);
    }

    // 2. Insertar conversaciones y mensajes
    console.log('\n💬 Inserting conversations and messages...');
    for (const conv of conversations) {
      // Obtener el ID del contacto
      const [contact] = await sql`
        SELECT id FROM wapp_contacts
        WHERE whatsapp_id = ${conv.contact_whatsapp_id}
        AND tenant_id = ${TENANT_ID}
      `;

      if (!contact) {
        console.log(`   ⚠️  Contact not found: ${conv.contact_whatsapp_id}`);
        continue;
      }

      // Insertar conversación
      const [conversation] = await sql`
        INSERT INTO wapp_conversations (
          tenant_id,
          contact_id,
          is_ai_active,
          status,
          last_message_at,
          last_message_preview,
          last_message_sender,
          total_messages
        )
        VALUES (
          ${TENANT_ID},
          ${contact.id},
          ${conv.is_ai_active},
          ${conv.status},
          ${conv.messages[conv.messages.length - 1].created_at},
          ${conv.messages[conv.messages.length - 1].content.substring(0, 100)},
          ${conv.messages[conv.messages.length - 1].sender_type},
          ${conv.messages.length}
        )
        ON CONFLICT (contact_id, tenant_id) DO UPDATE
        SET
          is_ai_active = EXCLUDED.is_ai_active,
          last_message_at = EXCLUDED.last_message_at,
          last_message_preview = EXCLUDED.last_message_preview,
          last_message_sender = EXCLUDED.last_message_sender,
          total_messages = EXCLUDED.total_messages
        RETURNING id
      `;

      // Insertar mensajes
      for (const msg of conv.messages) {
        await sql`
          INSERT INTO wapp_messages (
            tenant_id,
            conversation_id,
            content,
            sender_type,
            is_ai_generated,
            ai_model,
            status,
            created_at
          )
          VALUES (
            ${TENANT_ID},
            ${conversation.id},
            ${msg.content},
            ${msg.sender_type},
            ${msg.is_ai_generated || false},
            ${msg.ai_model || null},
            'sent',
            ${msg.created_at}
          )
        `;
      }

      const contactName = contacts.find(c => c.whatsapp_id === conv.contact_whatsapp_id)?.name;
      console.log(`   ✓ ${contactName} (${conv.messages.length} messages)`);
    }

    console.log('\n✅ Seed data inserted successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - ${contacts.length} contacts`);
    console.log(`   - ${conversations.length} conversations`);
    const totalMessages = conversations.reduce((sum, c) => sum + c.messages.length, 0);
    console.log(`   - ${totalMessages} messages`);

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error('\nFull error:', error);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

seedData();
