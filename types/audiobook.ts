export const AUDIOBOOK_STATUSES = [
  "to_listen",
  "listening",
  "paused",
  "finished",
  "dropped",
] as const;

export type AudiobookStatus = (typeof AUDIOBOOK_STATUSES)[number];

export const AUDIOBOOK_STATUS_LABELS: Record<AudiobookStatus, string> = {
  to_listen: "Quero ouvir",
  listening: "Ouvindo",
  paused: "Pausado",
  finished: "Concluido",
  dropped: "Abandonei",
};

export type AudiobookRating = 1 | 2 | 3 | 4 | 5;

export interface Audiobook {
  id: string;
  title: string;
  author: string;
  narrator?: string;
  status: AudiobookStatus;
  rating?: AudiobookRating;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAudiobookInput {
  title: string;
  author: string;
  narrator?: string;
  status?: AudiobookStatus;
  rating?: AudiobookRating;
}
