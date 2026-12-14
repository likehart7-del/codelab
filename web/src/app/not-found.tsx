import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container" style={{ textAlign: "center", padding: "80px 0" }}>
          <p style={{ fontSize: 56 }}>🔍</p>
          <h1 className="section__title">페이지를 찾을 수 없어요</h1>
          <p className="section__desc">주소가 바뀌었거나 아직 준비 중인 문제일 수 있어요.</p>
          <p style={{ marginTop: 24 }}>
            <ButtonLink href="/problems">문제 목록으로</ButtonLink>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
