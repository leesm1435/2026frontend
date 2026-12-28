# 제품 요구사항 정의서 (PRD)

**문서명**: React + Express + MySQL 풀스택 웹 애플리케이션 PRD  
**대상 경로**: `d:\react_class\front_back`  
**버전**: v1.0  
**작성일**: 2026-12-28  

---

## 1. 제품 개요

### 1.1 배경 및 목적
본 프로젝트는 **Frontend(React)**, **Backend(Node.js + Express)**, **Database(MySQL)**를 연동하여 실무형 웹 애플리케이션의 핵심 기능인 **CRUD(생성/조회/수정/삭제)**, **검색 및 페이지네이션**, **전역 상태 관리(Context API)**, **비밀번호 해시 암호화(bcrypt) 및 JWT 기반 회원 인증**, **고객 문의 접수/관리(QnA)**를 통합 구현·검증하기 위한 풀스택 웹 애플리케이션입니다.

### 1.2 핵심 목표
- 다중 도메인(`Goods`, `BookStore`, `Fruits`, `Noodle`) 데이터의 일관된 CRUD 파이프라인 제공
- 클라이언트 사이드 검색 및 페이지네이션을 통한 대량 데이터 탐색 UX 제공
- `AlterContext` 기반 실시간 메뉴별 데이터 건수 뱃지 표시
- `bcrypt` + `JWT` 기반의 기본/확장(ver.1 / ver.2) 회원가입·로그인 인증 체계 구현
- 고객 문의 접수 폼과 관리자용 문의 목록(당일 `NEW` 배지 포함) 통합 제공

---

## 2. 사용자 역할 및 주요 시나리오

| 역할 | 설명 | 주요 이용 기능 |
| --- | --- | --- |
| **일반 사용자 (비로그인)** | 인증 토큰 없이 접근하는 방문자 | 메인 안내 조회, 데이터 목록/검색/페이지네이션 조회, 회원가입, 로그인, 문의사항 등록 |
| **인증 사용자 (로그인)** | `localStorage`에 JWT `token` 및 `username`을 보유한 사용자 | 메인 화면 개인화 환영 문구 표시 및 로그아웃, 각 도메인 데이터 등록·수정·삭제 |
| **관리자 (실습 관점)** | 등록된 데이터 및 고객 문의 현황을 확인하는 사용자 | 도메인별 목록/건수 뱃지 모니터링, `QuestionList` 문의 내역 확인 |

> ※ 현재 버전에서는 백엔드 API에 JWT 검증 미들웨어가 적용되어 있지 않으므로, 추후 역할 기반 접근 제어(RBAC) 고도화가 필요합니다(10절 참고).

---

## 3. 시스템 아키텍처 및 기술 스택

### 3.1 아키텍처 흐름

```mermaid
flowchart LR
    U["사용자 (Browser)"] --> FE["Frontend (React 19 / Router 8 / Axios)"]
    FE -->|"HTTP JSON (CORS 허용)\nhttp://localhost:9070"| BE["Backend (Node.js / Express 5)"]
    BE -->|"mysql driver"| DB[("MySQL Database: green")]
    FE <-->|"token, username"| LS["localStorage"]
    FE <-->|"메뉴별 건수 상태"| CTX["AlterContext (Context API)"]
```

### 3.2 기술 스택

| 구분 | 기술 / 라이브러리 | 버전 (`package.json` 기준) | 용도 |
| --- | --- | --- | --- |
| Frontend | `react` / `react-dom` | `^19.3.1` | UI 컴포넌트 렌더링 |
| Frontend | `react-router` | `^8.5.4` | SPA 라우팅 (`BrowserRouter`, `Routes`, `Route`) |
| Frontend | `axios` | `^1.22.0` | 백엔드 REST API 비동기 통신 |
| Frontend | `react-scripts` | `5.0.1` | 빌드/개발 서버 |
| Frontend | CSS / SCSS | - | 레이아웃 및 컴포넌트 스타일링 (`Login2.css`, `Question.scss/css`) |
| Backend | `express` | `^5.3.0` | REST API 서버 및 라우팅 (Port: `9070`) |
| Backend | `mysql` | `^2.18.1` | MySQL DB 연결 및 쿼리 실행 (`database: green`) |
| Backend | `cors` | `^2.8.6` | 프론트-백엔드 교차 출처(CORS) 요청 허용 |
| Backend | `bcrypt` | `^6.0.0` | 비밀번호 단방향 해시 암호화 및 비교 |
| Backend | `jsonwebtoken` | `^9.0.3` | JWT 인증 토큰 발급 (`expiresIn: '1h'`) |
| Dev | `nodemon` | `^3.1.14` | 백엔드 개발 서버 자동 재시작 |

