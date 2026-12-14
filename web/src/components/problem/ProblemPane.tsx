import Link from "next/link";
import LevelTag from "@/components/ui/LevelTag";
import Tag from "@/components/ui/Tag";
import { LANGUAGES, LEVELS } from "@/lib/constants";
import { formatNumber, renderInline } from "@/lib/format";
import type { Problem } from "@/lib/types";

interface ProblemPaneProps {
  problem: Problem;
  prev?: Problem;
  next?: Problem;
}

/** 문제 풀이 왼쪽 영역: 문제 정보 · 설명 · 예제 · 힌트 · 언어별 안내 */
export default function ProblemPane({ problem: p, prev, next }: ProblemPaneProps) {
  const samples = p.samples ?? [];

  return (
    <section className="pane pane--problem" aria-label="문제 설명">
      <nav className="pane-tabs" aria-label="문제 메뉴">
        <span className="pane-tabs__item is-active">📄 문제</span>
        <Link href="/status" className="pane-tabs__item">내 제출</Link>
        <span className="pane-tabs__item">질문 <span className="pane-tabs__count">0</span></span>
      </nav>

      <div className="pane__body">
        {/* ----- 문제 머리 ----- */}
        <div className="pinfo">
          <nav className="breadcrumb" aria-label="현재 위치">
            <Link href="/problems">문제</Link>
            <span>/</span>
            <span>{LEVELS[p.level].name}</span>
            <span>/</span>
            <span aria-current="page">{p.tags[0]}</span>
          </nav>

          <h1 className="pinfo__title">
            <span className="pinfo__no">#{p.id}</span> {p.title}
          </h1>

          <div className="pinfo__tags">
            <LevelTag level={p.level} />
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
            {p.status === "solved" && <span className="pinfo__state">✔ 해결한 문제</span>}
          </div>

          <dl className="pinfo__meta">
            <div><dt>시간 제한</dt><dd>{p.timeLimitSec}초</dd></div>
            <div><dt>메모리 제한</dt><dd>{p.memoryLimitMb}MB</dd></div>
            <div><dt>제출</dt><dd>{formatNumber(p.submitCount)}</dd></div>
            <div><dt>정답률</dt><dd>{p.acceptRate.toFixed(1)}%</dd></div>
          </dl>
        </div>

        {/* ----- 문제 본문 ----- */}
        <article className="pdesc">
          <section className="pdesc__sec">
            <h2 className="pdesc__title">문제</h2>
            {p.description ? (
              p.description.map((para, i) => <p key={i}>{renderInline(para)}</p>)
            ) : (
              <p>문제 설명을 준비하고 있어요. 곧 업데이트될 예정이에요.</p>
            )}
          </section>

          {p.inputDesc && (
            <section className="pdesc__sec">
              <h2 className="pdesc__title">입력</h2>
              <p>{renderInline(p.inputDesc)}</p>
            </section>
          )}

          {p.outputDesc && (
            <section className="pdesc__sec">
              <h2 className="pdesc__title">출력</h2>
              <p>{renderInline(p.outputDesc)}</p>
            </section>
          )}

          {samples.length > 0 && (
            <section className="pdesc__sec">
              <h2 className="pdesc__title">예제</h2>
              {samples.map((s, i) => (
                <div key={i} className="sample">
                  <div className="sample__box">
                    <div className="sample__head">
                      <span>예제 입력 {i + 1}</span>
                      <button type="button" className="copy-btn">복사</button>
                    </div>
                    <pre className="sample__data">{s.input || " "}</pre>
                  </div>
                  <div className="sample__box">
                    <div className="sample__head">
                      <span>예제 출력 {i + 1}</span>
                      <button type="button" className="copy-btn">복사</button>
                    </div>
                    <pre className="sample__data">{s.output}</pre>
                  </div>
                </div>
              ))}
              {p.sampleNote && <p className="sample__note">💡 {p.sampleNote}</p>}
            </section>
          )}

          {p.hints && p.hints.length > 0 && (
            <section className="pdesc__sec">
              <h2 className="pdesc__title">힌트</h2>
              <div className="hints">
                {p.hints.map((h, i) => (
                  <details key={i} className="hint">
                    <summary>
                      <span className="hint__step">{i + 1}단계</span> {h.title}
                    </summary>
                    {h.body.includes("\n") ? (
                      <pre className="hint__code">{h.body}</pre>
                    ) : (
                      <p>{renderInline(h.body)}</p>
                    )}
                  </details>
                ))}
              </div>
            </section>
          )}

          <section className="pdesc__sec">
            <h2 className="pdesc__title">언어별 안내</h2>
            <table className="lang-table">
              <thead>
                <tr><th scope="col">언어</th><th scope="col">시간 제한</th><th scope="col">참고</th></tr>
              </thead>
              <tbody>
                {[...LANGUAGES]
                  .sort((a, b) => a.timeFactor - b.timeFactor)
                  .map((l) => (
                    <tr key={l.id}>
                      <td>{l.label}</td>
                      <td>{p.timeLimitSec * l.timeFactor}초</td>
                      <td>{l.runtime}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </section>
        </article>
      </div>

      {/* ----- 이전 / 다음 문제 ----- */}
      <div className="pane__foot">
        {prev ? (
          <Link href={`/problems/${prev.id}`} className="pager">‹ #{prev.id} {prev.title}</Link>
        ) : (
          <span />
        )}
        <Link href="/problems" className="pager pager--list">목록</Link>
        {next ? (
          <Link href={`/problems/${next.id}`} className="pager">#{next.id} {next.title} ›</Link>
        ) : (
          <span />
        )}
      </div>
    </section>
  );
}
