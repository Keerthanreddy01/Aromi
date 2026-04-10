import { generateId } from "./utils"

export interface GuestProfile {
  full_name: string | null
  age: number | null
  gender: string | null
  height_cm: number | null
  weight_kg: number | null
  fitness_goal: string | null
  activity_level: string | null
  dietary_preference: string | null
}

export interface GuestAssessment {
  bmi: number | null
  bmi_category: string | null
  health_conditions: string[]
  injuries: string[]
  sleep_hours: number | null
  stress_level: string | null
  water_intake_liters: number | null
}

export interface GuestExercise {
  id: string
  name: string
  muscle_group: string | null
  sets: number | null
  reps: number | null
  duration_minutes: number | null
  rest_seconds: number | null
  youtube_video_id: string | null
  day_of_week: string | null
  order_index: number
}

export interface GuestWorkoutPlan {
  id: string
  name: string
  description: string | null
  difficulty: string | null
  duration_weeks: number | null
  goal: string | null
  is_active: boolean
  exercises: GuestExercise[]
}

export interface GuestMeal {
  id: string
  name: string
  meal_type: string | null
  calories: number | null
  protein_grams: number | null
  carbs_grams: number | null
  fat_grams: number | null
  ingredients: Array<{ name: string; quantity: string }> | null
  day_of_week: string | null
}

export interface GuestNutritionPlan {
  id: string
  name: string
  description: string | null
  daily_calories: number | null
  protein_grams: number | null
  carbs_grams: number | null
  fat_grams: number | null
  dietary_type: string | null
  is_active: boolean
  meals: GuestMeal[]
}

export interface GuestProgressRecord {
  id: string
  weight_kg: number | null
  body_fat_percentage: number | null
  calories_consumed: number | null
  calories_burned: number | null
  steps: number | null
  water_liters: number | null
  sleep_hours: number | null
  mood: string | null
  notes: string | null
  recorded_date: string
}

export interface GuestAchievement {
  id: string
  title: string
  icon: string | null
  points: number
}

export interface GuestAppState {
  profile: GuestProfile | null
  assessment: GuestAssessment | null
  workoutPlans: GuestWorkoutPlan[]
  nutritionPlans: GuestNutritionPlan[]
  progressRecords: GuestProgressRecord[]
  achievements: GuestAchievement[]
}

const STORAGE_KEY = "aromi_guest_state"

function emptyState(): GuestAppState {
  return {
    profile: {
      full_name: "Guest",
      age: null,
      gender: null,
      height_cm: null,
      weight_kg: null,
      fitness_goal: null,
      activity_level: null,
      dietary_preference: null,
    },
    assessment: null,
    workoutPlans: [],
    nutritionPlans: [],
    progressRecords: [],
    achievements: [],
  }
}

function isBrowser() {
  return typeof window !== "undefined"
}

export function loadGuestState(): GuestAppState {
  if (!isBrowser()) return emptyState()

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return emptyState()
    return { ...emptyState(), ...JSON.parse(stored) }
  } catch {
    return emptyState()
  }
}

export function saveGuestState(state: GuestAppState) {
  if (!isBrowser()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function updateGuestState(updater: (current: GuestAppState) => GuestAppState) {
  const nextState = updater(loadGuestState())
  saveGuestState(nextState)
  return nextState
}

export function createGuestAssessment(heightCm: number, weightKg: number) {
  const heightM = heightCm / 100
  const bmi = weightKg / (heightM * heightM)
  let bmiCategory = "Normal"
  if (bmi < 18.5) bmiCategory = "Underweight"
  else if (bmi < 25) bmiCategory = "Normal"
  else if (bmi < 30) bmiCategory = "Overweight"
  else bmiCategory = "Obese"

  return {
    bmi: Math.round(bmi * 10) / 10,
    bmi_category: bmiCategory,
  }
}

export function generateGuestWorkoutPlan(goal?: string | null) {
  const normalizedGoal = (goal || "general fitness").toLowerCase()
  const emphasis =
    normalizedGoal.includes("weight")
      ? "fat loss"
      : normalizedGoal.includes("muscle")
        ? "strength"
        : normalizedGoal.includes("endurance")
          ? "endurance"
          : "general fitness"

  return {
    id: generateId(),
    name: `${emphasis} starter plan`,
    description: "A beginner-friendly weekly routine generated from your assessment.",
    difficulty: "beginner",
    duration_weeks: 4,
    goal: goal || "General Health",
    is_active: true,
    exercises: [
      {
        id: generateId(),
        name: "Brisk Walking",
        muscle_group: "Cardio",
        sets: 1,
        reps: null,
        duration_minutes: 20,
        rest_seconds: null,
        youtube_video_id: "enYITYwvPAQ",
        day_of_week: "Monday",
        order_index: 1,
      },
      {
        id: generateId(),
        name: "Bodyweight Squats",
        muscle_group: "Legs",
        sets: 3,
        reps: 12,
        duration_minutes: null,
        rest_seconds: 45,
        youtube_video_id: "gC_L9qAHVJ8",
        day_of_week: "Wednesday",
        order_index: 2,
      },
      {
        id: generateId(),
        name: "Stretch + Yoga Flow",
        muscle_group: "Recovery",
        sets: 1,
        reps: null,
        duration_minutes: 15,
        rest_seconds: null,
        youtube_video_id: "TJXFF0LknNs",
        day_of_week: "Friday",
        order_index: 3,
      },
    ],
  }
}

export function generateGuestNutritionPlan(dietaryPreference?: string | null) {
  const dietaryType =
    dietaryPreference?.toLowerCase().includes("vegan")
      ? "vegan"
      : dietaryPreference?.toLowerCase().includes("vegetarian")
        ? "vegetarian"
        : "no_preference"

  return {
    id: generateId(),
    name: "starter nutrition plan",
    description: "A simple, balanced meal plan generated from your preferences.",
    daily_calories: 2000,
    protein_grams: 120,
    carbs_grams: 220,
    fat_grams: 60,
    dietary_type: dietaryType,
    is_active: true,
    meals: [
      {
        id: generateId(),
        name: "Protein Breakfast",
        meal_type: "breakfast",
        calories: 450,
        protein_grams: 25,
        carbs_grams: 45,
        fat_grams: 15,
        ingredients: [
          { name: "oats", quantity: "1 cup" },
          { name: "milk/soy milk", quantity: "1 cup" },
          { name: "banana", quantity: "1" },
        ],
        day_of_week: "Monday",
      },
      {
        id: generateId(),
        name: "Balanced Lunch",
        meal_type: "lunch",
        calories: 650,
        protein_grams: 35,
        carbs_grams: 70,
        fat_grams: 20,
        ingredients: [
          { name: "rice/roti", quantity: "2 servings" },
          { name: "dal/paneer", quantity: "1 serving" },
          { name: "salad", quantity: "1 bowl" },
        ],
        day_of_week: "Monday",
      },
      {
        id: generateId(),
        name: "Recovery Dinner",
        meal_type: "dinner",
        calories: 600,
        protein_grams: 40,
        carbs_grams: 55,
        fat_grams: 20,
        ingredients: [
          { name: "grilled protein", quantity: "1 serving" },
          { name: "vegetables", quantity: "2 servings" },
          { name: "curd", quantity: "1 bowl" },
        ],
        day_of_week: "Monday",
      },
    ],
  }
}
