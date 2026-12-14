# AI Studio 2026 Builder Passport — Mobile Web App

Google AI Studio 2026 Builder Passport(`ai.studio/wrapped`)를 모바일 환경에 최적화된 인터랙티브 웹앱(PWA)으로 구현한 프로젝트입니다.

## 주요 기능

- **모바일 단면 플립 & 펼침(Spread) 듀얼 뷰**
  - 모바일 세로 화면에서는 한 페이지씩 크게 읽고 스와이프/터치로 넘기는 **14페이지 단면 여권 모드**로 자동 전환됩니다.
  - 하단 독의 `펼침 / 단면` 버튼으로 원본 8개 스프레드(양면 펼침 + 2026 활동 로그 게이트폴드)도 언제든 전환할 수 있습니다.
- **오리지널 비주얼 & 촉각 인터랙션**
  - 초록 커팅매트 그리드 + 부드럽게 흔들리는 나뭇잎 햇살 그림자(`mix-blend-mode: multiply`, 설정에서 ON/OFF 가능)
  - 포인터/터치에 반응하는 가죽 표지 은박 도트 엠블럼
  - **No 01**: 블루 하프톤 도트 아바타, 12개월 스탬프(월별 탭 상세), `HELLO my name is` 떼어지는 스티커, MRZ 코드
  - **No 02**: 코랄 풀블리드 스프레드, `STEADY BUILDER` 스탬프, **2026 활동 히트맵 게이트폴드 드로어**
  - **No 03**: `AIS BUILD MARATHON` 레이스 번호표(`164` 스텝), 인터랙티브 `0M → 250M LAP` 풋스텝 트랙
  - **No 04**: `109.3K` 토큰 & 312페이지 종이 더미 일러스트, 스킬 우표 타임라인(`ANDROID UI`, `ROOM DB`), 눈 깜빡이는 책 스티커
  - **No 05**: 인터랙티브 24시간 방사형 시계(`10PM-3AM`), 최장 스트릭 & 주간 차트, 뒤집어 볼 수 있는 `MONDAY NIGHTS` 엽서
  - **No 06**: 연말 요약 지표, `GEMINI API` 소인 카드, 인터랙티브 `EXIT 2026 CLEARED` 스탬프 & `RENEWED 2027` 골드 씰
- **커스터마이징 & 원본 ZIP 뷰어**
  - 설정 시트(`⚙`)에서 소유자 이름·통계 수정 및 **사진 → 블루 하프톤 도트 아바타** 실시간 변환 지원(`localStorage` 자동 저장)
  - 다른 `ai-studio-*-passport.zip` 파일을 불러와 원본 PNG 스프레드를 스와이프/확대로 바로 감상 가능

## 실행 방법

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
npm run preview
```
