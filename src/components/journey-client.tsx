"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { formatReciterName, getReciterImage } from "@/lib/reciter-utils";

import type { IdentifyResponse } from "@/lib/types";

type Status = "idle" | "uploading" | "success" | "error";

const unknownThresholdHint =
  "If confidence is weak, the clip can be saved privately for your manual review and indexing.";

export function JourneyClient() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<IdentifyResponse | null>(null);
  const [error, setError] = useState<string>("");

  const topMatch = useMemo(() => result?.matches?.[0] ?? null, [result]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Select an audio file before continuing.");
      setStatus("error");
      return;
    }

    const formData = new FormData();
    formData.append("audio", file);

    setStatus("uploading");
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/identify", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as IdentifyResponse | { error: string };

      if (!response.ok) {
        setStatus("error");
        setError("error" in data ? data.error : "Request failed.");
        return;
      }

      setResult(data as IdentifyResponse);
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Could not reach the identification service.");
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-panel animate-fade-rise p-6 sm:p-8">
          <div className="mb-10 flex flex-col gap-4">
            <span className="field-label">Mubeen Journey</span>
            <h1 className="font-display text-balance text-4xl leading-[0.95] tracking-[-1.8px] text-white sm:text-6xl">
              Submit a recitation and let the OCI-hosted model search the voice.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/72 sm:text-lg">
              The uploaded clip is sent through the secure server route, matched
              against the current Mubeen index, and deleted after identification
              unless it needs manual review.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="field-label" htmlFor="audio">
                Audio File
              </label>
              <input
                id="audio"
                name="audio"
                type="file"
                accept=".mp3,.wav,.m4a,.ogg,.webm,audio/*"
                className="input-shell file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-medium file:text-black hover:file:opacity-90"
                onChange={(event) => {
                  const nextFile = event.target.files?.[0] ?? null;
                  setFile(nextFile);
                  setResult(null);
                  setError("");
                  setStatus("idle");
                }}
              />
              <p className="text-sm leading-relaxed text-white/52">
                Supported: MP3, WAV, M4A, OGG, WEBM. Shorter, cleaner clips work
                best.
              </p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-black/18 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-white/82">
                    {file ? file.name : "No file selected yet"}
                  </p>
                  <p className="text-sm text-white/46">{unknownThresholdHint}</p>
                </div>
                <button
                  type="submit"
                  disabled={status === "uploading"}
                  className="liquid-glass inline-flex items-center justify-center rounded-full px-8 py-3 text-sm text-white disabled:cursor-not-allowed disabled:opacity-55 hover:scale-[1.03] active:scale-[0.99]"
                >
                  {status === "uploading" ? "Identifying..." : "Start Journey"}
                </button>
              </div>
            </div>
          </form>
        </div>

        <aside className="glass-panel animate-fade-rise-delay p-6 sm:p-8">
          <div className="mb-8">
            <span className="field-label">Result</span>
            <h2 className="font-display mt-4 text-3xl leading-none tracking-tight text-white sm:text-4xl">
              Identification output
            </h2>
          </div>

          {status === "idle" && (
            <div className="space-y-4 text-white/62">
              <p className="text-base leading-relaxed">
                Upload a clip to view the top match, similarity profile, and the
                fallback review state for uncertain results.
              </p>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-white/42">
                  Flow
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Browser to Next.js route, Next.js to OCI, OCI model inference,
                  then optional review queue if confidence stays too low.
                </p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="rounded-[28px] border border-white/12 bg-white/[0.04] p-5 text-white">
              <p className="text-sm uppercase tracking-[0.2em] text-white/46">
                Error
              </p>
              <p className="mt-3 text-base leading-relaxed text-white/84">
                {error}
              </p>
            </div>
          )}

          {status === "success" && result && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.04] p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-white/46">
                  Best match
                </p>
                <div className="mt-5 flex items-center gap-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/10">
                    <img
                      src={getReciterImage(topMatch?.reciter || "")}
                      alt={topMatch?.reciter || "Reciter"}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          formatReciterName(topMatch?.reciter || "Q")
                        )}&background=0D0D0D&color=fff&size=256`;
                      }}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display truncate text-3xl text-white">
                      {topMatch
                        ? formatReciterName(topMatch.reciter)
                        : "No confident reciter found"}
                    </h3>
                    <p className="mt-1 truncate text-sm text-white/60">
                      {result.message}
                    </p>
                  </div>
                </div>
              </div>

              {result.matches.length > 0 && (
                <div className="space-y-3">
                  {result.matches.slice(0, 5).map((match, index) => (
                    <div
                      key={`${match.reciter}-${index}`}
                      className="rounded-[24px] border border-white/10 bg-black/18 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm uppercase tracking-[0.2em] text-white/38">
                            Candidate {index + 1}
                          </p>
                          <p className="mt-2 text-lg text-white">
                            {formatReciterName(match.reciter)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-white/48">Similarity</p>
                          <p className="text-lg text-white">
                            {match.similarity.toFixed(4)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!result.found && result.reviewSaved && (
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/64">
                  Saved into the private review queue for manual naming and
                  indexing.
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

