# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 `biztalk_antigravity` 프로젝트를 개발할 때 Antigravity 에이전트가 반드시 숙지하고 준수해야 하는 프로젝트 개요와 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **성격**: One Day 실습 프로젝트 (핵심 기능이 동작하는 MVP 완성 목표)
- **목적**: 사용자가 전달하고 싶은 말을 편하게 입력하면, 메시지를 받는 상대방에 맞는 적절한 업무 언어로 자동 변환해주는 웹 서비스
- **아키텍처 흐름**:
  ```
  사용자 화면 (HTML/CSS/JS) → 처리 서버 (Python FastAPI) → AI 모델 (LangChain + Upstage Solar-Pro4)
  ```

### 수신 대상 (`target_audience`) 4종
| 코드 | 대상 | 변환 방향 |
|---|---|---|
| `boss` | 상사 / 임원 | 격식 있고 공손한 경어체 |
| `colleague` | 타팀 동료 | 정중하면서도 협조적인 업무 어조 |
| `client` | 고객 / 외부 | 친절하고 신뢰감을 주는 서비스 어조 |
| `team` | 팀 내 동료 | 간결하고 실무적인 어조 |

### 기술 스택 (PRD 기준)
- **프론트엔드**: HTML5 / CSS3 / JavaScript (ES6+, 프레임워크 없음)
- **백엔드**: Python 3.11+ / FastAPI / Uvicorn / Pydantic
- **AI 연동**: 최신 `langchain` / `langchain-upstage` (`Upstage Solar-Pro4`, 모델 ID: `solar-pro4`)
- **환경 변수**: `python-dotenv` (`.env`의 `UPSTAGE_API_KEY`)
- **버전 관리 및 배포**: Git / GitHub, Vercel (프론트엔드 및 백엔드)

---

## 2. 프로젝트 구조

### 현재 루트 파일 및 디렉토리
- [개요서_업무말투변환기.md](개요서_업무말투변환기.md): 서비스 목적, 핵심 기능, 전체 흐름 요약
- [PRD_업무말투변환기.md](PRD_업무말투변환기.md): 완료 체크리스트, 기술 스택, API 명세, 디렉토리 구조, 단계별 구현 순서
- `.env`: API 키 등 환경 변수 파일 (**읽기·출력·커밋 절대 금지**)
- `.gitignore`: Git 추적 제외 설정 (`.env`, `__pycache__/`, `*.pyc`, `.venv/`, `.DS_Store`, `node_modules/` 포함)
- `.agents/`: 에이전트 스킬(`karpathy-guidelines`, `frontend-design`) 및 MCP 설정(`mcp_config.json`)

### 목표 디렉토리 구조 (`PRD_업무말투변환기.md` 기준)
```text
biztalk_antigravity/
├── .venv/                      # Python 가상환경
├── backend/
│   ├── main.py                 # FastAPI 앱, CORS, 정적 페이지(index.html) 라우팅
│   ├── requirements.txt        # 의존성 및 최신 버전 명시
│   ├── routers/
│   │   └── convert.py          # POST /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py   # LangChain + Upstage Solar-Pro4 연동
│   ├── prompts/
│   │   └── templates.py        # 수신 대상별 프롬프트 템플릿
│   └── models/
│       └── schemas.py          # Pydantic 요청/응답 스키마
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env
├── .gitignore
├── PRD_업무말투변환기.md
├── 개요서_업무말투변환기.md
└── AGENTS.md
```

---

## 3. 핵심 API 및 기능 범위

### 구현 대상 엔드포인트
- `GET /health` → `{"status": "ok"}`
- `POST /api/convert`
  - 요청: `{"text": "<1자 이상 문자열>", "target_audience": "boss" | "colleague" | "client" | "team"}`
  - 응답(200): `{"converted_text": "...", "target_audience": "...", "original_text": "..."}`
  - 오류: 입력 검증 실패 `422`, LLM API 호출 실패 `500`
