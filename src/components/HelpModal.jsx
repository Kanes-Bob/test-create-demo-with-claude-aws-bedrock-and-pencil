import { useEffect } from "react";
import "./HelpModal.css";

export function HelpModal({ title, content, noteBox, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="help-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="help-modal">
        <div className="help-modal__header">
          <span className="help-modal__title">{title}</span>
          <button className="help-modal__close" onClick={onClose} aria-label="閉じる">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 1L10 10M10 1L1 10" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="help-modal__body">
          <p className="help-modal__text">{content}</p>
          {noteBox && (
            <div className="help-modal__note-box">
              <p className="help-modal__note-text">{noteBox}</p>
            </div>
          )}
        </div>
        <div className="help-modal__footer">
          <button className="help-modal__btn help-modal__btn--primary" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
