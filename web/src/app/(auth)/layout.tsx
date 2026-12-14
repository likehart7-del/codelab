import Link from "next/link";
import Logo from "@/components/layout/Logo";
import "@/styles/pages/auth.css";

/** 로그인 · 회원가입: 로고와 '홈으로'만 있는 간단한 상단 바 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-body">
      <header className="auth-top">
        <Logo light />
        <Link href="/" className="auth-top__home">
          ← 홈으로
        </Link>
      </header>
      <main className="auth">{children}</main>
    </div>
  );
}
