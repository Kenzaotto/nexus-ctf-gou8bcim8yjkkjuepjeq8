export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface ScoreUpdate {
  ts: number; // epoch millis
  points: number;
}
export interface LeaderboardData {
  [userName: string]: ScoreUpdate[];
}
export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  points: number;
  flag: string; // This should only be sent to admins, not regular users
}
export interface User {
  id: string;
  name: string;
  pin: string; // Note: This should be a hash on the backend
  points: number;
  scoreHistory: ScoreUpdate[];
  solvedChallenges: string[]; // Array of challenge IDs
  role?: 'user' | 'admin';
}
export interface Chat {
  id:string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number; // epoch millis
}