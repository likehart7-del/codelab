import Link from "next/link";

interface LogoProps {
  /** 어두운 배경용 */
  light?: boolean;
}

export default function Logo({ light = false }: LogoProps) {
  return (
    <Link href="/" className={light ? "logo logo--light" : "logo"}>
      <span className="logo__mark">&lt;/&gt;</span>
      <span className="logo__text">
        Code<strong>Lab</strong>
      </span>
    </Link>
  );
}
