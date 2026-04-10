import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import type { User } from "@supabase/supabase-js"
import { GUEST_COOKIE_NAME, GUEST_EMAIL, GUEST_USER_ID } from "@/lib/guest"
import { ProfileView } from "@/components/dashboard/profile-view"

export default async function ProfilePage() {
  const hasSupabaseConfig = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )
  const isGuest = (await cookies()).get(GUEST_COOKIE_NAME)?.value === "1"
  const supabase = hasSupabaseConfig ? await createClient() : null
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } }

  if (!user && !isGuest) return null

  const viewUser =
    user ||
    ({
      id: GUEST_USER_ID,
      email: GUEST_EMAIL,
      app_metadata: { provider: "guest" },
      user_metadata: { full_name: "Guest" },
      aud: "authenticated",
      created_at: new Date().toISOString(),
    } as User)

  if (!user || !supabase) {
    return (
      <ProfileView
        user={viewUser}
        isGuest={isGuest}
        profile={null}
        assessment={null}
      />
    )
  }

  const [{ data: profile }, { data: assessment }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase
      .from("health_assessments")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single(),
  ])

  return (
    <ProfileView
      user={viewUser}
      isGuest={false}
      profile={profile}
      assessment={assessment}
    />
  )
}
