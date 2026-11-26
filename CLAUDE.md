# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

링크나무(linknamu)는 Linktree처럼 내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유하는 Link in Bio 서비스입니다.
타깃은 SNS에 여러 링크를 공유하려는 개인 창작자, 개발자, 프리랜서입니다.

제품 요구사항: [PRD.md](PRD.md)

## 기술 스택

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- MongoDB Atlas: 링크 클릭 수 저장
- Vercel: 배포

## 주요 기능 (첫 출시 범위)

- 프로필 표시: 이름, 한 줄 소개, 프로필 사진
- 링크 카드 목록: SNS·블로그 링크를 카드로 나열하고, 누르면 해당 주소로 이동
- 링크 클릭 수 집계: 링크별 클릭 횟수를 기록

PRD에서 첫 출시 범위 밖으로 정한 것: 테마·디자인 커스터마이징, 유료 플랜, 커스텀 도메인, 유입 경로·기기 분석, 네이티브 앱.
이 기능들은 요청이 없으면 만들지 않습니다.

## 화면 구성

공개 프로필 페이지 와이어프레임: [wireframe.png](wireframe.png)

한 열로 세로 배치하고 모두 가운데 정렬합니다. 위에서부터 순서는 다음과 같습니다.

1. 원형 프로필 사진
2. 이름
3. 한 줄 소개
4. 링크 카드 목록 (모서리가 둥근 가로로 긴 카드를 세로로 나열)

## 코드 규칙

- 모든 코드는 TypeScript로 작성합니다.
- 컴포넌트는 `src/components/` 아래에 둡니다.
- 환경 변수(MongoDB 연결 문자열 등)는 `.env.local`에만 둡니다. 이 파일은 절대 커밋하지 않습니다.
- 모바일 우선으로 반응형 디자인을 합니다. 공개 페이지는 주로 SNS 앱의 인앱 브라우저에서 휴대폰으로 열립니다.

## 개발 명령어

Node.js는 nvm으로 설치한 LTS 버전을 씁니다.

- `npm run dev`: 개발 서버 실행 (http://localhost:3000)
- `npm run build`: 프로덕션 빌드
- `npm run start`: 빌드 결과 실행
- `npm run lint`: ESLint 검사

테스트 스크립트는 아직 없습니다.

Next.js 16은 학습 데이터와 API가 다를 수 있습니다. 코드를 쓰기 전에 [AGENTS.md](AGENTS.md)에 적힌 대로 `node_modules/next/dist/docs/`의 문서를 확인하세요.
