"use client";

import { Bot, Send } from "lucide-react";
import { useCallback, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
  }, []);

  const handleSend = useCallback(() => {
    if (disabled) return;
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [value, onSend, disabled]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (disabled) {
    return (
      <div className="flex items-center justify-center gap-2 px-4 py-4 bg-[var(--color-wa-input-bg)] border-t border-[var(--color-wa-border)]">
        <Bot className="h-4 w-4 text-[var(--color-ai-purple)]" />
        <p className="text-sm text-[var(--color-wa-text-secondary)]">
          El agente IA está atendiendo esta conversación
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2 px-4 py-3 bg-[var(--color-wa-input-bg)] border-t border-[var(--color-wa-border)]">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          adjustHeight();
        }}
        onKeyDown={handleKeyDown}
        placeholder="Escribe un mensaje"
        rows={1}
        className="flex-1 resize-none rounded-lg border border-[var(--color-wa-border)] bg-white px-3 py-2 text-sm text-[var(--color-wa-text-primary)] placeholder:text-[var(--color-wa-text-secondary)] focus:outline-none focus:ring-1 focus:ring-[var(--color-wa-green)]"
      />
      <Button
        size="icon"
        onClick={handleSend}
        disabled={!value.trim()}
        className="h-10 w-10 shrink-0 rounded-full bg-[var(--color-wa-green)] hover:bg-[var(--color-wa-green-dark)] disabled:opacity-50"
      >
        <Send className="h-5 w-5 text-white" />
      </Button>
    </div>
  );
}