### 3.3 주요 디렉터리 구조
- `backend/server.js`: Express 서버 설정, MySQL 연결, 전체 REST API 라우터 정의
- `frontend/src/App.js`: 전역 레이아웃(Header/Nav/Main/Footer), `AlterProvider` 래핑, 전체 라우트 매핑
- `frontend/src/components/AlterContext.js`: 메뉴별 데이터 건수 전역 상태 Provider
- `frontend/src/components/Main.js`: 메인 페이지 및 로그인 상태 UI
- `frontend/src/components/{Goods,BookStore,Fruits,Noodle}*.js`: 도메인별 목록/등록/수정 컴포넌트
- `frontend/src/components/{Login,Join,Login2,Join2}.js`: 인증 ver.1 / ver.2 컴포넌트
- `frontend/src/components/{Question,QuestionList}.js`: 문의 접수 및 관리자 문의 목록 컴포넌트
- `frontend/public/images/{naver,kakao,google}_login.png`: 간편 로그인 UI 에셋
- `frontend/src/asset/images/newicon.gif`: 당일 문의글 신규 배지 이미지

---

## 4. 정보 구조(IA) 및 화면 라우트

| 메뉴명 | 경로(Route) | 컴포넌트 | 페이지 유형 | 설명 |
| --- | --- | --- | --- | --- |
| Main | `/` | `Main.js` | 메인 | 로그인/로그아웃 상태, 실습 및 이론 안내 |
| Goods | `/goods` | `Goods.js` | 서브(목록) | 상품 목록, 검색, 페이지네이션, 삭제 |
| Goods 등록 | `/goods/goodscreate` | `GoodsCreate.js` | 서브(등록) | 신규 상품 등록 |
| Goods 수정 | `/goods/:g_code` | `GoodsUpdate.js` | 서브(수정) | 기존 상품 수정 |
| bookstore | `/bookstore` | `BookStore.js` | 서브(목록) | 서점 목록, 지역 검색, 페이지네이션, 삭제 |
| bookstore 등록 | `/bookstore/bookstorecreate` | `BookStoreCreate.js` | 서브(등록) | 신규 서점 등록 (3단계 지역 선택) |
| bookstore 수정 | `/bookstore/:CODE` | `BookStoreUpdate.js` | 서브(수정) | 기존 서점 수정 (3단계 지역 선택) |
| fruits | `/fruits` | `Fruits.js` | 서브(목록) | 과일 목록, 검색, 페이지네이션, 삭제 |
| fruits 등록 | `/fruits/fruitscreate` | `FruitsCreate.js` | 서브(등록) | 신규 과일 등록 |
| fruits 수정 | `/fruits/:num` | `FruitsUpdate.js` | 서브(수정) | 기존 과일 수정 |
| noodle | `/noodle` | `Noodle.js` | 서브(목록) | 면류 목록, 검색, 페이지네이션, 삭제 |
| noodle 등록 | `/noodle/create` | `NoodleCreate.js` | 서브(등록) | 신규 면류 등록 |
| noodle 수정 | `/noodle/:num` | `NoodleUpdate.js` | 서브(수정) | 기존 면류 수정 |
| question | `/question` | `Question.js`, `QuestionList.js` | 서브(복합) | 문의 접수 폼 + 관리자 문의 목록 |
| 로그인&회원가입 | `/login` | `Login.js` | 서브(인증) | 기본 로그인 (`users`) |
| 회원가입(ver.1) | `/register` | `Join.js` | 서브(인증) | 기본 회원가입 (`users`) |
| 로그인&회원가입 ver.2 | `/login2` | `Login2.js` | 서브(인증) | 확장 로그인 + 간편가입 UI (`users2`) |
| 회원가입(ver.2) | `/register2` | `Join2.js` | 서브(인증) | 확장 회원가입 (`users2`) |

---

## 5. 상세 기능 요구사항

