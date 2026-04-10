"use client"

import React, { useEffect, useRef, useState, useCallback } from "react"
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, Settings, Minimize } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface VideoPlayerProps {
    videoId: string
    title?: string
}

declare global {
    interface Window {
        onYouTubeIframeAPIReady: () => void
        YT: any
    }
}

export function VideoPlayer({ videoId, title }: VideoPlayerProps) {
    const playerRef = useRef<any>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [volume, setVolume] = useState(100)
    const [isMuted, setIsMuted] = useState(false)
    const [playbackRate, setPlaybackRate] = useState(1)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [showControls, setShowControls] = useState(true)
    const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)

    // Initialize YouTube Player
    useEffect(() => {
        // Load YouTube API script
        const tag = document.createElement("script")
        tag.src = "https://www.youtube.com/iframe_api"
        const firstScriptTag = document.getElementsByTagName("script")[0]
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

        window.onYouTubeIframeAPIReady = () => {
            playerRef.current = new window.YT.Player(`player-${videoId}`, {
                videoId: videoId,
                playerVars: {
                    controls: 0,
                    disablekb: 1,
                    fs: 0,
                    modestbranding: 1,
                    rel: 0,
                    showinfo: 0,
                    origin: window.location.origin,
                },
                events: {
                    onReady: (event: any) => {
                        setDuration(event.target.getDuration())
                    },
                    onStateChange: (event: any) => {
                        // YT.PlayerState.PLAYING = 1
                        // YT.PlayerState.PAUSED = 2
                        if (event.data === 1) setIsPlaying(true)
                        else setIsPlaying(false)
                    },
                },
            })
        }

        // If API already loaded
        if (window.YT && window.YT.Player) {
            window.onYouTubeIframeAPIReady()
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.destroy()
            }
        }
    }, [videoId])

    // Update current time
    useEffect(() => {
        const interval = setInterval(() => {
            if (playerRef.current && isPlaying) {
                setCurrentTime(playerRef.current.getCurrentTime())
            }
        }, 500)
        return () => clearInterval(interval)
    }, [isPlaying])

    const togglePlay = () => {
        if (isPlaying) {
            playerRef.current?.pauseVideo()
        } else {
            playerRef.current?.playVideo()
        }
    }

    const seek = (value: number[]) => {
        const time = value[0]
        playerRef.current?.seekTo(time, true)
        setCurrentTime(time)
    }

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = Math.floor(seconds % 60)
        return `${mins}:${secs.toString().padStart(2, "0")}`
    }

    const skip = (amount: number) => {
        const newTime = Math.max(0, Math.min(duration, currentTime + amount))
        playerRef.current?.seekTo(newTime, true)
        setCurrentTime(newTime)
    }

    const handleVolumeChange = (value: number[]) => {
        const newVolume = value[0]
        setVolume(newVolume)
        playerRef.current?.setVolume(newVolume)
        if (newVolume > 0) setIsMuted(false)
    }

    const toggleMute = () => {
        if (isMuted) {
            playerRef.current?.unMute()
            playerRef.current?.setVolume(volume)
            setIsMuted(false)
        } else {
            playerRef.current?.mute()
            setIsMuted(true)
        }
    }

    const togglePlaybackRate = () => {
        const rates = [1, 1.5, 2]
        const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length]
        setPlaybackRate(nextRate)
        playerRef.current?.setPlaybackRate(nextRate)
    }

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }

    const handleMouseMove = () => {
        setShowControls(true)
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current)
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) setShowControls(false)
        }, 3000)
    }

    return (
        <div
            ref={containerRef}
            className={cn(
                "group relative aspect-video w-full overflow-hidden bg-black transition-all",
                isFullscreen ? "h-screen w-screen" : "rounded-2xl"
            )}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => isPlaying && setShowControls(false)}
        >
            {/* YouTube IFrame Placeholder */}
            <div id={`player-${videoId}`} className="h-full w-full pointer-events-none" />

            {/* Overlay for clicking to play/pause */}
            <div
                className="absolute inset-0 z-10 cursor-pointer"
                onClick={togglePlay}
            />

            {/* Custom Controls Overlay */}
            <div
                className={cn(
                    "absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/20 to-transparent p-4 transition-opacity duration-500 md:p-8",
                    showControls || !isPlaying ? "opacity-100" : "opacity-0 invisible"
                )}
            >
                {/* Progress Bar */}
                <div className="mb-6 flex flex-col gap-2">
                    <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white/50">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                    <Slider
                        value={[currentTime]}
                        max={duration || 100}
                        step={0.1}
                        onValueChange={seek}
                        rangeClassName="bg-emerald-500"
                        thumbClassName="border-emerald-500 bg-emerald-500 h-3 w-3"
                    />
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 md:gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="group/btn h-11 w-11 rounded-full text-white hover:bg-white/10"
                            onClick={togglePlay}
                        >
                            {isPlaying ? (
                                <Pause className="h-6 w-6 fill-white transition-transform group-hover/btn:scale-110" />
                            ) : (
                                <Play className="h-6 w-6 fill-white transition-transform group-hover/btn:scale-110" />
                            )}
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                            onClick={() => skip(-10)}
                        >
                            <RotateCcw className="h-5 w-5" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                            onClick={() => skip(10)}
                        >
                            <RotateCw className="h-5 w-5" />
                        </Button>

                        <div className="mx-2 h-6 w-[1px] bg-white/10" />

                        <div className="group/volume flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                                onClick={toggleMute}
                            >
                                {isMuted || volume === 0 ? (
                                    <VolumeX className="h-5 w-5" />
                                ) : (
                                    <Volume2 className="h-5 w-5" />
                                )}
                            </Button>
                            <div className="w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover/volume:w-24 group-hover/volume:opacity-100">
                                <Slider
                                    value={[isMuted ? 0 : volume]}
                                    max={100}
                                    step={1}
                                    onValueChange={handleVolumeChange}
                                    rangeClassName="bg-emerald-500"
                                    thumbClassName="h-3 w-3 border-emerald-500 bg-emerald-500"
                                />
                            </div>
                        </div>

                        <Button
                            variant="ghost"
                            className="hidden h-9 rounded-full px-3 text-xs font-black uppercase tracking-widest text-white/70 hover:bg-white/10 hover:text-white md:flex"
                            onClick={togglePlaybackRate}
                        >
                            {playbackRate}x
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 rounded-full text-white/70 hover:bg-white/10 hover:text-white"
                            onClick={toggleFullscreen}
                        >
                            {isFullscreen ? (
                                <Minimize className="h-5 w-5" />
                            ) : (
                                <Maximize className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Big Center Play Button (only shown before first play or when paused and controls are visible) */}
            {(!isPlaying || showControls) && (
                <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                    {!isPlaying && (
                        <div
                            className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_0_50px_rgba(16,185,129,0.4)] transition-all duration-500 hover:scale-110 pointer-events-auto"
                            onClick={togglePlay}
                        >
                            <Play className="ml-1 h-10 w-10 fill-current" />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
