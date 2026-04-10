import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { WorkoutPlansView } from "@/components/dashboard/workout-plans-view"

export default async function WorkoutsPage() {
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
      <WorkoutPlansView userId={GUEST_USER_ID} isGuest={isGuest} workoutPlans={[]} profile={null} />
    )
  }

  const { data: workoutPlans } = await supabase
    .from("workout_plans")
    .select("*, exercises(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const { data: profile } = await supabase
    .from("profiles")
    .select("fitness_goal, activity_level")
    .eq("id", user.id)
    .single()

  return (
    <WorkoutPlansView
      userId={user.id}
      isGuest={false}
      workoutPlans={workoutPlans || []}
      profile={profile}
    />
  )
}
