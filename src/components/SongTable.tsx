import type { Song } from "@/lib/types";

const LANGUAGE_COLORS: Record<string, string> = {
  English: "bg-blue-900/50 text-blue-300",
  Korean: "bg-pink-900/50 text-pink-300",
  Japanese: "bg-red-900/50 text-red-300",
  Chinese: "bg-amber-900/50 text-amber-300",
  Spanish: "bg-orange-900/50 text-orange-300",
  Hindi: "bg-purple-900/50 text-purple-300",
  Arabic: "bg-teal-900/50 text-teal-300",
  Instrumental: "bg-gray-800 text-gray-400",
};

function LanguageBadge({ language }: { language: string | null }) {
  if (!language) return null;
  const color = LANGUAGE_COLORS[language] || "bg-gray-800 text-gray-400";
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs ${color}`}>
      {language}
    </span>
  );
}

export default function SongTable({
  songs,
  showClassification = false,
}: {
  songs: Song[];
  showClassification?: boolean;
}) {
  return (
    <div className="max-h-96 overflow-auto rounded-lg border border-gray-800">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 bg-gray-900 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-2">#</th>
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Artist</th>
            {showClassification && (
              <>
                <th className="px-4 py-2">Language</th>
                <th className="px-4 py-2">Genre</th>
              </>
            )}
            <th className="px-4 py-2">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800/50">
          {songs.map((song, i) => (
            <tr
              key={song.video_id}
              className="text-gray-300 hover:bg-gray-800/30"
            >
              <td className="px-4 py-2 text-gray-600">{i + 1}</td>
              <td className="max-w-xs truncate px-4 py-2 font-medium text-gray-100">
                {song.title}
              </td>
              <td className="max-w-xs truncate px-4 py-2">{song.artist}</td>
              {showClassification && (
                <>
                  <td className="px-4 py-2">
                    <LanguageBadge language={song.language} />
                  </td>
                  <td className="px-4 py-2 text-gray-400">
                    {song.genre || "—"}
                  </td>
                </>
              )}
              <td className="px-4 py-2 text-gray-500">
                {song.duration || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
