import { useEffect } from 'react';
import { Lock, LogIn, X } from 'lucide-react';
import { OWNER_ADMIN_EMAIL } from '../firebase';

interface OwnerLoginModalProps {
  open: boolean;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onSignIn: () => Promise<boolean>;
}

export function OwnerLoginModal({
  open,
  busy,
  error,
  onClose,
  onSignIn,
}: OwnerLoginModalProps) {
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

  const handleGoogleSignIn = async () => {
    const ok = await onSignIn();
    if (ok) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-login-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#09090B]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#52525B]">
            <Lock className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>Owner Access</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close owner login"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#09090B] hover:bg-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <h2
              id="owner-login-title"
              className="font-editorial text-2xl font-semibold text-[#09090B]"
            >
              Sign in as Portfolio Owner
            </h2>
            <p className="text-sm leading-relaxed text-[#52525B]">
              Authenticate with Google to publish, edit, or delete Projects and Reading
              Notes. Access is restricted strictly to{' '}
              <span className="font-mono text-xs text-[#09090B]">
                {OWNER_ADMIN_EMAIL}
              </span>
              .
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs leading-relaxed text-[#991B1B]"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={busy}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <LogIn className="w-4 h-4" />
            <span>{busy ? 'Verifying Google account...' : 'Continue with Google'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
