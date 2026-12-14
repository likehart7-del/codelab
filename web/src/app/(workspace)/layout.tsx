import Header from "@/components/layout/Header";

/** 작업 화면: 헤더만 두고 푸터 없이 화면을 꽉 채움 (문제 풀이) */
export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
