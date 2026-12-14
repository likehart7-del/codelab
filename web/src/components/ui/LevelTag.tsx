import { LEVELS } from "@/lib/constants";
import type { Level } from "@/lib/types";

/** 난이도 태그: <LevelTag level={2} /> → 새싹 */
export default function LevelTag({ level }: { level: Level }) {
  return <span className={`tag tag--lv${level}`}>{LEVELS[level].name}</span>;
}
