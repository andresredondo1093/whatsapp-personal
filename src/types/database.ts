// Tipos de base de datos para tablas wapp_*

export interface WappTenant {
  id: string;
  name: string;
  slug: string;
  whatsapp_phone_number_id: string | null;
  whatsapp_business_account_id: string | null;
  whatsapp_access_token: string | null;
  plan: string;
  max_conversations: number;
  max_messages_per_month: number;
  messages_used_this_month: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface WappUser {
  id: string;
  tenant_id: string;
  auth_user_id: string | null;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: string;
  is_active: boolean;
  last_seen_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface WappContact {
  id: string;
  tenant_id: string;
  whatsapp_id: string;
  phone_number: string;
  name: string;
  profile_picture_url: string | null;
  notes: string | null;
  tags: string[] | null;
  custom_fields: Record<string, any>;
  is_blocked: boolean;
  created_at: string;
  updated_at: string;
}

export interface WappConversation {
  id: string;
  tenant_id: string;
  contact_id: string;
  is_ai_active: boolean;
  ai_paused_by: string | null;
  ai_paused_at: string | null;
  assigned_to: string | null;
  status: string;
  last_message_at: string;
  last_message_preview: string | null;
  last_message_sender: string | null;
  unread_count: number;
  total_messages: number;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface WappMessage {
  id: string;
  tenant_id: string;
  conversation_id: string;
  whatsapp_message_id: string | null;
  content: string;
  content_type: string;
  media_url: string | null;
  media_mime_type: string | null;
  media_size: number | null;
  sender_type: 'contact' | 'user' | 'ai';
  sender_user_id: string | null;
  is_ai_generated: boolean;
  ai_model: string | null;
  ai_prompt_tokens: number | null;
  ai_completion_tokens: number | null;
  ai_cost_usd: number | null;
  status: string;
  error_message: string | null;
  sent_at: string | null;
  delivered_at: string | null;
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

// Tipo combinado para conversación con contacto (para el UI)
export interface ConversationWithContact extends WappConversation {
  contact: WappContact;
}

// Tipo para mensaje con info adicional si se necesita
export interface MessageWithSender extends WappMessage {
  sender_user?: WappUser;
}
