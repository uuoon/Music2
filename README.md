# Air Chord 2.0

손동작으로 연주하는 밝고 미니멀한 가상 코드 악기 웹앱(PWA)입니다.

## 주요 기능
- **실시간 손 인식:** MediaPipe Hand Landmarker 기반 21개 랜드마크 추적
- **코드 매핑:** 손가락 펼침(1~4개)에 따라 `C`, `G`, `Am`, `F` 코드 자동 전환
- **오디오 엔진:** Web Audio API 기반 화음 지속 재생, 부드러운 페이드 전환, 악기 선택(피아노/기타/신시사이저)
- **녹음 및 재생:** 코드 변경 시점과 연주를 저장하고 다시 재생
- **PWA 지원:** 스마트폰 홈 화면 추가(바로가기) 및 오프라인 캐싱 지원

## GitHub Pages 배포 방법
1. GitHub에서 `air-chord` 저장소를 **Public**으로 생성합니다.
2. 이 폴더 안의 모든 파일(`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `assets/`)을 저장소 최상단에 업로드합니다.
3. **Settings → Pages** → Build and deployment → `Deploy from a branch` → `main` / `/ (root)` → **Save**합니다.
4. 생성된 `https://본인아이디.github.io/air-chord/` 주소로 접속해 스마트폰 홈 화면에 추가합니다.
