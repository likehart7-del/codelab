import Link from "next/link";
import { Fragment, type ReactNode } from "react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeadProps {
  crumbs: Crumb[];
  title: string;
  desc?: string;
  /** 오른쪽 요약 영역 */
  aside?: ReactNode;
}

/** 하위 페이지 상단 머리말 (현재 위치 + 제목 + 설명) */
export default function PageHead({ crumbs, title, desc, aside }: PageHeadProps) {
  return (
    <section className="page-head">
      <div className="container page-head__inner">
        <div>
          <nav className="breadcrumb" aria-label="현재 위치">
            {crumbs.map((c, i) => (
              <Fragment key={c.label}>
                {i > 0 && <span>/</span>}
                {c.href ? (
                  <Link href={c.href}>{c.label}</Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </Fragment>
            ))}
          </nav>
          <h1 className="page-head__title">{title}</h1>
          {desc && <p className="page-head__desc">{desc}</p>}
        </div>
        {aside}
      </div>
    </section>
  );
}
