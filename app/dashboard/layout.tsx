import React from "react"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/server"
import { GUEST_COOKIE_NAME, GUEST_EMAIL, GUEST_USER_ID } from "@/lib/guest"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const isGuest = cookieStore.get(GUEST_COOKIE_NAME)?.value === "1"
  const hasSupabaseConfig = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )
  let user: User | null = null

  if (hasSupabaseConfig) {
    const supabase = await createClient()
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()
    user = currentUser
  }

  if (!user && !isGuest) {
    redirect("/auth/login")
  }

  const dashboardUser =
    user ||
    ({
      id: GUEST_USER_ID,
      email: GUEST_EMAIL,
      app_metadata: { provider: "guest" },
      user_metadata: { full_name: "Guest" },
      aud: "authenticated",
      created_at: new Date().toISOString(),
    } as User)

  let profile = null

  if (user && hasSupabaseConfig) {
    const supabase = await createClient()
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()
    profile = data
  }

  return (
    <DashboardShell
      user={dashboardUser}
      profile={profile}
      isGuest={!user && isGuest}
    >
      {children}
    </DashboardShell>
  )
}
