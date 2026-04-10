# AroMi - AI Health Coach 🚀

AroMi is an AI-powered fitness and wellness assistant built with Next.js, Supabase, and Tailwind CSS. It features personalized workout plans, nutrition tracking, health assessments, and an interactive AI coach.

## ✨ Features

- **AI Health Coach**: Personalized advice on workouts, nutrition, and wellness.
- **Health Assessment**: BMI calculation and health profile management.
- **Dashboard**: Track progress, see achievements, and manage daily routines.
- **Workouts & Nutrition**: Custom plans tailored to your goals.
- **Guest Mode**: Try the app without an account using local storage.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Database/Auth**: [Supabase](https://supabase.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Deployment (Vercel)

This project is configured and optimized for Vercel.

### 1. Environment Variables

You must set the following environment variables in your Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key.

### 2. Deployment Steps

1. Connect your GitHub repository to Vercel.
2. Ensure the build command is `next build`.
3. Add the environment variables mentioned above.
4. Deploy!

## 🔧 Local Development

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```
3. Copy `.env.example` to `.env.local` and fill in your Supabase credentials.
4. Run the development server:
   ```bash
   npm run dev
   ```

## 📄 License

MIT
