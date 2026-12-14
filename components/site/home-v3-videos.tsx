"use client";

/* eslint-disable @next/next/no-img-element -- static export uses plain img, same as the other pages */
import { useState } from "react";
import { SPEAKER_REEL_ID, TEDX_ID } from "@/lib/home-v3";

const ICON = "/v3/home";

const TILES = [
  {
    id: SPEAKER_REEL_ID,
    title: "Speaker reel",
    label: "Play the speaker reel",
    className: "tile tile-reel",
    desktop: `${ICON}/video-tile-desktop-speaker-reel-2x.webp`,
    mobile: `${ICON}/video-tile-mobile-speaker-reel-2x.webp`,
    width: 840,
    height: 844,
  },
  {
    id: TEDX_ID,
    title: "TEDxCapeTown talk",
    label: "Play the TEDxCapeTown talk",
    className: "tile tile-tedx",
    desktop: `${ICON}/video-tile-desktop-tedx-2x.webp`,
    mobile: `${ICON}/video-tile-mobile-tedx-2x.webp`,
    width: 690,
    height: 844,
  },
] as const;

function VideoTile({ tile }: { tile: (typeof TILES)[number] }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className={tile.className}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${tile.id}?autoplay=1`}
          title={tile.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button type="button" className={tile.className} aria-label={tile.label} onClick={() => setPlaying(true)}>
      <picture>
        <source media="(max-width: 1199px)" srcSet={tile.mobile} />
        <img src={tile.desktop} alt="" width={tile.width} height={tile.height} />
      </picture>
    </button>
  );
}

export function HomeV3Videos() {
  return (
    <>
      {TILES.map((tile) => (
        <VideoTile key={tile.id} tile={tile} />
      ))}
    </>
  );
}
