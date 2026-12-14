import { Fragment, type ReactNode } from "react";

/** 1234 → "1,234" */
export function formatNumber(n: number): string {
  return n.toLocaleString("ko-KR");
}

/**
 * 문제 설명용 간단 서식
 * - `n`      → <code class="inline-code">n</code>
 * - **짝수** → <strong>짝수</strong>
 */
export function renderInline(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
