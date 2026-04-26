# react-practice ⚛️

> React / Next.js를 익히기 위한 연습 저장소. 단순 튜토리얼보다는 **"내가 자주 풀어보는 알고리즘 문제를 페이지로 만들어보면 어떨까?"** 라는 작은 실험에서 시작했습니다.

## 🎯 컨셉

- 알고리즘 문제 하나하나를 **dynamic route** (`/[prob]`)로 매핑
- 문제별 컴포넌트 (`components/prob1/`)로 설명(`description.tsx`)과 풀이/연출(`prob1.tsx`)을 분리

## 🗂 구조

```
react-practice/
└── src/
    └── app/
        ├── page.tsx              # 인덱스 (문제 목록)
        ├── layout.tsx
        ├── globals.css
        ├── [prob]/
        │   └── page.tsx          # 문제별 동적 라우트
        └── components/
            └── prob1/
                ├── description.tsx
                └── prob1.tsx
```

## 🛠 기술 스택

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS**
- **pnpm**

## 🚀 실행

```bash
pnpm install
pnpm dev   # http://localhost:3000
```

## 💭 무엇을 배우려 했나

- **App Router의 dynamic segment** — `[prob]`로 받은 슬러그를 어떻게 컴포넌트와 매핑할지, server/client component 경계를 어디에 둘지.
- **컴포넌트 분리의 가독성** — 문제별로 `description`과 `prob` 컴포넌트를 갈라두면, 새 문제를 추가할 때 패턴이 일관됩니다.
- **연습용 repo의 가벼움** — 너무 많은 라이브러리를 깔지 않고, 표준 Next.js + Tailwind 안에서 해결하기.
