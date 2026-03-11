// ============================================================
// CodeYatra – useEditor.ts
// Manages Monaco state, debounced iframe content, and validation.
// ============================================================
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { validateCode, completionPercent } from "@/lib/engine/ValidationEngine";
import type { Mission, ValidationResult } from "@/types/mission";

const DEBOUNCE_MS = 400;

export function useEditor(mission: Mission) {
  const [code, setCode] = useState<string>(mission.starterCode);
  const [previewSrc, setPreviewSrc] = useState<string>(mission.starterCode);
  const [validationResult, setValidationResult] =
    useState<ValidationResult | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [progress, setProgress] = useState(0);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasWon = useRef(false);

  // Reset when mission changes
  useEffect(() => {
    setCode(mission.starterCode);
    setPreviewSrc(mission.starterCode);
    setValidationResult(null);
    setShowSuccess(false);
    setAttemptCount(0);
    setProgress(0);
    hasWon.current = false;
  }, [mission.id]);

  const handleCodeChange = useCallback(
    (value: string | undefined) => {
      const newCode = value ?? "";
      setCode(newCode);

      // Update live progress bar immediately
      const pct = completionPercent(newCode, mission);
      setProgress(pct);

      // Debounce iframe update + validation
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        setPreviewSrc(newCode);

        if (!hasWon.current) {
          const count = attemptCount + 1;
          setAttemptCount(count);
          const result = validateCode(newCode, mission, count);
          setValidationResult(result);

          if (result.passed) {
            hasWon.current = true;
            setShowSuccess(true);
          }
        }
      }, DEBOUNCE_MS);
    },
    [mission, attemptCount]
  );

  const dismissSuccess = useCallback(() => setShowSuccess(false), []);

  const resetCode = useCallback(() => {
    setCode(mission.starterCode);
    setPreviewSrc(mission.starterCode);
    setValidationResult(null);
    setProgress(0);
    hasWon.current = false;
  }, [mission]);

  return {
    code,
    previewSrc,
    validationResult,
    showSuccess,
    progress,
    attemptCount,
    handleCodeChange,
    dismissSuccess,
    resetCode,
  };
}
