import { useEffect, useRef, useState } from 'react';
import {
  AdminPublishingDrawer,
  type AdminDrawerMode,
} from './components/AdminPublishingDrawer';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OwnerLoginModal } from './components/OwnerLoginModal';
import { OwnerMessagesDrawer } from './components/OwnerMessagesDrawer';
import { OwnerModeBar } from './components/OwnerModeBar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ReadingNotesSection } from './components/ReadingNotesSection';
import { PROFILE, type ProjectItem } from './data/portfolioData';
import { usePortfolioStore } from './hooks/usePortfolioStore';
import { copyTextToClipboard } from './utils/clipboard';

function PortfolioApp() {
  const {
    isAdmin,
    authBusy,
    authError,
    clearAuthError,
    projects,
    readingNotes,
    contactMessages,
    unreadMessageCount,
    signInAsOwner,
    signOutOwner,
    saveProject,
    deleteProject,
    saveReadingNote,
    deleteReadingNote,
    sendContactMessage,
    toggleMessageRead,
    deleteContactMessage,
  } = usePortfolioStore();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<AdminDrawerMode>(null);
  const [messagesDrawerOpen, setMessagesDrawerOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const selectedProject: ProjectItem | null =
    selectedProjectId !== null
      ? projects.find((item) => item.id === selectedProjectId) ?? null
      : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Discreet keyboard shortcut: Ctrl + Shift + A (or Cmd + Shift + A on macOS)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === 'a'
      ) {
        event.preventDefault();
        if (!isAdmin) {
          clearAuthError();
          setLoginModalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clearAuthError, isAdmin]);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email);
    if (!ok) return;

    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2600);
  };

  const handleTriggerOwnerLogin = () => {
    if (isAdmin) return;
    clearAuthError();
    setLoginModalOpen(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B] ${
        isAdmin ? 'pb-20' : ''
      }`}
    >
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ProjectsSection
          projects={projects}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
          isAdmin={isAdmin}
          onEditProject={(project) => setDrawerMode({ kind: 'project', editing: project })}
          onDeleteProject={deleteProject}
        />
        <ReadingNotesSection
          readingNotes={readingNotes}
          isAdmin={isAdmin}
          onEditNote={(note) => setDrawerMode({ kind: 'reading-note', editing: note })}
          onDeleteNote={deleteReadingNote}
        />
        <JourneySection />
        <ContactSection
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onSendMessage={sendContactMessage}
        />
      </main>

      <Footer onTriggerOwnerLogin={handleTriggerOwnerLogin} />

      <ProjectModal
        projects={projects}
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={(project) => setSelectedProjectId(project.id)}
      />

      <OwnerLoginModal
        open={loginModalOpen}
        busy={authBusy}
        error={authError}
        onClose={() => setLoginModalOpen(false)}
        onSignIn={signInAsOwner}
      />

      {isAdmin && (
        <>
          <OwnerModeBar
            unreadMessageCount={unreadMessageCount}
            onNewProject={() => {
              setMessagesDrawerOpen(false);
              setDrawerMode({ kind: 'project' });
            }}
            onNewReadingNote={() => {
              setMessagesDrawerOpen(false);
              setDrawerMode({ kind: 'reading-note' });
            }}
            onOpenMessages={() => {
              setDrawerMode(null);
              setMessagesDrawerOpen(true);
            }}
            onSignOut={() => {
              setDrawerMode(null);
              setMessagesDrawerOpen(false);
              void signOutOwner();
            }}
          />

          <AdminPublishingDrawer
            mode={drawerMode}
            onClose={() => setDrawerMode(null)}
            onSaveProject={saveProject}
            onSaveReadingNote={saveReadingNote}
          />

          <OwnerMessagesDrawer
            open={messagesDrawerOpen}
            messages={contactMessages}
            onClose={() => setMessagesDrawerOpen(false)}
            onToggleRead={toggleMessageRead}
            onDelete={deleteContactMessage}
          />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioApp />
    </ErrorBoundary>
  );
}
