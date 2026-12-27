import type { WorkOrder } from "../types";

/* REVISI 14: STATUS_STEPS & stepIndexFor (stepper 6-langkah) dihapus —
   STATUS TIMELINE kini 4 baris sederhana di StatusTimeline.tsx. */

export function generateWoNumber(existing: WorkOrder[]): string {
    const year = new Date().getFullYear();
    const count = existing.filter((w) => w.woNumber.includes(`-${year}-`)).length + 1;
    return `WO-${year}-${String(count).padStart(5, "0")}`;
}