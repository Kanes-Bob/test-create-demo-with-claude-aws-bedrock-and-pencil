import { useState, useCallback, useRef } from "react";
import { invokeClaudeStream, MODELS } from "../services/bedrock";

export function useChat(options = {}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(false);

  const sendMessage = useCallback(
    async (userText) => {
      if (!userText.trim() || isLoading) return;

      const userMessage = { role: "user", content: userText.trim() };
      const updatedMessages = [...messages, userMessage];

      setMessages(updatedMessages);
      setIsLoading(true);
      setError(null);
      abortRef.current = false;

      // Add empty assistant message that will be filled by streaming
      const assistantMessage = { role: "assistant", content: "" };
      setMessages((prev) => [...prev, assistantMessage]);

      try {
        await invokeClaudeStream(
          updatedMessages,
          {
            modelId: options.modelId || MODELS.CLAUDE_3_5_HAIKU,
            maxTokens: options.maxTokens || 1024,
            systemPrompt: options.systemPrompt || "You are a helpful AI assistant.",
            temperature: options.temperature || 0.7,
          },
          (chunk, fullText) => {
            if (abortRef.current) return;
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: "assistant", content: fullText };
              return updated;
            });
          }
        );
      } catch (err) {
        setError(err.message || "An error occurred while calling AWS Bedrock.");
        // Remove the empty assistant message on error
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, options]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const stopGeneration = useCallback(() => {
    abortRef.current = true;
    setIsLoading(false);
  }, []);

  return { messages, isLoading, error, sendMessage, clearMessages, stopGeneration };
}
