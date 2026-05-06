"use client";

import { useEffect, useState } from "react";
import { formatReciterName, getReciterImage } from "@/lib/reciter-utils";
import { IdentifyResponse, Match, ReviewItem } from "@/lib/types";

export function DashboardClient() {
  const [reciters, setReciters] = useState<string[]>([]);
  const [reviewItems, setReviewItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  async function fetchData() {
    setLoading(true);
    try {
      const [recResp, revResp] = await Promise.all([
        fetch("/api/dashboard/reciters"),
        fetch("/api/dashboard/review"),
      ]);
      const recData = await recResp.json();
      const revData = await revResp.json();
      setReciters(recData.reciters || []);
      setReviewItems(revData.items || []);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleIndex(submissionId: string, reciterName: string) {
    if (!reciterName) return;
    setActionLoading(submissionId);
    try {
      const response = await fetch("/api/dashboard/index-manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId, reciterName }),
      });
      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error("Index error:", error);
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="text-white/40 animate-pulse">Loading OCI Data...</div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.4fr]">
        <div className="space-y-10">
          <section>
            <div className="mb-6">
              <span className="field-label">Control Room</span>
              <h1 className="font-display mt-4 text-4xl text-white sm:text-5xl">
                Review Queue
              </h1>
              <p className="mt-3 text-white/60">
                Audio clips that fell below the confidence threshold. Manual
                indexing adds them to the FAISS index.
              </p>
            </div>

            <div className="space-y-4">
              {reviewItems.length === 0 ? (
                <div className="glass-panel p-10 text-center text-white/30">
                  No items pending review.
                </div>
              ) : (
                reviewItems.map((item) => (
                  <div key={item.id} className="glass-panel p-6">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10">
                          <img
                            src={getReciterImage(item.top_candidate?.reciter || "")}
                            alt="Reciter"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-lg text-white">
                            {item.original_filename}
                          </p>
                          <p className="text-sm text-white/40">
                            {new Date(item.timestamp * 1000).toLocaleString()} •{" "}
                            {item.id}
                          </p>
                          {item.top_candidate && (
                            <p className="text-sm text-white/60">
                              AI Suggestion:{" "}
                              <span className="text-white">
                                {formatReciterName(item.top_candidate.reciter)}
                              </span>{" "}
                              ({item.top_candidate.similarity.toFixed(4)})
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          placeholder="Reciter Name"
                          className="input-shell max-w-[200px] py-2 text-sm"
                          id={`name-${item.id}`}
                          defaultValue={
                            item.top_candidate
                              ? formatReciterName(item.top_candidate.reciter)
                              : ""
                          }
                        />
                        <button
                          onClick={() => {
                            const name = (
                              document.getElementById(
                                `name-${item.id}`
                              ) as HTMLInputElement
                            ).value;
                            handleIndex(item.id, name);
                          }}
                          disabled={!!actionLoading}
                          className="liquid-glass px-6 py-2 text-sm text-white disabled:opacity-50"
                        >
                          {actionLoading === item.id ? "Indexing..." : "Index"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-10">
          <section>
            <div className="mb-6">
              <span className="field-label">Registry</span>
              <h2 className="font-display mt-4 text-3xl text-white">
                Indexed Reciters
              </h2>
            </div>
            <div className="glass-panel divide-y divide-white/5 overflow-hidden">
              {reciters.map((name) => (
                <div key={name} className="flex items-center gap-3 px-5 py-4">
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-black/40 ring-1 ring-white/10">
                    <img
                      src={getReciterImage(name)}
                      alt={name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="text-sm text-white/80">
                    {formatReciterName(name)}
                  </div>
                </div>
              ))}
              {reciters.length === 0 && (
                <div className="px-5 py-8 text-center text-white/30">
                  Index is empty.
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
