import { useEffect, useState } from 'react';
import { ChevronDown, Pencil, Trash2 } from 'lucide-react';
import {
  READING_NOTE_FILTERS,
  type ReadingNote,
  type ReadingNoteFilter,
} from '../data/readingNotes';

interface ReadingNotesSectionProps {
  readingNotes: ReadingNote[];
  isAdmin?: boolean;
  onEditNote?: (note: ReadingNote) => void;
  onDeleteNote?: (noteId: string) => Promise<void>;
}

export function ReadingNotesSection({
  readingNotes,
  isAdmin = false,
  onEditNote,
  onDeleteNote,
}: ReadingNotesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ReadingNoteFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    readingNotes[0]?.id ?? null
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (expandedId && !readingNotes.some((n) => n.id === expandedId)) {
      setExpandedId(readingNotes[0]?.id ?? null);
    }
  }, [expandedId, readingNotes]);

  const filteredNotes =
    activeFilter === 'All'
      ? readingNotes
      : readingNotes.filter((note) => note.type === activeFilter);

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  const handleConfirmDelete = async (noteId: string) => {
    if (!onDeleteNote) return;
    setDeletingId(noteId);
    try {
      await onDeleteNote(noteId);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section id="reading-notes" className="bg-white border-b border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#52525B]">
              Books · Research Papers · Structured Summaries
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
              Reading Notes
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter reading notes by format"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg self-start lg:self-auto"
          >
            {READING_NOTE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#52525B] hover:text-[#09090B] hover:bg-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Editorial Reading List */}
        <div className="divide-y divide-[#E4E4E7] border-b border-[#E4E4E7]">
          {filteredNotes.map((note) => {
            const isOpen = expandedId === note.id;
            const isConfirming = confirmDeleteId === note.id;
            const displayIndex = `${String(
              readingNotes.findIndex((item) => item.id === note.id) + 1
            ).padStart(2, '0')}.`;

            return (
              <article key={note.id} className="py-6 sm:py-7">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggle(note.id)}
                    aria-expanded={isOpen}
                    aria-controls={`reading-note-panel-${note.id}`}
                    className="group flex-1 text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                  >
                    {/* Left Metadata Column */}
                    <div className="md:col-span-4 flex flex-wrap md:flex-col items-baseline gap-x-2 gap-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono tabular-nums font-medium text-[#1D4ED8]">
                          {displayIndex}
                        </span>
                        <span className="font-medium text-[#09090B]">{note.type}</span>
                        <span aria-hidden="true" className="text-[#A1A1AA]">
                          ·
                        </span>
                        <span className="font-mono tabular-nums text-[#71717A]">
                          {note.year}
                        </span>
                      </div>
                      <p className="text-xs text-[#52525B] md:mt-1">
                        {note.author} <span aria-hidden="true">·</span> {note.category}
                      </p>
                    </div>

                    {/* Right Title, Thesis & Expand Affordance */}
                    <div className="md:col-span-8 flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-[#09090B] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                          {note.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#52525B] max-w-[68ch]">
                          {note.coreThesis}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#52525B] shrink-0 transition-colors duration-150 group-hover:border-[#1D4ED8]/45 group-hover:text-[#1D4ED8]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Owner-only Edit / Delete Controls */}
                  {isAdmin && (
                    <div className="mt-1 flex items-center gap-1 shrink-0">
                      {isConfirming ? (
                        <div className="flex items-center gap-1 bg-white border border-[#E4E4E7] rounded-md p-0.5">
                          <button
                            type="button"
                            disabled={deletingId === note.id}
                            onClick={() => void handleConfirmDelete(note.id)}
                            className="px-2 py-1 text-xs font-medium text-white bg-[#DC2626] rounded hover:bg-[#B91C1C] disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            {deletingId === note.id ? '...' : 'Delete'}
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === note.id}
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-1.5 py-1 text-xs text-[#52525B] hover:text-[#09090B] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onEditNote?.(note)}
                            aria-label={`Edit ${note.title}`}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#52525B] hover:text-[#1D4ED8] hover:border-[#1D4ED8]/45 hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(note.id)}
                            aria-label={`Delete ${note.title}`}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#52525B] hover:text-[#DC2626] hover:border-[#FECACA] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Expandable Structured Summary */}
                {isOpen && (
                  <div
                    id={`reading-note-panel-${note.id}`}
                    className="mt-6 md:grid md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-start-5 md:col-span-8 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-5 sm:p-6 space-y-5">
                      <div>
                        <h4 className="text-xs font-semibold text-[#09090B]">
                          Key Takeaways
                        </h4>
                        <ul className="mt-2.5 space-y-2">
                          {note.keyTakeaways.map((point) => (
                            <li
                              key={point}
                              className="text-sm leading-relaxed text-[#52525B] pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#A1A1AA]"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#E4E4E7]">
                        <h4 className="text-xs font-semibold text-[#1D4ED8]">
                          Applied Marketing Lens
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                          {note.appliedMarketingLens}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Empty State Guard */}
        {filteredNotes.length === 0 && (
          <div className="mt-8 py-10 text-center border border-[#E4E4E7] rounded-xl bg-[#FAFAFA]">
            <p className="text-sm text-[#52525B]">No notes in this format yet.</p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-3 text-sm font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Show all reading notes
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
