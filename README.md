# AI Developer Portfolio

AI 코딩 도구를 활용해 만든 개인 프로토타입과 웹 도구 모음입니다. 저는 주로 문제 정의, 요구사항·화면 흐름 정리, 결과 검토를 맡았습니다. 프로젝트별 구현 상태와 한계는 각 README에 적었습니다. 소개된 정적 데모는 추가 API 키나 유료 서비스를 요구하지 않습니다.

## Projects

- [SONORA](projects/sonora/index.html) — 음악 생성용 브리프와 프롬프트를 작성·미리보기·내보내기
- [Review Ready](projects/review-ready/index.html) — 코드 리뷰 체크리스트와 코멘트 초안 정리
- [Last Light](projects/last-light/index.html) — 자원 관리와 선택으로 진행하는 5일 생존 게임
- [집값표 (LandCalc)](projects/landcalc/index.html) — 임대 수익·대출·공실을 반영해 매물의 현금흐름을 비교
- [Spec Gap](projects/spec-gap/index.html) — 기획 초안의 모호함과 누락 조건을 원문 근거 기반 질문으로 정리

각 프로젝트 폴더에는 제작 이유, 기술 스택, 트러블슈팅과 실행 방법이 정리되어 있습니다.

## Run the portfolio

```bash
cd web
npm ci
npm run dev
```

터미널에 표시되는 로컬 주소를 브라우저에서 여세요. API 키나 `.env` 설정은 필요하지 않습니다.

## Production build

```bash
cd web
npm run build
```

빌드 결과는 `web/dist/`에 생성됩니다. 각 프로젝트 데모도 함께 포함되며, GitHub Pages 워크플로에서 이 폴더를 배포합니다.
