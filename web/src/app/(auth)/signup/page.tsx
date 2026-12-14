import type { Metadata } from "next";
import Link from "next/link";
import SocialButtons from "@/components/auth/SocialButtons";
import PreventSubmitForm from "@/components/ui/PreventSubmitForm";
import { LANGUAGES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "회원가입",
  description: "CodeLab에 가입하고 첫 문제를 풀어보세요.",
};

const PERKS = [
  { icon: "⚡", title: "제출하면 바로 채점", desc: "몇 초 만에 정답 여부와 해설을 확인해요" },
  { icon: "🧩", title: "4개 언어로 풀이", desc: "Python · Java · JavaScript · C 중에서 골라요" },
  { icon: "💡", title: "막히면 단계별 힌트", desc: "정답 대신 생각하는 방법을 알려줘요" },
  { icon: "👩‍🏫", title: "선생님과 함께", desc: "클래스에서 과제를 받고 진도를 관리해요" },
];

const ROLES = [
  { id: "student", icon: "🧑‍🎓", name: "학생", desc: "문제를 풀고 실력을 키워요" },
  { id: "teacher", icon: "👩‍🏫", name: "선생님", desc: "클래스를 만들고 과제를 내요" },
];

const TERMS = [
  { required: true, label: "이용약관 동의", viewable: true },
  { required: true, label: "개인정보 수집·이용 동의", viewable: true },
  { required: false, label: "새 문제·이벤트 소식 받기", viewable: false },
];

