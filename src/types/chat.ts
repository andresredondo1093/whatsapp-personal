export type MessageStatus = "sent" | "delivered" | "read";

export type MessageSender = "user" | "contact";

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatarUrl?: string;
  initials: string;
}

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  sender: MessageSender;
  timestamp: Date;
  status: MessageStatus;
  isAiGenerated: boolean;
}

export interface Conversation {
  id: string;
  contact: Contact;
  messages: Message[];
  lastMessage: Message;
  unreadCount: number;
  isAiActive: boolean;
}
