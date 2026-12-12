import ChatService from "@/models/chatService";
import { useEffect, useState } from "react";

export default function useChatHistory(settings = null, sessionId = null) {
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);

  // The embed widget's contract is "each launch is a fresh conversation":
  // the server keeps history per sessionId, and the sessionId persists in
  // localStorage across page loads, so reopening the widget replays the old
  // transcript. Wipe it here, before any render of the window — fire-and-
  // forget DELETE, then start with an empty list regardless of outcome.
  useEffect(() => {
    if (!sessionId || !settings?.embedId) return;
    let cancelled = false;
    ChatService.resetEmbedChatSession(settings, sessionId).finally(() => {
      if (!cancelled) setMessages([]);
    });
    return () => {
      cancelled = true;
    };
  }, [sessionId, settings]);

  useEffect(() => {
    async function fetchChatHistory() {
      if (!sessionId || !settings) return;
      try {
        const formattedMessages = await ChatService.embedSessionHistory(
          settings,
          sessionId
        );
        setMessages(formattedMessages);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching historical chats:", error);
        setLoading(false);
      }
    }
    fetchChatHistory();
  }, [sessionId, settings]);

  return { chatHistory: messages, setChatHistory: setMessages, loading };
}
