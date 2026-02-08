"use client";

import { ArrowLeft, Bot } from "lucide-react";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { Contact } from "@/types/chat";

interface ChatHeaderProps {
  contact: Contact;
  isAiActive: boolean;
  onAiToggle: (active: boolean) => void;
  onBack: () => void;
}

export function ChatHeader({ contact, isAiActive, onAiToggle, onBack }: ChatHeaderProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleSwitchChange = (checked: boolean) => {
    // Si está activando el IA, activar directamente
    if (checked) {
      onAiToggle(true);
      return;
    }

    // Si está desactivando el IA, mostrar confirmación
    setShowConfirmDialog(true);
  };

  const handleConfirmDisable = () => {
    onAiToggle(false);
    setShowConfirmDialog(false);
  };

  const handleCancelDisable = () => {
    setShowConfirmDialog(false);
  };

  return (
    <>
      <div className="flex items-center gap-3 px-4 py-2.5 bg-[var(--color-wa-header)] border-b border-[var(--color-wa-border)]">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden h-8 w-8 shrink-0"
          onClick={onBack}
        >
          <ArrowLeft className="h-5 w-5 text-[var(--color-wa-text-secondary)]" />
        </Button>

        <Avatar className="h-10 w-10 shrink-0">
          <AvatarFallback className="bg-[var(--color-wa-green)] text-white text-sm font-medium">
            {contact.initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-medium text-[var(--color-wa-text-primary)] truncate">
            {contact.name}
          </h2>
          <p className="text-xs text-[var(--color-wa-text-secondary)] truncate">
            {contact.phone}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Bot
            className={`h-4 w-4 ${
              isAiActive ? "text-[var(--color-ai-purple)]" : "text-[var(--color-wa-text-secondary)]"
            }`}
          />
          <Switch
            checked={isAiActive}
            onCheckedChange={handleSwitchChange}
            className="data-[state=checked]:bg-[var(--color-ai-purple)]"
          />
        </div>
      </div>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Desactivar agente IA?</AlertDialogTitle>
            <AlertDialogDescription>
              Si desactivas el agente IA, las conversaciones de <strong>{contact.name}</strong> no
              se contestarán automáticamente. Tendrás que responder manualmente a cada mensaje.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelDisable}>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDisable}>
              Sí, desactivar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
