import type { Audiobook, CreateAudiobookInput } from "@/types/audiobook";

const AUDIOBOOKS_STORAGE_KEY = "audiobook-tracker:audiobooks";

function isBrowser(): boolean {
  return globalThis.window !== undefined;
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function getAudiobooks(): Audiobook[] {
  if (!isBrowser()) {
    return [];
  }

  const raw = globalThis.window.localStorage.getItem(AUDIOBOOKS_STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as Audiobook[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAudiobooks(audiobooks: Audiobook[]): void {
  if (!isBrowser()) {
    return;
  }

  globalThis.window.localStorage.setItem(AUDIOBOOKS_STORAGE_KEY, JSON.stringify(audiobooks));
}

export function addAudiobook(input: CreateAudiobookInput): Audiobook {
  const now = new Date().toISOString();

  const audiobook: Audiobook = {
    id: generateId(),
    title: input.title.trim(),
    author: input.author.trim(),
    narrator: input.narrator?.trim() || undefined,
    status: input.status ?? "to_listen",
    rating: input.rating,
    createdAt: now,
    updatedAt: now,
  };

  const current = getAudiobooks();
  const next = [audiobook, ...current];

  saveAudiobooks(next);

  return audiobook;
}

export function updateAudiobook(
  id: string,
  patch: Partial<Omit<Audiobook, "id" | "createdAt">>
): Audiobook | null {
  const current = getAudiobooks();
  const index = current.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  const existing = current[index];
  const updated: Audiobook = {
    ...existing,
    ...patch,
    title: patch.title?.trim() ?? existing.title,
    author: patch.author?.trim() ?? existing.author,
    narrator:
      patch.narrator !== undefined
        ? patch.narrator.trim() || undefined
        : existing.narrator,
    updatedAt: new Date().toISOString(),
  };

  const next = [...current];
  next[index] = updated;
  saveAudiobooks(next);

  return updated;
}

export function removeAudiobook(id: string): boolean {
  const current = getAudiobooks();
  const next = current.filter((item) => item.id !== id);

  if (next.length === current.length) {
    return false;
  }

  saveAudiobooks(next);
  return true;
}

export { AUDIOBOOKS_STORAGE_KEY };
