import { create } from "zustand";

interface ChatStore {
  activeConversationId: string | null;
  isMobileChatOpen: boolean;
  aiStatus: Record<string, boolean>;
  setActiveConversation: (id: string | null) => void;
  openMobileChat: () => void;
  closeMobileChat: () => void;
  setAiStatus: (conversationId: string, active: boolean) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  activeConversationId: null,
  isMobileChatOpen: false,
  aiStatus: {},
  setActiveConversation: (id) =>
    set({ activeConversationId: id, isMobileChatOpen: id !== null }),
  openMobileChat: () => set({ isMobileChatOpen: true }),
  closeMobileChat: () => set({ isMobileChatOpen: false }),
  setAiStatus: (conversationId, active) =>
    set((state) => ({
      aiStatus: { ...state.aiStatus, [conversationId]: active },
    })),
}));
