import { LANGUAGE_MAP } from "@/lib/constants";
import type { Language } from "@/lib/types";

/** 언어 배지 (채점 현황 등) */
export default function LangBadge({ language }: { language: Language }) {
  const info = LANGUAGE_MAP[language];
  return <span className={`lang lang--${info.badge}`}>{info.label}</span>;
}
