/* =========================================================
   공통 타입 정의
   3단계에서 API·DB가 생기면 이 타입이 응답 형태의 기준이 됩니다.
   ========================================================= */

/** 난이도 1 씨앗 · 2 새싹 · 3 줄기 · 4 나무 · 5 숲 */
export type Level = 1 | 2 | 3 | 4 | 5;

/** 채점 지원 언어 */
export type Language = "python" | "java" | "javascript" | "c";

/** 채점 결과 코드 */
export type ResultCode =
  | "ac"      // 정답
  | "wa"      // 오답
  | "pe"      // 출력 형식 오류
  | "tle"     // 시간 초과
  | "mle"     // 메모리 초과
  | "re"      // 런타임 에러
  | "ce"      // 컴파일 에러
  | "wait"    // 채점 대기
  | "judging"; // 채점 중

/** 내 풀이 상태 */
export type SolveStatus = "solved" | "tried" | "none";

export interface Sample {
  input: string;
  output: string;
}

export interface Hint {
  title: string;
  body: string;
}

export interface Problem {
  id: number;
  title: string;
  level: Level;
  tags: string[];
  solvedCount: number;
  submitCount: number;
  /** 정답률 (%) */
  acceptRate: number;
  status: SolveStatus;
  isNew?: boolean;
  timeLimitSec: number;
  memoryLimitMb: number;

  /* ----- 상세 (문제 풀이 화면) ----- */
  /** 문단 배열. `코드`와 **굵게** 표기를 지원 */
  description?: string[];
  inputDesc?: string;
  outputDesc?: string;
  samples?: Sample[];
  sampleNote?: string;
  hints?: Hint[];
  /** 언어별 시작 코드 (없으면 기본 템플릿 사용) */
  templates?: Partial<Record<Language, string>>;
}

export interface Submission {
  id: number;
  user: string;
  problemId: number;
  problemTitle: string;
  result: ResultCode;
  /** 통과한 테스트케이스 (예: "7/10") */
  resultSub?: string;
  memoryKb?: number;
  timeMs?: number;
  language: Language;
  codeBytes: number;
  submittedAgo: string;
  isMine?: boolean;
}
