import { useCallback, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, OWNER_ADMIN_EMAIL } from '../firebase';
import {
  PROJECTS as DEFAULT_PROJECTS,
  type ProjectItem,
  type ProjectSection,
} from '../data/portfolioData';
import {
  READING_NOTES as DEFAULT_READING_NOTES,
  type ReadingNote,
  type ReadingNoteType,
} from '../data/readingNotes';
import { handleFirestoreError, OperationType } from '../utils/firestoreError';

export interface ProjectDraftInput {
  tags: string[];
  title: string;
  summary: string;
  recognition: string;
  image: string;
  imageAlt: string;
  sections: [ProjectSection, ProjectSection, ProjectSection, ProjectSection];
}

export interface ReadingNoteDraftInput {
  type: ReadingNoteType;
  year: string;
  author: string;
  category: string;
  title: string;
  coreThesis: string;
  keyTakeaways: string[];
  appliedMarketingLens: string;
}

export interface ContactMessageDraftInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAtMs: number;
}

interface StoredContactMessageDoc {
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt?: Timestamp;
}

interface StoredProjectDoc {
  title: string;
  summary: string;
  recognition: string;
  tags: string[];
  image: string;
  imageAlt: string;
  sections: ProjectSection[];
  isPublished: boolean;
  sortOrder: number;
  authorUid: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

interface StoredReadingNoteDoc {
  type: ReadingNoteType;
  year: string;
  author: string;
  category: string;
  title: string;
  coreThesis: string;
  keyTakeaways: string[];
  appliedMarketingLens: string;
  isPublished: boolean;
  sortOrder: number;
  authorUid: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

function isAuthorizedOwner(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase()
  );
}

function createSafeDocId(prefix: string, title: string): string {
  const baseSlug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  const suffix = Date.now().toString(36);
  return `${baseSlug || prefix}-${suffix}`.slice(0, 120);
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeProjectInput(input: ProjectDraftInput): {
  title: string;
  summary: string;
  recognition: string;
  tags: string[];
  image: string;
  imageAlt: string;
  sections: [ProjectSection, ProjectSection, ProjectSection, ProjectSection];
} {
  const cleanTags = input.tags
    .map((tag) => clampString(tag, 60))
    .filter((tag) => tag.length > 0)
    .slice(0, 8);

  const cleanSections = input.sections.map((sec, idx) => ({
    index: clampString(sec.index || `0${idx + 1}.`, 10),
    heading: clampString(sec.heading, 100),
    body: clampString(sec.body, 2000),
  })) as [ProjectSection, ProjectSection, ProjectSection, ProjectSection];

  const cleanTitle = clampString(input.title, 200);
  const cleanImage = clampString(input.image, 600);
  const cleanImageAlt = clampString(input.imageAlt || cleanTitle, 240);

  return {
    title: cleanTitle,
    summary: clampString(input.summary, 800),
    recognition: clampString(input.recognition, 160),
    tags: cleanTags,
    image: cleanImage,
    imageAlt: cleanImageAlt,
    sections: cleanSections,
  };
}

function sanitizeReadingNoteInput(input: ReadingNoteDraftInput): {
  type: ReadingNoteType;
  year: string;
  author: string;
  category: string;
  title: string;
  coreThesis: string;
  keyTakeaways: string[];
  appliedMarketingLens: string;
} {
  const cleanTakeaways = input.keyTakeaways
    .map((point) => clampString(point, 500))
    .filter((point) => point.length >= 2)
    .slice(0, 12);

  return {
    type: input.type === 'Research Paper' ? 'Research Paper' : 'Book',
    year: clampString(input.year, 12),
    author: clampString(input.author, 160),
    category: clampString(input.category, 100),
    title: clampString(input.title, 220),
    coreThesis: clampString(input.coreThesis, 1000),
    keyTakeaways: cleanTakeaways,
    appliedMarketingLens: clampString(input.appliedMarketingLens, 1000),
  };
}

function mapDocToProjectItem(id: string, data: StoredProjectDoc): ProjectItem {
  const tags = Array.isArray(data.tags) ? data.tags : [];
  return {
    id,
    title: data.title,
    category: 'research',
    categoryLabel: tags[0] || 'Research Case Study',
    period: tags[1] || '',
    focus: tags[2] || tags[0] || 'Case Study',
    cardMetadata: tags.length > 0 ? tags : undefined,
    recognition: data.recognition,
    summary: data.summary,
    image: data.image || '',
    imageAlt: data.imageAlt || data.title,
    sections: data.sections,
  };
}

function mapDefaultProjectToDoc(
  project: ProjectItem,
  sortOrder: number,
  authorUid: string
) {
  const tags = project.cardMetadata ? [...project.cardMetadata] : [];
  const fourSections: [ProjectSection, ProjectSection, ProjectSection, ProjectSection] = [
    project.sections[0] || { index: '01.', heading: 'Research Objective', body: project.summary },
    project.sections[1] || {
      index: '02.',
      heading: 'Methodology & Data Source',
      body: project.summary,
    },
    project.sections[2] || { index: '03.', heading: 'Key Insights', body: project.summary },
    project.sections[3] || {
      index: '04.',
      heading: 'Strategic Recommendations',
      body: project.summary,
    },
  ];

  return {
    title: clampString(project.title, 200),
    summary: clampString(project.summary, 800),
    recognition: clampString(project.recognition, 160),
    tags: tags.map((tag) => clampString(tag, 60)).slice(0, 8),
    image: clampString(project.image, 600),
    imageAlt: clampString(project.imageAlt || project.title, 240),
    sections: fourSections.map((sec, idx) => ({
      index: clampString(sec.index || `0${idx + 1}.`, 10),
      heading: clampString(sec.heading, 100),
      body: clampString(sec.body, 2000),
    })),
    isPublished: true,
    sortOrder,
    authorUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function mapDefaultNoteToDoc(
  note: ReadingNote,
  sortOrder: number,
  authorUid: string
) {
  return {
    type: note.type,
    year: clampString(note.year, 12),
    author: clampString(note.author, 160),
    category: clampString(note.category, 100),
    title: clampString(note.title, 220),
    coreThesis: clampString(note.coreThesis, 1000),
    keyTakeaways: note.keyTakeaways.map((p) => clampString(p, 500)).slice(0, 12),
    appliedMarketingLens: clampString(note.appliedMarketingLens, 1000),
    isPublished: true,
    sortOrder,
    authorUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export function usePortfolioStore() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [firestoreProjects, setFirestoreProjects] = useState<
    (ProjectItem & { sortOrder: number })[]
  >([]);
  const [projectsLoaded, setProjectsLoaded] = useState(false);

  const [firestoreNotes, setFirestoreNotes] = useState<
    (ReadingNote & { sortOrder: number })[]
  >([]);
  const [notesLoaded, setNotesLoaded] = useState(false);

  const [contactMessages, setContactMessages] = useState<ContactMessageItem[]>([]);

  const isAdmin = isAuthorizedOwner(user);

  // Strict auth listener — immediately revoke non-owner accounts
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && !isAuthorizedOwner(currentUser)) {
        void signOut(auth);
        setUser(null);
        setAuthError(
          `Access denied. Only ${OWNER_ADMIN_EMAIL} is authorized to manage this portfolio.`
        );
        setAuthReady(true);
        return;
      }

      setUser(currentUser);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  // Real-time public listener for published Projects
  useEffect(() => {
    const path = 'projects';
    const q = query(
      collection(db, path),
      where('isPublished', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs
          .map((snap) => {
            const data = snap.data() as StoredProjectDoc;
            return {
              ...mapDocToProjectItem(snap.id, data),
              sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);

        setFirestoreProjects(items);
        setProjectsLoaded(true);
      },
      (error) => {
        setProjectsLoaded(true);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, []);

  // Real-time public listener for published Reading Notes
  useEffect(() => {
    const path = 'readingNotes';
    const q = query(
      collection(db, path),
      where('isPublished', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs
          .map((snap) => {
            const data = snap.data() as StoredReadingNoteDoc;
            return {
              id: snap.id,
              type: data.type,
              year: data.year,
              author: data.author,
              category: data.category,
              title: data.title,
              coreThesis: data.coreThesis,
              keyTakeaways: Array.isArray(data.keyTakeaways) ? data.keyTakeaways : [],
              appliedMarketingLens: data.appliedMarketingLens,
              sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);

        setFirestoreNotes(items);
        setNotesLoaded(true);
      },
      (error) => {
        setNotesLoaded(true);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, []);

  // Real-time owner-only listener for visitor contact messages (strictly gated on authReady && isAdmin)
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setContactMessages([]);
      return;
    }

    const path = 'contactMessages';
    const q = query(collection(db, path), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: ContactMessageItem[] = snapshot.docs
          .map((snap) => {
            const data = snap.data() as StoredContactMessageDoc;
            return {
              id: snap.id,
              name: data.name,
              email: data.email,
              message: data.message,
              isRead: Boolean(data.isRead),
              createdAtMs: data.createdAt ? data.createdAt.toMillis() : Date.now(),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);

        setContactMessages(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  const hasFirestoreProjects = firestoreProjects.length > 0;
  const hasFirestoreNotes = firestoreNotes.length > 0;

  const projects: ProjectItem[] = hasFirestoreProjects
    ? firestoreProjects
    : DEFAULT_PROJECTS;

  const readingNotes: ReadingNote[] = hasFirestoreNotes
    ? firestoreNotes
    : DEFAULT_READING_NOTES;

  const signInAsOwner = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedOwner(credential.user)) {
        await signOut(auth);
        setUser(null);
        setAuthError(
          `Access denied for ${credential.user.email || 'this account'}. Only ${OWNER_ADMIN_EMAIL} is authorized.`
        );
        return false;
      }
      setUser(credential.user);
      return true;
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups for this site or open the app in a new tab.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `This domain (${window.location.hostname}) is not authorized in Firebase Authentication yet. Add it under Firebase Console → Authentication → Settings → Authorized domains.`
        );
      } else {
        setAuthError(
          `Unable to sign in with Google (${code || 'unknown error'}). Try opening the app in a new tab and signing in again.`
        );
      }
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutOwner = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
    setUser(null);
  }, []);

  const saveProject = useCallback(
    async (input: ProjectDraftInput, existingId?: string): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }

      const clean = sanitizeProjectInput(input);
      const path = 'projects';

      try {
        if (!hasFirestoreProjects) {
          const batch = writeBatch(db);
          let updatedDefault = false;

          DEFAULT_PROJECTS.forEach((defProject, index) => {
            const ref = doc(db, path, defProject.id);
            if (existingId && defProject.id === existingId) {
              updatedDefault = true;
              batch.set(ref, {
                ...clean,
                isPublished: true,
                sortOrder: index + 1,
                authorUid: user.uid,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            } else {
              batch.set(ref, mapDefaultProjectToDoc(defProject, index + 1, user.uid));
            }
          });

          if (!updatedDefault) {
            const newId = createSafeDocId('project', clean.title);
            batch.set(doc(db, path, newId), {
              ...clean,
              isPublished: true,
              sortOrder: DEFAULT_PROJECTS.length + 1,
              authorUid: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }

          await batch.commit();
          return;
        }

        if (existingId) {
          await updateDoc(doc(db, path, existingId), {
            ...clean,
            updatedAt: serverTimestamp(),
          });
        } else {
          const nextOrder =
            firestoreProjects.reduce((max, item) => Math.max(max, item.sortOrder), 0) + 1;
          const newId = createSafeDocId('project', clean.title);
          await setDoc(doc(db, path, newId), {
            ...clean,
            isPublished: true,
            sortOrder: nextOrder,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(
          error,
          existingId ? OperationType.UPDATE : OperationType.CREATE,
          existingId ? `${path}/${existingId}` : path
        );
      }
    },
    [firestoreProjects, hasFirestoreProjects, isAdmin, user]
  );

  const deleteProject = useCallback(
    async (projectId: string): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }

      const path = 'projects';

      try {
        if (!hasFirestoreProjects) {
          const remaining = DEFAULT_PROJECTS.filter((p) => p.id !== projectId);
          if (remaining.length === 0) return;

          const batch = writeBatch(db);
          remaining.forEach((defProject, index) => {
            batch.set(
              doc(db, path, defProject.id),
              mapDefaultProjectToDoc(defProject, index + 1, user.uid)
            );
          });
          await batch.commit();
          return;
        }

        await deleteDoc(doc(db, path, projectId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `${path}/${projectId}`);
      }
    },
    [hasFirestoreProjects, isAdmin, user]
  );

  const saveReadingNote = useCallback(
    async (input: ReadingNoteDraftInput, existingId?: string): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }

      const clean = sanitizeReadingNoteInput(input);
      const path = 'readingNotes';

      try {
        if (!hasFirestoreNotes) {
          const batch = writeBatch(db);
          let updatedDefault = false;

          DEFAULT_READING_NOTES.forEach((defNote, index) => {
            const ref = doc(db, path, defNote.id);
            if (existingId && defNote.id === existingId) {
              updatedDefault = true;
              batch.set(ref, {
                ...clean,
                isPublished: true,
                sortOrder: index + 1,
                authorUid: user.uid,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            } else {
              batch.set(ref, mapDefaultNoteToDoc(defNote, index + 1, user.uid));
            }
          });

          if (!updatedDefault) {
            const newId = createSafeDocId('note', clean.title);
            batch.set(doc(db, path, newId), {
              ...clean,
              isPublished: true,
              sortOrder: DEFAULT_READING_NOTES.length + 1,
              authorUid: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }

          await batch.commit();
          return;
        }

        if (existingId) {
          await updateDoc(doc(db, path, existingId), {
            ...clean,
            updatedAt: serverTimestamp(),
          });
        } else {
          const nextOrder =
            firestoreNotes.reduce((max, item) => Math.max(max, item.sortOrder), 0) + 1;
          const newId = createSafeDocId('note', clean.title);
          await setDoc(doc(db, path, newId), {
            ...clean,
            isPublished: true,
            sortOrder: nextOrder,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(
          error,
          existingId ? OperationType.UPDATE : OperationType.CREATE,
          existingId ? `${path}/${existingId}` : path
        );
      }
    },
    [firestoreNotes, hasFirestoreNotes, isAdmin, user]
  );

  const deleteReadingNote = useCallback(
    async (noteId: string): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }

      const path = 'readingNotes';

      try {
        if (!hasFirestoreNotes) {
          const remaining = DEFAULT_READING_NOTES.filter((n) => n.id !== noteId);
          if (remaining.length === 0) return;

          const batch = writeBatch(db);
          remaining.forEach((defNote, index) => {
            batch.set(
              doc(db, path, defNote.id),
              mapDefaultNoteToDoc(defNote, index + 1, user.uid)
            );
          });
          await batch.commit();
          return;
        }

        await deleteDoc(doc(db, path, noteId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `${path}/${noteId}`);
      }
    },
    [hasFirestoreNotes, isAdmin, user]
  );

  const sendContactMessage = useCallback(
    async (input: ContactMessageDraftInput): Promise<void> => {
      const cleanName = clampString(input.name, 120);
      const cleanEmail = clampString(input.email, 160);
      const cleanMessage = clampString(input.message, 2000);

      if (cleanName.length < 2) {
        throw new Error('Please enter your name (at least 2 characters).');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length < 5) {
        throw new Error('Please enter a valid email address.');
      }
      if (cleanMessage.length < 10) {
        throw new Error('Please enter a message of at least 10 characters.');
      }

      const path = 'contactMessages';
      const randomPart = Math.random().toString(36).slice(2, 8);
      const messageId = `msg-${Date.now().toString(36)}-${randomPart}`;

      try {
        await setDoc(doc(db, path, messageId), {
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          isRead: false,
          createdAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `${path}/${messageId}`);
      }
    },
    []
  );

  const toggleMessageRead = useCallback(
    async (messageId: string, nextIsRead: boolean): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }
      const path = `contactMessages/${messageId}`;
      try {
        await updateDoc(doc(db, 'contactMessages', messageId), {
          isRead: nextIsRead,
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin, user]
  );

  const deleteContactMessage = useCallback(
    async (messageId: string): Promise<void> => {
      if (!isAdmin || !user) {
        throw new Error('Unauthorized: owner sign-in required.');
      }
      const path = `contactMessages/${messageId}`;
      try {
        await deleteDoc(doc(db, 'contactMessages', messageId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, user]
  );

  const unreadMessageCount = contactMessages.filter((msg) => !msg.isRead).length;

  return {
    user,
    authReady,
    authBusy,
    authError,
    clearAuthError: () => setAuthError(null),
    isAdmin,
    projects,
    projectsLoaded,
    readingNotes,
    notesLoaded,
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
  };
}
