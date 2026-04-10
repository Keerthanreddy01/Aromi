import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { AchievementsView } from "@/components/dashboard/achievements-view"

export default async function AchievementsPage() {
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
    return <AchievementsView userId={GUEST_USER_ID} achievements={[]} totalWorkouts={0} />
  }

  const { data: achievements } = await supabase
    .from("achievements")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  const { data: progressRecords } = await supabase
    .from("progress_records")
    .select("*")
    .eq("user_id", user.id)

  return (
    <AchievementsView
      userId={user.id}
      achievements={achievements || []}
      totalWorkouts={progressRecords?.length || 0}
    />
  )
}
