"use client";

import { useCallback } from "react";

import { useChatStore } from "@/stores/chat-store";
import type { Conversation } from "@/types/chat";

import { ChatPanel } from "./chat-panel";
import { ConversationSidebar } from "./conversation-sidebar";

interface ConversationsViewProps {
  conversations: Conversation[];
}

export function ConversationsView({ conversations }: ConversationsViewProps) {
  const { activeConversationId, isMobileChatOpen, setActiveConversation, closeMobileChat } =
    useChatStore();

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? null;

  const handleSelect = useCallback(
    (id: string) => {
      setActiveConversation(id);
    },
    [setActiveConversation]
  );

  const handleBack = useCallback(() => {
    closeMobileChat();
  }, [closeMobileChat]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar: always visible on desktop, hidden when chat is open on mobile */}
      <div
        className={`w-full md:w-[380px] lg:w-[440px] shrink-0 ${
          isMobileChatOpen ? "hidden md:flex" : "flex"
        } flex-col`}
      >
        <ConversationSidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelect={handleSelect}
        />
      </div>

      {/* Chat panel: always visible on desktop, shown only when chat is open on mobile */}
      <div
        className={`flex-1 min-w-0 ${
          isMobileChatOpen ? "flex" : "hidden md:flex"
        } flex-col`}
      >
        <ChatPanel conversation={activeConversation} onBack={handleBack} />
      </div>
    </div>
  );
}
