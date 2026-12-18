import { Info, CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {toast.variant === 'success' ? (
        <CheckCircle2 size={18} style={{ color: 'var(--status-success)', flexShrink: 0 }} aria-hidden="true" />
      ) : (
        <Info size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} aria-hidden="true" />
      )}
      <span>{toast.message}</span>
      <button type="button" className="toast__close" onClick={onClose} aria-label="Dismiss notification">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
