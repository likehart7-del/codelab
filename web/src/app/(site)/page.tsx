import Link from "next/link";
import LevelTag from "@/components/ui/LevelTag";
import Tag from "@/components/ui/Tag";
import ResultBadge from "@/components/ui/ResultBadge";
import { myProgress, notices, siteStats, studySteps, todayProblemId, weeklyRanking } from "@/data/home";
import { getProblem, getRecentProblems } from "@/data/problems";
import { submissions } from "@/data/submissions";
import { LEVELS } from "@/lib/constants";
import { renderInline } from "@/lib/format";
import type { Level } from "@/lib/types";
import "@/styles/pages/home.css";
import { Button, ButtonLink } from "@/components/ui/Button";

const LEVEL_KEYS: Level[] = [1, 2, 3, 4, 5];

export default function HomePage() {
  const today = getProblem(todayProblemId)!;
  const recent = getRecentProblems(5);
  const liveJudges = submissions.filter((s) => s.result !== "wait" && s.result !== "judging").slice(0, 5);

  return (
    <>
      {/* ===== 히어로 ===== */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="badge">🌱 프로그래밍 입문자를 위한 온라인 저지</span>
            <h1 className="hero__title">
              한 문제씩,
              <br />
              <span className="text-gradient">생각하는 힘</span>을 키워요
            </h1>
            <p className="hero__desc">
              문제를 읽고, 코드를 작성하고, 제출하면 바로 채점!
              <br />
              작은 성공을 반복하며 컴퓨팅 사고력을 길러보세요.
            </p>

            <form className="search" action="/problems">
              <span className="search__icon" aria-hidden="true">🔍</span>
              <input
                type="text"
                name="q"
                className="search__input"
                placeholder="문제 번호 또는 제목으로 검색 (예: 1001, 별 찍기)"
                aria-label="문제 검색"
              />
              <Button type="submit" className="search__btn">검색</Button>
            </form>

            <div className="hero__tags">
              <span>인기 키워드</span>
              {["입출력", "조건문", "반복문", "배열"].map((t) => (
                <Link key={t} href="/problems" className="chip">#{t}</Link>
              ))}
            </div>
          </div>

          {/* 코드 에디터 미리보기 (장식) */}
          <div className="hero__visual" aria-hidden="true">
            <div className="editor">
              <div className="editor__bar">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
                <span className="editor__file">1001_hello.py</span>
              </div>
              <pre className="editor__code">
                <code>
                  <span className="ln">1</span><span className="kw">name</span> = <span className="fn">input</span>(){"\n"}
                  <span className="ln">2</span><span className="kw">for</span> i <span className="kw">in</span> <span className="fn">range</span>(<span className="num">3</span>):{"\n"}
                  <span className="ln">3</span>{"    "}<span className="fn">print</span>(<span className="str">&quot;Hello,&quot;</span>, name)
                </code>
              </pre>
              <div className="editor__result">
                <ResultBadge code="ac" label="✔ 정답" />
                <span className="editor__meta">10 / 10 통과 · 32ms · 9MB</span>
              </div>
            </div>
            <div className="float-card float-card--1">🔥 7일 연속 풀이 중</div>
            <div className="float-card float-card--2">🏅 새싹 단계 달성!</div>
          </div>
        </div>
      </section>

      {/* ===== 통계 ===== */}
      <section className="stats">
        <div className="container stats__grid">
          {siteStats.map((s) => (
            <div key={s.label} className="stat">
              <strong className="stat__num">{s.value}</strong>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 단계별 학습 경로 ===== */}
      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">단계별 학습 경로</h2>
              <p className="section__desc">씨앗부터 숲까지, 내 수준에 맞는 단계에서 시작하세요.</p>
            </div>
            <Link href="/problems" className="link-more">전체 보기 →</Link>
          </div>

          <div className="levels">
            {LEVEL_KEYS.map((lv) => {
              const info = LEVELS[lv];
              const done = myProgress[lv];
              return (
                <Link key={lv} href="/problems" className={`level level--${lv}`}>
                  <span className="level__icon">{info.icon}</span>
                  <span className="level__step">STEP {lv}</span>
                  <h3 className="level__name">{info.name}</h3>
                  <p className="level__topic">{info.topic}</p>
                  <div className="progress">
                    <span style={{ width: `${Math.round((done / info.total) * 100)}%` }} />
                  </div>
                  <span className="level__count">{done} / {info.total} 문제</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== 오늘의 문제 + 새로 올라온 문제 ===== */}
      <section className="section section--tint">
        <div className="container two-col">
          <article className="today">
            <span className="today__label">☀️ 오늘의 문제</span>
            <h3 className="today__title">
              <span className="today__no">#{today.id}</span> {today.title}
            </h3>
            <p className="today__desc">{renderInline(today.description?.[0] ?? "")}</p>
            {today.samples?.[0] && (
              <div className="today__io">
                <div>
                  <span className="io-label">입력 예시</span>
                  <code className="io-box">{today.samples[0].input}</code>
                </div>
                <div>
                  <span className="io-label">출력 예시</span>
                  <code className="io-box">{today.samples[0].output}</code>
                </div>
              </div>
            )}
            <div className="today__foot">
              <div className="tags">
                <LevelTag level={today.level} />
                {today.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <ButtonLink href={`/problems/${today.id}`}>도전하기</ButtonLink>
            </div>
          </article>

          <div className="panel">
            <div className="panel__head">
              <h3 className="panel__title">새로 올라온 문제</h3>
              <Link href="/problems" className="link-more">더보기 →</Link>
            </div>
            <ul className="problem-list">
              {recent.map((p) => (
                <li key={p.id} className="problem">
                  <span className="problem__no">{p.id}</span>
                  <Link href={`/problems/${p.id}`} className="problem__title">{p.title}</Link>
                  <LevelTag level={p.level} />
                  <span className="problem__rate">{Math.round(p.acceptRate)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 실시간 채점 + 랭킹 + 공지 ===== */}
      <section className="section">
        <div className="container three-col">
          <div className="panel">
            <div className="panel__head">
              <h3 className="panel__title"><span className="live-dot" />실시간 채점</h3>
              <Link href="/status" className="link-more">전체 →</Link>
            </div>
            <ul className="judge-list">
              {liveJudges.map((s) => (
                <li key={s.id}>
                  <span className="judge__user">{s.user}</span>
                  <span className="judge__prob">#{s.problemId}</span>
                  <ResultBadge code={s.result} />
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h3 className="panel__title">이번 주 랭킹</h3>
              <Link href="#" className="link-more">전체 →</Link>
            </div>
            <ol className="rank-list">
              {weeklyRanking.map((r, i) => (
                <li key={r.name}>
                  <span className={i < 3 ? `rank rank--${i + 1}` : "rank"}>{i + 1}</span>
                  <span className="rank__name">{r.name}</span>
                  <span className="rank__score">{r.solved}문제</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="panel">
            <div className="panel__head">
              <h3 className="panel__title">공지사항</h3>
              <Link href="#" className="link-more">전체 →</Link>
            </div>
            <ul className="notice-list">
              {notices.map((n) => (
                <li key={n.title}>
                  <Link href="#">
                    {n.isNew && <span className="notice__badge">NEW</span>}
                    {n.title}
                  </Link>
                  <time>{n.date}</time>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 이용 방법 ===== */}
      <section className="section section--tint">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <h2 className="section__title">이렇게 공부해요</h2>
              <p className="section__desc">세 단계면 충분해요. 틀려도 괜찮아요, 다시 도전하면 되니까요!</p>
            </div>
          </div>
          <div className="steps">
            {studySteps.map((s, i) => (
              <div key={s.title} className="step">
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="step__icon">{s.icon}</span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 선생님 배너 ===== */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <div className="cta__text">
              <h2 className="cta__title">선생님이신가요? 👩‍🏫</h2>
              <p className="cta__desc">클래스를 만들고 과제를 내면, 학생별 풀이 현황을 한눈에 확인할 수 있어요.</p>
            </div>
            <ButtonLink href="/signup" variant="white">클래스 만들기</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
