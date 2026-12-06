import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MailOpen, Trash2, X } from 'lucide-react';
import type { ContactMessageItem } from '../hooks/usePortfolioStore';
import { copyTextToClipboard } from '../utils/clipboard';

interface OwnerMessagesDrawerProps {
  open: boolean;
  messages: ContactMessageItem[];
  onClose: () => void;
  onToggleRead: (messageId: string, nextIsRead: boolean) => Promise<void>;
  onDelete: (messageId: string) => Promise<void>;
}

function formatMessageDate(ms: number): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

export function OwnerMessagesDrawer({
  open,
  messages,
  onClose,
  onToggleRead,
  onDelete,
}: OwnerMessagesDrawerProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const handleCopySenderEmail = async (msg: ContactMessageItem) => {
    const ok = await copyTextToClipboard(msg.email);
    if (!ok) return;
    setCopiedId(msg.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === msg.id ? null : current));
    }, 2000);
  };

  const handleToggle = async (msg: ContactMessageItem) => {
    setBusyId(msg.id);
    try {
      await onToggleRead(msg.id, !msg.isRead);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (messageId: string) => {
    setBusyId(messageId);
    try {
      await onDelete(messageId);
      setConfirmDeleteId(null);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-messages-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#09090B]/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-white border-l border-[#E4E4E7] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#E4E4E7] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] font-medium text-[#1D4ED8]">
              Private Owner Inbox · {messages.length} total
              {unreadCount > 0 ? ` · ${unreadCount} unread` : ''}
            </p>
            <h2
              id="owner-messages-title"
              className="mt-0.5 font-editorial text-2xl font-semibold text-[#09090B]"
            >
              Visitor Messages
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close messages inbox"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E4E7] text-[#09090B] hover:bg-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
          {messages.length === 0 ? (
            <div className="py-16 text-center border border-[#E4E4E7] rounded-xl bg-[#FAFAFA] px-6">
              <p className="font-editorial text-xl font-semibold text-[#09090B]">
                No messages yet
              </p>
              <p className="mt-2 text-sm text-[#52525B]">
                Messages submitted through the Contact form will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
              {messages.map((msg) => {
                const isConfirming = confirmDeleteId === msg.id;
                const isBusy = busyId === msg.id;

                return (
                  <article key={msg.id} className="py-6 space-y-3.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <h3 className="text-base font-semibold text-[#09090B]">
                            {msg.name}
                          </h3>
                          {!msg.isRead && (
                            <span className="font-mono text-[11px] font-medium text-[#1D4ED8]">
                              · Unread
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#71717A]">
                          <span className="font-mono text-[#52525B]">{msg.email}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatMessageDate(msg.createdAtMs)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isConfirming ? (
                          <div className="flex items-center gap-1 bg-white border border-[#E4E4E7] rounded-md p-0.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDelete(msg.id)}
                              className="px-2.5 py-1 text-xs font-medium text-white bg-[#DC2626] rounded hover:bg-[#B91C1C] disabled:opacity-60 transition-colors cursor-pointer"
                            >
                              {isBusy ? '...' : 'Delete'}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 text-xs text-[#52525B] hover:text-[#09090B] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleToggle(msg)}
                              aria-label={
                                msg.isRead ? 'Mark message as unread' : 'Mark message as read'
                              }
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#52525B] bg-white border border-[#E4E4E7] rounded-md hover:text-[#09090B] hover:border-[#A1A1AA] disabled:opacity-60 transition-colors cursor-pointer"
                            >
                              <MailOpen className="w-3.5 h-3.5" />
                              <span>{msg.isRead ? 'Mark unread' : 'Mark read'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(msg.id)}
                              aria-label={`Delete message from ${msg.name}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#52525B] hover:text-[#DC2626] hover:border-[#FECACA] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#27272A] whitespace-pre-wrap bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4">
                      {msg.message}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-0.5">
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(
                          `Re: Your message on Đỗ Ngọc Duy Anh's Portfolio`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Reply via email</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleCopySenderEmail(msg)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#09090B] transition-colors cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
