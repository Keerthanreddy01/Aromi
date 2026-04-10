"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Activity,
  Dumbbell,
  Salad,
  Trophy,
  TrendingUp,
  ClipboardCheck,
  MessageCircle,
  ArrowRight,
  Droplets,
  Moon,
  Flame,
  Footprints,
} from "lucide-react"
import { loadGuestState } from "@/lib/guest-store"

interface DashboardContentProps {
  isGuest?: boolean
  profile: {
    full_name: string | null
    weight_kg: number | null
    fitness_goal: string | null
  } | null
  assessment: {
    bmi: number | null
    bmi_category: string | null
    sleep_hours: number | null
    water_intake_liters: number | null
    stress_level: string | null
  } | null
  workoutPlans: Array<{
    id: string
    name: string
    difficulty: string | null
    is_active: boolean
  }>
  progressRecords: Array<{
    id: string
    weight_kg: number | null
    calories_consumed: number | null
    calories_burned: number | null
    steps: number | null
    water_liters: number | null
    sleep_hours: number | null
    recorded_date: string
  }>
  achievements: Array<{
    id: string
    title: string
    icon: string | null
    points: number
  }>
}

export function DashboardContent({
  isGuest = false,
  profile,
  assessment,
  workoutPlans,
  progressRecords,
  achievements,
}: DashboardContentProps) {
  const [guestState, setGuestState] = useState(loadGuestState())

  useEffect(() => {
    if (isGuest) {
      setGuestState(loadGuestState())
    }
  }, [isGuest])

  const rawProfile = isGuest ? guestState.profile : profile
  const rawAssessment = isGuest ? guestState.assessment : assessment
  const rawWorkoutPlans = isGuest ? guestState.workoutPlans : workoutPlans
  const rawProgressRecords = isGuest ? guestState.progressRecords : progressRecords
  const rawAchievements = isGuest ? guestState.achievements : achievements
  
  // Dummy fallbacks for rich dashboard experience
  const DUMMY_LATEST = {
    id: "dummy-p-1",
    weight_kg: 71.5,
    calories_consumed: 2000,
    calories_burned: 480,
    steps: 8542,
    water_liters: 2.3,
    sleep_hours: 7.2,
    recorded_date: new Date().toISOString()
  }

  const DUMMY_WORKOUTS = [
    { id: "dw-1", name: "Full Body Mobility", difficulty: "Beginner", is_active: true },
    { id: "dw-2", name: "Core Strength", difficulty: "Intermediate", is_active: true }
  ]

  const DUMMY_ACHIEVEMENTS = [
    { id: "da-1", title: "First Step", icon: "footprints", points: 10 },
    { id: "da-2", title: "Early Bird", icon: "sun", points: 15 }
  ]

  const effectiveProfile = rawProfile || { full_name: "Demo User", weight_kg: 71.5, fitness_goal: "Full Body Fitness" }
  const effectiveAssessment = rawAssessment || { bmi: 22.5, bmi_category: "Normal", sleep_hours: 7, water_intake_liters: 2.5, stress_level: "Low" }
  const effectiveWorkoutPlans = rawWorkoutPlans.length > 0 ? rawWorkoutPlans : DUMMY_WORKOUTS
  const effectiveProgressRecords = rawProgressRecords.length > 0 ? rawProgressRecords : [DUMMY_LATEST]
  const effectiveAchievements = rawAchievements.length > 0 ? rawAchievements : DUMMY_ACHIEVEMENTS

  const latestProgress = effectiveProgressRecords[0]
  const hasAssessment = !!rawAssessment // Keep original banner logic
  const greeting = getGreeting()
  const displayName = effectiveProfile?.full_name?.split(" ")[0] || "there"

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting */}
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          {greeting}, {displayName}!
        </h2>
        <p className="mt-1 text-muted-foreground">
          {hasAssessment
            ? "Here's your wellness overview for today."
            : "Complete your health assessment to get personalized insights."}
        </p>
      </div>

      {/* Quick Action Banner */}
      {!hasAssessment && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                <ClipboardCheck className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Complete Your Health Assessment
                </p>
                <p className="text-sm text-muted-foreground">
                  Get your BMI analysis and personalized AI recommendations
                </p>
              </div>
            </div>
            <Button asChild>
              <Link href="/dashboard/assessment">
                Start Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">BMI</p>
              <p className="font-display text-xl font-bold text-foreground">
                {effectiveAssessment?.bmi ? Number(effectiveAssessment.bmi).toFixed(1) : "--"}
              </p>
              <p className="text-xs text-muted-foreground">
                {effectiveAssessment?.bmi_category || "Not assessed"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
              <Flame className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Calories Burned</p>
              <p className="font-display text-xl font-bold text-foreground">
                {latestProgress?.calories_burned || "--"}
              </p>
              <p className="text-xs text-muted-foreground">today</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-3/10">
              <Footprints className="h-5 w-5 text-chart-3" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Steps</p>
              <p className="font-display text-xl font-bold text-foreground">
                {latestProgress?.steps
                  ? latestProgress.steps.toLocaleString()
                  : "--"}
              </p>
              <p className="text-xs text-muted-foreground">
                {latestProgress?.steps
                  ? `${Math.round((latestProgress.steps / 10000) * 100)}% goal`
                  : "No data"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-4/10">
              <Trophy className="h-5 w-5 text-chart-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Achievements</p>
              <p className="font-display text-xl font-bold text-foreground">
                {effectiveAchievements.length}
              </p>
              <p className="text-xs text-muted-foreground">unlocked</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Wellness Metrics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Droplets className="h-4 w-4 text-chart-3" />
              Water Intake
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold text-foreground">
              {latestProgress?.water_liters
                ? `${Number(latestProgress.water_liters).toFixed(1)}L`
                : effectiveAssessment?.water_intake_liters
                  ? `${Number(effectiveAssessment.water_intake_liters).toFixed(1)}L`
                  : "--"}
            </p>
            <Progress
              value={
                latestProgress?.water_liters
                  ? Math.min(
                      (Number(latestProgress.water_liters) / 3) * 100,
                      100
                    )
                  : 0
              }
              className="mt-3 h-2"
            />
            <p className="mt-2 text-xs text-muted-foreground">Goal: 3.0L / day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Moon className="h-4 w-4 text-chart-4" />
              Sleep
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold text-foreground">
                {latestProgress?.sleep_hours
                ? `${Number(latestProgress.sleep_hours).toFixed(1)}h`
                : effectiveAssessment?.sleep_hours
                  ? `${Number(effectiveAssessment.sleep_hours).toFixed(1)}h`
                  : "--"}
            </p>
            <Progress
              value={
                latestProgress?.sleep_hours
                  ? Math.min(
                      (Number(latestProgress.sleep_hours) / 8) * 100,
                      100
                    )
                  : 0
              }
              className="mt-3 h-2"
            />
            <p className="mt-2 text-xs text-muted-foreground">Goal: 8h / night</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              Weight
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold text-foreground">
              {latestProgress?.weight_kg
                ? `${Number(latestProgress.weight_kg).toFixed(1)} kg`
                : effectiveProfile?.weight_kg
                  ? `${Number(effectiveProfile.weight_kg).toFixed(1)} kg`
                  : "--"}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              {effectiveProfile?.fitness_goal
                ? `Goal: ${effectiveProfile.fitness_goal}`
                : "Set your goal in profile"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="group cursor-pointer transition-colors hover:border-primary/30">
          <Link href="/dashboard/workouts">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Dumbbell className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Workout Plans</p>
                <p className="text-sm text-muted-foreground">
                  {effectiveWorkoutPlans.length > 0
                    ? `${effectiveWorkoutPlans.length} active plan${effectiveWorkoutPlans.length > 1 ? "s" : ""}`
                    : "Create your first plan"}
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Link>
        </Card>

        <Card className="group cursor-pointer transition-colors hover:border-primary/30">
          <Link href="/dashboard/nutrition">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Salad className="h-6 w-6 text-accent group-hover:text-accent-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Nutrition Plans</p>
                <p className="text-sm text-muted-foreground">
                  Manage your meal plans
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Link>
        </Card>

        <Card className="group cursor-pointer transition-colors hover:border-primary/30">
          <Link href="/dashboard/coach">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-chart-4/10 transition-colors group-hover:bg-chart-4 group-hover:text-foreground">
                <MessageCircle className="h-6 w-6 text-chart-4 group-hover:text-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Chat with AroMi</p>
                <p className="text-sm text-muted-foreground">
                  Get AI health advice
                </p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Link>
        </Card>
      </div>
    </div>
  )
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}
