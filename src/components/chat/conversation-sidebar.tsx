"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Conversation } from "@/types/chat";

import { ConversationItem } from "./conversation-item";

interface ConversationSidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelect: (id: string) => void;
}

export function ConversationSidebar({
  conversations,
  activeConversationId,
  onSelect,
}: ConversationSidebarProps) {
  const [search, setSearch] = useState("");

  const filtered = conversations.filter((conv) =>
    conv.contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[var(--color-wa-sidebar-bg)] border-r border-[var(--color-wa-border)]">
      {/* Header */}
      <div className="px-4 pt-4 pb-4 bg-[var(--color-wa-header)]">
        <h1 className="text-[21px] font-semibold text-[var(--color-wa-text-primary)] mb-4">
          Chats
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[var(--color-wa-text-secondary)]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar o iniciar un nuevo chat"
            className="pl-10 h-[35px] rounded-lg bg-[var(--color-wa-input-bg)] border-none text-[13.5px] placeholder:text-[var(--color-wa-text-secondary)] focus-visible:ring-0"
          />
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1">

        {/* Conversations List */}
        {filtered.length === 0 ? (
          <div className="px-4 py-8 text-center text-sm text-[var(--color-wa-text-secondary)]">
            No se encontraron conversaciones
          </div>
        ) : (
          filtered.map((conv, index) => (
            <div key={conv.id}>
              <ConversationItem
                conversation={conv}
                isActive={conv.id === activeConversationId}
                onClick={() => onSelect(conv.id)}
              />
              {index < filtered.length - 1 && (
                <Separator className="ml-[76px] opacity-50" />
              )}
            </div>
          ))
        )}
      </ScrollArea>
    </div>
  );
}
