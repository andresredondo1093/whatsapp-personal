"use client";

import { useEffect, useRef } from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDateSeparator } from "@/lib/utils";
import type { Message } from "@/types/chat";

import { MessageBubble } from "./message-bubble";

interface MessageListProps {
  messages: Message[];
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <ScrollArea className="flex-1 chat-bg">
      <div className="flex flex-col px-4 py-2 md:px-12 lg:px-16">
        {messages.map((message, index) => {
          const prevMessage = messages[index - 1];
          const showDateSeparator =
            index === 0 ||
            (prevMessage && !isSameDay(prevMessage.timestamp, message.timestamp));

          return (
            <div key={message.id}>
              {showDateSeparator && (
                <div className="flex justify-center my-3">
                  <span className="rounded-lg bg-white px-3 py-1 text-xs text-[var(--color-wa-text-secondary)] shadow-sm">
                    {formatDateSeparator(message.timestamp)}
                  </span>
                </div>
              )}
              <MessageBubble message={message} />
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
