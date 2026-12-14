import Link from "next/link";
import LevelTag from "@/components/ui/LevelTag";
import { formatNumber } from "@/lib/format";
import type { Problem, SolveStatus } from "@/lib/types";

const STATUS_ICON: Record<SolveStatus, { className: string; icon: string; title: string }> = {
  solved: { className: "status status--ac", icon: "✔", title: "해결" },
  tried: { className: "status status--try", icon: "!", title: "시도 중" },
  none: { className: "status", icon: "", title: "미시도" },
};

/** 문제 목록 표 (모바일에서는 CSS로 카드형 전환) */
export default function ProblemTable({ problems }: { problems: Problem[] }) {
  return (
    <div className="table-card">
      <table className="ptable">
        <thead>
          <tr>
            <th className="col-status" scope="col"><span className="sr-only">상태</span></th>
            <th className="col-no" scope="col">번호</th>
            <th className="col-title" scope="col">제목</th>
            <th className="col-level" scope="col">난이도</th>
            <th className="col-solved" scope="col">맞힌 사람</th>
            <th className="col-rate" scope="col">정답률</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((p) => {
            const st = STATUS_ICON[p.status];
            return (
              <tr key={p.id} className={p.status === "solved" ? "is-solved" : p.status === "tried" ? "is-tried" : undefined}>
                <td className="col-status">
                  <span className={st.className} title={st.title}>{st.icon}</span>
                </td>
                <td className="col-no">{p.id}</td>
                <td className="col-title">
                  <Link href={`/problems/${p.id}`} className="ptitle">{p.title}</Link>
                  {p.isNew && <span className="badge-new">NEW</span>}
                  <div className="ptags">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </td>
                <td className="col-level"><LevelTag level={p.level} /></td>
                <td className="col-solved">{formatNumber(p.solvedCount)}</td>
                <td className="col-rate">
                  <div className="rate">
                    <span className="rate__bar"><i style={{ width: `${p.acceptRate}%` }} /></span>
                    <span className="rate__num">{p.acceptRate.toFixed(1)}%</span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
