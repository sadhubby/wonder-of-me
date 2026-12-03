import { AudioLines, Music2, Radio } from "lucide-react";

import { Card, CardHeading } from "@/components/ui/card";

const bars = [0.55, 0.9, 0.4, 1, 0.65, 0.8, 0.45];

export function SpotifyCard() {
  return (
    <Card glow="bg-spotify/10" className="xl:col-span-4">
      <CardHeading
        icon={<Music2 className="size-5 text-spotify-ink" />}
        iconClassName="shadow-[inset_0_0_20px_rgba(29,185,84,0.12)]"
        title="Now playing"
      />

      <div className="flex flex-1 flex-col justify-center">
        <div className="flex items-center gap-4 rounded-panel border border-white/[0.06] bg-black/15 p-3">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-control border border-white/[0.1] bg-[linear-gradient(145deg,rgba(29,185,84,0.22),rgba(244,114,182,0.28))]">
            <Music2 className="size-7 text-white/35" aria-hidden="true" />
            <div className="absolute bottom-2 left-2 right-2 flex h-5 items-end gap-1">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className="equalizer-bar flex-1 rounded-sm bg-spotify/55"
                  style={{
                    height: `${height * 100}%`,
                    animationDelay: `${index * 0.13}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-text-secondary">
              Nothing playing
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-text-primary">
              Quiet for now
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-secondary">
              What I’m listening to will show up here.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-white/[0.08] px-3 py-3 text-xs text-text-secondary">
          <Radio className="size-3.5 text-spotify-ink/70" aria-hidden="true" />
          Spotify coming soon
          <AudioLines className="size-3.5 text-spotify-ink/70" aria-hidden="true" />
        </div>
      </div>
    </Card>
  );
}
