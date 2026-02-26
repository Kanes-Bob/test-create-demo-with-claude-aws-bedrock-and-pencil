import { useState, useRef, useEffect } from "react";

export function ChatInput({ onSend, onStop, isLoading, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="chat-input-form" onSubmit={handleSubmit}>
      <div className="chat-input-wrapper">
        <textarea
          ref={textareaRef}
          className="chat-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Claude... (Shift+Enter for new line)"
          disabled={disabled}
          rows={1}
        />
        <div className="chat-input-actions">
          {isLoading ? (
            <button
              type="button"
              className="btn btn--stop"
              onClick={onStop}
              title="Stop generation"
            >
              ■ Stop
            </button>
          ) : (
            <button
              type="submit"
              className="btn btn--send"
              disabled={!value.trim() || disabled}
              title="Send message (Enter)"
            >
              Send ↑
            </button>
          )}
        </div>
      </div>
      <p className="chat-input-hint">
        Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
      </p>
    </form>
  );
}