### 5.1 공통 레이아웃 및 전역 상태 (`App.js`, `AlterContext.js`)
- **FR-CM-01 (내비게이션)**: 모든 페이지 상단에 8개 메뉴 링크(`Main`, `Goods`, `bookstore`, `fruits`, `noodle`, `question`, `로그인&회원가입`, `로그인&회원가입 ver.2`)를 제공한다.
- **FR-CM-02 (실시간 카운트 뱃지)**: `AlterProvider`가 앱 마운트 시 각 백엔드 GET API를 호출하여 건수를 저장하고, 건수가 `0`보다 클 때 메뉴명 옆에 빨간색 원형 뱃지(`badgeStyle`)로 출력한다. 각 도메인 목록 페이지에서 조회·삭제 시 Context setter를 호출하여 즉시 갱신한다.
- **FR-CM-03 (푸터)**: 모든 페이지 하단에 저작권 문구를 표시한다.

### 5.2 메인 페이지 (`Main.js`)
- **FR-MN-01 (로그인 상태 분기)**: `localStorage.getItem('username')` 값을 기준으로:
  - 로그인 시: `{username}님, 환영합니다.!` 문구 및 `로그아웃` 버튼 표시
  - 비로그인 시: `로그인` 버튼 표시 (클릭 시 `/login` 이동)
- **FR-MN-02 (로그아웃)**: `로그아웃` 클릭 시 `localStorage`에서 `token`, `username`을 삭제하고 화면 상태를 `null`로 즉시 전환한다.
- **FR-MN-03 (실습 안내 콘텐츠)**: CRUD 요구사항, 페이지네이션 개념 및 장점, React Context API 3대 구성요소, 숫자 뱃지 구현 순서를 안내한다.

### 5.3 Goods 관리 (`Goods.js`, `GoodsCreate.js`, `GoodsUpdate.js`)
- **FR-GD-01 (목록 조회)**: `GET /goods` 호출 (`g_code DESC` 정렬).
- **FR-GD-02 (검색)**: 상품명(`g_name`) 대소문자 무시 부분 일치 필터링. 검색 버튼 클릭 및 `Enter` 키 입력 지원. 검색 시 1페이지로 초기화.
- **FR-GD-03 (페이지네이션)**: 페이지당 `5`건 표시, 현재 페이지 기준 최대 5개 번호 블록(`currentPage - 2` ~ `startPage + 4`) 노출.
- **FR-GD-04 (등록)**: `g_code`, `g_name`, `g_cost` 입력 후 `POST /goods`. 백엔드에서 3개 항목 누락 시 `400` 반환. 성공 시 `alert` 후 `/goods` 이동.
- **FR-GD-05 (수정)**: `GET /goods/:g_code`로 기존 값 로드(`g_code`는 `readOnly`). `g_name`, `g_cost` 수정 후 `PUT /goods/:g_code`. 성공 시 `/goods` 이동.
- **FR-GD-06 (삭제)**: `window.confirm` 확인 후 `DELETE /goods/:g_code`. 성공 시 목록 자동 재조회(`loadData`).

### 5.4 BookStore 관리 (`BookStore.js`, `BookStoreCreate.js`, `BookStoreUpdate.js`)
- **FR-BS-01 (목록 조회/검색/페이지네이션)**: `GET /bookstore` 조회. 지역 통합 문자열(`AREA1 + AREA2 + AREA3`) 기준 검색 지원. 페이지당 `7`건 표시.
- **FR-BS-02 (등록 — 3단계 연동 지역 선택)**:
  - `AREA1`(시/도: 서울, 경기, 부산, 대구, 광주, 대전, 강원, 경남, 제주도) 선택 시 하위 `AREA2`(구/시) 목록 동적 바인딩 및 `AREA2`, `AREA3` 초기화
  - `AREA2` 선택 시 하위 `AREA3`(동/구) 목록 동적 바인딩 및 `AREA3` 초기화
  - `BOOK_CNT`는 `handleChange`에서 `Number()`로 숫자 변환
  - 백엔드에서 모든 필드(`NAME`, `AREA1`, `AREA2`, `AREA3`, `BOOK_CNT`, `OWNER_NM`, `TEL_NUM`) 필수 검증
- **FR-BS-03 (수정)**: `GET /bookstore/:CODE` 로드(`CODE` `readOnly`) 후 3단계 지역 드롭다운 동일 로직으로 수정(`PUT /bookstore/:CODE`).
- **FR-BS-04 (삭제)**: `window.confirm` 확인 후 `DELETE /bookstore/:CODE`, 목록 자동 갱신.

