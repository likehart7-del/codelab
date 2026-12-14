/* =========================================================
   서비스 전반에서 쓰는 고정 값 (난이도, 언어, 채점 결과, 메뉴)
   ========================================================= */
import type { Language, Level, ResultCode } from "./types";

export const LEVELS: Record<
  Level,
  { name: string; icon: string; topic: string; total: number }
> = {
  1: { name: "씨앗", icon: "🌰", topic: "출력 · 변수 · 입력", total: 80 },
  2: { name: "새싹", icon: "🌱", topic: "연산자 · 조건문", total: 70 },
  3: { name: "줄기", icon: "🌿", topic: "반복문 · 중첩 반복", total: 75 },
  4: { name: "나무", icon: "🌳", topic: "배열 · 문자열 · 함수", total: 90 },
  5: { name: "숲", icon: "🏞️", topic: "정렬 · 탐색 · 재귀", total: 60 },
};

export interface LanguageInfo {
  id: Language;
  label: string;
  icon: string;
  /** 제출 파일 이름 */
  fileName: string;
  /** Monaco Editor 언어 id */
  monaco: string;
  /** 시간 제한 배수 (C 기준) */
  timeFactor: number;
  /** 실행 환경 안내 */
  runtime: string;
  /** 상태 배지용 짧은 키 */
  badge: "py" | "java" | "js" | "c";
}

/** 지원 언어 (화면 표시 순서) */
export const LANGUAGES: LanguageInfo[] = [
  { id: "python", label: "Python", icon: "🐍", fileName: "main.py", monaco: "python", timeFactor: 3, runtime: "Python 3.12", badge: "py" },
  { id: "java", label: "Java", icon: "☕", fileName: "Main.java", monaco: "java", timeFactor: 2, runtime: "OpenJDK 21, 클래스 이름은 반드시 Main", badge: "java" },
  { id: "javascript", label: "JavaScript", icon: "🟨", fileName: "main.js", monaco: "javascript", timeFactor: 2, runtime: "Node.js 20, 표준 입력은 fs로 읽기", badge: "js" },
  { id: "c", label: "C", icon: "⚙️", fileName: "Main.c", monaco: "c", timeFactor: 1, runtime: "GCC 13, C11", badge: "c" },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((l) => [l.id, l]),
) as Record<Language, LanguageInfo>;

/** 문제에 시작 코드가 없을 때 쓰는 언어별 기본 템플릿 */
export const DEFAULT_TEMPLATES: Record<Language, string> = {
  python: "# 여기에 코드를 작성하세요\n",
  java: [
    "import java.util.Scanner;",
    "",
    "public class Main {",
    "    public static void main(String[] args) {",
    "        Scanner sc = new Scanner(System.in);",
    "        // 여기에 코드를 작성하세요",
    "    }",
    "}",
    "",
  ].join("\n"),
  javascript: [
    '// 표준 입력 전체를 읽어옵니다',
    'const input = require("fs").readFileSync(0, "utf8").trim();',
    "",
    "// 여기에 코드를 작성하세요",
    "",
  ].join("\n"),
  c: [
    "#include <stdio.h>",
    "",
    "int main(void) {",
    "    // 여기에 코드를 작성하세요",
    "    return 0;",
    "}",
    "",
  ].join("\n"),
};

export const RESULTS: Record<ResultCode, { label: string; help?: string }> = {
  ac: { label: "정답", help: "모든 테스트케이스를 통과했어요." },
  wa: { label: "오답", help: "출력 값이 정답과 달라요. 숫자 옆 7/10은 통과한 테스트케이스 수예요." },
  pe: { label: "출력 형식 오류", help: "값은 맞지만 띄어쓰기나 줄바꿈이 달라요." },
  tle: { label: "시간 초과", help: "제한 시간 안에 끝나지 않았어요. 반복문이 끝나는지 확인해 보세요." },
  mle: { label: "메모리 초과", help: "허용된 메모리보다 많이 사용했어요. 배열 크기를 확인해 보세요." },
  re: { label: "런타임 에러", help: "실행 중 오류가 났어요. 0으로 나누기나 범위를 벗어난 인덱스가 흔한 원인이에요." },
  ce: { label: "컴파일 에러", help: "문법 오류로 실행하지 못했어요. Java는 클래스 이름이 Main인지 확인하세요." },
  wait: { label: "채점 대기" },
  judging: { label: "채점 중" },
};

/** 상단 메뉴. href가 "#"인 항목은 아직 화면이 없는 메뉴 */
export const NAV_ITEMS = [
  { href: "/problems", label: "문제" },
  { href: "#", label: "문제집" },
  { href: "/status", label: "채점 현황" },
  { href: "#", label: "랭킹" },
  { href: "#", label: "커뮤니티" },
  { href: "#", label: "클래스" },
] as const;

/** 개념 분류 태그 */
export const TOPICS = [
  "입출력", "변수", "연산자", "조건문", "반복문", "중첩 반복",
  "배열", "문자열", "함수", "정렬", "탐색", "재귀",
];
