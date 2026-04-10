import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { CoachView } from "@/components/dashboard/coach-view"

export default async function CoachPage() {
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
      <CoachView
        userId={GUEST_USER_ID}
        profile={null}
        assessment={null}
        chatSessions={[]}
      />
    )
  }

  const [{ data: profile }, { data: assessment }, { data: chatSessions }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase
        .from("health_assessments")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single(),
      supabase
        .from("chat_sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false }),
    ])

  return (
    <CoachView
      userId={user.id}
      profile={profile}
      assessment={assessment}
      chatSessions={chatSessions || []}
    />
  )
}