export default function SignupPage() {
  return (
    <>
      {/* ===== 왼쪽: 소개 패널 ===== */}
      <section className="auth-brand" aria-hidden="true">
        <div className="auth-brand__inner">
          <span className="auth-brand__eyebrow">🌱 무료로 시작하기</span>
          <h2 className="auth-brand__title">
            첫 문제까지
            <br />
            1분이면 충분해요
          </h2>
          <p className="auth-brand__desc">가입하고 씨앗 단계부터 차근차근 시작해 보세요.</p>

          <ul className="perks">
            {PERKS.map((p) => (
              <li key={p.title} className="perk">
                <span className="perk__icon">{p.icon}</span>
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 오른쪽: 회원가입 폼 ===== */}
      <section className="auth-main">
        <div className="auth-card auth-card--wide">
          <ol className="signup-steps" aria-label="가입 단계">
            <li className="is-current"><b>1</b>정보 입력</li>
            <li><b>2</b>이메일 인증</li>
            <li><b>3</b>가입 완료</li>
          </ol>

          <h1 className="auth-card__title">회원가입</h1>
          <p className="auth-card__desc">
            이미 계정이 있나요? <Link href="/login" className="auth-inline-link">로그인</Link>
          </p>

          <SocialButtons action="시작하기" only={["google"]} />
          <div className="divider">또는 이메일로 가입</div>

          {/* 입력값 검사·전송은 4단계(회원 기능)에서 연결 */}
          <PreventSubmitForm>
            {/* 1. 사용 목적 */}
            <section className="form-sec">
              <h2 className="form-sec__title">어떻게 사용하실 건가요?</h2>
              <div className="role-cards" role="radiogroup" aria-label="회원 유형">
                {ROLES.map((r, i) => (
                  <label key={r.id} className="role-card">
                    <input type="radio" name="role" value={r.id} defaultChecked={i === 0} />
                    <span className="role-card__box">
                      <span className="role-card__icon">{r.icon}</span>
                      <strong>{r.name}</strong>
                      <small>{r.desc}</small>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* 2. 계정 정보 (입력 상태 예시 포함) */}
            <section className="form-sec">
              <h2 className="form-sec__title">계정 정보</h2>

              <div className="field">
                <label className="field__label" htmlFor="su-id">
                  아이디 <small>영문 소문자·숫자 4~16자</small>
                </label>
                <div className="field__row">
                  <input type="text" id="su-id" className="input is-valid" defaultValue="me_coder" autoComplete="username" />
                  <Button variant="outline">중복 확인</Button>
                </div>
                <p className="field__msg field__msg--ok">사용할 수 있는 아이디예요.</p>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="su-email">이메일</label>
                <input type="email" id="su-email" className="input" placeholder="example@email.com" autoComplete="email" />
                <p className="field__msg">가입 후 이메일 인증을 진행해요.</p>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="su-pw">비밀번호</label>
                <div className="input-wrap">
                  <input type="password" id="su-pw" className="input" defaultValue="codelab12" autoComplete="new-password" />
                  <button type="button" className="input-wrap__btn" aria-label="비밀번호 보기">👁</button>
                </div>
                <div className="pw-meter pw-meter--mid">
                  <div className="pw-meter__bars"><i /><i /><i /><i /></div>
                  <span className="pw-meter__label">보통</span>
                </div>
                <ul className="pw-rules">
                  <li className="is-done">8자 이상</li>
                  <li className="is-done">영문 포함</li>
                  <li className="is-done">숫자 포함</li>
                  <li>특수문자 포함</li>
                </ul>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="su-pw2">비밀번호 확인</label>
                <input type="password" id="su-pw2" className="input is-invalid" defaultValue="codelab1" autoComplete="new-password" />
                <p className="field__msg field__msg--error">비밀번호가 일치하지 않아요.</p>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="su-nick">
                  닉네임 <small>다른 사용자에게 보이는 이름</small>
                </label>
                <input type="text" id="su-nick" className="input" placeholder="2~10자" />
              </div>
            </section>

            {/* 3. 나이 확인: 만 14세 미만이면 보호자 동의 안내 (CSS :checked) */}
            <section className="form-sec">
              <h2 className="form-sec__title">나이 확인</h2>
              <div className="field">
                <input type="radio" name="age" id="age-over" className="age-radio" defaultChecked />
                <input type="radio" name="age" id="age-under" className="age-radio" />

                <div className="segment" role="radiogroup" aria-label="나이">
                  <label htmlFor="age-over"><span>만 14세 이상</span></label>
                  <label htmlFor="age-under"><span>만 14세 미만</span></label>
                </div>

                <div className="age-notice">
                  <strong>👪 보호자 동의가 필요해요</strong>
                  <label className="field__label" htmlFor="su-parent">보호자 이메일</label>
                  <input type="email" id="su-parent" className="input" placeholder="보호자 이메일 입력" />
                  <p className="field__msg">입력한 주소로 동의 요청 메일을 보내요. 보호자가 동의하면 가입이 완료돼요.</p>
                </div>
              </div>
            </section>

            {/* 4. 주로 쓸 언어 */}
            <section className="form-sec">
              <h2 className="form-sec__title">주로 쓸 언어 <span className="opt">(선택)</span></h2>
              <div className="select-chips">
                {LANGUAGES.map((l, i) => (
                  <label key={l.id} className="select-chip">
                    <input type="checkbox" name="languages" value={l.id} defaultChecked={i === 0} />
                    <span>{l.icon} {l.label}</span>
                  </label>
                ))}
              </div>
              <p className="field__msg">문제 풀이 화면에서 이 언어가 먼저 선택돼요. 언제든 바꿀 수 있어요.</p>
            </section>

            {/* 5. 약관 동의 */}
            <section className="form-sec">
              <h2 className="form-sec__title">약관 동의</h2>
              <div className="terms">
                <div className="terms__all">
                  <label className="check">
                    <input type="checkbox" />
                    <span className="check__box" />
                    전체 동의
                  </label>
                </div>
                <ul className="terms__list">
                  {TERMS.map((t) => (
                    <li key={t.label}>
                      <label className="check">
                        <input type="checkbox" />
                        <span className="check__box" />
                        <span>
                          <span className={t.required ? "req" : "opt"}>{t.required ? "[필수]" : "[선택]"}</span> {t.label}
                        </span>
                      </label>
                      {t.viewable && <Link href="#" className="terms__view">보기</Link>}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <Button type="submit" block className="signup-submit">가입하기</Button>
          </PreventSubmitForm>
        </div>
      </section>
    </>
  );
}
