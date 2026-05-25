// Types shared by the Expo app and the Bun backend.
// Define a data shape once here, import it on both sides.

export type GoalType = "cut" | "bulk" | "maintain";

export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  streak: number;
}

export interface Goal {
  id: string;
  userId: string;
  type: GoalType;
  level: number;
  xp: number;
  startDate: string;
  targetEndDate?: string;
  completed: boolean;
}

export interface Workout {
  id: string;
  userId: string;
  name: string;
  date: string;
  exercises: Exercise[];
  xpEarned: number;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

// Shape of the response after logging a workout.
export interface WorkoutResult {
  xp: number;
  level: number;
  levelledUp: boolean;
  coachMessage: string;
}
