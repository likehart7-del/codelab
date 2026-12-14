import { RESULTS } from "@/lib/constants";
import type { ResultCode } from "@/lib/types";

interface ResultBadgeProps {
  code: ResultCode;
  /** 부가 정보 (예: "7/10", "40%") */
  sub?: string;
  /** 표시 문구를 바꿀 때 (예: 예제 실행의 "통과") */
  label?: string;
}

/** 채점 결과 배지 */
export default function ResultBadge({ code, sub, label }: ResultBadgeProps) {
  return (
    <span className={`result result--${code}`}>
      {label ?? RESULTS[code].label}
      {sub && <span className="result__sub">{sub}</span>}
    </span>
  );
}
