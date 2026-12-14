import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/layout/PageHead";
import ProblemFilter from "@/components/problem/ProblemFilter";
import ProblemTable from "@/components/problem/ProblemTable";
import Pagination from "@/components/ui/Pagination";
import { getProblemList } from "@/data/problems";
import { formatNumber } from "@/lib/format";
import "@/styles/pages/problems.css";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "문제 목록",
  description: "난이도와 개념별로 문제를 골라 풀어보세요.",
};

/** 한 페이지에 보여줄 문제 수 */
const PAGE_SIZE = 20;

interface Props {
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function ProblemsPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const keyword = (Array.isArray(q) ? q[0] : q ?? "").trim();

  // 검색어: 문제 번호 또는 제목 (3단계에서 API 검색으로 교체)
  const all = getProblemList();
  const list = keyword
    ? all.filter((p) => String(p.id).includes(keyword) || p.title.includes(keyword))
    : all;

  const solved = all.filter((p) => p.status === "solved").length;
  const tried = all.filter((p) => p.status === "tried").length;

  return (
    <>
      <PageHead
        crumbs={[{ label: "홈", href: "/" }, { label: "문제" }]}
        title="문제"
        desc="난이도와 개념별로 골라 풀어보세요. 4개 언어(Python · Java · JavaScript · C)로 제출할 수 있어요."
        aside={
          <div className="my-summary">
            <div className="my-summary__item my-summary__item--ac"><strong>{solved}</strong><span>해결</span></div>
            <div className="my-summary__item my-summary__item--try"><strong>{tried}</strong><span>시도 중</span></div>
            <div className="my-summary__item"><strong>{formatNumber(all.length)}</strong><span>전체 문제</span></div>
          </div>
        }
      />

      <section className="problems">
        <div className="container problems__layout">
          <ProblemFilter />

          <div className="problems__main">
            <div className="toolbar">
              {/* GET 검색: /problems?q=검색어 (JS 없이 동작) */}
              <form className="search-input toolbar__search" action="/problems">
                <span aria-hidden="true">🔍</span>
                <input type="text" name="q" defaultValue={keyword} placeholder="문제 번호 또는 제목 검색" aria-label="문제 검색" />
              </form>
              <div className="toolbar__right">
                <span className="toolbar__total">총 <strong>{list.length}</strong>문제</span>
                <select className="select" aria-label="정렬" defaultValue="번호 순">
                  <option>번호 순</option>
                  <option>최신 순</option>
                  <option>정답률 높은 순</option>
                  <option>정답률 낮은 순</option>
                  <option>푼 사람 많은 순</option>
                </select>
              </div>
            </div>

            <div className="active-filters">
              {keyword && (
                <span className="active-filter">
                  “{keyword}” 검색
                  <Link href="/problems" aria-label="검색어 지우기" className="active-filter__x">×</Link>
                </span>
              )}
              <span className="active-filter">씨앗 <button type="button" aria-label="씨앗 필터 제거">×</button></span>
              <span className="active-filter">새싹 <button type="button" aria-label="새싹 필터 제거">×</button></span>
              <button type="button" className="active-filters__clear">모두 지우기</button>
            </div>

            {list.length > 0 ? (
              <ProblemTable problems={list} />
            ) : (
              <div className="table-card empty">
                <p>“{keyword}”에 맞는 문제가 없어요.</p>
                <ButtonLink href="/problems" variant="outline">전체 문제 보기</ButtonLink>
              </div>
            )}

            <Pagination current={1} total={Math.max(1, Math.ceil(list.length / PAGE_SIZE))} />
          </div>
        </div>
      </section>
    </>
  );
}
