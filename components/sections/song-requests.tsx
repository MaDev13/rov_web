"use client";

import { FormEvent, useEffect, useState } from "react";
import { Music2, Plus } from "lucide-react";
import { seedSongRequests } from "@/data/song-requests";
import type { SongRequest } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const STORAGE_KEY = "rov-song-requests";

function loadSongs(): SongRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedSongRequests;
    const parsed = JSON.parse(raw) as SongRequest[];
    if (!Array.isArray(parsed)) return seedSongRequests;

    // Quita semillas antiguas y deja solo pedidos del usuario + semillas actuales
    const userSongs = parsed.filter((s) => !String(s.id).startsWith("seed-"));
    return [...seedSongRequests, ...userSongs];
  } catch {
    return seedSongRequests;
  }
}

export function SongRequestsBoard() {
  const [songs, setSongs] = useState<SongRequest[]>(seedSongRequests);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  useEffect(() => {
    setSongs(loadSongs());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
  }, [songs, ready]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanArtist = artist.trim();
    if (!cleanTitle || !cleanArtist) return;

    const exists = songs.some(
      (s) =>
        s.title.toLowerCase() === cleanTitle.toLowerCase() &&
        s.artist.toLowerCase() === cleanArtist.toLowerCase()
    );
    if (exists) {
      setTitle("");
      setArtist("");
      return;
    }

    const next: SongRequest = {
      id: `song-${Date.now()}`,
      title: cleanTitle,
      artist: cleanArtist,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setSongs((prev) => [next, ...prev]);
    setTitle("");
    setArtist("");
  };

  return (
    <div
      id="canciones"
      className="mt-10 rounded-2xl border border-rov-green-mid/15 bg-white/90 p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rov-green-mid">
            <Music2 className="h-3.5 w-3.5" />
            Canciones pedidas
          </p>
          <p className="mt-1 text-sm text-rov-muted">
            Deja tu favorita. La guardamos aquí y quizá la interpretemos por ti.
          </p>
        </div>
        <span className="rounded-full bg-rov-green-soft px-3 py-1 text-xs font-medium text-rov-green">
          {songs.length} en lista
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Canción"
          required
          maxLength={80}
          className="h-10"
          aria-label="Nombre de la canción"
        />
        <Input
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          placeholder="Artista"
          required
          maxLength={60}
          className="h-10 sm:max-w-[200px]"
          aria-label="Artista"
        />
        <Button
          type="submit"
          size="sm"
          className="h-10 shrink-0"
          disabled={!title.trim() || !artist.trim()}
        >
          <Plus className="h-4 w-4" />
          Dejar
        </Button>
      </form>

      <div className="mt-4 max-h-36 overflow-y-auto rounded-xl bg-rov-mist/50 p-2.5">
        <ul className="flex flex-wrap gap-2">
          {songs.map((song) => (
            <li key={song.id}>
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-rov-line bg-white px-3 py-1.5 text-xs text-rov-ink shadow-sm">
                <span className="truncate font-medium">{song.title}</span>
                <span className="text-rov-muted">·</span>
                <span className="truncate text-rov-muted">{song.artist}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
