"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

// Shows only the video picture and a play button. YouTube's player (logo, title, share) loads on click.
export function YouTubeVideo({ src, title }: { src: string; title: string }) {
  const id = src.match(/embed\/([A-Za-z0-9_-]{11})/)?.[1]
  const [playing, setPlaying] = useState(false)
  const [quality, setQuality] = useState("maxresdefault")
  const img = useRef<HTMLImageElement>(null)

  // Not every video has the large picture. YouTube then sends a tiny grey one, so use the smaller size.
  const checkPicture = () => {
    const el = img.current
    if (el?.complete && el.naturalWidth <= 120) setQuality("hqdefault")
  }
  useEffect(checkPicture, [])

  if (!id || playing) {
    return (
      <iframe
        src={playing ? `${src}${src.includes("?") ? "&" : "?"}autoplay=1` : src}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block w-full h-full cursor-pointer"
    >
      <img
        ref={img}
        src={`https://i.ytimg.com/vi/${id}/${quality}.jpg`}
        alt=""
        onLoad={checkPicture}
        onError={() => setQuality("hqdefault")}
        className="w-full h-full object-cover"
      />
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-primary">
        <Play className="ml-1 h-8 w-8 fill-black text-black" />
      </span>
    </button>
  )
}
