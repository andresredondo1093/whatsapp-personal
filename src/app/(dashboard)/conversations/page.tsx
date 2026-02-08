import { ConversationsView } from "@/components/chat/conversations-view";
import { mockConversations } from "@/lib/mock-data";

export default function ConversationsPage() {
  return <ConversationsView conversations={mockConversations} />;
}
