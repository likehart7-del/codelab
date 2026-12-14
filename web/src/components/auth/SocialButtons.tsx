const PROVIDERS = [
  { id: "google", icon: "G", name: "Google" },
  { id: "kakao", icon: "K", name: "카카오" },
  { id: "naver", icon: "N", name: "네이버" },
] as const;

interface SocialButtonsProps {
  /** 버튼 문구 끝 (예: "계속하기", "시작하기") */
  action: string;
  /** 보여줄 서비스 (기본: 전체) */
  only?: Array<(typeof PROVIDERS)[number]["id"]>;
}

/** 간편 로그인 버튼 (실제 연동은 4단계 회원 기능에서) */
export default function SocialButtons({ action, only }: SocialButtonsProps) {
  const list: ReadonlyArray<(typeof PROVIDERS)[number]> = only
    ? PROVIDERS.filter((p) => only.includes(p.id))
    : PROVIDERS;
  return (
    <div className="social">
      {list.map((p) => (
        <a key={p.id} href="#" className={`social__btn social__btn--${p.id}`}>
          <span className="social__icon">{p.icon}</span>
          {p.name}로 {action}
        </a>
      ))}
    </div>
  );
}
