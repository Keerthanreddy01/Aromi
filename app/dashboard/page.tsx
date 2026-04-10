import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME } from "@/lib/guest"
import { DashboardContent } from "@/components/dashboard/dashboard-content"

export default async function DashboardPage() {
  const hasSupabaseConfig = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )
  const isGuest = (await cookies()).get(GUEST_COOKIE_NAME)?.value === "1"
  const supabase = hasSupabaseConfig ? await createClient() : null
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } }

  if (!user && !isGuest) return null

  if (!user || !supabase) {
    return (
      <DashboardContent
        isGuest={isGuest}
        profile={null}
        assessment={null}
        workoutPlans={[]}
        progressRecords={[]}
        achievements={[]}
      />
    )
  }

  const [
    { data: profile },
    { data: assessment },
    { data: workoutPlans },
    { data: progressRecords },
    { data: achievements },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("health_assessments")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single(),
    supabase
      .from("workout_plans")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true),
    supabase
      .from("progress_records")
      .select("*")
      .eq("user_id", user.id)
      .order("recorded_date", { ascending: false })
      .limit(7),
    supabase
      .from("achievements")
      .select("*")
      .eq("user_id", user.id)
      .eq("unlocked", true),
  ])

  return (
    <DashboardContent
      isGuest={false}
      profile={profile}
      assessment={assessment}
      workoutPlans={workoutPlans || []}
      progressRecords={progressRecords || []}
      achievements={achievements || []}
    />
  )
}
