import { create } from "zustand";

interface ChatStore {
  activeConversationId: string | null;
  isMobileChatOpen: boolean;
  setActiveConversation: (id: string | null) => void;
  openMobileChat: () => void;
  closeMobileChat: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  activeConversationId: null,
  isMobileChatOpen: false,
  setActiveConversation: (id) =>
    set({ activeConversationId: id, isMobileChatOpen: id !== null }),
  openMobileChat: () => set({ isMobileChatOpen: true }),
  closeMobileChat: () => set({ isMobileChatOpen: false }),
}));
