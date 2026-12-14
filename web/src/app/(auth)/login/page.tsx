import type { Metadata } from "next";
import Link from "next/link";
import SocialButtons from "@/components/auth/SocialButtons";
import PreventSubmitForm from "@/components/ui/PreventSubmitForm";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "로그인",
  description: "CodeLab에 로그인하고 이어서 문제를 풀어보세요.",
};

const WEEK = ["월", "화", "수", "목", "금", "토"];

export default function LoginPage() {
  return (
    <>
      {/* ===== 왼쪽: 소개 패널 ===== */}
      <section className="auth-brand" aria-hidden="true">
        <div className="auth-brand__inner">
          <span className="auth-brand__eyebrow">👋 다시 만나서 반가워요</span>
          <h2 className="auth-brand__title">
            오늘도 한 문제,
            <br />
            어제보다 한 걸음 더
          </h2>
          <p className="auth-brand__desc">로그인하면 풀던 문제와 학습 기록이 그대로 이어져요.</p>

          <div className="streak-card">
            <div className="streak-card__head">
              🔥 7일 연속 풀이 중
              <span>이번 주</span>
            </div>
            <ul className="streak-card__days">
              {WEEK.map((d) => (
                <li key={d} className="on"><i />{d}</li>
              ))}
              <li className="today"><i />오늘</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 오른쪽: 로그인 폼 ===== */}
      <section className="auth-main">
        <div className="auth-card">
          <h1 className="auth-card__title">로그인</h1>
          <p className="auth-card__desc">아이디 또는 이메일로 로그인하세요.</p>

          <PreventSubmitForm>
            <div className="field">
              <label className="field__label" htmlFor="login-id">아이디 또는 이메일</label>
              <input type="text" id="login-id" className="input" placeholder="아이디 또는 이메일 입력" autoComplete="username" />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="login-pw">비밀번호</label>
              <div className="input-wrap">
                <input type="password" id="login-pw" className="input" placeholder="비밀번호 입력" autoComplete="current-password" />
                <button type="button" className="input-wrap__btn" aria-label="비밀번호 보기">👁</button>
              </div>
            </div>

            <div className="auth-options">
              <label className="check">
                <input type="checkbox" />
                <span className="check__box" />
                로그인 상태 유지
              </label>
              <Link href="#">비밀번호를 잊으셨나요?</Link>
            </div>

            <Button type="submit" block>로그인</Button>
          </PreventSubmitForm>

          <div className="divider">또는 간편 로그인</div>
          <SocialButtons action="계속하기" />

          <p className="auth-switch">
            아직 회원이 아니신가요?<Link href="/signup">회원가입</Link>
          </p>
        </div>
      </section>
    </>
  );
}
