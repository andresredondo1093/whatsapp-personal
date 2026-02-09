'use server';

import { sql } from '@/lib/supabase';
import { transformConversation } from '@/lib/transform-data';
import type { Conversation } from '@/types/chat';
import type { ConversationWithContact, WappMessage, WappContact, WappConversation } from '@/types/database';

// ID del tenant demo (hardcodeado por ahora, luego vendrá de auth)
const TENANT_ID = '00000000-0000-0000-0000-000000000001';

/**
 * Obtiene todas las conversaciones con sus contactos (formato DB)
 */
export async function getConversationsDB(): Promise<ConversationWithContact[]> {
  try {
    const conversations = await sql<(WappConversation & { contact: WappContact })[]>`
      SELECT
        c.*,
        jsonb_build_object(
          'id', ct.id,
          'tenant_id', ct.tenant_id,
          'whatsapp_id', ct.whatsapp_id,
          'phone_number', ct.phone_number,
          'name', ct.name,
          'profile_picture_url', ct.profile_picture_url,
          'notes', ct.notes,
          'tags', ct.tags,
          'custom_fields', ct.custom_fields,
          'is_blocked', ct.is_blocked,
          'created_at', ct.created_at,
          'updated_at', ct.updated_at
        ) as contact
      FROM wapp_conversations c
      JOIN wapp_contacts ct ON c.contact_id = ct.id
      WHERE c.tenant_id = ${TENANT_ID}
      ORDER BY c.last_message_at DESC
    `;

    return conversations as ConversationWithContact[];
  } catch (error) {
    console.error('Error in getConversationsDB:', error);
    return [];
  }
}

/**
 * Obtiene todas las conversaciones con mensajes (formato UI)
 */
export async function getConversationsWithMessages(): Promise<Conversation[]> {
  try {
    // 1. Obtener conversaciones con contactos
    const conversations = await getConversationsDB();

    if (conversations.length === 0) {
      return [];
    }

    // 2. Obtener todos los mensajes
    const conversationIds = conversations.map((c) => c.id);
    const messagesData = await sql<WappMessage[]>`
      SELECT *
      FROM wapp_messages
      WHERE conversation_id = ANY(${conversationIds})
        AND tenant_id = ${TENANT_ID}
      ORDER BY created_at ASC
    `;

    // 3. Agrupar mensajes por conversación
    const messagesByConversation = new Map<string, WappMessage[]>();
    messagesData.forEach((msg) => {
      const existing = messagesByConversation.get(msg.conversation_id) || [];
      messagesByConversation.set(msg.conversation_id, [...existing, msg]);
    });

    // 4. Transformar a formato UI
    const uiConversations = conversations.map((conv) => {
      const messages = messagesByConversation.get(conv.id) || [];
      return transformConversation(conv, messages);
    });

    return uiConversations;
  } catch (error) {
    console.error('Error in getConversationsWithMessages:', error);
    return [];
  }
}

/**
 * Obtiene los mensajes de una conversación específica
 */
export async function getMessages(conversationId: string): Promise<WappMessage[]> {
  try {
    const messages = await sql<WappMessage[]>`
      SELECT *
      FROM wapp_messages
      WHERE conversation_id = ${conversationId}
        AND tenant_id = ${TENANT_ID}
      ORDER BY created_at ASC
    `;

    return messages;
  } catch (error) {
    console.error('Error in getMessages:', error);
    return [];
  }
}

/**
 * Actualiza el estado del AI de una conversación
 */
export async function updateAiStatus(
  conversationId: string,
  isActive: boolean
): Promise<{ success: boolean; error?: string }> {
  try {
    await sql`
      UPDATE wapp_conversations
      SET
        is_ai_active = ${isActive},
        ai_paused_at = ${isActive ? null : new Date().toISOString()},
        updated_at = ${new Date().toISOString()}
      WHERE id = ${conversationId}
        AND tenant_id = ${TENANT_ID}
    `;

    return { success: true };
  } catch (error) {
    console.error('Error in updateAiStatus:', error);
    return { success: false, error: 'Unknown error' };
  }
}

/**
 * Crea un nuevo mensaje
 */
export async function createMessage(
  conversationId: string,
  content: string,
  senderType: 'contact' | 'user' | 'ai' = 'user'
): Promise<{ success: boolean; message?: WappMessage; error?: string }> {
  try {
    const [message] = await sql<WappMessage[]>`
      INSERT INTO wapp_messages (
        tenant_id,
        conversation_id,
        content,
        sender_type,
        status,
        created_at
      )
      VALUES (
        ${TENANT_ID},
        ${conversationId},
        ${content},
        ${senderType},
        'sent',
        ${new Date().toISOString()}
      )
      RETURNING *
    `;

    return { success: true, message };
  } catch (error) {
    console.error('Error in createMessage:', error);
    return { success: false, error: 'Unknown error' };
  }
}
