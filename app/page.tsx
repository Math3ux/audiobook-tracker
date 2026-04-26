"use client";

import { useMemo, useState } from "react";

import { useAudiobooks } from "@/hooks/use-audiobooks";
import {
  AUDIOBOOK_STATUSES,
  AUDIOBOOK_STATUS_LABELS,
  type AudiobookStatus,
  type CreateAudiobookInput,
} from "@/types/audiobook";

const INITIAL_FORM: CreateAudiobookInput = {
  title: "",
  author: "",
  narrator: "",
  status: "to_listen",
};

export default function Home() {
  const { audiobooks, isLoaded, createAudiobook, changeAudiobookStatus } =
    useAudiobooks();
  const [form, setForm] = useState<CreateAudiobookInput>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sortedAudiobooks = useMemo(
    () => [...audiobooks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [audiobooks]
  );

  function updateFormField<Key extends keyof CreateAudiobookInput>(
    key: Key,
    value: CreateAudiobookInput[Key]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = form.title?.trim();
    const author = form.author?.trim();

    if (!title || !author) {
      setErrorMessage("Titulo e autor sao obrigatorios.");
      return;
    }

    createAudiobook({
      title,
      author,
      narrator: form.narrator,
      status: form.status,
      rating: form.rating,
    });

    setForm(INITIAL_FORM);
    setErrorMessage(null);
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-900">Audiobook Tracker</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Cadastre manualmente os audiobooks que voce esta acompanhando.
        </p>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-1">
            <label className="text-sm font-medium text-zinc-800" htmlFor="title">
              Titulo
            </label>
            <input
              id="title"
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-gray-900"
              value={form.title ?? ""}
              onChange={(event) => updateFormField("title", event.target.value)}
              placeholder="Ex.: Atomic Habits"
            />
          </div>

          <div className="grid gap-1">
            <label className="text-sm font-medium text-zinc-800" htmlFor="author">
              Autor
            </label>
            <input
              id="author"
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-gray-900"
              value={form.author ?? ""}
              onChange={(event) => updateFormField("author", event.target.value)}
              placeholder="Ex.: James Clear"
            />
          </div>

          <div className="grid gap-1">
            <label className="text-sm font-medium text-zinc-800" htmlFor="narrator">
              Narrador (opcional)
            </label>
            <input
              id="narrator"
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-gray-900"
              value={form.narrator ?? ""}
              onChange={(event) => updateFormField("narrator", event.target.value)}
              placeholder="Ex.: Narrado por Fulano"
            />
          </div>

          <div className="grid gap-1">
            <label className="text-sm font-medium text-zinc-800" htmlFor="status">
              Status inicial
            </label>
            <select
              id="status"
              className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-gray-900"
              value={form.status ?? "to_listen"}
              onChange={(event) =>
                updateFormField("status", event.target.value as AudiobookStatus)
              }
            >
              {AUDIOBOOK_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {AUDIOBOOK_STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>

          {errorMessage ? (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
          >
            Adicionar audiobook
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">Minha lista</h2>
          <span className="text-sm text-zinc-600">{sortedAudiobooks.length} itens</span>
        </div>

        {!isLoaded ? (
          <p className="mt-4 text-sm text-zinc-600">Carregando dados...</p>
        ) : sortedAudiobooks.length === 0 ? (
          <p className="mt-4 text-sm text-zinc-600">
            Sua lista esta vazia. Adicione o primeiro audiobook no formulario acima.
          </p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {sortedAudiobooks.map((audiobook) => (
              <li
                key={audiobook.id}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-base font-semibold text-zinc-900">
                      {audiobook.title}
                    </p>
                    <p className="text-sm text-zinc-700">{audiobook.author}</p>
                    {audiobook.narrator ? (
                      <p className="text-xs text-zinc-600">
                        Narrador: {audiobook.narrator}
                      </p>
                    ) : null}
                  </div>

                  <label className="grid gap-1 text-sm text-zinc-700">
                    <span className="font-medium">Status</span>
                    <select
                      className="rounded-md border border-zinc-300 bg-white px-2 py-1"
                      value={audiobook.status}
                      onChange={(event) =>
                        changeAudiobookStatus(
                          audiobook.id,
                          event.target.value as AudiobookStatus
                        )
                      }
                    >
                      {AUDIOBOOK_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {AUDIOBOOK_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
