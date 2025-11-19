/**
 * Minimal real-world demo: One Durable Object instance per entity (User, ChatBoard), with Indexes for listing.
 */
import { IndexedEntity } from "./core-utils";
import type { User, ScoreUpdate, Challenge } from "@shared/types";
import { MOCK_CHALLENGES } from "@shared/mock-data";
// CHALLENGE ENTITY: one DO instance per challenge
export class ChallengeEntity extends IndexedEntity<Challenge> {
  static readonly entityName = "challenge";
  static readonly indexName = "challenges";
  static readonly initialState: Challenge = { id: "", title: "", description: "", category: "", points: 0, flag: "" };
  static seedData = MOCK_CHALLENGES;
}
// USER ENTITY: one DO instance per user
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "", pin: "", points: 0, scoreHistory: [], solvedChallenges: [], role: 'user' };
  static keyOf(state: { name: string }): string {
    // Use username as the key for uniqueness
    return state.name.toLowerCase();
  }
  async addScore(points: number): Promise<User> {
    return this.mutate(s => {
      const newPoints = s.points + points;
      const newScoreUpdate: ScoreUpdate = { ts: Date.now(), points: newPoints };
      return {
        ...s,
        points: newPoints,
        scoreHistory: [...(s.scoreHistory || []), newScoreUpdate],
      };
    });
  }
  async solveChallenge(challengeId: string, points: number): Promise<User> {
    return this.mutate(s => {
      if (s.solvedChallenges?.includes(challengeId)) {
        return s; // Already solved, no change
      }
      const newPoints = s.points + points;
      const newScoreUpdate: ScoreUpdate = { ts: Date.now(), points: newPoints };
      return {
        ...s,
        points: newPoints,
        scoreHistory: [...(s.scoreHistory || []), newScoreUpdate],
        solvedChallenges: [...(s.solvedChallenges || []), challengeId],
      };
    });
  }
}