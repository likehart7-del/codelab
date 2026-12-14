import type { ReactNode } from "react";

/** 알고리즘 분류 태그: <Tag>반복문</Tag> (난이도는 LevelTag 사용) */
export default function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={className ? `tag ${className}` : "tag"}>{children}</span>;
}
