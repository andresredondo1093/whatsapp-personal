/**
 * Transformaciones entre tipos de base de datos y tipos de UI
 */

import type { Contact, Conversation, Message, MessageSender } from '@/types/chat';
import type { ConversationWithContact, WappMessage } from '@/types/database';

/**
 * Genera iniciales desde un nombre
 */
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Convierte WappContact a Contact (formato UI)
 */
export function transformContact(dbContact: ConversationWithContact['contact']): Contact {
  return {
    id: dbContact.id,
    name: dbContact.name,
    phone: dbContact.phone_number,
    avatarUrl: dbContact.profile_picture_url || undefined,
    initials: getInitials(dbContact.name),
  };
}

/**
 * Convierte sender_type de DB a sender de UI
 */
function transformSender(senderType: 'contact' | 'user' | 'ai'): MessageSender {
  // En el UI, tanto 'user' como 'ai' se consideran 'user' (respuestas del sistema)
  return senderType === 'contact' ? 'contact' : 'user';
}

/**
 * Convierte WappMessage a Message (formato UI)
 */
export function transformMessage(dbMessage: WappMessage): Message {
  return {
    id: dbMessage.id,
    conversationId: dbMessage.conversation_id,
    content: dbMessage.content,
    sender: transformSender(dbMessage.sender_type),
    timestamp: new Date(dbMessage.created_at),
    status: (dbMessage.status as Message['status']) || 'sent',
    isAiGenerated: dbMessage.is_ai_generated,
  };
}

/**
 * Convierte ConversationWithContact + mensajes a Conversation (formato UI)
 */
export function transformConversation(
  dbConversation: ConversationWithContact,
  messages: WappMessage[]
): Conversation {
  const transformedMessages = messages.map(transformMessage);
  const lastMessage = transformedMessages[transformedMessages.length - 1];

  return {
    id: dbConversation.id,
    contact: transformContact(dbConversation.contact),
    messages: transformedMessages,
    lastMessage: lastMessage,
    unreadCount: dbConversation.unread_count,
    isAiActive: dbConversation.is_ai_active,
  };
}
