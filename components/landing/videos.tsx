"use client"

import Link from "next/link"
import { Play, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { VIDEO_CATALOG } from "@/lib/video-catalog"

export function Videos() {
  return (
    <section id="videos" className="border-y border-border bg-[#05090c] px-6 py-24 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
            Workout videos – explore routines & meals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 md:text-xl">
            From 15-minute desk yoga to intense full-body HIIT, AROMI provides video demonstrations to ensure correct form and maximum effectiveness.
          </p>
        </div>

        {/* Video Grid - Click to go to full player page */}
        <div>
          <h3 className="mb-6 text-xl font-bold text-white">More workouts & routines</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VIDEO_CATALOG.map((video, index) => (
              <motion.div
                key={`${video.id}-${index}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <Link
                  href={`/videos?v=${video.id}`}
                  className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0a1117] transition-all hover:-translate-y-1"
                >
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 text-emerald-600 shadow-lg transition-transform group-hover:scale-105">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-white/10 bg-[#0a1117] p-3.5">
                    <p className="line-clamp-2 text-sm font-semibold text-slate-100">
                      {video.title}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <Link
            href="/videos"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:bg-emerald-700 hover:gap-3"
          >
            View All Videos
            <ChevronRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
