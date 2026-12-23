# STEP 2. 백엔드 구현 계획

> 작성일: 2026-12-23
> 참고 문서: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md), [AGENTS.md](../AGENTS.md)

---

## 1. 사전 조사 결과 (원칙 2 적용)

- **Upstage 모델명 확인**: Upstage 공식 문서(`console.upstage.ai`) 기준 실제 모델 ID는 소문자 **`"solar-pro4"`** 입니다. (`PRD_업무말투변환기.md`의 `solar-Pro4` 표기는 구현 시 `"solar-pro4"`로 적용하고 문서도 최신화합니다.)
- **LangChain 연동 (`langchain-upstage==0.7.7`)**:
  - `from langchain_upstage import ChatUpstage`
  - `from langchain_core.messages import SystemMessage, HumanMessage`
  - `python-dotenv`의 `load_dotenv()`로 `.env`의 `UPSTAGE_API_KEY`를 로드한 뒤 `ChatUpstage(model="solar-pro4")` 인스턴스에서 `chat.invoke([SystemMessage(...), HumanMessage(...)])`를 호출합니다.
- **정적 페이지 서빙 (`fastapi==0.168.4`)**:
  - API 라우터(`/health`, `/api/convert`) 등록 후, `StaticFiles(directory=FRONTEND_DIR, html=True)`를 `/`에 마운트해 `index.html` 및 `css/`, `js/` 정적 자산을 서빙합니다.

---

## 2. 구현 대상 파일 및 세부 내용

1. **`backend/models/schemas.py`**
   - `TargetAudience = Literal["boss", "colleague", "client", "team"]`
   - `ConvertRequest(text: str, target_audience: TargetAudience)` (`text`는 1자 이상 필수, 공백만 입력 시 검증 오류 `422`)
   - `ConvertResponse(converted_text: str, target_audience: TargetAudience, original_text: str)`

2. **`backend/prompts/templates.py`**
   - PRD 5번 섹션 기준 4종(`boss`, `colleague`, `client`, `team`) 시스템 프롬프트 딕셔너리(`PROMPTS`) 정의

3. **`backend/services/tone_converter.py`**
   - `load_dotenv()`로 환경 변수 로드
   - `ChatUpstage(model="solar-pro4")`와 `SystemMessage`/`HumanMessage`를 사용해 `convert_tone(text: str, target_audience: str) -> str` 구현

4. **`backend/routers/convert.py`**
   - `POST /api/convert` 엔드포인트 구현
   - 성공 시 `ConvertResponse` 반환, LLM API 호출 실패 시 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환

5. **`backend/main.py`**
   - FastAPI 앱 생성 및 CORS 미들웨어 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
   - `GET /health` → `{"status": "ok"}`
   - `/api` prefix로 `convert.router` 등록
   - `frontend/` 디렉토리 `StaticFiles(html=True)` 마운트

---

## 3. 검증 계획

1. `backend` 디렉토리에서 `uvicorn main:app --port 8000` 기동 확인
2. `GET /health` 응답(`200`, `{"status": "ok"}`) 확인
3. `GET /docs` Swagger UI 응답(`200`) 확인
4. `POST /api/convert` 정상 요청(`200`) 및 빈 텍스트/잘못된 대상 요청(`422`) 테스트

---

## 4. 문서 최신화

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md): 백엔드 완료 체크리스트, `STEP 2. 백엔드 구현` 완료 체크(`[x]`), `solar-pro4` 모델명 표기 최신화
- [AGENTS.md](../AGENTS.md): 필요 시 변경 사항 동기화
