# Swagger UI (`/docs`) API 자동 테스트 결과 보고서

- **테스트 일시**: 2026-12-23
- **테스트 대상**: `http://localhost:8000/docs` (FastAPI Swagger UI, OAS 3.1)
- **테스트 도구**: Playwright MCP
- **테스트 결과 요약**: 전체 통과 (`2/2` 엔드포인트 정상 응답)

---

## 1. 테스트 항목 요약

| 번호 | Method | Endpoint | 테스트 내용 | 기대 결과 | 실제 결과 | 판정 |
|---|---|---|---|---|---|---|
| 1 | `GET` | `/health` | 서버 상태 확인 | `200 OK`, `{"status": "ok"}` | `200 OK`, `{"status": "ok"}` | ✅ PASS |
| 2 | `POST` | `/api/convert` | 업무 말투 변환 요청 (`boss`) | `200 OK`, 변환된 텍스트 반환 | `200 OK`, 변환 결과 및 CORS 헤더 정상 반환 | ✅ PASS |

---

## 2. 상세 테스트 결과

### 2-1. `GET /health`
- **요청 URL**: `http://localhost:8000/health`
- **cURL (Swagger UI 생성)**:
  ```bash
  curl -X 'GET' 'http://localhost:8000/health' -H 'accept: */*'
  ```
- **응답 상태 코드**: `200`
- **응답 헤더**:
  - `content-type: application/json`
  - `content-length: 15`
  - `server: uvicorn`
- **응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```

---

### 2-2. `POST /api/convert`
- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **cURL (Swagger UI 생성)**:
  ```bash
  curl -X 'POST' \
    'http://localhost:8000/api/convert' \
    -H 'accept: */*' \
    -H 'Content-Type: application/json' \
    -d '{"text": "내일까지 보고서 제출 어려울 것 같음", "target_audience": "boss"}'
  ```
- **응답 상태 코드**: `200`
- **응답 헤더**:
  - `access-control-allow-origin: *`
  - `content-type: application/json`
  - `content-length: 475`
  - `server: uvicorn`
- **응답 본문**:
  ```json
  {
    "converted_text": "안녕하세요. 현재로서는 내부 검토가 추가로 필요한 관계로, 내일 예정된 보고서 제출이 다소 어려울 것 같습니다.\n\n가능한 한 신속하게 작업을 마무리하여 제출할 수 있도록 최선을 다하겠습니다.\n\n업무에 참고하여 주시기 바라며, 너른 양해 부탁드립니다. 감사합니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```

---

## 3. 결론
- FastAPI 서버(`uvicorn main:app --reload --port 8000`)에서 Swagger UI(`/docs`)가 정상 노출되며, `GET /health` 및 `POST /api/convert` 엔드포인트 모두 의도한 스키마와 CORS 헤더로 정상 동작함을 확인했습니다.
