"use client";

import type { FormHTMLAttributes } from "react";

/**
 * 제출해도 페이지가 새로고침되지 않는 폼 (UI 단계용)
 * 실제 전송 로직은 회원 기능(4단계)·제출(7단계)에서 onSubmit으로 연결합니다.
 */
export default function PreventSubmitForm(props: FormHTMLAttributes<HTMLFormElement>) {
  return (
    <form
      {...props}
      onSubmit={(e) => {
        e.preventDefault();
        props.onSubmit?.(e);
      }}
    />
  );
}
