import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/layout/PageHead";
import LangBadge from "@/components/ui/LangBadge";
import Pagination from "@/components/ui/Pagination";
import PreventSubmitForm from "@/components/ui/PreventSubmitForm";
import ResultBadge from "@/components/ui/ResultBadge";
import { submissions, todayDistribution, todaySummary } from "@/data/submissions";
import { LANGUAGES, RESULTS } from "@/lib/constants";
import { formatNumber } from "@/lib/format";
import type { ResultCode } from "@/lib/types";
import "@/styles/pages/status.css";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "채점 현황",
  description: "모든 사용자의 제출과 채점 결과를 실시간으로 확인하세요.",
};

/** 안내에 보여줄 결과 (대기·채점 중 제외) */
const GUIDE_CODES: ResultCode[] = ["ac", "wa", "pe", "tle", "mle", "re", "ce"];

export default function StatusPage() {
  return (
    <>
      <PageHead
        crumbs={[{ label: "홈", href: "/" }, { label: "채점 현황" }]}
        title="채점 현황"
        desc="모든 사용자의 제출과 채점 결과를 실시간으로 확인할 수 있어요."
        aside={
          <div className="today-stats">
            <div className="today-stats__item">
              <span className="today-stats__label">오늘 제출</span>
              <strong>{formatNumber(todaySummary.submitCount)}</strong>
            </div>
            <div className="today-stats__item">
              <span className="today-stats__label">오늘 정답률</span>
              <strong className="is-ac">{todaySummary.acceptRate}%</strong>
            </div>
            <div className="today-stats__item">
              <span className="today-stats__label">채점 대기</span>
              <strong className="is-wait">{todaySummary.waiting}건</strong>
            </div>
          </div>
        }
      />

      <section className="status">
        <div className="container">
          {/* ===== 오늘의 결과 분포 ===== */}
          <div className="dist">
            <div className="dist__head">
              <h2 className="dist__title">오늘의 채점 결과 분포</h2>
              <span className="dist__time">오늘 00:00 ~ 지금</span>
            </div>
            <div
              className="dist__bar"
              role="img"
              aria-label={todayDistribution.map((d) => `${d.label} ${d.percent}%`).join(", ")}
            >
              {todayDistribution.map((d) => (
                <span key={d.key} className={`dist__seg dist__seg--${d.key}`} style={{ width: `${d.percent}%` }} />
              ))}
            </div>
            <ul className="dist__legend">
              {todayDistribution.map((d) => (
                <li key={d.key}>
                  <i className={`dot-${d.key}`} />
                  {d.label} <b>{d.percent}%</b>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== 검색 · 필터 (3단계에서 API 연결) ===== */}
          <PreventSubmitForm className="sfilter">
            <div className="segment sfilter__scope" role="group" aria-label="보기 범위">
              <label><input type="radio" name="scope" defaultChecked /><span>전체 제출</span></label>
              <label><input type="radio" name="scope" /><span>내 제출</span></label>
            </div>

            <div className="sfilter__fields">
              <label className="search-input sfilter__field">
                <span className="sfilter__label">문제</span>
                <input type="text" placeholder="번호" inputMode="numeric" />
              </label>
              <label className="search-input sfilter__field sfilter__field--wide">
                <span className="sfilter__label">아이디</span>
                <input type="text" placeholder="사용자 아이디" />
              </label>
              <select className="select" aria-label="언어" defaultValue="">
                <option value="">모든 언어</option>
                {LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </select>
              <select className="select" aria-label="결과" defaultValue="">
                <option value="">모든 결과</option>
                {GUIDE_CODES.map((c) => (
                  <option key={c} value={c}>{RESULTS[c].label}</option>
                ))}
              </select>
              <Button type="submit">검색</Button>
            </div>
          </PreventSubmitForm>

          {/* ===== 목록 상단 ===== */}
          <div className="list-head">
            <p className="list-head__info">
              <span className="live-badge">LIVE</span> 최근 제출 순으로 보여요
            </p>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="switch__track" />
              실시간 갱신
            </label>
          </div>

          {/* ===== 제출 목록 ===== */}
          <div className="table-card">
            <table className="stable">
              <thead>
                <tr>
                  <th className="c-id" scope="col">제출 번호</th>
                  <th className="c-user" scope="col">아이디</th>
                  <th className="c-prob" scope="col">문제</th>
                  <th className="c-result" scope="col">결과</th>
                  <th className="c-mem" scope="col">메모리</th>
                  <th className="c-time" scope="col">시간</th>
                  <th className="c-lang" scope="col">언어</th>
                  <th className="c-len" scope="col">코드 길이</th>
                  <th className="c-at" scope="col">제출</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((s) => {
                  const rowClass = [s.isMine && "is-mine", s.result === "judging" && "is-judging"]
                    .filter(Boolean)
                    .join(" ");
                  return (
                    <tr key={s.id} className={rowClass || undefined}>
                      <td className="c-id">
                        {s.isMine ? (
                          <Link href="#" className="code-link" title="내 코드 보기">{s.id}</Link>
                        ) : (
                          s.id
                        )}
                      </td>
                      <td className="c-user">
                        <Link href="#">{s.user}</Link>
                        {s.isMine && <span className="mine-badge">나</span>}
                      </td>
                      <td className="c-prob">
                        <Link href={`/problems/${s.problemId}`}>
                          <span className="pno">{s.problemId}</span>
                          {s.problemTitle}
                        </Link>
                      </td>
                      <td className="c-result"><ResultBadge code={s.result} sub={s.resultSub} /></td>
                      <td className="c-mem">{s.memoryKb !== undefined ? `${formatNumber(s.memoryKb)} KB` : "-"}</td>
                      <td className="c-time">{s.timeMs !== undefined ? `${s.timeMs} ms` : "-"}</td>
                      <td className="c-lang"><LangBadge language={s.language} /></td>
                      <td className="c-len">{formatNumber(s.codeBytes)} B</td>
                      <td className="c-at"><time>{s.submittedAgo}</time></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <Pagination current={1} total={268} />

          {/* ===== 채점 결과 안내 ===== */}
          <details className="guide">
            <summary className="guide__summary">📘 채점 결과는 무슨 뜻인가요?</summary>
            <dl className="guide__list">
              {GUIDE_CODES.map((c) => (
                <div key={c}>
                  <dt><ResultBadge code={c} /></dt>
                  <dd>{RESULTS[c].help}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </section>
    </>
  );
}
