import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

/** 일반 페이지: 헤더 + 본문 + 푸터 (메인, 문제 목록, 채점 현황) */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
