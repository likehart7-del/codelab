"use client";

import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  /** Monaco 언어 id (python, java, javascript, c) */
  language: string;
  value: string;
  onChange: (value: string) => void;
  fontSize?: number;
}

/**
 * Monaco Editor (VS Code와 같은 편집기)
 * - 언어가 바뀌면 문법 강조가 함께 바뀝니다.
 * - 편집기 파일은 브라우저에서만 불러옵니다(CDN).
 */
export default function CodeEditor({ language, value, onChange, fontSize = 14 }: CodeEditorProps) {
  return (
    <Editor
      height="100%"
      theme="vs-dark"
      language={language}
      value={value}
      onChange={(v) => onChange(v ?? "")}
      loading={<div className="code-loading">에디터를 불러오는 중…</div>}
      options={{
        fontSize,
        fontFamily: "Consolas, 'Courier New', monospace",
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        tabSize: 4,
        automaticLayout: true,
        padding: { top: 8 },
        renderLineHighlight: "line",
        wordWrap: "on",
      }}
    />
  );
}
