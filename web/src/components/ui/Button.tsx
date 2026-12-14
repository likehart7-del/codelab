import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";

/** 버튼 모양 (styles/components/button.css의 .btn--*) */
export type ButtonVariant = "primary" | "outline" | "ghost" | "white";

interface ButtonStyleProps {
  /** 모양. 기본값 primary */
  variant?: ButtonVariant;
  /** 가로 폭을 꽉 채움 (.btn--block) */
  block?: boolean;
}

function buttonClass({ variant = "primary", block }: ButtonStyleProps, className?: string) {
  return ["btn", `btn--${variant}`, block && "btn--block", className].filter(Boolean).join(" ");
}

/**
 * 동작 버튼: <Button variant="outline" onClick={...}>예제 실행</Button>
 * type 기본값은 "button" (폼 안에서 의도치 않게 제출되지 않도록)
 */
export function Button({
  variant,
  block,
  className,
  type = "button",
  ...props
}: ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass({ variant, block }, className)} {...props} />;
}

/** 페이지 이동 버튼: <ButtonLink href="/signup">회원가입</ButtonLink> */
export function ButtonLink({
  variant,
  block,
  className,
  ...props
}: ButtonStyleProps & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, block }, className)} {...props} />;
}
