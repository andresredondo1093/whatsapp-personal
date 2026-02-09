import { getConversationsWithMessages } from "@/actions/conversations";
import { ConversationsView } from "@/components/chat/conversations-view";

export default async function ConversationsPage() {
  const conversations = await getConversationsWithMessages();

  return <ConversationsView conversations={conversations} />;
}
