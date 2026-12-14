"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_ITEMS } from "@/lib/constants";
import Logo from "./Logo";

/**
 * 상단 헤더
 * - 현재 주소에 맞는 메뉴에 is-active 표시
 * - 모바일 햄버거 메뉴: 페이지 이동 시 자동으로 닫힘
 */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href !== "#" && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <input
          type="checkbox"
          id="nav-toggle"
          className="nav-toggle"
          checked={open}
          onChange={(e) => setOpen(e.target.checked)}
        />
        <label htmlFor="nav-toggle" className="nav-toggle__btn" aria-label="메뉴 열기">
          <span />
          <span />
          <span />
        </label>

        <nav className="nav">
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? "nav__link is-active" : "nav__link"}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav__auth">
            <ButtonLink href="/login" variant="ghost">로그인</ButtonLink>
            <ButtonLink href="/signup">회원가입</ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
