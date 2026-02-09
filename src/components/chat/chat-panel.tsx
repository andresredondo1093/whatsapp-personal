"use client";

import { MessageSquare } from "lucide-react";
import { useCallback, useState } from "react";

import { createMessage, updateAiStatus } from "@/actions/conversations";
import { useChatStore } from "@/stores/chat-store";
import type { Conversation, Message } from "@/types/chat";

import { ChatHeader } from "./chat-header";
import { ChatInput } from "./chat-input";
import { MessageList } from "./message-list";

interface ChatPanelProps {
  conversation: Conversation | null;
  onBack: () => void;
}

export function ChatPanel({ conversation, onBack }: ChatPanelProps) {
  const [localMessages, setLocalMessages] = useState<Record<string, Message[]>>({});
  const { aiStatus, setAiStatus } = useChatStore();

  const conversationMessages = conversation
    ? [...conversation.messages, ...(localMessages[conversation.id] ?? [])]
    : [];

  const isAiActive = conversation
    ? (aiStatus[conversation.id] ?? conversation.isAiActive)
    : false;

  const handleSend = useCallback(
    async (content: string) => {
      if (!conversation) return;

      // Crear mensaje local optimista
      const tempMessage: Message = {
        id: `temp-${Date.now()}`,
        conversationId: conversation.id,
        content,
        sender: "user",
        timestamp: new Date(),
        status: "sent",
        isAiGenerated: false,
      };

      // Actualizar UI inmediatamente
      setLocalMessages((prev) => ({
        ...prev,
        [conversation.id]: [...(prev[conversation.id] ?? []), tempMessage],
      }));

      // Persistir en base de datos
      const result = await createMessage(conversation.id, content, 'user');

      if (!result.success) {
        console.error('Failed to create message:', result.error);
        // Opcional: Mostrar toast de error al usuario
      }
    },
    [conversation]
  );

  const handleAiToggle = useCallback(
    async (active: boolean) => {
      if (!conversation) return;

      // Actualizar estado local inmediatamente para UX responsive
      setAiStatus(conversation.id, active);

      // Persistir en base de datos
      const result = await updateAiStatus(conversation.id, active);

      if (!result.success) {
        console.error('Failed to update AI status:', result.error);
        // Revertir cambio local si falló
        setAiStatus(conversation.id, !active);
      }
    },
    [conversation, setAiStatus]
  );

  if (!conversation) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[var(--color-wa-input-bg)]">
        <div className="rounded-full bg-[var(--color-wa-border)] p-6 mb-4">
          <MessageSquare className="h-12 w-12 text-[var(--color-wa-text-secondary)]" />
        </div>
        <h3 className="text-xl font-light text-[var(--color-wa-text-primary)] mb-1">
          WhatsApp AI Agent
        </h3>
        <p className="text-sm text-[var(--color-wa-text-secondary)]">
          Selecciona una conversación para comenzar
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <ChatHeader
        contact={conversation.contact}
        isAiActive={isAiActive}
        onAiToggle={handleAiToggle}
        onBack={onBack}
      />
      <MessageList messages={conversationMessages} />
      <ChatInput onSend={handleSend} disabled={isAiActive} />
    </div>
  );
}
