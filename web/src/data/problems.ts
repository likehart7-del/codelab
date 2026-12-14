/* =========================================================
   더미 문제 데이터 (2단계 전용)
   3단계에서 API(GET /problems, GET /problems/:id)로 교체합니다.
   ========================================================= */
import type { Problem } from "@/lib/types";

export const problems: Problem[] = [
  { id: 1001, title: "Hello, World! 출력하기", level: 1, tags: ["입출력"], solvedCount: 12480, submitCount: 13680, acceptRate: 91.2, status: "solved", timeLimitSec: 1, memoryLimitMb: 128,
    description: ["`Hello, World!`를 그대로 출력하는 프로그램을 작성해 보세요."],
    inputDesc: "입력은 없습니다.",
    outputDesc: "`Hello, World!`를 한 줄에 출력합니다.",
    samples: [{ input: "", output: "Hello, World!" }],
    templates: {
      python: 'print("Hello, World!")\n',
    },
  },
  { id: 1002, title: "이름 입력받아 인사하기", level: 1, tags: ["입출력", "변수"], solvedCount: 10932, submitCount: 12938, acceptRate: 84.5, status: "solved", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1003, title: "두 정수의 합과 차", level: 1, tags: ["변수", "연산자"], solvedCount: 9871, submitCount: 12607, acceptRate: 78.3, status: "solved", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1004, title: "섭씨를 화씨로 바꾸기", level: 1, tags: ["연산자", "실수"], solvedCount: 7204, submitCount: 12231, acceptRate: 58.9, status: "tried", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1005, title: "시, 분, 초로 나누기", level: 1, tags: ["연산자"], solvedCount: 6518, submitCount: 10330, acceptRate: 63.1, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1031, title: "짝수일까 홀수일까", level: 2, tags: ["조건문"], solvedCount: 8140, submitCount: 11243, acceptRate: 72.4, status: "solved", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1032, title: "놀이기구 키 제한", level: 2, tags: ["조건문"], solvedCount: 6003, submitCount: 9137, acceptRate: 65.7, status: "tried", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1033, title: "점수로 학점 매기기", level: 2, tags: ["조건문", "다중 분기"], solvedCount: 4876, submitCount: 9030, acceptRate: 54.0, status: "none", isNew: true, timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1034, title: "윤년 판별하기", level: 2, tags: ["조건문", "논리 연산"], solvedCount: 3912, submitCount: 9472, acceptRate: 41.3, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1035, title: "세 수 중 가장 큰 수", level: 2, tags: ["조건문"], solvedCount: 4301, submitCount: 7519, acceptRate: 57.2, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1036, title: "계산기 만들기 (+, -, *, /)", level: 2, tags: ["조건문", "연산자"], solvedCount: 3488, submitCount: 9203, acceptRate: 37.9, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1037, title: "거스름돈 동전 개수", level: 2, tags: ["연산자", "조건문"], solvedCount: 2105, submitCount: 4331, acceptRate: 48.6, status: "none", isNew: true, timeLimitSec: 1, memoryLimitMb: 128 },
  {
    id: 1078, title: "짝수만 더하기", level: 2, tags: ["반복문", "조건문"], solvedCount: 2581, submitCount: 4210, acceptRate: 61.3, status: "solved", timeLimitSec: 1, memoryLimitMb: 128,
    description: [
      "정수 `n`이 입력되었을 때, 1부터 `n`까지의 정수 중 **짝수만** 모두 더한 값을 출력해 보세요.",
      "예를 들어 `n`이 5라면 짝수는 2와 4이므로, 2 + 4 = 6을 출력합니다.",
    ],
    inputDesc: "첫째 줄에 정수 `n`이 주어집니다. (1 ≤ n ≤ 10,000)",
    outputDesc: "1부터 `n`까지 짝수의 합을 한 줄에 출력합니다.",
    samples: [
      { input: "5", output: "6" },
      { input: "10", output: "30" },
    ],
    sampleNote: "2 + 4 + 6 + 8 + 10 = 30",
    hints: [
      { title: "어떤 개념이 필요할까요?", body: "1부터 n까지 하나씩 살펴봐야 하니 **반복문**이 필요해요. 짝수인지 확인하려면 **조건문**도 써야 해요." },
      { title: "짝수는 어떻게 알 수 있을까요?", body: "2로 나눈 나머지가 0이면 짝수예요. 대부분의 언어에서 나머지는 `%` 연산자로 구해요." },
      { title: "풀이 흐름 (의사코드)", body: "합계 = 0\ni를 1부터 n까지 반복:\n    만약 i를 2로 나눈 나머지가 0이면:\n        합계에 i를 더한다\n합계를 출력한다" },
    ],
    templates: {
      python: [
        "n = int(input())",
        "total = 0",
        "",
        "# 1부터 n까지 반복하며 짝수만 더해 보세요",
        "",
        "print(total)",
        "",
      ].join("\n"),
    },
  },
  { id: 1246, title: "숫자 맞히기 (이진 탐색)", level: 5, tags: ["탐색"], solvedCount: 812, submitCount: 3007, acceptRate: 27.0, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1247, title: "자기소개 출력하기", level: 1, tags: ["입출력"], solvedCount: 1530, submitCount: 1738, acceptRate: 88.0, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1248, title: "학생 점수 평균 구하기", level: 4, tags: ["배열"], solvedCount: 704, submitCount: 1280, acceptRate: 55.0, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1249, title: "다이아몬드 별 찍기", level: 3, tags: ["중첩 반복"], solvedCount: 655, submitCount: 1597, acceptRate: 41.0, status: "none", timeLimitSec: 1, memoryLimitMb: 128 },
  { id: 1250, title: "거스름돈 계산하기", level: 2, tags: ["연산자"], solvedCount: 498, submitCount: 803, acceptRate: 62.0, status: "none", isNew: true, timeLimitSec: 1, memoryLimitMb: 128 },
];

export function getProblem(id: number): Problem | undefined {
  return problems.find((p) => p.id === id);
}

/** 이전·다음 문제 (번호 순) */
export function getNeighbors(id: number) {
  const sorted = [...problems].sort((a, b) => a.id - b.id);
  const i = sorted.findIndex((p) => p.id === id);
  return { prev: sorted[i - 1], next: sorted[i + 1] };
}

/** 문제 목록 화면용 (번호 순, 최근 등록 문제 제외 없이 전체) */
export function getProblemList(): Problem[] {
  return [...problems].sort((a, b) => a.id - b.id);
}

/** 새로 올라온 문제 (번호가 큰 순) */
export function getRecentProblems(count = 5): Problem[] {
  return [...problems].sort((a, b) => b.id - a.id).slice(0, count);
}
