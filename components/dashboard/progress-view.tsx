"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { loadGuestState, saveGuestState } from "@/lib/guest-store"
import { generateId } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Plus, Loader2, TrendingUp } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface ProgressRecord {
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

interface ProgressViewProps {
  userId: string
  isGuest?: boolean
  records: ProgressRecord[]
}

const DUMMY_RECORDS: ProgressRecord[] = [
  {
    id: "dummy-1",
    weight_kg: 72.5,
    body_fat_percentage: 18.2,
    calories_consumed: 2100,
    calories_burned: 450,
    steps: 8200,
    water_liters: 2.5,
    sleep_hours: 7.5,
    mood: "good",
    notes: "Stable start",
    recorded_date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "dummy-2",
    weight_kg: 72.2,
    body_fat_percentage: 18.1,
    calories_consumed: 1950,
    calories_burned: 520,
    steps: 10500,
    water_liters: 3.0,
    sleep_hours: 8.0,
    mood: "great",
    notes: "Active day",
    recorded_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "dummy-3",
    weight_kg: 72.0,
    body_fat_percentage: 18.0,
    calories_consumed: 2200,
    calories_burned: 400,
    steps: 7100,
    water_liters: 2.5,
    sleep_hours: 6.5,
    mood: "tired",
    notes: "Rest day",
    recorded_date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "dummy-4",
    weight_kg: 71.8,
    body_fat_percentage: 17.9,
    calories_consumed: 2050,
    calories_burned: 600,
    steps: 12000,
    water_liters: 3.5,
    sleep_hours: 7.5,
    mood: "great",
    notes: "Hitting goals",
    recorded_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "dummy-5",
    weight_kg: 71.7,
    body_fat_percentage: 17.8,
    calories_consumed: 2100,
    calories_burned: 480,
    steps: 9500,
    water_liters: 2.8,
    sleep_hours: 7.0,
    mood: "good",
    notes: "Consistent",
    recorded_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "dummy-6",
    weight_kg: 71.5,
    body_fat_percentage: 17.7,
    calories_consumed: 2000,
    calories_burned: 550,
    steps: 11000,
    water_liters: 3.2,
    sleep_hours: 8.0,
    mood: "great",
    notes: "Feel light",
    recorded_date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

export function ProgressView({ userId, isGuest = false, records }: ProgressViewProps) {
  const router = useRouter()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [guestRecords, setGuestRecords] = useState<ProgressRecord[]>([])

  const [weight, setWeight] = useState("")
  const [bodyFat, setBodyFat] = useState("")
  const [caloriesConsumed, setCaloriesConsumed] = useState("")
  const [caloriesBurned, setCaloriesBurned] = useState("")
  const [steps, setSteps] = useState("")
  const [water, setWater] = useState("")
  const [sleep, setSleep] = useState("")
  const [mood, setMood] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    if (isGuest) {
      setGuestRecords(loadGuestState().progressRecords as ProgressRecord[])
    }
  }, [isGuest])

  const rawRecords = isGuest ? guestRecords : records
  const displayedRecords = rawRecords.length > 0 ? rawRecords : DUMMY_RECORDS

  const persistGuestRecords = (nextRecords: ProgressRecord[]) => {
    setGuestRecords(nextRecords)
    saveGuestState({
      ...loadGuestState(),
      progressRecords: nextRecords,
    })
  }

  const handleLog = async () => {
    setLoading(true)

    if (isGuest) {
      const nextRecord: ProgressRecord = {
        id: generateId(),
        weight_kg: weight ? parseFloat(weight) : null,
        body_fat_percentage: bodyFat ? parseFloat(bodyFat) : null,
        calories_consumed: caloriesConsumed ? parseInt(caloriesConsumed) : null,
        calories_burned: caloriesBurned ? parseInt(caloriesBurned) : null,
        steps: steps ? parseInt(steps) : null,
        water_liters: water ? parseFloat(water) : null,
        sleep_hours: sleep ? parseFloat(sleep) : null,
        mood: mood || null,
        notes: notes || null,
        recorded_date: new Date().toISOString(),
      }

      persistGuestRecords([nextRecord, ...guestRecords])

      setWeight("")
      setBodyFat("")
      setCaloriesConsumed("")
      setCaloriesBurned("")
      setSteps("")
      setWater("")
      setSleep("")
      setMood("")
      setNotes("")
      setDialogOpen(false)
      setLoading(false)
      return
    }

    const supabase = createClient()

    await supabase.from("progress_records").insert({
      user_id: userId,
      weight_kg: weight ? parseFloat(weight) : null,
      body_fat_percentage: bodyFat ? parseFloat(bodyFat) : null,
      calories_consumed: caloriesConsumed ? parseInt(caloriesConsumed) : null,
      calories_burned: caloriesBurned ? parseInt(caloriesBurned) : null,
      steps: steps ? parseInt(steps) : null,
      water_liters: water ? parseFloat(water) : null,
      sleep_hours: sleep ? parseFloat(sleep) : null,
      mood: mood || null,
      notes: notes || null,
    })

    setWeight("")
    setBodyFat("")
    setCaloriesConsumed("")
    setCaloriesBurned("")
    setSteps("")
    setWater("")
    setSleep("")
    setMood("")
    setNotes("")
    setDialogOpen(false)
    setLoading(false)
    router.refresh()
  }

  const chartData = displayedRecords.map((r) => ({
    date: new Date(r.recorded_date).toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
    }),
    weight: r.weight_kg ? Number(r.weight_kg) : null,
    calories: r.calories_burned,
    steps: r.steps,
    sleep: r.sleep_hours ? Number(r.sleep_hours) : null,
  }))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            Progress Tracking
          </h2>
          <p className="text-sm text-muted-foreground">
            Log daily metrics and visualize your journey
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Log Progress
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Log Today&apos;s Progress</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-2">
                  <Label>Weight (kg)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="70.5"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Body Fat %</Label>
                  <Input
                    type="number"
                    step="0.1"
                    placeholder="15"
                    value={bodyFat}
                    onChange={(e) => setBodyFat(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-2">
                  <Label>Calories Consumed</Label>
                  <Input
                    type="number"
                    placeholder="2000"
                    value={caloriesConsumed}
                    onChange={(e) => setCaloriesConsumed(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Calories Burned</Label>
                  <Input
                    type="number"
                    placeholder="500"
                    value={caloriesBurned}
                    onChange={(e) => setCaloriesBurned(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-2">
                  <Label>Steps</Label>
                  <Input
                    type="number"
                    placeholder="8000"
                    value={steps}
                    onChange={(e) => setSteps(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Water (L)</Label>
                  <Input
                    type="number"
                    step="0.5"
                    placeholder="2.5"
                    value={water}
                    onChange={(e) => setWater(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Sleep (hrs)</Label>
                  <Input
                    type="number"
                    step="0.5"
                    placeholder="7.5"
                    value={sleep}
                    onChange={(e) => setSleep(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Mood</Label>
                <Select value={mood} onValueChange={setMood}>
                  <SelectTrigger>
                    <SelectValue placeholder="How are you feeling?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="great">Great</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="okay">Okay</SelectItem>
                    <SelectItem value="tired">Tired</SelectItem>
                    <SelectItem value="stressed">Stressed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Notes</Label>
                <Input
                  placeholder="Any notes about today..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <Button onClick={handleLog} disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Save Progress
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {displayedRecords.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <TrendingUp className="h-7 w-7 text-primary" />
            </div>
            <p className="font-medium text-foreground">No progress logged yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Start logging daily to see your trends
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Weight Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Weight Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))", r: 4 }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Steps Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Steps Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="steps"
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-3))", r: 4 }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Calories Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Calories Burned Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="calories"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--accent))", r: 4 }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sleep Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Sleep Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="sleep"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-4))", r: 4 }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent entries table */}
      {records.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Recent Entries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-2 pr-4 font-medium text-muted-foreground">Date</th>
                    <th className="pb-2 pr-4 font-medium text-muted-foreground">Weight</th>
                    <th className="pb-2 pr-4 font-medium text-muted-foreground">Steps</th>
                    <th className="pb-2 pr-4 font-medium text-muted-foreground">Calories</th>
                    <th className="pb-2 pr-4 font-medium text-muted-foreground">Sleep</th>
                    <th className="pb-2 font-medium text-muted-foreground">Mood</th>
                  </tr>
                </thead>
                <tbody>
                  {[...displayedRecords].reverse().slice(0, 10).map((r) => (
                    <tr key={r.id} className="border-b border-border/50">
                      <td className="py-2.5 pr-4 text-foreground">
                        {new Date(r.recorded_date).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="py-2.5 pr-4 text-foreground">
                        {r.weight_kg ? `${Number(r.weight_kg).toFixed(1)} kg` : "--"}
                      </td>
                      <td className="py-2.5 pr-4 text-foreground">
                        {r.steps?.toLocaleString() || "--"}
                      </td>
                      <td className="py-2.5 pr-4 text-foreground">
                        {r.calories_burned || "--"}
                      </td>
                      <td className="py-2.5 pr-4 text-foreground">
                        {r.sleep_hours ? `${Number(r.sleep_hours).toFixed(1)}h` : "--"}
                      </td>
                      <td className="py-2.5 capitalize text-foreground">
                        {r.mood || "--"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
