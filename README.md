# CodeLab

프로그래밍 입문자를 위한 온라인 저지(Online Judge).
문제를 읽고 Python · Java · JavaScript · C 중 하나로 코드를 제출하면 즉시 채점합니다.

| 단계 | 내용 | 상태 |
| --- | --- | --- |
| 1단계 | 화면 퍼블리싱 (HTML/CSS) | 완료 → `publish/` |
| 2단계 | 프론트엔드 프레임워크 전환 (Next.js) | 진행 중 → `web/` |
| 3단계 | 백엔드와 데이터베이스 | 예정 |

## 실행 방법

Node.js 20 이상이 필요합니다. ([nodejs.org](https://nodejs.org) LTS 버전)

```bash
cd web
npm install      # 처음 한 번
npm run dev      # 개발 서버 → http://localhost:3000
```

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 (저장하면 바로 반영) |
| `npm run build` | 배포용 빌드 + 타입 검사 |
| `npm run start` | 빌드한 결과 실행 |
| `npm run typecheck` | TypeScript 타입 검사만 |

## 폴더 구조

```
ex_2_codelab/
├── web/                          2단계: Next.js 앱 (실제 개발은 여기서)
│   ├── package.json
│   └── src/
│       ├── app/                  화면(라우트). 폴더 이름 = 주소
│       │   ├── layout.tsx        모든 페이지 공통 (글꼴, 공통 CSS)
│       │   ├── not-found.tsx     없는 주소
│       │   ├── (site)/           헤더 + 푸터가 있는 페이지
│       │   │   ├── page.tsx              /            메인
│       │   │   ├── problems/page.tsx     /problems    문제 목록 (?q= 검색)
│       │   │   └── status/page.tsx       /status      채점 현황
│       │   ├── (workspace)/      헤더만 있는 작업 화면
│       │   │   └── problems/[id]/page.tsx  /problems/1078  문제 풀이
│       │   └── (auth)/           로고만 있는 로그인 화면
│       │       ├── login/page.tsx        /login
│       │       └── signup/page.tsx       /signup
│       ├── components/           재사용 컴포넌트
│       │   ├── layout/           Header, Footer, Logo, PageHead
│       │   ├── ui/               Button, Tag, LevelTag, ResultBadge, LangBadge, Pagination, PreventSubmitForm
│       │   ├── problem/          ProblemTable, ProblemFilter, ProblemPane, SolveWorkspace, CodeEditor
│       │   └── auth/             SocialButtons
│       ├── data/                 더미 데이터 (3단계에서 API로 교체)
│       │   ├── problems.ts
│       │   ├── submissions.ts
│       │   └── home.ts
│       ├── lib/
│       │   ├── types.ts          Problem, Submission 등 타입
│       │   ├── constants.ts      난이도, 언어, 채점 결과, 메뉴
│       │   └── format.tsx        숫자·문제 설명 서식
│       └── styles/               1단계 CSS를 그대로 옮겨옴 (아래 규칙 참고)
├── publish/                      1단계 결과물 (참고용 정적 HTML/CSS, 브라우저로 바로 열림)
├── prompt/                       요청 프롬프트 기록
└── README.md
```

> `(site)`처럼 괄호로 감싼 폴더는 **주소에 나타나지 않는** 묶음입니다.
> 같은 레이아웃(헤더·푸터 유무)을 쓰는 페이지끼리 묶는 데 씁니다.

## 개발 규칙

### 화면(페이지) 추가

1. `src/app/(묶음)/주소/page.tsx` 생성
2. 이 페이지만의 스타일은 `src/styles/pages/페이지명.css`에 작성하고 `page.tsx` 맨 위에서 `import`
3. 상단 메뉴에 넣을 때는 `src/lib/constants.ts`의 `NAV_ITEMS`에 추가 (현재 메뉴 강조는 자동)

### 컴포넌트

- 두 페이지 이상에서 쓰는 UI → `components/`
- 클릭·입력처럼 상태가 필요한 컴포넌트만 파일 맨 위에 `"use client"` (예: Header, SolveWorkspace)
- 데이터는 컴포넌트 안에 직접 쓰지 않고 `data/`에서 가져옴 → 3단계에서 API 호출로만 바꾸면 됨

### 스타일

| 상황 | 위치 |
| --- | --- |
| 색상·간격 같은 값 | `styles/base/variables.css` |
| 두 페이지 이상에서 쓰는 UI | `styles/components/` 에 추가 → `styles/common.css`에 `@import` 등록 |
| 한 페이지(또는 같은 틀의 묶음)에서만 쓰는 UI | `styles/pages/<이름>.css` |

- 반응형 코드는 각 파일 맨 아래 (`1024px` 태블릿 · `768px` 모바일 · `480px` 작은 모바일)
- 클래스 이름은 BEM (`.block__element--modifier`), 상태는 `is-` 접두사 (`.is-active`)
- 색상은 변수 사용 (`var(--primary)`)

## 2단계 진행 현황

- [x] Next.js(TypeScript) 프로젝트 구성
- [x] Git 저장소 생성 및 원격 저장소 연결 (GitHub `likehart7-del/codelab`)
- [x] 공통 컴포넌트 분리: 헤더, 푸터, 버튼, 태그, 결과 배지
- [x] 문제 목록·상세를 더미 데이터로 표시 (+ 제목·번호 검색)
- [x] 문제 풀이 화면에 Monaco Editor 적용, 언어별 문법 강조 전환
- [x] `npm run build` 성공, 개발 서버에서 화면 동작 확인

> **글꼴 참고:** `next/font/google`은 빌드할 때 글꼴 파일을 내려받는데, 보안 프록시가 있는 네트워크에서는
> 인증서 오류(`SELF_SIGNED_CERT_IN_CHAIN`)로 빌드가 실패합니다. 그래서 `app/layout.tsx`에서
> Google Fonts를 `<link>`로 불러옵니다(브라우저가 직접 받음).

**완료 기준:** 더미 문제를 클릭하면 상세 화면으로 이동하고, 에디터에서 언어를 바꾸면 문법 강조가 바뀐다.
