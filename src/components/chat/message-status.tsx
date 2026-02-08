"use client";

import type { MessageStatus } from "@/types/chat";

interface MessageStatusIconProps {
  status: MessageStatus;
}

export function MessageStatusIcon({ status }: MessageStatusIconProps) {
  if (status === "sent") {
    return (
      <svg viewBox="0 0 16 11" width="16" height="11" className="inline-block ml-1">
        <path
          d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.011-2.085a.5.5 0 0 0-.381-.178.456.456 0 0 0-.33.127.413.413 0 0 0-.127.33c0 .127.051.254.153.356l2.321 2.413a.564.564 0 0 0 .381.178c.127 0 .254-.051.381-.178l6.497-8.02a.455.455 0 0 0 .102-.33.392.392 0 0 0-.111-.325z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 11" width="16" height="11" className={`inline-block ml-1 ${status === "read" ? "text-[var(--color-wa-blue-tick)]" : ""}`}>
      <path
        d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.011-2.085a.5.5 0 0 0-.381-.178.456.456 0 0 0-.33.127.413.413 0 0 0-.127.33c0 .127.051.254.153.356l2.321 2.413a.564.564 0 0 0 .381.178c.127 0 .254-.051.381-.178l6.497-8.02a.455.455 0 0 0 .102-.33.392.392 0 0 0-.111-.325z"
        fill={status === "read" ? "var(--color-wa-blue-tick)" : "currentColor"}
      />
      <path
        d="M15.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-1.016-1.054a.462.462 0 0 0-.33-.127.456.456 0 0 0-.33.127.413.413 0 0 0-.127.33c0 .127.051.254.153.356l1.33 1.382a.564.564 0 0 0 .381.178c.127 0 .254-.051.381-.178l6.497-8.02a.455.455 0 0 0 .102-.33.392.392 0 0 0-.166-.376z"
        fill={status === "read" ? "var(--color-wa-blue-tick)" : "currentColor"}
      />
    </svg>
  );
}
