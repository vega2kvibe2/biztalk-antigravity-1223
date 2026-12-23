# STEP 3. 프론트엔드 구현 계획

> 작성일: 2026-12-23
> 참고 문서: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md), [AGENTS.md](../AGENTS.md), [frontend-design SKILL.md](../.agents/skills/frontend-design/SKILL.md)

---

## 1. 구현 목표 및 범위 (F-01 ~ F-06)

One Day MVP 기준 핵심 기능에만 집중하여, 프레임워크 없이 순수 HTML5 / CSS3 / Vanilla JS(ES6+)로 구현합니다.

- **F-01**: 텍스트 입력창 (`#inputText`)
- **F-02**: 수신 대상 선택 버튼 4종 (`boss`: 상사/임원, `colleague`: 타팀 동료, `client`: 고객/외부, `team`: 팀 내 동료) — 단일 선택(`.active`)
- **F-03**: `[변환하기]` 버튼 클릭 시 `POST /api/convert` 호출
- **F-04**: 변환 결과를 화면(`#outputText`)에 출력
- **F-05**: API 요청 처리 중 로딩 상태 표시 및 버튼 중복 클릭 방지
- **F-06**: `[복사하기]` 버튼 클릭 시 클립보드 복사 및 복사 완료 피드백

> 제외 범위: 로그인/회원 기능, 변환 이력 저장, 과도한 애니메이션/장식 요소

---

## 2. 디자인 방향 (`frontend-design` + MVP 단순성)

- **톤 & 팔레트**: 한국어 비즈니스 커뮤니케이션 도구에 어울리는 차분하고 신뢰감 있는 스튜디오 문서형 레이아웃
  - 배경: `#F7F8FA` / 카드 표면: `#FFFFFF` / 경계선: `#E2E8F0`
  - 기본 텍스트: `#1E293B` / 보조 텍스트: `#64748B`
  - 강조(Primary Accent): `#1D4ED8` (선택된 수신 대상 및 주요 액션 버튼)
- **타이포그래피**: `Pretendard`, `Noto Sans KR`, 시스템 산세리프 폰트 스택, 가독성 있는 줄간격(`1.6`)
- **레이아웃**: 단일 중앙 컬럼(최대 너비 `720px`), 모바일 반응형 및 키보드 포커스(`:focus-visible`) 지원

---

## 3. 구현 대상 파일

1. **`frontend/index.html`**
   - 시맨틱 HTML5 구조 (`header`, `main`, `section`)
   - 수신 대상 4종 버튼 그룹 (기본 선택 또는 명시적 선택 안내)
   - 원문 입력 `textarea`, `[변환하기]` 버튼 및 로딩 인디케이터
   - 변환 결과 `textarea` (읽기 전용), `[복사하기]` 버튼 및 상태 메시지
2. **`frontend/css/style.css`**
   - CSS 변수 기반 컬러/간격 토큰 정의
   - 수신 대상 버튼(`.target-btn` / `.target-btn.active`) 스타일
   - 로딩 스피너 및 버튼 비활성화 상태, 반응형(모바일) 규칙
3. **`frontend/js/app.js`**
   - `API_BASE` 설정 (동일 오리진 `8000` 서빙 및 로컬 분리 실행 모두 지원)
   - 수신 대상 단일 선택 토글 이벤트
   - `convertTone()` 비동기 호출, 유효성 검증(`422`/빈 입력 안내), 로딩 토글, 오류 안내
   - `copyResult()` 클립보드 복사 및 버튼 피드백

---

## 4. 검증 계획

1. `http://localhost:8000/` 접속 시 `frontend/index.html`, `css/style.css`, `js/app.js` 정상 서빙 확인
2. Playwright 브라우저 테스트:
   - 수신 대상 선택(`boss` 등) 및 원문 입력 후 `[변환하기]` 클릭
   - 로딩 표시 및 변환 결과 출력 확인
   - `[복사하기]` 버튼 동작 확인

---

## 5. 문서 최신화

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md): 프론트엔드 완료 체크리스트 6개 항목 및 `STEP 3. 프론트엔드 구현` 완료 체크(`[x]`)
- [AGENTS.md](../AGENTS.md): 필요 시 변경 사항 동기화
