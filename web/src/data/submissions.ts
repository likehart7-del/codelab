/* =========================================================
   더미 제출 데이터 (2단계 전용)
   7단계에서 제출 API + 실시간 갱신(SSE)으로 교체합니다.
   ========================================================= */
import type { Submission } from "@/lib/types";

export const submissions: Submission[] = [
  { id: 182457, user: "코딩새싹", problemId: 1078, problemTitle: "짝수만 더하기", result: "judging", resultSub: "40%", language: "python", codeBytes: 186, submittedAgo: "방금 전" },
  { id: 182456, user: "pyLover", problemId: 1249, problemTitle: "다이아몬드 별 찍기", result: "wait", language: "java", codeBytes: 1024, submittedAgo: "방금 전" },
  { id: 182455, user: "me_coder", problemId: 1078, problemTitle: "짝수만 더하기", result: "ac", memoryKb: 9140, timeMs: 32, language: "python", codeBytes: 142, submittedAgo: "12초 전", isMine: true },
  { id: 182454, user: "별헤는밤", problemId: 1032, problemTitle: "놀이기구 키 제한", result: "wa", resultSub: "7/10", memoryKb: 2804, timeMs: 4, language: "c", codeBytes: 318, submittedAgo: "25초 전" },
  { id: 182453, user: "hello_c", problemId: 1120, problemTitle: "소수 개수 세기", result: "tle", language: "c", codeBytes: 402, submittedAgo: "41초 전" },
  { id: 182452, user: "중1민준", problemId: 1003, problemTitle: "두 정수의 합과 차", result: "ce", language: "java", codeBytes: 388, submittedAgo: "1분 전" },
  { id: 182451, user: "알고리즘요정", problemId: 1246, problemTitle: "숫자 맞히기 (이진 탐색)", result: "ac", memoryKb: 41288, timeMs: 68, language: "javascript", codeBytes: 624, submittedAgo: "1분 전" },
  { id: 182450, user: "for_ever", problemId: 1034, problemTitle: "윤년 판별하기", result: "pe", memoryKb: 1120, timeMs: 0, language: "c", codeBytes: 265, submittedAgo: "2분 전" },
  { id: 182449, user: "codingcat", problemId: 1248, problemTitle: "학생 점수 평균 구하기", result: "re", language: "python", codeBytes: 203, submittedAgo: "2분 전" },
  { id: 182448, user: "파이썬초보", problemId: 1250, problemTitle: "거스름돈 계산하기", result: "mle", language: "java", codeBytes: 856, submittedAgo: "3분 전" },
  { id: 182447, user: "me_coder", problemId: 1078, problemTitle: "짝수만 더하기", result: "wa", resultSub: "3/10", memoryKb: 9128, timeMs: 30, language: "python", codeBytes: 138, submittedAgo: "4분 전", isMine: true },
  { id: 182446, user: "별찍기장인", problemId: 1249, problemTitle: "다이아몬드 별 찍기", result: "ac", memoryKb: 1116, timeMs: 0, language: "c", codeBytes: 512, submittedAgo: "5분 전" },
  { id: 182445, user: "sunny", problemId: 1001, problemTitle: "Hello, World! 출력하기", result: "ac", memoryKb: 39872, timeMs: 52, language: "javascript", codeBytes: 29, submittedAgo: "6분 전" },
];

/** 오늘의 결과 분포 (%) */
export const todayDistribution = [
  { key: "ac", label: "정답", percent: 58 },
  { key: "wa", label: "오답", percent: 22 },
  { key: "tle", label: "시간 초과", percent: 7 },
  { key: "ce", label: "컴파일 에러", percent: 6 },
  { key: "re", label: "런타임 에러", percent: 5 },
  { key: "etc", label: "기타", percent: 2 },
] as const;

export const todaySummary = {
  submitCount: 3482,
  acceptRate: 58.4,
  waiting: 2,
};
