# iYeok (i易)

iYeok — A personal I Ching project for reflection and choice.

> "The hexagram shows the way; the choice belongs to the person."
>
> My I Ching, our stories.

iYeok explores the I Ching (周易) as a reference for reflecting on the present and making choices in life. Recording those choices and sharing experiences are part of its longer-term vision.

It is also a small workshop for playing with how hexagrams are formed: start with one and two, choose how to name three axes, discover eight directions, and combine two trigrams into the 64 hexagrams. Rotate the space and explore the relationships before opening the explanation.

- Website: **https://iyeok.org/**
- Status: **In active development — casting previews, interactive spatial explorations, and a trigram game prototype are available.**
- The interface and classical text explanations are primarily in Korean. English coverage is still being expanded.

## Try it now

### Casting previews

| Preview | What you can explore |
|---|---|
| [Three coins](https://iyeok.org/app/) | Build a hexagram one line at a time and inspect the resulting hexagrams. This app supports PWA installation. |
| [Yarrow stalks](https://iyeok.org/yarrow/) | Learn the dividing-and-counting process, adjust settings, and try casting. |
| [Bamboo lots](https://iyeok.org/lots/) | Draw one lot for a primary hexagram, or two lots for primary and relating hexagrams; their differing lines determine the changing lines. |

These remain **previews**: hexagram and line texts, translations, and explanations are being completed and reviewed. The lots preview's line-text view is still marked "Coming soon." iYeok's two-lot procedure is a project-defined method; its probability distribution differs from coin and yarrow casting.

### From lines to space

- [One and Two](https://iyeok.org/thoughts/one-and-two/) — where the choices about reading lines begin.
- [Heaven, Earth, and Human](https://iyeok.org/cheonjiin/) → [Heaven, Human, and Earth](https://iyeok.org/cheonjiin/cheoninji/) — compare the naming of the axes while the bead positions remain the same.
- [The eight trigrams](https://iyeok.org/trigrams/) — line patterns, nature images, and ordering conventions.
- [Trigram beads](https://iyeok.org/trigrams/beads/) and [Human and Eight Directions](https://iyeok.org/trigrams/directions/) — rotate, zoom, and explore a person-centered space. There is also a [pastel 3D landscape](https://iyeok.org/trigrams/directions/pretty/).
- [The 64 hexagrams in space](https://iyeok.org/hexagrams/space/) — explore how two sets of eight trigrams produce 8 × 8 combinations.
- [Unit-vector coordinates](https://iyeok.org/hexagrams/vectors/) — compare hexagram angles and explore a three-dimensional sum of the two trigram vectors. Different hexagrams can share the same summed position.
- [Eight-trigram game](https://iyeok.org/game/eight/) — a playable board-game prototype for getting familiar with the trigrams.

The coordinate names, axis assignments, and spatial arrangements are explicit conventions for exploration. They are not presented as traditional cosmology or physical laws.

## Still ahead

- Completing and reviewing hexagram and line-text explanations
- Personal records of questions, situations, choices, and later reflections
- Accounts and a space for sharing experiences users choose to make public
- Further work on the games and spatial learning experiments

Personal records, accounts, and social sharing are not yet available. The current site does not provide server-backed account storage or synchronization.

Where iYeok hopes to go: [Vision & Roadmap](docs/iyeok-roadmap.md).

## Ideas behind the experiments

The notes in [`docs/`](docs/) record questions and decisions made while building iYeok, alongside implementation and collaboration records.

- [Human (人)](docs/iyeok-in.md) — the person at the center of the exploration
- [Code 0](docs/iyeok-code0.md) — distinguishing a hexagram's pattern from its ordering
- [Eight-trigram icons](docs/eight-trigram-icons.md) — developing the nature images

## Folder structure

| Path | Purpose |
|---|---|
| `index.html` | Homepage and navigation |
| `app/` | Three-coin preview and its PWA |
| `yarrow/` | Yarrow learning, settings, and casting preview |
| `lots/` | Bamboo-lot preview and settings |
| `thoughts/`, `cheonjiin/` | Introductory ideas and coordinate explorations |
| `trigrams/`, `hexagrams/` | Trigram and hexagram pages, interactive spatial scenes |
| `game/` | Game prototypes |
| `assets/` | Shared styles, scripts, illustrations, icons, and vendored libraries |
| `data/` | Trigram, hexagram, and classical text data |
| `docs/` | Idea archive, design notes, and development records |
| `tests/` | Casting logic, data, and interface checks |

## License

iYeok is licensed under **GNU AGPL v3.0 only**. See [LICENSE](LICENSE).

You may use, study, modify, and share the project under that license. Its source-sharing requirements also apply to modified versions made available for interaction over a network. Vendored third-party libraries retain their own licenses; see the accompanying license files.

---

This document was prepared with the assistance of Shana (GPT) and Laude (Claude).

---
<br>
<br>

# 아이역 (i易)

아이역 — 성찰과 선택을 위한 개인 주역 프로젝트.

> "괘는 길을 보여주고, 선택은 사람이 한다."
>
> 나의 주역, 우리의 이야기.

아이역은 주역(周易)을 지금의 나를 돌아보고 삶의 선택을 돕는 참고서로 탐구합니다. 그 선택을 기록하고 경험을 나누는 공간은 앞으로 만들어 갈 방향입니다.

동시에, 괘가 어떻게 생기는지 가지고 놀아 보는 작은 연구소이기도 합니다. 하나와 둘에서 출발해 세 축을 부르는 약속을 비교하고, 여덟 방향을 발견하고, 두 팔괘를 조합해 64괘로 이어집니다. 설명을 펼치기 전에 공간을 돌려 보며 관계를 살펴봅니다.

- 웹사이트: **https://iyeok.org/**
- 상태: **개발 중 — 괘 뽑기 맛보기, 공간 탐색, 팔괘 게임 초안을 이용할 수 있습니다.**
- 화면과 원문 풀이는 한국어 중심이며, 영어 제공 범위도 차차 넓히고 있습니다.

## 지금 해 볼 수 있는 것

### 괘 뽑기 맛보기

| 맛보기 | 살펴볼 내용 |
|---|---|
| [동전점](https://iyeok.org/app/) | 효를 하나씩 쌓아 괘를 만들고 결과를 살펴봅니다. 이 앱은 PWA 설치를 지원합니다. |
| [시초점](https://iyeok.org/yarrow/) | 나누고 세는 과정을 배우고, 설정을 고른 뒤 직접 괘를 뽑습니다. |
| [첨점](https://iyeok.org/lots/) | 하나첨점은 본괘를, 둘첨점은 본괘와 지괘를 뽑고 두 괘의 차이로 변효를 정합니다. |

아직 **맛보기**입니다. 괘사·효사와 번역·풀이를 채우고 검토하는 중이며, 첨점의 효사 보기는 현재 준비 중입니다. 둘첨점의 구체적인 절차는 아이역에서 정한 방식으로, 동전점·시초점과 확률 분포가 다릅니다.

### 선에서 공간으로

- [하나와 둘](https://iyeok.org/thoughts/one-and-two/) — 선을 어떻게 읽을지 정하는 출발점입니다.
- [천지인](https://iyeok.org/cheonjiin/) → [천인지](https://iyeok.org/cheonjiin/cheoninji/) — 구슬의 위치는 유지한 채 축을 부르는 약속을 비교합니다.
- [8괘 살펴보기](https://iyeok.org/trigrams/) — 괘상·자연 이미지·배열 순서를 살펴봅니다.
- [8괘 구슬](https://iyeok.org/trigrams/beads/)과 [인과 8방](https://iyeok.org/trigrams/directions/) — 사람이 중심인 공간을 돌리고 확대하며 탐색합니다. [파스텔 3D 자연 공간](https://iyeok.org/trigrams/directions/pretty/)도 있습니다.
- [64괘의 3차원 형상](https://iyeok.org/hexagrams/space/) — 두 팔괘의 8 × 8 조합이 64괘로 이어지는 모습을 살펴봅니다.
- [64괘 단위벡터 좌표](https://iyeok.org/hexagrams/vectors/) — 괘 사이 각도를 비교하고 두 팔괘 벡터를 더한 3차원 좌표를 탐색합니다. 서로 다른 괘가 같은 합의 위치에 놓일 수도 있습니다.
- [8괘 게임](https://iyeok.org/game/eight/) — 팔괘와 친숙해지기 위한 말판 놀이 초안입니다.

축의 이름과 효의 대응, 공간 배치는 탐구를 위해 명시적으로 정한 약속입니다. 이를 전통에서 정해진 방위나 자연 법칙으로 제시하지 않습니다.

## 앞으로 준비할 것

- 괘사·효사와 풀이의 보완 및 검토
- 질문과 상황, 선택을 남기고 나중에 돌아보는 나의 기록
- 계정과, 스스로 공개한 경험을 나누는 소통 공간
- 게임과 공간 학습 실험의 발전

나의 기록·계정·온라인 소통은 아직 제공되지 않습니다. 현재 사이트에는 서버 기반 계정 저장·동기화 기능이 없습니다.

아이역이 가고 싶은 방향: [비전과 발전 계획](docs/iyeok-roadmap.md#아이역--비전과-발전-계획).

## 만들면서 남기는 생각

[`docs/`](docs/)에는 구현·공동 작업 기록과 함께, 아이역을 만들면서 생긴 질문과 선택이 쌓입니다.

- [인(人)](docs/iyeok-in.md) — 탐구의 중심에 선 사람
- [코드0](docs/iyeok-code0.md) — 괘의 모양과 배열 순서의 구분
- [8괘 아이콘](docs/eight-trigram-icons.md) — 자연 이미지를 만들어 가는 과정

## 폴더 구성

| 경로 | 용도 |
|---|---|
| `index.html` | 홈페이지와 메뉴 |
| `app/` | 동전점 맛보기와 해당 PWA |
| `yarrow/` | 시초점 배우기·설정·맛보기 |
| `lots/` | 첨점 맛보기와 설정 |
| `thoughts/`, `cheonjiin/` | 입문 생각과 좌표 탐색 |
| `trigrams/`, `hexagrams/` | 팔괘·64괘 페이지와 공간 체험 |
| `game/` | 게임 초안 |
| `assets/` | 공용 스타일·스크립트·삽화·아이콘·외부 라이브러리 |
| `data/` | 팔괘·64괘·원문 데이터 |
| `docs/` | 생각창고·설계·개발 기록 |
| `tests/` | 괘 계산·데이터·화면 검증 |

## 라이선스

아이역은 **GNU AGPL v3.0 only** 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.

이 라이선스에 따라 사용·연구·수정·공유할 수 있습니다. 수정본을 네트워크를 통해 이용하게 하는 경우에도 해당 소스 제공 의무가 적용됩니다. 포함된 외부 라이브러리는 각자의 라이선스를 따르며 동봉된 라이선스 파일에서 확인할 수 있습니다.

---

이 문서는 샤나(GPT)와 로드(Claude)의 도움을 받아 작성되었습니다.
