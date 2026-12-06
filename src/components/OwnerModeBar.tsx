import { BookOpen, FolderPlus, Inbox, LogOut } from 'lucide-react';

interface OwnerModeBarProps {
  unreadMessageCount: number;
  onNewProject: () => void;
  onNewReadingNote: () => void;
  onOpenMessages: () => void;
  onSignOut: () => void;
}

export function OwnerModeBar({
  unreadMessageCount,
  onNewProject,
  onNewReadingNote,
  onOpenMessages,
  onSignOut,
}: OwnerModeBarProps) {
  return (
    <div
      role="region"
      aria-label="Owner publishing controls"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)]"
    >
      <div className="bg-white/95 backdrop-blur-md border border-[#E4E4E7] shadow-[0_14px_38px_rgba(9,9,11,0.12)] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        <span className="font-mono text-[11px] font-medium text-[#52525B] px-1 whitespace-nowrap shrink-0">
          Owner Mode
        </span>

        <span aria-hidden="true" className="hidden sm:block h-4 w-px bg-[#E4E4E7]" />

        <button
          type="button"
          onClick={onNewProject}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <FolderPlus className="w-3.5 h-3.5" />
          <span>+ New Project</span>
        </button>

        <button
          type="button"
          onClick={onNewReadingNote}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#09090B] bg-white border border-[#CBD5E1] rounded-md hover:border-[#09090B] hover:bg-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8]" />
          <span>+ New Reading Note</span>
        </button>

        <button
          type="button"
          onClick={onOpenMessages}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#09090B] bg-white border border-[#CBD5E1] rounded-md hover:border-[#09090B] hover:bg-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <Inbox className="w-3.5 h-3.5 text-[#1D4ED8]" />
          <span>
            Messages{unreadMessageCount > 0 ? ` (${unreadMessageCount})` : ''}
          </span>
        </button>

        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#52525B] hover:text-[#09090B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}