- `GET /docs`: FastAPI Swagger UI
- 정적 페이지 라우팅: `index.html` 서빙 및 프론트엔드 호출을 위한 CORS 설정

### 구현 제외 범위 (요청 전 임의 추가 금지)
- 로그인 / 회원 기능
- 변환 이력 저장 (DB 연동)
- 과도한 디자인 고도화
- 복잡한 에러 재시도 로직

---

## 4. Antigravity 작업 규칙

### 4-1. 바이브 코딩 3원칙 (`PRD_업무말투변환기.md` 준수)
1. **완료 기준 우선**: PRD의 완료 체크리스트와 필수 기능(`F-01`~`F-06`) 범위 안에서만 구현한다. 요청되지 않은 부가 기능을 임의로 덧붙이지 않는다.
2. **조사 먼저, 구현 나중**: `langchain`, `langchain-upstage`, Upstage Solar-Pro4 모델명/파라미터, `requirements.txt` 패키지 버전 등은 추측하지 않는다. 구현 전 반드시 **Context7 MCP** 또는 공식 문서를 먼저 조회해 최신 사용법과 버전을 확인한 뒤 코드를 작성한다.
3. **버그 분석 먼저, 수정 나중**: 에러가 발생하면 즉시 코드를 덮어쓰지 말고, 원인을 먼저 분석해 사용자에게 설명한 뒤 수정을 진행한다.

### 4-2. 코딩 행동 지침 (`.agents/skills/karpathy-guidelines/SKILL.md` 준수)
1. **코딩 전 사고 (Think Before Coding)**: 모호한 요구사항이나 여러 해석이 가능한 지점은 임의로 결정하지 않고 가정과 선택지를 먼저 밝힌다.
2. **단순성 우선 (Simplicity First)**: 문제를 해결하는 최소한의 코드만 작성한다. 일회성 코드에 과도한 추상화나 불필요한 설정 옵션을 넣지 않는다.
3. **외과적 변경 (Surgical Changes)**: 요청과 직접 관련된 파일과 코드만 수정한다. 인접 코드·주석·포맷을 임의로 변경하지 않으며, 본인의 변경으로 불필요해진 코드만 정리한다.
4. **목표 주도 실행 (Goal-Driven Execution)**: 각 구현 단계마다 검증 가능한 기준(예: `uvicorn` 기동, `/health` 응답, `/api/convert` 호출, 브라우저 동작 확인)을 세우고 검증 완료 후 보고한다.

### 4-3. UI/프론트엔드 지침
- 프론트엔드 UI 구현 또는 개선 시 `.agents/skills/frontend-design/SKILL.md`를 참고한다.
- 단, One Day MVP 범위를 벗어나지 않도록 핵심 사용성(원문 입력, 수신 대상 4종 선택, 변환하기 버튼 및 로딩 표시, 결과 출력, 복사하기 버튼)에 집중한다.

### 4-4. 보안 · 환경 · Git 규칙
- `.env` 파일의 내용을 읽거나 출력하거나 수정·커밋하지 않는다.
- `UPSTAGE_API_KEY` 등 민감 정보를 소스 코드에 하드코딩하지 않는다.
- 패키지 설치(`pip install`), Git 커밋/푸시, 브랜치 삭제 등 주의가 필요하거나 파괴적인 작업은 사용자 확인 없이 자동 수행하지 않는다.

### 4-5. 계획 및 검증 보고
- 모든 응답은 **한국어**로 간결하고 명확하게 작성한다.
- 다중 파일 생성·수정 또는 5단계 이상 작업은 구현 전에 계획(Plan)을 먼저 제시하고 사용자 확인 후 진행한다.
- 작업 완료 시 실제로 확인한 파일, 실행한 명령어 및 테스트 결과만 사실에 기반해 보고한다.

## 5. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

## 6. Plan 수립한 결과를 plans/ 폴더에 md 형식으로 저장하세요
* 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아래에 작성하세요.
* Plan을 작성하고 확인을 받으세요.