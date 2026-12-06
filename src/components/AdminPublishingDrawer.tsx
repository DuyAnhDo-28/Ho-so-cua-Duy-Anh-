import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type { ProjectItem, ProjectSection } from '../data/portfolioData';
import type { ReadingNote, ReadingNoteType } from '../data/readingNotes';
import type {
  ProjectDraftInput,
  ReadingNoteDraftInput,
} from '../hooks/usePortfolioStore';

export type AdminDrawerMode =
  | { kind: 'project'; editing?: ProjectItem }
  | { kind: 'reading-note'; editing?: ReadingNote }
  | null;

interface AdminPublishingDrawerProps {
  mode: AdminDrawerMode;
  onClose: () => void;
  onSaveProject: (input: ProjectDraftInput, existingId?: string) => Promise<void>;
  onSaveReadingNote: (input: ReadingNoteDraftInput, existingId?: string) => Promise<void>;
}

const DEFAULT_PROJECT_SECTIONS: [
  ProjectSection,
  ProjectSection,
  ProjectSection,
  ProjectSection,
] = [
  { index: '01.', heading: 'Research Objective', body: '' },
  { index: '02.', heading: 'Methodology & Data Source', body: '' },
  { index: '03.', heading: 'Key Insights', body: '' },
  { index: '04.', heading: 'Strategic Recommendations', body: '' },
];

