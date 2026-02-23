"use client";

import { useState } from "react";
import * as api from "@/lib/api";
import type {
  Song,
  ClassifyResponse,
  GroupedResponse,
  ExportPlaylistsResponse,
} from "@/lib/types";
import StepProgress from "@/components/StepProgress";
import SongTable from "@/components/SongTable";
import GroupSection from "@/components/GroupSection";
import LoadingSpinner from "@/components/LoadingSpinner";

type ExportConfig = {
  group_by: "language" | "genre";
  min_songs: number;
  prefix: string;
};

export default function DashboardPage() {
  // Step 1: Fetch
  const [songs, setSongs] = useState<Song[]>([]);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Step 2: Classify
  const [classification, setClassification] =
    useState<ClassifyResponse | null>(null);
  const [classifyLoading, setClassifyLoading] = useState(false);
  const [classifyError, setClassifyError] = useState<string | null>(null);
  const [groupedData, setGroupedData] = useState<GroupedResponse | null>(null);
  const [groupBy, setGroupBy] = useState<"language" | "genre">("language");
  const [groupLoading, setGroupLoading] = useState(false);

  // Step 3: Export
  const [exportConfig, setExportConfig] = useState<ExportConfig>({
    group_by: "language",
    min_songs: 1,
    prefix: "TuneSort",
  });
  const [exportResult, setExportResult] =
    useState<ExportPlaylistsResponse | null>(null);
  const [exportLoading, setExportLoading] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const currentStep = exportResult
    ? 3
    : classification
      ? 2
      : songs.length > 0
        ? 1
        : 0;

  const steps = [
    { label: "Fetch", done: songs.length > 0, active: currentStep === 0 },
    { label: "Classify", done: !!classification, active: currentStep === 1 },
    { label: "Export", done: !!exportResult, active: currentStep === 2 },
  ];

  // --- Handlers ---

  const handleFetch = async () => {
    setFetchLoading(true);
    setFetchError(null);
    try {
      const result = await api.fetchLikedSongs();
      setSongs(result);
    } catch (err: unknown) {
      setFetchError(err instanceof Error ? err.message : "Failed to fetch songs");
    } finally {
      setFetchLoading(false);
    }
  };

  const handleClassify = async () => {
    setClassifyLoading(true);
    setClassifyError(null);
    try {
      const result = await api.classifySongs();
      setClassification(result);
      setSongs(result.songs);
      // Auto-load grouped view
      await loadGrouped("language");
    } catch (err: unknown) {
      setClassifyError(err instanceof Error ? err.message : "Classification failed");
    } finally {
      setClassifyLoading(false);
    }
  };

  const loadGrouped = async (by: "language" | "genre") => {
    setGroupLoading(true);
    setGroupBy(by);
    try {
      const result = await api.getGroupedSongs(by);
      setGroupedData(result);
    } catch {
      // ignore — grouped view is supplementary
    } finally {
      setGroupLoading(false);
    }
  };

  const handleExport = async () => {
    setExportLoading(true);
    setExportError(null);
    try {
      const result = await api.exportPlaylists(exportConfig);
      setExportResult(result);
    } catch (err: unknown) {
      setExportError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExportLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <StepProgress steps={steps} />

      {/* Step 1: Fetch */}
      <section className="rounded-lg border border-gray-800 bg-gray-900 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Step 1: Fetch Liked Songs</h2>
            <p className="text-sm text-gray-400">
              Pull your liked songs from YouTube Music
            </p>
          </div>
          <button
            onClick={handleFetch}
            disabled={fetchLoading}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            {fetchLoading ? "Fetching..." : songs.length > 0 ? "Refresh" : "Fetch Songs"}
          </button>
        </div>
        {fetchError && (
          <p className="mt-3 text-sm text-red-400">{fetchError}</p>
        )}
        {fetchLoading && <LoadingSpinner text="Fetching your liked songs..." />}
        {songs.length > 0 && !fetchLoading && (
          <div className="mt-4">
            <p className="mb-3 text-sm text-gray-400">
              Found <span className="font-medium text-gray-200">{songs.length}</span> songs
            </p>
            <SongTable songs={songs} />
          </div>
        )}
      </section>

      {/* Step 2: Classify */}
      {songs.length > 0 && (
        <section className="rounded-lg border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Step 2: Classify Songs</h2>
              <p className="text-sm text-gray-400">
                AI detects each song&apos;s language and genre
              </p>
            </div>
            <button
              onClick={handleClassify}
              disabled={classifyLoading}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {classifyLoading
                ? "Classifying..."
                : classification
                  ? "Re-classify"
                  : "Classify"}
            </button>
          </div>
          {classifyError && (
            <p className="mt-3 text-sm text-red-400">{classifyError}</p>
          )}
          {classifyLoading && (
            <LoadingSpinner text="Classifying songs with AI..." />
          )}
          {classification && !classifyLoading && (
            <div className="mt-4 space-y-4">
              <div className="flex gap-4 text-sm">
                <span className="text-gray-400">
                  Total:{" "}
                  <span className="font-medium text-gray-200">
                    {classification.total}
                  </span>
                </span>
                <span className="text-gray-400">
                  Classified:{" "}
                  <span className="font-medium text-emerald-400">
                    {classification.classified}
                  </span>
                </span>
                <span className="text-gray-400">
                  Unclassified:{" "}
                  <span className="font-medium text-amber-400">
                    {classification.unclassified}
                  </span>
                </span>
              </div>

              {/* Group by tabs */}
              <div className="flex gap-2 border-b border-gray-800 pb-1">
                {(["language", "genre"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => loadGrouped(tab)}
                    disabled={groupLoading}
                    className={`rounded-t-md px-3 py-1.5 text-sm capitalize transition ${
                      groupBy === tab
                        ? "border-b-2 border-emerald-500 text-emerald-400"
                        : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {groupLoading && <LoadingSpinner />}
              {groupedData && !groupLoading && (
                <div className="space-y-2">
                  {groupedData.groups.map((group) => (
                    <GroupSection key={group.name} group={group} />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Step 3: Export */}
      {classification && (
        <section className="rounded-lg border border-gray-800 bg-gray-900 p-6">
          <h2 className="text-lg font-semibold">Step 3: Export Playlists</h2>
          <p className="mb-4 text-sm text-gray-400">
            Create YouTube Music playlists for each group
          </p>

          {!exportResult && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Group By
                  </label>
                  <select
                    value={exportConfig.group_by}
                    onChange={(e) =>
                      setExportConfig({
                        ...exportConfig,
                        group_by: e.target.value as "language" | "genre",
                      })
                    }
                    className="w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200"
                  >
                    <option value="language">Language</option>
                    <option value="genre">Genre</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Min Songs
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={exportConfig.min_songs}
                    onChange={(e) =>
                      setExportConfig({
                        ...exportConfig,
                        min_songs: parseInt(e.target.value) || 1,
                      })
                    }
                    className="w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-gray-500">
                    Prefix
                  </label>
                  <input
                    type="text"
                    value={exportConfig.prefix}
                    onChange={(e) =>
                      setExportConfig({
                        ...exportConfig,
                        prefix: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200"
                  />
                </div>
              </div>
              <button
                onClick={handleExport}
                disabled={exportLoading}
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
              >
                {exportLoading ? "Creating playlists..." : "Create Playlists"}
              </button>
              {exportError && (
                <p className="text-sm text-red-400">{exportError}</p>
              )}
              {exportLoading && (
                <LoadingSpinner text="Creating playlists on YouTube Music..." />
              )}
            </div>
          )}

          {exportResult && (
            <div className="mt-4 space-y-4">
              <div className="flex gap-4 text-sm">
                <span className="text-gray-400">
                  Total:{" "}
                  <span className="font-medium text-gray-200">
                    {exportResult.total_songs}
                  </span>
                </span>
                <span className="text-gray-400">
                  Exported:{" "}
                  <span className="font-medium text-emerald-400">
                    {exportResult.exported_songs}
                  </span>
                </span>
                <span className="text-gray-400">
                  Skipped:{" "}
                  <span className="font-medium text-amber-400">
                    {exportResult.skipped_songs}
                  </span>
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-300">
                  Created Playlists
                </h3>
                {exportResult.created.map((pl) => (
                  <div
                    key={pl.playlist_id}
                    className="flex items-center justify-between rounded-md border border-gray-800 bg-gray-800/50 px-4 py-2"
                  >
                    <span className="text-sm text-gray-200">{pl.title}</span>
                    <span className="text-xs text-gray-500">
                      {pl.song_count} songs
                    </span>
                  </div>
                ))}
              </div>

              {exportResult.skipped.length > 0 && (
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-gray-500">
                    Skipped
                  </h3>
                  {exportResult.skipped.map((s, i) => (
                    <p key={i} className="text-xs text-gray-600">
                      {s}
                    </p>
                  ))}
                </div>
              )}

              <button
                onClick={() => setExportResult(null)}
                className="rounded-md border border-gray-700 px-3 py-1.5 text-xs text-gray-400 transition hover:border-gray-600 hover:text-gray-200"
              >
                Export again
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
