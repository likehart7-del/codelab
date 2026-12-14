import Link from "next/link";
import Logo from "./Logo";

const FOOTER_LINKS = [
  {
    title: "서비스",
    links: [
      { href: "/problems", label: "문제" },
      { href: "#", label: "문제집" },
      { href: "/status", label: "채점 현황" },
    ],
  },
  {
    title: "지원",
    links: [
      { href: "#", label: "이용 가이드" },
      { href: "#", label: "자주 묻는 질문" },
      { href: "#", label: "문의하기" },
    ],
  },
  {
    title: "정책",
    links: [
      { href: "#", label: "이용약관" },
      { href: "#", label: "개인정보처리방침" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo light />
          <p>프로그래밍 입문자를 위한 온라인 저지</p>
        </div>
        <div className="footer__links">
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="container footer__copy">© 2026 CodeLab. All rights reserved.</div>
    </footer>
  );
}
