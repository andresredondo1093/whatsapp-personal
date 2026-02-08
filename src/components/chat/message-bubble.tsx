"use client";

import { Badge } from "@/components/ui/badge";
import { formatMessageTime } from "@/lib/utils";
import type { Message } from "@/types/chat";

import { MessageStatusIcon } from "./message-status";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isOwn = message.sender === "user";

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-1`}>
      <div
        className={`relative max-w-[65%] rounded-lg px-3 py-1.5 shadow-sm ${
          isOwn
            ? "bg-[var(--color-wa-message-out)] rounded-tr-none"
            : "bg-[var(--color-wa-message-in)] rounded-tl-none"
        }`}
      >
        <div className="whitespace-pre-wrap break-words text-sm text-[var(--color-wa-text-primary)]">
          {message.content}
        </div>
        <div className="flex items-center justify-end gap-1 mt-0.5 -mb-0.5">
          {message.isAiGenerated && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1 py-0 h-4 bg-[var(--color-ai-badge-bg)] text-[var(--color-ai-badge-text)] hover:bg-[var(--color-ai-badge-bg)]"
            >
              IA
            </Badge>
          )}
          <span className="text-[11px] text-[var(--color-wa-text-secondary)] leading-none">
            {formatMessageTime(message.timestamp)}
          </span>
          {isOwn && <MessageStatusIcon status={message.status} />}
        </div>
      </div>
    </div>
  );
}