### 5.5 Fruits 관리 (`Fruits.js`, `FruitsCreate.js`, `FruitsUpdate.js`)
- **FR-FR-01 (목록 조회/검색/페이지네이션)**: `GET /fruits` (`num DESC` 정렬). 과일명(`name`) 검색, 가격 `toLocaleString()` 천단위 콤마, `reg_date.substring(0, 10)` 날짜 표시, 페이지당 `7`건.
- **FR-FR-02 (등록)**: `name`, `price`, `color`, `country` 입력 및 백엔드 필수 검증 후 `POST /fruits`.
- **FR-FR-03 (수정)**: `GET /fruits/:num` 로드(`num` `readOnly`) 후 `PUT /fruits/:num` 실행. 수정 시 DB의 `reg_date`를 `NOW()`로 자동 갱신.
- **FR-FR-04 (삭제)**: `window.confirm` 확인 후 `DELETE /fruits/:num`, 목록 자동 갱신.

### 5.6 Noodle 관리 (`Noodle.js`, `NoodleCreate.js`, `NoodleUpdate.js`)
- **FR-ND-01 (목록 조회/검색/페이지네이션)**: `GET /noodle` 조회. 상품명(`name`) 검색, 가격 천단위 콤마, `reg_date.substring(0, 10)` 표시, 페이지당 `7`건.
- **FR-ND-02 (등록)**: `name`, `company`, `kind`, `price`, `e_date` 입력 및 백엔드 필수 검증 후 `POST /noodle`.
- **FR-ND-03 (수정)**: `GET /noodle/:num` 로드(`num` `readOnly`, `e_date` 앞 10자리 포맷팅) 후 `PUT /noodle/:num` 호출. *(※ 현재 백엔드 `PUT /noodle/:num` 라우트 미구현 — 10절 참고)*
- **FR-ND-04 (삭제)**: `window.confirm` 확인 후 `DELETE /noodle/:num`, 목록 자동 갱신.

### 5.7 회원/인증 ver.1 (`Login.js`, `Join.js`) 및 ver.2 (`Login2.js`, `Join2.js`)
- **FR-AU-01 (회원가입 ver.1)**: `username` 공백 불가, `password` 4자 이상, `password === confirmpassword` 검증. 통과 시 `POST /register`에서 `bcrypt.hash(password, 10)`으로 암호화 후 `users` 테이블 저장. 중복 아이디(`ER_DUP_ENTRY`) 시 `400` 반환.
- **FR-AU-02 (로그인 ver.1)**: `POST /login`에서 `bcrypt.compare` 검증 성공 시 JWT 발급(`{id, username}`, `expiresIn: '1h'`). 프론트에서 `localStorage`에 `token`, `username` 저장 후 `/` 이동. 아이디/비밀번호 찾기 링크(`/id_search`, `/pw_search`)는 UI 링크만 존재.
- **FR-AU-03 (회원가입 ver.2)**: `username`, `password`, `password2`(일치 검증), `tel`, `email` 입력 및 `초기화(handleReset)` 버튼 제공. `POST /register2`에서 필수값 검증 및 `bcrypt.hash` 후 `users2` 테이블 저장.
- **FR-AU-04 (로그인 ver.2)**: `POST /login2`로 인증 및 JWT 발급. 하단에 네이버/카카오/구글 간편가입 버튼 이미지 UI 제공(연동 로직은 미구현).

### 5.8 문의하기 / QnA (`Question.js`, `QuestionList.js`)
- **FR-QN-01 (문의 접수)**: 성함(`name`), 전화번호(`phone`), 이메일(`email`), 문의내용(`content`) 입력 및 **개인정보처리방침 동의 체크박스(`agree`)** 필수 확인 후 `POST /api/question` 전송. 성공 시 입력값 및 체크박스 초기화.
- **FR-QN-02 (관리자 문의 목록)**: `GET /api/question` (`id DESC` 정렬), 페이지당 `5`건 페이지네이션. `toLocaleDateString('ko-KR')`로 날짜 포맷팅하며, 접수일이 오늘 날짜와 일치하는 항목에는 `newicon.gif`(`신규글`) 배지를 표시.

---

