# 식은 커피 연구소 실서비스 전환 가이드

## 지금 만들어진 것

이 프로젝트는 정적 화면에서 한 단계 올라간 MVP 서비스입니다.

- `server.js`: 정적 파일 제공 + JSON API
- `data/store.json`: 구독자, 댓글, 발송 로그 저장
- `app.js`: API가 있으면 서버 저장, 없으면 브라우저 임시 저장
- `.env.example`: 운영 환경변수 예시

외부 패키지를 쓰지 않아서 바로 실행할 수 있습니다.

```bash
npm start
```

접속 주소:

```text
http://127.0.0.1:5173
```

상태 확인:

```bash
curl http://127.0.0.1:5173/api/health
```

## API 구조

### 공개 API

- `GET /api/state`
  - 댓글, 구독자 수, 발송 로그 요약을 가져옵니다.
  - `ADMIN_TOKEN`이 설정된 운영 환경에서는 구독자 이메일 목록을 숨깁니다.

- `POST /api/subscribers`
  - 구독자를 추가하거나 같은 이메일의 관심 주제를 업데이트합니다.
  - Body:

```json
{
  "name": "수연",
  "email": "reader@example.com",
  "interests": ["온도", "노동"]
}
```

- `POST /api/comments`
  - 글에 댓글을 저장합니다.
  - Body:

```json
{
  "postId": "temperature-public-sphere",
  "author": "수연",
  "body": "좋은 문장입니다."
}
```

### 관리자 API

- `POST /api/newsletter/send`
  - `ADMIN_TOKEN`이 설정되어 있으면 요청 헤더에 `x-admin-token`이 필요합니다.
  - `RESEND_API_KEY`가 없으면 실제 발송 없이 로그만 남깁니다.
  - Body:

```json
{
  "subject": "식은 커피 연구소 파일럿 레터",
  "body": "이번 주의 질문..."
}
```

## 로컬 운영 순서

1. Node 18 이상 확인

```bash
node -v
```

2. 서버 실행

```bash
npm start
```

3. 브라우저에서 접속

```text
http://127.0.0.1:5173
```

4. 관리자 모드 테스트
   - 로컬에서 `ADMIN_TOKEN`을 설정하지 않으면 토큰 없이 관리자 모드를 사용할 수 있습니다.
   - 운영 배포 전에는 반드시 `ADMIN_TOKEN`을 설정하세요.

## 실제 이메일 발송 켜기

`RESEND_API_KEY`와 `NEWSLETTER_FROM`을 설정하면 발송 API가 Resend로 메일을 보냅니다.

```bash
export ADMIN_TOKEN="긴-랜덤-관리자-토큰"
export RESEND_API_KEY="re_..."
export NEWSLETTER_FROM="Cold Coffee Lab <newsletter@your-domain.com>"
npm start
```

운영에서는 반드시 다음을 준비하세요.

- 발신 도메인 인증
- 수신 거부 링크
- 개인정보처리방침
- 발송 실패/반송 처리
- 구독 확인 절차

## 배포 선택지

가장 간단한 순서:

1. 이 프로젝트를 GitHub 저장소에 올립니다.
2. Render, Railway, Fly.io 같은 Node 서버 배포 서비스에 연결합니다.
3. 환경변수 `ADMIN_TOKEN`, `RESEND_API_KEY`, `NEWSLETTER_FROM`을 설정합니다.
4. 도메인을 연결합니다.
5. HTTPS가 켜졌는지 확인합니다.

주의:

- `data/store.json` 파일 저장은 작은 MVP에는 좋지만, 서버가 재배포되면 사라질 수 있는 환경이 있습니다.
- 실제 장기 운영은 Postgres/Supabase/Neon 같은 데이터베이스로 옮기는 것이 좋습니다.

## 다음 단계

실서비스로 더 단단하게 만들려면 아래 순서로 확장하면 됩니다.

1. `data/store.json`을 Postgres/Supabase로 교체
2. 관리자 토큰을 로그인 세션으로 교체
3. 글 작성/수정 관리자 화면 추가
4. 뉴스레터 발송 전 미리보기와 테스트 발송 추가
5. 구독 확인 메일과 수신 거부 API 추가
6. 댓글 스팸 방지와 관리자 승인 기능 추가
