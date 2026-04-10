import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"
import { GUEST_COOKIE_NAME, GUEST_USER_ID } from "@/lib/guest"
import { NutritionView } from "@/components/dashboard/nutrition-view"

export default async function NutritionPage() {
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
    return <NutritionView userId={GUEST_USER_ID} isGuest={isGuest} nutritionPlans={[]} />
  }

  const { data: nutritionPlans } = await supabase
    .from("nutrition_plans")
    .select("*, meals(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return <NutritionView userId={user.id} isGuest={false} nutritionPlans={nutritionPlans || []} />
}
