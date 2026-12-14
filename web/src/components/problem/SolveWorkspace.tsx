"use client";

import { useState } from "react";
import ResultBadge from "@/components/ui/ResultBadge";
import { DEFAULT_TEMPLATES, LANGUAGES, LANGUAGE_MAP } from "@/lib/constants";
import type { Language, Sample, Submission } from "@/lib/types";
import CodeEditor from "./CodeEditor";

interface SolveWorkspaceProps {
  samples: Sample[];
  /** 문제별 시작 코드 (없는 언어는 기본 템플릿) */
  templates: Partial<Record<Language, string>>;
  /** 이 문제에 대한 내 최근 제출 (없으면 빈 상태) */
  lastSubmission?: Submission;
  /** 처음 선택될 언어 (가입 시 고른 언어 → 4단계에서 연결) */
  defaultLanguage?: Language;
}

type ConsoleTab = "judge" | "run";

function initialCodes(templates: SolveWorkspaceProps["templates"]): Record<Language, string> {
  return {
    python: templates.python ?? DEFAULT_TEMPLATES.python,
    java: templates.java ?? DEFAULT_TEMPLATES.java,
    javascript: templates.javascript ?? DEFAULT_TEMPLATES.javascript,
    c: templates.c ?? DEFAULT_TEMPLATES.c,
  };
}

/**
 * 문제 풀이 오른쪽 영역: 언어 선택 + 코드 에디터 + 결과 콘솔 + 실행 바
 * - 언어별 코드를 따로 기억하므로 언어를 바꿔도 작성하던 코드가 남아 있습니다.
 * - 예제 실행·제출은 7단계(제출 흐름 연결)에서 API와 연결합니다.
 */
export default function SolveWorkspace({
  samples,
  templates,
  lastSubmission,
  defaultLanguage = "python",
}: SolveWorkspaceProps) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [codes, setCodes] = useState(() => initialCodes(templates));
  const [tab, setTab] = useState<ConsoleTab>(lastSubmission ? "judge" : "run");
  const [largeFont, setLargeFont] = useState(false);

  const info = LANGUAGE_MAP[language];

  const updateCode = (value: string) => setCodes((prev) => ({ ...prev, [language]: value }));

  const resetCode = () => {
    if (window.confirm(`${info.label} 코드를 처음 상태로 되돌릴까요?`)) {
      setCodes((prev) => ({ ...prev, [language]: initialCodes(templates)[language] }));
    }
  };

  return (
    <section className="pane pane--editor" aria-label="코드 작성">
      {/* ===== 에디터 상단 바 ===== */}
      <div className="editor-bar">
        <div className="lang-tabs" role="tablist" aria-label="언어 선택">
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={l.id === language}
              className={l.id === language ? "lang-tab is-active" : "lang-tab"}
              onClick={() => setLanguage(l.id)}
            >
              {l.icon} {l.label}
            </button>
          ))}
        </div>
        <div className="editor-bar__tools">
          <span className="editor-bar__file">{info.fileName}</span>
          <button type="button" className="icon-btn" title="코드 초기화" aria-label="코드 초기화" onClick={resetCode}>
            ↺
          </button>
          <button
            type="button"
            className={largeFont ? "icon-btn is-on" : "icon-btn"}
            title="글자 크게"
            aria-label="글자 크게"
            aria-pressed={largeFont}
            onClick={() => setLargeFont((v) => !v)}
          >
            Aa
          </button>
        </div>
      </div>

      {/* ===== 코드 에디터 ===== */}
      <div className="code-area">
        <CodeEditor
          language={info.monaco}
          value={codes[language]}
          onChange={updateCode}
          fontSize={largeFont ? 17 : 14}
        />
      </div>

      {/* ===== 결과 콘솔 ===== */}
      <div className="console">
        <div className="console__tabs" role="tablist" aria-label="결과 보기">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "judge"}
            className={tab === "judge" ? "console__tab is-active" : "console__tab"}
            onClick={() => setTab("judge")}
          >
            채점 결과
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "run"}
            className={tab === "run" ? "console__tab is-active" : "console__tab"}
            onClick={() => setTab("run")}
          >
            예제 실행
          </button>
        </div>

        <div className="console__body">
          {tab === "judge" && <JudgePanel submission={lastSubmission} />}
          {tab === "run" && <RunPanel samples={samples} />}
        </div>
      </div>

      {/* ===== 하단 실행 바 ===== */}
      <div className="action-bar">
        <span className="action-bar__save">☁️ 자동 저장 · 7단계에서 연결</span>
        <div className="action-bar__btns">
          <button type="button" className="btn btn--outline" onClick={() => setTab("run")}>
            ▶ 예제 실행
          </button>
          <button type="button" className="btn btn--primary" onClick={() => setTab("judge")}>
            제출하기
          </button>
        </div>
      </div>
    </section>
  );
}

/** 채점 결과 탭: 내 최근 제출 */
function JudgePanel({ submission }: { submission?: Submission }) {
  if (!submission) {
    return <p className="con-empty">아직 제출 기록이 없어요. 코드를 작성하고 제출해 보세요!</p>;
  }

  const isAc = submission.result === "ac";
  const lang = LANGUAGE_MAP[submission.language].label;

  return (
    <>
      <div className={isAc ? "verdict verdict--ac" : "verdict verdict--wa"}>
        <span className="verdict__icon">{isAc ? "✔" : "✕"}</span>
        <div>
          <strong className="verdict__title">{isAc ? "정답입니다!" : "아쉬워요, 다시 도전해 보세요"}</strong>
          <p className="verdict__meta">
            {submission.resultSub ?? "10 / 10"} 통과 · {submission.timeMs ?? "-"}ms ·{" "}
            {submission.memoryKb ? (submission.memoryKb / 1000).toFixed(1) : "-"}MB · {lang}
          </p>
        </div>
        {isAc && <span className="verdict__next">다음 문제 →</span>}
      </div>
      {isAc && (
        <ul className="cases" aria-label="테스트케이스별 결과">
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i} className="case case--ac">{i + 1}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/** 예제 실행 탭: 예제 목록 (실행 결과는 7단계에서 채움) */
function RunPanel({ samples }: { samples: Sample[] }) {
  if (samples.length === 0) {
    return <p className="con-empty">이 문제는 아직 예제가 등록되지 않았어요.</p>;
  }

  return (
    <>
      <table className="run-table">
        <thead>
          <tr>
            <th scope="col">예제</th>
            <th scope="col">입력</th>
            <th scope="col">기대 출력</th>
            <th scope="col">실행 결과</th>
            <th scope="col">판정</th>
          </tr>
        </thead>
        <tbody>
          {samples.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td><code>{s.input || "(없음)"}</code></td>
              <td><code>{s.output}</code></td>
              <td>-</td>
              <td><ResultBadge code="wait" label="실행 전" /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="run-tip">💡 예제 실행은 채점 서버를 연결하는 7단계에서 동작해요.</p>
    </>
  );
}
