import { z } from "zod";
import { requireServerEnv } from "@/lib/env";
import { ValidationError } from "@/lib/errors";

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

const PLAYLIST_ID_REGEX = /^[A-Za-z0-9_-]{10,64}$/;

export function extractYouTubePlaylistId(input: string): string {
  const trimmed = input.trim();
  if (PLAYLIST_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsedUrl = new URL(trimmed);
    const listParam = parsedUrl.searchParams.get("list");
    if (listParam && PLAYLIST_ID_REGEX.test(listParam)) {
      return listParam;
    }
  } catch {
    // Fall through to validation error
  }

  throw new ValidationError("Invalid YouTube playlist URL or playlist ID.");
}

export function parseIso8601DurationSeconds(isoDuration: string): number {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(isoDuration);
  if (!match) {
    return 0;
  }
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  return hours * 3600 + minutes * 60 + seconds;
}

const youtubePlaylistResponseSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      snippet: z.object({
        title: z.string(),
        description: z.string().optional().default(""),
        channelTitle: z.string().optional().default(""),
        thumbnails: z
          .object({
            high: z.object({ url: z.string() }).optional(),
            medium: z.object({ url: z.string() }).optional(),
            default: z.object({ url: z.string() }).optional(),
          })
          .optional(),
      }),
    }),
  ),
});

export async function fetchYouTubePlaylistMetadata(playlistId: string) {
  const apiKey = requireServerEnv("YOUTUBE_API_KEY");
  const url = new URL(`${YOUTUBE_API_BASE}/playlists`);
  url.searchParams.set("part", "snippet");
  url.searchParams.set("id", playlistId);
  url.searchParams.set(
    "fields",
    "items(id,snippet(title,description,channelTitle,thumbnails(default,medium,high)))",
  );
  url.searchParams.set("key", apiKey);

  const response = await fetch(url.toString(), { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`YouTube API error (${response.status})`);
  }

  const json: unknown = await response.json();
  const parsed = youtubePlaylistResponseSchema.parse(json);
  const item = parsed.items[0];
  if (!item) {
    return null;
  }

  const thumbnailUrl =
    item.snippet.thumbnails?.high?.url ??
    item.snippet.thumbnails?.medium?.url ??
    item.snippet.thumbnails?.default?.url ??
    null;

  return {
    youtubePlaylistId: item.id,
    title: item.snippet.title,
    description: item.snippet.description,
    channelTitle: item.snippet.channelTitle,
    thumbnailUrl,
  };
}
