"use client"

import { motion } from "framer-motion"
import { RefreshCw, Play, Salad, Calendar, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AdaptiveAI() {
    return (
        <section className="bg-[#05090c] px-6 py-24 md:py-32">
            <div className="mx-auto max-w-5xl">
                <div className="relative mb-16 rounded-3xl border border-white/10 bg-[#0a1117] p-8 md:p-12">
                    {/* Glowing Circle */}
                    <div className="absolute left-8 top-12 h-12 w-12 rounded-full bg-emerald-500 blur-[20px] opacity-60 md:left-12 md:h-16 md:w-16" />
                    <div className="absolute left-10 top-14 h-8 w-8 rounded-full bg-emerald-400 md:left-16 md:top-18 md:h-8 md:w-8" />

                    <div className="ml-0 mt-20 md:ml-24 md:mt-0">
                        <h2 className="text-3xl font-bold text-white md:text-5xl">
                            ArogyaMitra – Adaptive AI Fitness & Wellness Coach
                        </h2>
                        <p className="mt-4 text-lg text-slate-400">
                            Generates personalized workouts and meal plans that adapt in real time to your life conditions.
                        </p>

                        <div className="mt-12 rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                                <RefreshCw className="h-5 w-5" />
                            </div>
                            <h3 className="text-xl font-bold text-white">Real-Time Adaptive AI</h3>
                            <p className="mt-2 text-slate-400">
                                The system instantly modifies workouts and meal plans when you travel, experience injuries, or have limited time. Plans evolve with your daily reality.
                            </p>
                            <div className="mt-4 flex gap-1">
                                <div className="h-1 w-4 rounded-full bg-emerald-500/40" />
                                <div className="h-1 w-4 rounded-full bg-emerald-500/40" />
                                <div className="h-1 w-4 rounded-full bg-emerald-500/40" />
                                <RefreshCw className="h-3 w-3 text-emerald-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-[#0a1117] p-8">
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-slate-300">
                                    <Play className="h-5 w-5" />
                                </div>
                                <span className="text-center text-[10px] font-medium text-slate-400 uppercase tracking-wider">Exercise guidance</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-slate-300">
                                    <Salad className="h-5 w-5" />
                                </div>
                                <span className="text-center text-[10px] font-medium text-slate-400 uppercase tracking-wider">Nutrition inspiration</span>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-slate-300">
                                    <Calendar className="h-5 w-5" />
                                </div>
                                <span className="text-center text-[10px] font-medium text-slate-400 uppercase tracking-wider">Schedule integration</span>
                            </div>
                        </div>
                        <p className="mt-8 text-center text-slate-400">
                            Workouts, nutrition, and scheduling flow into a unified daily routine.
                        </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a1117] p-8">
                        <h3 className="text-lg font-bold text-white">
                            AI-driven automation makes personalized coaching scalable and accessible—a cost-effective alternative to traditional training while maintaining high-quality guidance.
                        </h3>
                        <div className="mt-6 flex items-center justify-between">
                            <p className="text-sm text-slate-500">
                                Your personal progress contributes to charitable outcomes and community well-being.
                            </p>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <Button size="lg" className="h-14 gap-2 rounded-2xl bg-emerald-500 px-8 text-lg font-bold hover:bg-emerald-600 shadow-[0_0_30px_rgba(16,185,129,0.3)]" asChild>
                        <Link href="/auth/sign-up">
                            Start Your Personalized Plan
                            <Sparkles className="h-5 w-5" />
                        </Link>
                    </Button>
                    <p className="mt-4 text-sm text-slate-500">
                        Tailored, adaptive, and designed to fit real life.
                    </p>
                </div>
            </div>
        </section>
    )
}
