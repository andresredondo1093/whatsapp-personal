"use client";

import { Bot } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn, formatConversationTime } from "@/lib/utils";
import { useChatStore } from "@/stores/chat-store";
import type { Conversation } from "@/types/chat";

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

export function ConversationItem({ conversation, isActive, onClick }: ConversationItemProps) {
  const { contact, lastMessage, isAiActive: defaultAiActive } = conversation;
  const { aiStatus } = useChatStore();

  // Use the store status if available, otherwise fall back to the conversation's default
  const isAiActive = aiStatus[conversation.id] ?? defaultAiActive;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--color-wa-hover)] min-w-0 overflow-hidden cursor-pointer",
        isActive && "bg-[var(--color-wa-hover)]"
      )}
    >
      <Avatar className="h-[49px] w-[49px] shrink-0">
        <AvatarFallback className="bg-[var(--color-wa-green)] text-white text-sm font-medium">
          {contact.initials}
        </AvatarFallback>
      </Avatar>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 flex-1 min-w-0">
        {/* Name */}
        <span className="text-[16.5px] font-normal text-[var(--color-wa-text-primary)] truncate">
          {contact.name}
        </span>
        {/* Time */}
        <time className="text-[12px] leading-[24px] whitespace-nowrap text-right text-[var(--color-wa-text-secondary)]">
          {formatConversationTime(lastMessage.timestamp)}
        </time>
        {/* Message preview */}
        <span className="text-[13.5px] leading-[20px] text-[var(--color-wa-text-secondary)] truncate">
          {lastMessage.sender === "user" && "Tú: "}
          {lastMessage.content}
        </span>
        {/* AI Indicator */}
        <div className="flex items-center justify-end gap-1.5">
          <Bot
            className={`h-5 w-5 ${
              isAiActive ? "text-[var(--color-wa-green)]" : "text-[var(--color-wa-text-secondary)]"
            }`}
          />
        </div>
      </div>
    </button>
  );
}
