// ============================================================
// CodeYatra – ValidationEngine.ts
// Pure utility: runs all ValidationRules against user code.
// No React, no side-effects – safe to call in any context.
// ============================================================

import type { Mission, ValidationResult, ValidationRule } from "@/types/mission";

/**
 * Normalise code for comparison:
 *  – collapse whitespace  – lowercase  – strip HTML comments
 */
function normalise(code: string): string {
  return code
    .replace(/<!--[\s\S]*?-->/g, "")   // strip HTML comments
    .replace(/\/\*[\s\S]*?\*\//g, "")  // strip CSS/JS block comments
    .replace(/\/\/.*/g, "")            // strip JS line comments
    .replace(/\s+/g, " ")              // collapse whitespace
    .toLowerCase()
    .trim();
}

/**
 * Run a single rule against normalised code.
 */
function runRule(rule: ValidationRule, normalisedCode: string): boolean {
  try {
    const flags = rule.flags ?? "i";
    const regex = new RegExp(rule.pattern, flags);
    return regex.test(normalisedCode);
  } catch (err) {
    console.error(`[ValidationEngine] Bad regex in rule "${rule.id}":`, err);
    return false;
  }
}

/**
 * Main entry-point.
 * Returns a full ValidationResult for the given code + mission.
 */
export function validateCode(
  userCode: string,
  mission: Mission,
  attemptCount: number = 0
): ValidationResult {
  const normalised = normalise(userCode);

  const passedRules: string[] = [];
  const failedRules: string[] = [];
  const hints: string[] = [];
  let earnedPoints = 0;
  let totalPoints = 0;

  for (const rule of mission.validationRules) {
    const rulePoints = rule.points ?? 10;
    totalPoints += rulePoints;

    const passed = runRule(rule, normalised);

    if (passed) {
      passedRules.push(rule.id);
      earnedPoints += rulePoints;
    } else {
      failedRules.push(rule.id);
      // Surface hint after 2 failed attempts
      if (attemptCount >= 2 && rule.hint) {
        hints.push(rule.hint);
      }
    }
  }

  return {
    passed: failedRules.length === 0,
    passedRules,
    failedRules,
    totalPoints,
    earnedPoints,
    hints,
  };
}

/**
 * Quick boolean check – use where full result isn't needed.
 */
export function isCodeValid(userCode: string, mission: Mission): boolean {
  return validateCode(userCode, mission).passed;
}

/**
 * Returns percentage completion (0-100) for progress bars.
 */
export function completionPercent(
  userCode: string,
  mission: Mission
): number {
  const { passedRules, failedRules } = validateCode(userCode, mission);
  const total = passedRules.length + failedRules.length;
  if (total === 0) return 0;
  return Math.round((passedRules.length / total) * 100);
}
