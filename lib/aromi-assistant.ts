export interface CoachContext {
  profile?: {
    full_name?: string | null
    fitness_goal?: string | null
    activity_level?: string | null
    dietary_preference?: string | null
  } | null
  assessment?: {
    bmi?: number | null
    bmi_category?: string | null
    sleep_hours?: number | null
    stress_level?: string | null
  } | null
}

function firstName(name?: string | null): string {
  return name?.trim().split(/\s+/)[0] || "there"
}

function mealTip(preference?: string | null) {
  if (!preference) {
    return "Keep lunch balanced: include protein, vegetables, and a slow-digesting carb like rice, roti, or millets."
  }

  const normalized = preference.toLowerCase()
  if (normalized.includes("vegetarian")) {
    return "Try paneer bhurji, dal, curd, salad, and roti for a high-protein vegetarian lunch."
  }
  if (normalized.includes("vegan")) {
    return "A vegan lunch can be tofu stir-fry, chana salad, brown rice, and fruit."
  }
  if (normalized.includes("keto")) {
    return "A keto lunch can be egg salad, grilled chicken or paneer, sautéed vegetables, and nuts."
  }
  return "A simple lunch can be grilled protein, rice or roti, vegetables, and a fruit serving."
}

function workoutTip(goal?: string | null, activityLevel?: string | null) {
  const level = activityLevel?.toLowerCase() || ""
  const goalText = goal ? ` for ${goal.toLowerCase()}` : ""

  if (level.includes("sedentary")) {
    return `Start with a 15-20 minute walk, light mobility, and 2 sets of bodyweight squats${goalText}.`
  }
  if (level.includes("active")) {
    return `Do a 25-30 minute workout with squats, push-ups, lunges, and planks${goalText}.`
  }
  return `Try a 20-minute mixed routine: 5 minutes warm-up, 10 minutes strength, and 5 minutes stretching${goalText}.`
}

function sleepTip() {
  return "Keep a fixed bedtime, reduce screen time 30 minutes before sleep, avoid heavy meals late, and try 4-7-8 breathing for 2 minutes."
}

function stressTip() {
  return "Take a 5-minute pause, breathe slowly, walk for a few minutes, and write down the 1-2 things you can control today."
}

export function generateAromiReply(prompt: string, context: CoachContext = {}): string {
  const text = prompt.trim().toLowerCase()
  const name = firstName(context.profile?.full_name)
  const goal = context.profile?.fitness_goal
  const activityLevel = context.profile?.activity_level
  const dietaryPreference = context.profile?.dietary_preference

  // Handle specific quick prompts first for more detailed answers
  if (text === "suggest a workout for today") {
    return `Hi ${name}! Based on your ${activityLevel || "current"} activity level, here's a plan for today:

1. **Warm-up**: 5 mins of brisk walking or jumping jacks.
2. **Main Circuit**: 3 rounds of:
   - 12 Bodyweight Squats
   - 10 Push-ups (on knees if needed)
   - 15 Lunges per leg
   - 30-second Plank
3. **Cool-down**: 5 mins of stretching.

${goal ? `This aligns with your goal of ${goal.toLowerCase()}.` : ""} Would you like me to adjust the intensity?`
  }

  if (text === "what should i eat for lunch?") {
    return `Hi ${name}! For a balanced ${dietaryPreference || "healthy"} lunch, I recommend:

**The Plate Method**:
- **50% Vegetables**: Fresh salad or sautéed seasonal veggies.
- **25% Protein**: ${dietaryPreference?.toLowerCase().includes("veg") ? "Paneer, dal, or tofu" : "Grilled chicken, fish, or eggs"}.
- **25% Complex Carbs**: Brown rice, quinoa, or whole-wheat roti.

**Quick Tip**: Avoid heavy oils and opt for spices like turmeric and cumin to aid digestion. Does this sound good to you?`
  }

  if (text === "how can i improve my sleep?") {
    return `Hi ${name}. Quality sleep is crucial for recovery. Here's a 3-step routine:

1. **Digital Detox**: No screens (phone/TV) 45 mins before bed.
2. **Environment**: Keep your room cool, dark, and quiet.
3. **Relaxation**: Try the 4-7-8 breathing technique (Inhale 4s, Hold 7s, Exhale 8s).

Your assessment shows you usually get around ${context.assessment?.sleep_hours || "7"} hours. Boosting this to 8 could significantly improve your ${context.profile?.fitness_goal || "energy"} levels.`
  }

  if (text === "tips to reduce stress") {
    return `Hi ${name}. When feeling stressed, try these immediate actions:

- **Box Breathing**: Inhale 4s, Hold 4s, Exhale 4s, Hold 4s. Repeat 4 times.
- **Move**: A quick 5-minute walk outside can reset your cortisol levels.
- **Micro-tasks**: Focus on just one small thing you can finish right now.

Remember, ${name}, progress is about consistency, not perfection. How are you feeling overall today?`
  }

  // Fallback keyword matching
  if (text.includes("workout") || text.includes("exercise") || text.includes("gym") || text.includes("training")) {
    return `Hi ${name}. ${workoutTip(goal, activityLevel)} I can customize this further if you tell me what equipment you have! `
  }

  if (text.includes("eat") || text.includes("lunch") || text.includes("meal") || text.includes("food") || text.includes("diet") || text.includes("nutrition")) {
    return `Hi ${name}. ${mealTip(dietaryPreference)} Use more protein to keep you satiated throughout the afternoon. `
  }

  if (text.includes("sleep") || text.includes("rest") || text.includes("tired")) {
    return `Hi ${name}. ${sleepTip()} Consistent sleep cycles help your muscles recover and your mind stay sharp.`
  }

  if (text.includes("stress") || text.includes("anxious") || text.includes("anxiety") || text.includes("calm") || text.includes("mental")) {
    return `Hi ${name}. ${stressTip()} Don't forget to take deep breaths throughout the day.`
  }

  if (text.includes("bmi") || text.includes("assessment") || text.includes("health") || text.includes("stats")) {
    if (context.assessment?.bmi) {
      return `Hi ${name}. Your current BMI is ${Number(context.assessment.bmi).toFixed(1)} (${context.assessment.bmi_category}). I can help you set a target to reach your goal of ${goal || "optimal health"}.`
    }
    return `Hi ${name}. I don't have your health assessment data yet. Completing it will let me give you much more accurate advice!`
  }

  return `Hi ${name}. I'm here to help with your fitness journey! I can provide workout routines, meal ideas, sleep tips, or stress management advice. What's on your mind?`
}