## 6. REST API 명세 요약

| 도메인 | Method | Endpoint | 요청 Body / Params | 응답 / 비고 |
| --- | --- | --- | --- | --- |
| 공통 | `GET` | `/` | - | `"Excused fron Backend"` |
| Goods | `GET` | `/goods` | - | 전체 배열 (`g_code DESC`) |
| Goods | `GET` | `/goods/:g_code` | `g_code` | 단건 객체 (없으면 `400`) |
| Goods | `POST` | `/goods` | `g_code, g_name, g_cost` | `{success, insertId}` |
| Goods | `PUT` | `/goods/:g_code` | `g_name, g_cost` | `{success}` |
| Goods | `DELETE` | `/goods/:g_code` | `g_code` | `{success}` |
| BookStore | `GET` | `/bookstore` | - | 전체 배열 |
| BookStore | `GET` | `/bookstore/:CODE` | `CODE` | 단건 객체 (없으면 `404`) |
| BookStore | `POST` | `/bookstore` | `NAME, AREA1~3, BOOK_CNT, OWNER_NM, TEL_NUM` | `{success, insertId}` |
| BookStore | `PUT` | `/bookstore/:CODE` | `NAME, AREA1~3, BOOK_CNT, OWNER_NM, TEL_NUM` | `{success}` |
| BookStore | `DELETE` | `/bookstore/:CODE` | `CODE` | `{success}` |
| Fruits | `GET` | `/fruits` | - | 전체 배열 (`num DESC`) |
| Fruits | `GET` | `/fruits/:num` | `num` | 단건 객체 (없으면 `404`) |
| Fruits | `POST` | `/fruits` | `name, price, color, country` | `{success, insertId}` |
| Fruits | `PUT` | `/fruits/:num` | `name, price, color, country` | `{success}` (`reg_date = NOW()`) |
| Fruits | `DELETE` | `/fruits/:num` | `num` | `{success}` |
| Noodle | `GET` | `/noodle` | - | 전체 배열 |
| Noodle | `GET` | `/noodle/:num` | `num` | 단건 객체 (없으면 `404`) |
| Noodle | `POST` | `/noodle` | `name, company, kind, price, e_date` | `{success, insertId}` |
| Noodle | `DELETE` | `/noodle/:num` | `num` | `{success}` (`PUT` 미구현) |
| Auth v1 | `GET` | `/login` | - | `users` 전체 배열 |
| Auth v1 | `POST` | `/register` | `username, password` | `{success}` |
| Auth v1 | `POST` | `/login` | `username, password` | `{token}` |
| Auth v2 | `GET` | `/login2` | - | `users2` 전체 배열 |
| Auth v2 | `POST` | `/register2` | `username, password, tel, email` | `{success}` |
| Auth v2 | `POST` | `/login2` | `username, password` | `{token}` |
| QnA | `GET` | `/api/question` | - | 전체 배열 (`id DESC`) |
| QnA | `POST` | `/api/question` | `name, phone, email, content` | `"문의사항 등록완료"` |

---

## 7. 데이터 모델 (MySQL Database: `green`)

| 테이블명 | 주요 컬럼 | 비고 |
| --- | --- | --- |
| `goods` | `g_code (PK)`, `g_name`, `g_cost` | 상품 관리 |
| `book_store` | `CODE (PK)`, `NAME`, `AREA1`, `AREA2`, `AREA3`, `BOOK_CNT`, `OWNER_NM`, `TEL_NUM` | 서점 관리 |
| `fruits` | `num (PK)`, `name`, `price`, `color`, `country`, `reg_date` | 과일 관리 (수정 시 `reg_date = NOW()`) |
| `noodle` | `num (PK)`, `name`, `company`, `kind`, `price`, `e_date`, `reg_date` | 면류 관리 |
| `users` | `id (INT PK AUTO_INCREMENT)`, `username (VARCHAR(100) UNIQUE NOT NULL)`, `password (VARCHAR(255) NOT NULL)`, `datetime (TIMESTAMP)` | 회원 v1 (`Login.js` 명시 DDL) |
| `users2` | `id (INT PK AUTO_INCREMENT)`, `username (VARCHAR(100) UNIQUE NOT NULL)`, `password (VARCHAR(255) NOT NULL)`, `email (VARCHAR(255) NOT NULL)`, `tel (VARCHAR(255) NOT NULL)`, `datetime (TIMESTAMP)` | 회원 v2 (`Login2.js` 명시 DDL) |
| `question` | `id (PK)`, `name`, `phone`, `email`, `content`, `date` | 고객 문의 관리 |

