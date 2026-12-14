import type { Metadata, Viewport } from "next";

// 공통 스타일 (base → layout → components). 페이지 전용 CSS는 각 page.tsx에서 불러옵니다.
import "@/styles/common.css";

/*
 * 글꼴: Google Fonts를 브라우저가 직접 불러옵니다.
 * next/font/google 은 빌드할 때 글꼴 파일을 내려받는데,
 * 보안 프록시가 있는 네트워크에서는 인증서 오류로 빌드가 실패해서 이 방식을 씁니다.
 * (배포 환경에서 빌드가 가능해지면 next/font 로 바꿔도 됩니다)
 */
const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&family=JetBrains+Mono:wght@400;600&display=swap";

export const metadata: Metadata = {
  title: {
    default: "CodeLab - 한 문제씩 키우는 컴퓨팅 사고력",
    template: "%s - CodeLab",
  },
  description: "프로그래밍 입문자를 위한 온라인 저지. 문제를 읽고 코드를 제출하면 즉시 채점합니다.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}
