import { getDayOfYear } from "@/lib/utils";
import { verses } from "@/content/verses";
import type { Verse } from "@/types";

export function getVerseOfDay(date = new Date()): Verse {
  const dayIndex = getDayOfYear(date) % verses.length;
  return verses[dayIndex];
}
