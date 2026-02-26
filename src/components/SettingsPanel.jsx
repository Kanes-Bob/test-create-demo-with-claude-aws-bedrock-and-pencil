import { useState } from "react";
import { MODELS } from "../services/bedrock";

const MODEL_LABELS = {
  [MODELS.CLAUDE_3_5_SONNET]: "Claude 3.5 Sonnet v2",
  [MODELS.CLAUDE_3_5_HAIKU]: "Claude 3.5 Haiku",
  [MODELS.CLAUDE_3_SONNET]: "Claude 3 Sonnet",
  [MODELS.CLAUDE_3_HAIKU]: "Claude 3 Haiku",
};

export function SettingsPanel({ settings, onChange, onClose }) {
  const [local, setLocal] = useState(settings);

  const update = (key, value) => setLocal((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    onChange(local);
    onClose();
  };

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-panel__header">
          <h3>Settings</h3>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>

        <div className="settings-panel__body">
          <div className="form-group">
            <label>Model</label>
            <select value={local.modelId} onChange={(e) => update("modelId", e.target.value)}>
              {Object.entries(MODEL_LABELS).map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>System Prompt</label>
            <textarea
              value={local.systemPrompt}
              onChange={(e) => update("systemPrompt", e.target.value)}
              rows={4}
              placeholder="You are a helpful AI assistant."
            />
          </div>

          <div className="form-group">
            <label>Max Tokens: <strong>{local.maxTokens}</strong></label>
            <input
              type="range"
              min={128}
              max={4096}
              step={128}
              value={local.maxTokens}
              onChange={(e) => update("maxTokens", Number(e.target.value))}
            />
            <div className="range-labels">
              <span>128</span>
              <span>4096</span>
            </div>
          </div>

          <div className="form-group">
            <label>Temperature: <strong>{local.temperature}</strong></label>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={local.temperature}
              onChange={(e) => update("temperature", Number(e.target.value))}
            />
            <div className="range-labels">
              <span>0 (precise)</span>
              <span>1 (creative)</span>
            </div>
          </div>
        </div>

        <div className="settings-panel__footer">
          <button className="btn btn--secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
