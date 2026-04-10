import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { ProgressView } from "@/components/dashboard/progress-view"

export default async function ProgressPage() {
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
    return <ProgressView userId={GUEST_USER_ID} isGuest={isGuest} records={[]} />
  }

  const { data: progressRecords } = await supabase
    .from("progress_records")
    .select("*")
    .eq("user_id", user.id)
    .order("recorded_date", { ascending: true })

  return <ProgressView userId={user.id} isGuest={false} records={progressRecords || []} />
}
