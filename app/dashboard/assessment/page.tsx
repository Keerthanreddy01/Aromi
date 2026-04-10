import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { AssessmentForm } from "@/components/dashboard/assessment-form"

export default async function AssessmentPage() {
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
      <AssessmentForm
        userId={GUEST_USER_ID}
        isGuest={isGuest}
        profile={null}
        existingAssessment={null}
      />
    )
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  const { data: latestAssessment } = await supabase
    .from("health_assessments")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .single()

  return (
    <AssessmentForm
      userId={user.id}
      isGuest={false}
      profile={profile}
      existingAssessment={latestAssessment}
    />
  )
}