---

## 8. 비기능 요구사항

- **보안**:
  - 비밀번호는 `bcrypt`(saltRounds: `10`)로 단방향 해시 저장
  - JWT 서명 키(`SECRET_KEY`)는 운영 환경에서 `.env` 환경변수로 분리 필수
  - 회원 목록 조회 시 `password` 컬럼 노출 금지
- **성능 / UX**:
  - 목록 페이지네이션(5건 또는 7건 단위)으로 초기 렌더링 부담 완화
  - 검색 실행 시 `currentPage`를 `1`로 리셋하여 빈 페이지 방지
  - 삭제 시 `window.confirm`을 통해 오조작 방지
- **유지보수성**:
  - SQL 파라미터 바인딩(`?`) 사용으로 SQL Injection 방어
  - API URL(`http://localhost:9070`)을 환경변수(`REACT_APP_API_URL`)로 공통화 권장

---

## 9. 현재 구현의 알려진 버그 및 개선 과제

코드 분석 중 확인된 즉시 개선 필요 항목입니다.

| 우선순위 | 위치 | 현상 / 이슈 | 개선 방안 |
| --- | --- | --- | --- |
| **Critical** | `backend/server.js` (L546–555) | `POST /login2`에서 `bcrypt.compare(...)`에 `async/await`가 누락되어 `isMatch`가 Promise 객체(항상 truthy)로 판별됨 → **비밀번호 검증 우회 가능** | 콜백을 `async (err, result)`로 변경하고 `await bcrypt.compare(...)` 적용 |
| **High** | `backend/server.js` (L182, L193) | `GET /login`, `GET /login2`가 `SELECT *`로 해시된 `password`를 포함한 전체 회원 정보를 반환 | `SELECT COUNT(*) AS count` 또는 `id, username` 등 최소 컬럼만 반환 |
| **High** | `backend/server.js` (L7) | `SECRET_KEY = 'test'` 하드코딩, DB 접속 정보 평문 기재 | `.env` 및 `dotenv` 도입 |
| **Medium** | `backend/server.js` | `NoodleUpdate.js`가 호출하는 `PUT /noodle/:num` 엔드포인트 미구현 | `app.put('/noodle/:num', ...)` 라우트 추가 |
| **Medium** | `frontend/src/components/AlterContext.js` (L65–81) | `/login`, `/login2` 응답 처리에서 `setLoginCount`/`setLogin2Count` 대신 `setQnaCount`를 잘못 호출함 | 각기 `setLoginCount`, `setLogin2Count`로 수정 |
| **Medium** | `backend/server.js` (L522) | `register2` 중복 에러 체크가 `err == 'ER_DUP_ENTRY'`로 되어 있어 실제 에러(`err.code`)를 감지하지 못함 | `err.code === 'ER_DUP_ENTRY'`로 수정 |
| **Low** | `BookStoreCreate.js` / `BookStoreUpdate.js` | `area3List`에 일부 구/시만 정의되어 나머지 지역 선택 시 필수(`required`) 항목인 `AREA3` 선택 불가 | 전체 지역 데이터 보완 또는 `area3List` 미정의 시 직접 입력/선택 비필수 처리 |
| **Low** | `Login.js`, `Login2.js` | 아이디/비밀번호 찾기 링크(`/id_search`, `/pw_search`) 및 소셜 로그인 이미지 클릭 동작 미구현 | 해당 라우트 및 OAuth 연동 추가 |

---

## 10. 향후 로드맵

1. **Phase 1 (안정화 & 보안)**: 9절의 Critical/High/Medium 버그 수정, `.env` 환경변수 분리, `PUT /noodle/:num` 구현
2. **Phase 2 (인증 고도화)**: JWT 검증 미들웨어 도입(등록/수정/삭제 및 관리자 문의 목록 보호), 카카오/네이버/구글 OAuth2 실제 연동
3. **Phase 3 (UX/아키텍처 개선)**: 공통 `Pagination` / `SearchBar` / `Axios` 인스턴스 모듈화, 서버 사이드 검색·페이지네이션 전환, 반응형 UI 강화
