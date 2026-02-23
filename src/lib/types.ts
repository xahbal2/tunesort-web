// Types matching backend Pydantic schemas

export interface Song {
  video_id: string;
  title: string;
  artist: string;
  album: string | null;
  duration: string | null;
  thumbnail: string | null;
  language: string | null;
  genre: string | null;
}

export interface SongGroup {
  name: string;
  count: number;
  songs: Song[];
}

export interface GroupedResponse {
  total_songs: number;
  grouped_songs: number;
  groups: SongGroup[];
}

export interface ClassifyResponse {
  total: number;
  classified: number;
  unclassified: number;
  songs: Song[];
}

export interface CreatePlaylistResponse {
  playlist_id: string;
  title: string;
  song_count: number;
}

export interface ExportPlaylistsRequest {
  group_by: "language" | "genre";
  min_songs: number;
  prefix: string;
}

export interface ExportPlaylistsResponse {
  total_songs: number;
  exported_songs: number;
  skipped_songs: number;
  created: CreatePlaylistResponse[];
  skipped: string[];
}

export interface UserInfo {
  authenticated: boolean;
  email: string;
  name: string;
  picture: string;
}
