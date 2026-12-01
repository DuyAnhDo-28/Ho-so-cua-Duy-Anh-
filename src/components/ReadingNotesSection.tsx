import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  READING_NOTES,
  READING_NOTE_FILTERS,
  type ReadingNoteType,
} from '../data/portfolioData';

export function ReadingNotesSection() {
  const [activeFilter, setActiveFilter] = useState<ReadingNoteType>('all');
  const [expandedId, setExpandedId] = useState<string | null>(READING_NOTES[0]?.id ?? null);

  const filteredNotes =
    activeFilter === 'all'
      ? READING_NOTES
      : READING_NOTES.filter((note) => note.type === activeFilter);

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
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

            return (
              <article key={note.id} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => handleToggle(note.id)}
                  aria-expanded={isOpen}
                  aria-controls={`reading-note-panel-${note.id}`}
                  className="group w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  {/* Left Metadata Column */}
                  <div className="md:col-span-4 flex flex-wrap md:flex-col items-baseline gap-x-2 gap-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono tabular-nums font-medium text-[#1D4ED8]">
                        {note.index}
                      </span>
                      <span className="font-medium text-[#09090B]">{note.typeLabel}</span>
                      <span aria-hidden="true" className="text-[#A1A1AA]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#71717A]">
                        {note.yearRead}
                      </span>
                    </div>
                    <p className="text-xs text-[#52525B] md:mt-1">
                      {note.author} <span aria-hidden="true">·</span> {note.topic}
                    </p>
                  </div>

                  {/* Right Title, Thesis & Expand Affordance */}
                  <div className="md:col-span-8 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-[#09090B] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                        {note.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#52525B] max-w-[68ch]">
                        {note.thesis}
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
                          {note.takeaways.map((point) => (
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
                          {note.marketingLens}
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
              onClick={() => setActiveFilter('all')}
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
