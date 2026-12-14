import Link from "next/link";

interface PaginationProps {
  current: number;
  total: number;
}

/**
 * 페이지 번호 (현재 · 앞뒤 3개 · 마지막)
 * 2단계에서는 링크만 그리고, 실제 페이지 이동은 3단계 API 연결 때 구현합니다.
 */
export default function Pagination({ current, total }: PaginationProps) {
  const pages = Array.from({ length: Math.min(4, total) }, (_, i) => i + 1);

  return (
    <nav className="pagination" aria-label="페이지 이동">
      <Link
        href="#"
        className={current === 1 ? "pagination__btn is-disabled" : "pagination__btn"}
        aria-label="이전 페이지"
      >
        ‹
      </Link>
      {pages.map((p) => (
        <Link
          key={p}
          href="#"
          className={p === current ? "pagination__btn is-active" : "pagination__btn"}
          aria-current={p === current ? "page" : undefined}
        >
          {p}
        </Link>
      ))}
      {total > 5 && <span className="pagination__dots">…</span>}
      {total > 4 && (
        <Link href="#" className="pagination__btn">
          {total}
        </Link>
      )}
      <Link href="#" className="pagination__btn" aria-label="다음 페이지">
        ›
      </Link>
    </nav>
  );
}
