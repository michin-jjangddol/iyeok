# A pastel world of eight directions

The added page is `trigrams/directions/pretty/`, titled **인과 8방 (예쁘게)**. The original `trigrams/directions/` page and its scripts are preserved. Home and trigram menus link to both versions.

J's landscape is a connected, softly colored low-poly diorama around a stationary person: exposed earth layers, subterranean wind-worm motion, a mountain stream flowing through Kan into Dui's broad basin, low field flames, riverside willows, and small clouds above the water. Natural landscapes extend across neighboring regions; they are not substitutes for mathematical bead positions.

Codes are read top-to-bottom. Coordinate components are human/earth/heaven (bottom/middle/top line); the scene converts these to Three.js coordinates without changing the trigram association. All eight mathematical beads have radius 4.5, opposite pairs are antipodal, and twelve edges connect one-line differences. Below-ground beads remain visible through terrain; the cutaway control exposes the underground scenery.

The page includes the original fourteen-step learning sequence, selection of all eight trigrams, session-local discovery counts, orbit/zoom/pan/reset controls, and reduced-motion support. The person remains fixed. Three.js r170 and OrbitControls are vendored locally with their MIT license; no runtime CDN request, account, or server is added. WebGL is required; the original page remains linked as a fallback. The new page is currently in Korean.

Checks:

- `node tests/261201_1253_pastel-world_Shana.mjs`
- `node tests/261201_0718_trigram-directions_Laude.mjs`
- `node tests/iching.test.mjs`
- `python tests/261201_1253_pastel-world.browser.py` (Chromium and Playwright)

---

# 인과 8방의 파스텔 작은 세계

추가 페이지는 **인과 8방 (예쁘게)**, 경로는 `trigrams/directions/pretty/`입니다. 원본 페이지와 스크립트는 보존하고 홈·팔괘 메뉴에 새 링크를 추가했습니다.

J의 구상을 바탕으로, 제자리에 선 사람 주위에 부드러운 색의 로우폴리 자연 공간을 만듭니다. 지층, 땅속 바람지렁이, 간의 산에서 감을 거쳐 태로 이어지는 물길, 낮은 들불, 강가 버드나무, 물 위의 작은 구름이 연결됩니다. 자연 풍경은 여러 영역을 이어 구성하며, 수학적 구슬 위치와는 구분합니다.

이진수는 위 효부터, 좌표 성분은 인·지·천(아래·가운데·위 효) 순서입니다. Three.js의 좌표로 변환할 때 괘의 대응을 유지합니다. 구슬은 모두 원점에서 반지름 4.5에 놓이고, 반대괘는 정반대이며, 한 효 차이의 열두 모서리로 연결합니다. 땅 아래 구슬은 지형 너머로 표시하며 땅속 보기로 지하 풍경을 확인할 수 있습니다.

원본의 14단계 학습, 여덟 괘 선택, 현재 페이지에서의 발견 기록, 회전·확대·이동·초기화, 움직임 줄이기를 제공합니다. 사람은 이동하지 않습니다. Three.js와 OrbitControls는 MIT 라이선스와 함께 로컬에 포함하며 외부 CDN·계정·서버를 추가하지 않습니다. WebGL이 필요하며 원본 페이지로 돌아갈 수 있습니다. 새 페이지는 현재 한국어판입니다.

위의 검증 명령으로 좌표·단계와 원본 기능, 모바일·데스크톱 화면 및 조작을 확인합니다.

J의 구상을 바탕으로 SHANA가 작성했습니다.
