/* =========================================================
   메인페이지 더미 데이터 (2단계 전용)
   ========================================================= */
import type { Level } from "@/lib/types";

export const siteStats = [
  { value: "1,250+", label: "등록된 문제" },
  { value: "38,400", label: "함께하는 학습자" },
  { value: "2.1M", label: "누적 채점 수" },
  { value: "< 3초", label: "평균 채점 시간" },
];

/** 내 단계별 진행 (해결한 문제 수) */
export const myProgress: Record<Level, number> = {
  1: 80,
  2: 45,
  3: 9,
  4: 0,
  5: 0,
};

export const todayProblemId = 1078;

export const weeklyRanking = [
  { name: "알고리즘요정", solved: 58 },
  { name: "for_ever", solved: 51 },
  { name: "파이썬초보", solved: 47 },
  { name: "codingcat", solved: 39 },
  { name: "별찍기장인", solved: 35 },
];

export const notices = [
  { title: "Java·JavaScript 채점을 지원합니다", date: "12.14", isNew: true },
  { title: "겨울방학 30일 챌린지 안내", date: "12.10" },
  { title: "문제집 기능이 업데이트되었어요", date: "12.03" },
  { title: "선생님을 위한 클래스 기능 오픈", date: "11.27" },
  { title: "서버 점검 안내 (11/20 02:00~04:00)", date: "11.18" },
];

export const studySteps = [
  { icon: "📖", title: "문제 읽기", desc: "문제 설명과 입력·출력 형식, 예제를 꼼꼼히 읽어요." },
  { icon: "⌨️", title: "코드 작성", desc: "웹 에디터에서 바로 코드를 쓰고 예제로 실행해 봐요." },
  { icon: "⚡", title: "즉시 채점", desc: "제출하면 몇 초 만에 결과와 친절한 해설을 받아요." },
];
