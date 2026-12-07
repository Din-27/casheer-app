export function Dialog({ open = true, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div
      onClick={() => onOpenChange?.(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      {children}
    </div>
  );
}

export function DialogContent({ className = "", children, ...props }) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`w-full max-w-lg rounded-xl border border-border bg-card text-card-foreground shadow-xl overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function DialogHeader({ className = "", ...props }) {
  return <div className={`flex flex-col space-y-1.5 px-6 py-4 border-b border-border ${className}`} {...props} />;
}

export function DialogTitle({ className = "", ...props }) {
  return <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`} {...props} />;
}

export function DialogDescription({ className = "", ...props }) {
  return <p className={`text-sm text-muted-foreground ${className}`} {...props} />;
}

export function DialogFooter({ className = "", ...props }) {
  return <div className={`flex items-center justify-end gap-2 px-6 py-4 border-t border-border bg-muted/40 ${className}`} {...props} />;
}
