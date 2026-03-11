// ============================================================
// CodeYatra – db/schema.ts  (Drizzle ORM + PostgreSQL)
// ============================================================

import {
  pgTable,
  text,
  integer,
  timestamp,
  jsonb,
  uuid,
  boolean,
} from "drizzle-orm/pg-core";

// ── Players ──────────────────────────────────────────────────
export const players = pgTable("players", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique(),
  totalXP: integer("total_xp").notNull().default(0),
  currentMissionId: text("current_mission_id").notNull().default("mission-01"),
  badges: jsonb("badges").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ── Mission Attempts ──────────────────────────────────────────
export const missionAttempts = pgTable("mission_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  playerId: uuid("player_id")
    .notNull()
    .references(() => players.id, { onDelete: "cascade" }),
  missionId: text("mission_id").notNull(),
  /** Final submitted code snapshot */
  codeSnapshot: text("code_snapshot").notNull(),
  passed: boolean("passed").notNull().default(false),
  xpEarned: integer("xp_earned").notNull().default(0),
  /** JSON blob of ValidationResult */
  validationResult: jsonb("validation_result"),
  attemptNumber: integer("attempt_number").notNull().default(1),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Leaderboard view helper ───────────────────────────────────
export const leaderboardEntries = pgTable("leaderboard_entries", {
  id: uuid("id").defaultRandom().primaryKey(),
  playerId: uuid("player_id")
    .notNull()
    .references(() => players.id, { onDelete: "cascade" }),
  playerName: text("player_name").notNull(),
  totalXP: integer("total_xp").notNull().default(0),
  completedMissions: integer("completed_missions").notNull().default(0),
  rank: integer("rank"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ── Types ─────────────────────────────────────────────────────
export type Player = typeof players.$inferSelect;
export type NewPlayer = typeof players.$inferInsert;
export type MissionAttempt = typeof missionAttempts.$inferSelect;
export type NewMissionAttempt = typeof missionAttempts.$inferInsert;