export function AdminPublishingDrawer({
  mode,
  onClose,
  onSaveProject,
  onSaveReadingNote,
}: AdminPublishingDrawerProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Project form state
  const [tagsText, setTagsText] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projectSummary, setProjectSummary] = useState('');
  const [projectRecognition, setProjectRecognition] = useState('');
  const [projectImage, setProjectImage] = useState('');
  const [projectImageAlt, setProjectImageAlt] = useState('');
  const [projectSections, setProjectSections] = useState<
    [ProjectSection, ProjectSection, ProjectSection, ProjectSection]
  >(DEFAULT_PROJECT_SECTIONS);

  // Reading Note form state
  const [noteType, setNoteType] = useState<ReadingNoteType>('Book');
  const [noteYear, setNoteYear] = useState(String(new Date().getFullYear()));
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteCategory, setNoteCategory] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCoreThesis, setNoteCoreThesis] = useState('');
  const [noteTakeaways, setNoteTakeaways] = useState<string[]>(['']);
  const [noteLens, setNoteLens] = useState('');

  useEffect(() => {
    setFormError(null);
    setSubmitting(false);

    if (!mode) return;

    if (mode.kind === 'project') {
      const existing = mode.editing;
      if (existing) {
        setTagsText(existing.cardMetadata?.join(', ') || '');
        setProjectTitle(existing.title);
        setProjectSummary(existing.summary);
        setProjectRecognition(existing.recognition);
        setProjectImage(existing.image);
        setProjectImageAlt(existing.imageAlt);
        setProjectSections([
          existing.sections[0] || DEFAULT_PROJECT_SECTIONS[0],
          existing.sections[1] || DEFAULT_PROJECT_SECTIONS[1],
          existing.sections[2] || DEFAULT_PROJECT_SECTIONS[2],
          existing.sections[3] || DEFAULT_PROJECT_SECTIONS[3],
        ]);
      } else {
        setTagsText('');
        setProjectTitle('');
        setProjectSummary('');
        setProjectRecognition('');
        setProjectImage('');
        setProjectImageAlt('');
        setProjectSections(DEFAULT_PROJECT_SECTIONS.map((s) => ({ ...s })) as [
          ProjectSection,
          ProjectSection,
          ProjectSection,
          ProjectSection,
        ]);
      }
    } else {
      const existing = mode.editing;
      if (existing) {
        setNoteType(existing.type);
        setNoteYear(existing.year);
        setNoteAuthor(existing.author);
        setNoteCategory(existing.category);
        setNoteTitle(existing.title);
        setNoteCoreThesis(existing.coreThesis);
        setNoteTakeaways(
          existing.keyTakeaways.length > 0 ? [...existing.keyTakeaways] : ['']
        );
        setNoteLens(existing.appliedMarketingLens);
      } else {
        setNoteType('Book');
        setNoteYear(String(new Date().getFullYear()));
        setNoteAuthor('');
        setNoteCategory('');
        setNoteTitle('');
        setNoteCoreThesis('');
        setNoteTakeaways(['', '']);
        setNoteLens('');
      }
    }
  }, [mode]);

  useEffect(() => {
    if (!mode) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) {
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
  }, [mode, onClose, submitting]);

  if (!mode) return null;

  const isEditing = Boolean(mode.editing);

  const handleProjectSectionChange = (
    idx: number,
    field: 'heading' | 'body',
    value: string
  ) => {
    setProjectSections((prev) => {
      const next = prev.map((sec, i) =>
        i === idx ? { ...sec, [field]: value } : sec
      ) as [ProjectSection, ProjectSection, ProjectSection, ProjectSection];
      return next;
    });
  };

  const handleTakeawayChange = (idx: number, value: string) => {
    setNoteTakeaways((prev) => prev.map((item, i) => (i === idx ? value : item)));
  };

  const handleAddTakeaway = () => {
    if (noteTakeaways.length >= 12) return;
    setNoteTakeaways((prev) => [...prev, '']);
  };

  const handleRemoveTakeaway = (idx: number) => {
    if (noteTakeaways.length <= 1) return;
    setNoteTakeaways((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmitProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (projectTitle.trim().length < 2) {
      setFormError('Project title must be at least 2 characters.');
      return;
    }
    if (projectSummary.trim().length < 5) {
      setFormError('Project summary must be at least 5 characters.');
      return;
    }
    if (projectRecognition.trim().length < 2) {
      setFormError('Key outcome / recognition is required.');
      return;
    }
    for (const sec of projectSections) {
      if (sec.heading.trim().length < 2 || sec.body.trim().length < 2) {
        setFormError(`Please complete section ${sec.index} (${sec.heading || 'heading & body'}).`);
        return;
      }
    }

    const parsedTags = tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 8);

    setSubmitting(true);
    try {
      await onSaveProject(
        {
          tags: parsedTags,
          title: projectTitle.trim(),
          summary: projectSummary.trim(),
          recognition: projectRecognition.trim(),
          image: projectImage.trim(),
          imageAlt: projectImageAlt.trim() || projectTitle.trim(),
          sections: projectSections,
        },
        mode.kind === 'project' ? mode.editing?.id : undefined
      );
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Unable to save project to Firestore.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitReadingNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!/^[0-9]{4}(-[0-9]{4})?$/.test(noteYear.trim())) {
      setFormError('Year must be a 4-digit year (e.g. 2026).');
      return;
    }
    if (noteAuthor.trim().length < 2) {
      setFormError('Author is required (at least 2 characters).');
      return;
    }
    if (noteCategory.trim().length < 2) {
      setFormError('Category is required (at least 2 characters).');
      return;
    }
    if (noteTitle.trim().length < 2) {
      setFormError('Title is required (at least 2 characters).');
      return;
    }
    if (noteCoreThesis.trim().length < 5) {
      setFormError('Core thesis must be at least 5 characters.');
      return;
    }

    const validTakeaways = noteTakeaways
      .map((item) => item.trim())
      .filter((item) => item.length >= 2);
    if (validTakeaways.length === 0) {
      setFormError('Add at least one key takeaway (minimum 2 characters).');
      return;
    }
    if (noteLens.trim().length < 5) {
      setFormError('Applied marketing lens must be at least 5 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await onSaveReadingNote(
        {
          type: noteType,
          year: noteYear.trim(),
          author: noteAuthor.trim(),
          category: noteCategory.trim(),
          title: noteTitle.trim(),
          coreThesis: noteCoreThesis.trim(),
          keyTakeaways: validTakeaways,
          appliedMarketingLens: noteLens.trim(),
        },
        mode.kind === 'reading-note' ? mode.editing?.id : undefined
      );
      onClose();
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Unable to publish reading note to Firestore.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#09090B]/45 backdrop-blur-[2px]"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl h-full bg-white border-l border-[#E4E4E7] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#E4E4E7] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] font-medium text-[#1D4ED8]">
              Owner Publishing Drawer
            </p>
            <h2
              id="admin-drawer-title"
              className="mt-0.5 font-editorial text-2xl font-semibold text-[#09090B]"
            >
              {mode.kind === 'project'
                ? isEditing
                  ? 'Edit Project'
                  : 'New Project'
                : isEditing
                  ? 'Edit Reading Note'
                  : 'New Reading Note'}
            </h2>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close publishing drawer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E4E7] text-[#09090B] hover:bg-[#FAFAFA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Form Body */}
        {mode.kind === 'project' ? (
          <form
            onSubmit={handleSubmitProject}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs leading-relaxed text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="proj-title"
                    className="block text-xs font-medium text-[#27272A]"
                  >
                    Title
                  </label>
                  <input
                    id="proj-title"
                    type="text"
                    required
                    maxLength={200}
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="e.g., Consumer Price Sensitivity Study in Gen Z Coffee Habits"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="proj-tags"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Tags <span className="text-[#71717A]">(comma-separated, optional)</span>
                    </label>
                    <input
                      id="proj-tags"
                      type="text"
                      value={tagsText}
                      onChange={(e) => setTagsText(e.target.value)}
                      placeholder="Quantitative Research, Survey, Python"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proj-outcome"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Key Outcome
                    </label>
                    <input
                      id="proj-outcome"
                      type="text"
                      required
                      maxLength={160}
                      value={projectRecognition}
                      onChange={(e) => setProjectRecognition(e.target.value)}
                      placeholder="e.g., 1st Prize — Hai Phong STEM Competition"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="proj-summary"
                    className="block text-xs font-medium text-[#27272A]"
                  >
                    Summary
                  </label>
                  <textarea
                    id="proj-summary"
                    rows={3}
                    required
                    maxLength={800}
                    value={projectSummary}
                    onChange={(e) => setProjectSummary(e.target.value)}
                    placeholder="Concise overview displayed on the horizontal project card..."
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8] resize-y"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="proj-image"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Image URL or Asset Path{' '}
                      <span className="text-[#71717A]">(optional)</span>
                    </label>
                    <input
                      id="proj-image"
                      type="text"
                      maxLength={600}
                      value={projectImage}
                      onChange={(e) => setProjectImage(e.target.value)}
                      placeholder="/assets/aistudio/... or https://..."
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="proj-image-alt"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Image Alt Description
                    </label>
                    <input
                      id="proj-image-alt"
                      type="text"
                      maxLength={240}
                      value={projectImageAlt}
                      onChange={(e) => setProjectImageAlt(e.target.value)}
                      placeholder="Brief accessibility description"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>
                </div>
              </div>

              {/* 4 Case Study Modal Sections */}
              <div className="pt-4 border-t border-[#E4E4E7] space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[#09090B]">
                    Case Study Modal Sections (01 – 04)
                  </h3>
                  <p className="mt-0.5 text-xs text-[#71717A]">
                    Displayed inside the detail modal when visitors click View details.
                  </p>
                </div>

                {projectSections.map((section, idx) => (
                  <div
                    key={section.index}
                    className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono tabular-nums text-xs font-medium text-[#1D4ED8] shrink-0">
                        {section.index}
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        aria-label={`Section ${section.index} heading`}
                        value={section.heading}
                        onChange={(e) =>
                          handleProjectSectionChange(idx, 'heading', e.target.value)
                        }
                        className="w-full px-3 py-1.5 text-xs font-semibold text-[#09090B] bg-white border border-[#E4E4E7] rounded-md focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      required
                      maxLength={2000}
                      aria-label={`Section ${section.index} content`}
                      value={section.body}
                      onChange={(e) =>
                        handleProjectSectionChange(idx, 'body', e.target.value)
                      }
                      placeholder={`Write details for ${section.heading}...`}
                      className="w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8] resize-y"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-[#E4E4E7] bg-[#FAFAFA] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#52525B] bg-white border border-[#E4E4E7] rounded-md hover:text-[#09090B] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Publishing...'
                  : isEditing
                    ? 'Save Changes'
                    : 'Publish Project'}
              </button>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleSubmitReadingNote}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-5">
              {formError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs leading-relaxed text-[#991B1B]"
                >
                  {formError}
                </div>
              )}

              {/* Type Selector + Year */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-8">
                  <span className="block text-xs font-medium text-[#27272A]">Type</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {(['Book', 'Research Paper'] as const).map((option) => {
                      const active = noteType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setNoteType(option)}
                          aria-pressed={active}
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#A1A1AA] hover:text-[#09090B]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="note-year"
                    className="block text-xs font-medium text-[#27272A]"
                  >
                    Year
                  </label>
                  <input
                    id="note-year"
                    type="text"
                    required
                    maxLength={12}
                    value={noteYear}
                    onChange={(e) => setNoteYear(e.target.value)}
                    placeholder="2026"
                    className="mt-1.5 w-full px-3.5 py-2.5 font-mono text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="note-author"
                    className="block text-xs font-medium text-[#27272A]"
                  >
                    Author
                  </label>
                  <input
                    id="note-author"
                    type="text"
                    required
                    maxLength={160}
                    value={noteAuthor}
                    onChange={(e) => setNoteAuthor(e.target.value)}
                    placeholder="e.g., Daniel Kahneman"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="note-category"
                    className="block text-xs font-medium text-[#27272A]"
                  >
                    Category
                  </label>
                  <input
                    id="note-category"
                    type="text"
                    required
                    maxLength={100}
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value)}
                    placeholder="e.g., Behavioral Economics"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="note-title"
                  className="block text-xs font-medium text-[#27272A]"
                >
                  Title
                </label>
                <input
                  id="note-title"
                  type="text"
                  required
                  maxLength={220}
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Book or academic paper title"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="note-thesis"
                  className="block text-xs font-medium text-[#27272A]"
                >
                  Core Thesis
                </label>
                <textarea
                  id="note-thesis"
                  rows={3}
                  required
                  maxLength={1000}
                  value={noteCoreThesis}
                  onChange={(e) => setNoteCoreThesis(e.target.value)}
                  placeholder="1–2 sentences summarizing the central argument..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8] resize-y"
                />
              </div>

              {/* Dynamic Key Takeaways List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#27272A]">
                    Key Takeaways ({noteTakeaways.length}/12)
                  </span>
                  {noteTakeaways.length < 12 && (
                    <button
                      type="button"
                      onClick={handleAddTakeaway}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add bullet</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {noteTakeaways.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="mt-2.5 font-mono tabular-nums text-xs text-[#71717A] w-5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <textarea
                        rows={2}
                        maxLength={500}
                        aria-label={`Key takeaway ${idx + 1}`}
                        value={point}
                        onChange={(e) => handleTakeawayChange(idx, e.target.value)}
                        placeholder="Concise empirical or theoretical finding..."
                        className="flex-1 px-3 py-2 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8] resize-y"
                      />
                      {noteTakeaways.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveTakeaway(idx)}
                          aria-label={`Remove takeaway ${idx + 1}`}
                          className="mt-1.5 inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#E4E4E7] text-[#71717A] hover:text-[#DC2626] hover:border-[#FECACA] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="note-lens"
                  className="block text-xs font-medium text-[#27272A]"
                >
                  Applied Marketing Lens
                </label>
                <textarea
                  id="note-lens"
                  rows={3}
                  required
                  maxLength={1000}
                  value={noteLens}
                  onChange={(e) => setNoteLens(e.target.value)}
                  placeholder="How does this shape your research design or consumer insights work?"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#1D4ED8] resize-y"
                />
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-[#E4E4E7] bg-[#FAFAFA] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#52525B] bg-white border border-[#E4E4E7] rounded-md hover:text-[#09090B] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 text-sm font-medium text-white bg-[#1D4ED8] rounded-md hover:bg-[#1E40AF] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Publishing...'
                  : isEditing
                    ? 'Save Changes'
                    : 'Publish Note'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
