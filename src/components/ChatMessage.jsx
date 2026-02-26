import { useEffect, useRef } from "react";

function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

export function ChatMessage({ role, content, isStreaming }) {
  const isUser = role === "user";

  return (
    <div className={`message ${isUser ? "message--user" : "message--assistant"}`}>
      <div className="message__avatar">{isUser ? "You" : "AI"}</div>
      <div className="message__bubble">
        {content ? (
          <p className="message__text">{content}</p>
        ) : (
          <TypingIndicator />
        )}
        {isStreaming && content && <span className="message__cursor">▊</span>}
      </div>
    </div>
  );
}

export function ChatMessageList({ messages, isLoading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="chat-empty">
        <div className="chat-empty__icon">✦</div>
        <h2>Claude on AWS Bedrock</h2>
        <p>Start a conversation with Claude powered by AWS Bedrock.</p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((msg, i) => {
        const isLastAssistant =
          i === messages.length - 1 && msg.role === "assistant" && isLoading;
        return (
          <ChatMessage
            key={i}
            role={msg.role}
            content={msg.content}
            isStreaming={isLastAssistant}
          />
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
