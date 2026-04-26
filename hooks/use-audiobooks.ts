"use client";

import { useCallback, useEffect, useState } from "react";

import {
  addAudiobook,
  getAudiobooks,
  removeAudiobook,
  updateAudiobook,
} from "@/lib/storage";
import type {
  Audiobook,
  AudiobookStatus,
  CreateAudiobookInput,
} from "@/types/audiobook";

export function useAudiobooks() {
  const [audiobooks, setAudiobooks] = useState<Audiobook[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setAudiobooks(getAudiobooks());
      setIsLoaded(true);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const createAudiobook = useCallback((input: CreateAudiobookInput) => {
    const created = addAudiobook(input);
    setAudiobooks((current) => [created, ...current]);
    return created;
  }, []);

  const changeAudiobookStatus = useCallback(
    (id: string, status: AudiobookStatus) => {
      const updated = updateAudiobook(id, { status });

      if (!updated) {
        return null;
      }

      setAudiobooks((current) =>
        current.map((item) => (item.id === id ? updated : item))
      );

      return updated;
    },
    []
  );

  const deleteAudiobook = useCallback((id: string) => {
    const removed = removeAudiobook(id);

    if (!removed) {
      return false;
    }

    setAudiobooks((current) => current.filter((item) => item.id !== id));
    return true;
  }, []);

  return {
    audiobooks,
    isLoaded,
    createAudiobook,
    changeAudiobookStatus,
    deleteAudiobook,
  };
}
