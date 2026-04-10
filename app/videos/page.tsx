import Link from "next/link"
import { Play, ArrowLeft } from "lucide-react"
import { VIDEO_CATALOG } from "@/lib/video-catalog"
import { Navbar } from "@/components/landing/navbar"

import { VideoPlayer } from "@/components/video-player"

interface VideosPageProps {
  searchParams: Promise<{ v?: string }>
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const params = await searchParams
  const requestedId = params.v
  const selectedVideo =
    VIDEO_CATALOG.find((video) => video.id === requestedId) || VIDEO_CATALOG[0]

  return (
    <div className="min-h-screen bg-[#05090c] text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-8">
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1117] shadow-xl">
          <VideoPlayer videoId={selectedVideo.id} title={selectedVideo.title} />
          <div className="border-t border-white/10 px-4 py-3 md:px-5">
            <h1 className="text-xl font-semibold md:text-2xl">{selectedVideo.title}</h1>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-3xl font-bold">More workouts & routines</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VIDEO_CATALOG.map((video, index) => (
              <Link
                key={`${video.id}-${index}`}
                href={`/videos?v=${video.id}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0a1117] transition-transform hover:-translate-y-1"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-emerald-600 shadow-lg">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="line-clamp-2 text-sm font-semibold text-slate-100">
                    {video.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
