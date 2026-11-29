**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 01 · 옷장 편

> 같은 원리, 다른 옷 — 사진 속 옷을 그림으로 옮기는 순서, 핏·체형·소재·동작에 따라 달라지는 주름을 실험으로 익히고, AI 프롬프트·가림 영역·VFX 천 시뮬레이션으로 옷을 갈아입혀 봅니다.

**사이트:** https://adminmrobo.github.io/structure_first_drawing_lab_01/
**앞 시리즈:** [구조 먼저 보는 캐릭터 그리기 연구실](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (구조·빛·주름 기초)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 등장인물
| 역할 | 캐릭터 |
|---|---|
| 모델 | 인턴2 모아(1·3부), 조수 하루(2부), 인턴1 시아(4부), 5부는 셋 모두 |
| 손님 모델 | 박사(3·5부, 셔츠·조끼·넥타이) |
| 화가 | 주판봇(성급하게 결과부터), 초파리 연구원(원리부터 의심) |
| 평가단 | X1·X2·X3 |
| 해설 | 박사 |

모델은 모두 20대 성인 연구원입니다. 원리 실습은 연구실 의상(랩코트·티셔츠·카디건·울 코트·메이드복·셔츠와 조끼)으로 합니다.

## 구성
| 부 | 페이지 | 다루는 것 |
|---|---|---|
| 목차 | `index.html` | 읽는 순서, 전체 흐름, 등장인물, 원리와 출처 |
| 1부 | `01_photo_to_drawing.html` | 큰 주름부터(세기 비율), 그림체별 정보량, 그림자 다섯 단계, 경계 흐림(반지름 × 각도) |
| 2부 | `02_fit.html` | 여유율, 자세별 접점, 몸의 볼륨과 밑단(피타고라스), 선 대신 그림자 |
| 3부 | `03_material.html` | 두께와 주름 간격(두께^(3/4)), 마름모 그림자, 버릇 주름(1 − (1 − p)ⁿ), 겹쳐 입기 |
| 4부 | `04_motion.html` | 걸을 때 공기(속도²), 주름치마의 보이는 뒷면(cos), 굽힘의 길이 차이, 소품 접점 |
| 5부 | `05_ai_vfx.html` | 옷 고정 문장, 가림 영역(인페인팅), VFX 소재표(천 시뮬레이션), 화풍별 주름의 양 |
| 6부 | `06_failure_lab.html` | 옷 그림 실패 8종 진단 + 옷 이름이 나이를 바꾸는 현상 |
| 7부 | `practice/index.html` | 실전 연습장: 피팅룸·소재 실험실·옷 문장 공방·진단 데스크 |

1~6부 끝에는 **프롬프트로 직접 만들어 보기**가 있습니다. 이 페이지 그림을 만든 실제 프롬프트(A)와 원리를 빼거나 바꾼 비교 문장(B), 결과 확인표, 참고 그림(`assets/refs/`) 내려받기를 담았습니다. B 결과 그림 19장 요청문: `docs/image_requests_make/`.
그 뒤(7부는 마무리 앞)에는 **연습 문제 — 프롬프트로 직접 풀기**가 부마다 2개씩 있습니다(예상하기 → 빈자리 채워 쓰기 → 완성 예시 → 예상 결과 → 확인 → 막히면). 예상 결과 그림 14장 요청문: `docs/image_requests_exercise/`.

모든 실험은 외부 라이브러리 없이 동작하며, 그림 파일이 없어도 페이지가 완성 상태입니다.

## 그림
- 그림 34장(표지 8 + 본문 26)은 Genspark로 만듭니다. 요청문: `docs/image_requests/` (저장 이름은 `checklist.csv`).
- 34장 모두 반영 완료(2026-11-23). 그림을 바꿀 때는 `assets/img/{이름}.webp`를 교체하고 `python3 build/build.py`, 표지를 바꿨다면 `python3 build/make_og.py`를 다시 돌립니다.
- 표지는 16비트 픽셀아트, 본문은 애니풍·반실사·실사풍을 허용합니다(이 시리즈 예외). 실사풍은 캐릭터를 코스프레한 가상의 성인 모델이며 실존 인물이 아닙니다.

## 작성 방침
이 사이트의 최종 작성 방침은 `docs/WRITING_POLICY.md`에 있습니다.

## 빌드와 점검
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 원리와 출처
1~4부의 그리기 원리는 일반적인 드로잉 원리이며, 다테 나오토 『デジタルツールで描く！服のシワと影の描き方』(マイナビ) 2장 실례편을 참고해 정리했습니다. 책의 사진·그림·문장·도식은 옮기지 않고 연구실 캐릭터와 실험으로 새로 구성했으며, 책의 학교 교복 예시는 연구실 의상으로 바꿔 다뤘습니다. 주름 간격 식은 Cerda·Mahadevan(2003), 천 시뮬레이션은 Baraff·Witkin(1998)과 Jakobsen(2001), 가림 영역 다시 그리기는 RePaint(2022)·잠재 확산 모델(2022)을 바탕으로 쉽게 풀었습니다. 전체 목록은 각 페이지 바닥글에 있습니다.

## 저작권
글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)
캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-first drawing lab 01 · Wardrobe edition

> The same principles, different clothes — Learn the order for moving clothing from a photo into a drawing, and the wrinkles that change with fit, body shape, material, and motion through experiments, then change clothes using AI prompts, occlusion areas, and VFX cloth simulation.

**Site:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html
**Previous series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (basics of structure, light, and wrinkles)

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. Opening a translated address opens it as-is.
- Append `?lang=en` to the end of the address to open it directly in that language.
- Language edition files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Intern 2 Moa (Parts 1·3), assistant Haru (Part 2), Intern 1 Sia (Part 4), all three in Part 5 |
| Guest model | The Doctor (Parts 3·5, shirt, vest, and tie) |
| Painter | AbaBot (rushes to the result), Fruit Fly Researcher (doubts the principle first) |
| Panel of judges | X1·X2·X3 |
| Commentary | Doctor |

All the models are adult researchers in their 20s. The principle exercises use lab outfits (lab coat, T-shirt, cardigan, wool coat, maid outfit, shirt and vest).

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Reading order, overall flow, characters, principles and sources |
| Part 1 | `01_photo_to_drawing.html` | Large wrinkles first (ratio of scale), information by drawing style, five shadow levels, edge softness (radius × angle) |
| Part 2 | `02_fit.html` | Ease ratio, contact points by pose, body volume and hem (Pythagorean theorem), shadows instead of lines |
| Part 3 | `03_material.html` | Thickness and wrinkle spacing (thickness^(3/4)), rhombus shadows, habit wrinkles (1 − (1 − p)ⁿ), layering |
| Part 4 | `04_motion.html` | Air while walking (velocity²), the visible back of a pleated skirt (cos), length differences in bending, prop contact |
| Part 5 | `05_ai_vfx.html` | Fixed clothing sentence, occlusion areas (inpainting), VFX material table (cloth simulation), wrinkle quantity by style |
| Part 6 | `06_failure_lab.html` | Eight clothing drawing failure diagnoses + the phenomenon where clothing names change apparent age |
| Part 7 | `practice/index.html` | Practice workshops: fitting room, material lab, clothing prompt workshop, diagnosis desk |

At the end of Parts 1–6 is **Make it yourself with prompts**. It includes the actual prompt used to make this page's pictures (A), a comparison prompt with the principle removed or changed (B), a results checklist, and reference image downloads (`assets/refs/`). Request text for the 19 B result images: `docs/image_requests_make/`.
After that (Part 7 comes before the closing) is **Practice problems — solve with prompts**, two per part (predict → fill in the blanks → complete example → expected result → check → if stuck). Request text for the 14 expected-result images: `docs/image_requests_exercise/`.

All experiments run without external libraries, and the page is complete even without the picture files.

## Figure
- The 34 images (8 cover + 26 body) are made with Genspark. Request text: `docs/image_requests/` (save name `checklist.csv`).
- All 34 images have been reflected (2026-11-23). When changing an image, replace `assets/img/{name}.webp` and re-run `python3 build/build.py`; if you changed a cover, also re-run `python3 build/make_og.py`.
- Covers use 16-bit pixel art; body images allow anime, semi-realistic, and realistic styles (an exception for this series). Realistic-style images are virtual adult models in cosplay of the characters, not real people.

## Writing policy
The site's final writing policy is in `docs/WRITING_POLICY.md`.

## Build and checks
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Principles and sources
The drawing principles in Parts 1–4 are general drawing principles, organized with reference to Naoto Date's 『デジタルツールで描く！服のシワと影の描き方』(Mynavi), Chapter 2 case examples. The book's photos, drawings, text, and diagrams were not copied; the content was rebuilt around the lab's characters and experiments, and the book's school uniform examples were replaced with lab wardrobe. The wrinkle spacing formula is based on Cerda·Mahadevan (2003), cloth simulation on Baraff·Witkin (1998) and Jakobsen (2001), and occlusion-area redrawing was simplified based on RePaint (2022) and latent diffusion models (2022). The full list is at the bottom of each page.

## Copyright
Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character drawings: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先画结构 实验室01 · 衣柜篇

> 同样的原理，不同的衣服 — 学习把照片中的衣服画成图画的顺序，通过实验掌握因版型·体型·材质·动作而变化的褶皱，并用 AI 提示词·遮挡区域·VFX 布料模拟为角色换装。

**网站：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（结构·光·褶皱基础）

## 语言

本系列有韩文原版和 6 种外语版。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩文页面时，若浏览器语言是支持的语言，会跳转到该语言版本。通过翻译版地址进入时则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html` 的形式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 角色 |
|---|---|
| 模特 | 实习生2 茉雅（第1·3部）、助手哈露（第2部）、实习生1 西娅（第4部），第5部三人都出场 |
| 客座模特 | 博士（第3·5部，衬衫·背心·领带） |
| 画家 | 算盘宝（急于先看结果）、果蝇研究员（先从原理开始质疑） |
| 评审团 | X1·X2·X3 |
| 解说 | 博士 |

模特全部为20多岁的成年研究员。原理实习使用研究室服装（实验白大褂·T恤·开衫·羊毛大衣·女仆装·衬衫与背心）进行。

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 阅读顺序、整体流程、登场人物、原理与出处 |
| 第1部 | `01_photo_to_drawing.html` | 从大褶开始（比例计算）、各画风的信息量、五级阴影、边界模糊（半径 × 角度） |
| 第2部 | `02_fit.html` | 余量率、各姿势的接触点、身体体积与下摆（勾股定理）、用阴影代替线条 |
| 第3部 | `03_material.html` | 厚度与褶距（厚度^(3/4)）、菱形阴影、习惯性褶皱（1 − (1 − p)ⁿ）、叠穿 |
| 第4部 | `04_motion.html` | 走路时的空气（速度²）、百褶裙可见的背面（cos）、弯折长度差、配件接触点 |
| 第5部 | `05_ai_vfx.html` | 服装固定句、遮挡区域（修补）、VFX 材料表（布料模拟）、各画风褶皱的量 |
| 第6部 | `06_failure_lab.html` | 服装绘图 8 种失败的诊断 + 服装名称改变年龄的现象 |
| 第7部 | `practice/index.html` | 实战练习场：试衣间·材质实验室·服装句子工坊·诊断台 |

第1~6部末尾有 **亲手制作提示词**。包含生成本页图片的实际提示词（A）、去掉或改变原理的对比句子（B）、结果确认表，以及参考图（`assets/refs/`）下载。B 的 19 张结果图请求文件：`docs/image_requests_make/`。
之后（第7部放在总结之前）每部有 2 道 **练习题 — 用提示词亲手解答**（预测 → 填空写作 → 完成示例 → 预期结果 → 确认 → 卡住时）。预期结果的 14 张图请求文件：`docs/image_requests_exercise/`。

所有实验都无需外部库即可运行，即使没有图片文件，页面也是完整的。

## 图
- 34 张图（封面 8 + 正文 26）用 Genspark 制作。请求文件：`docs/image_requests/`（保存名为 `checklist.csv`）。
- 34 张图已全部反映（2026-11-23）。更换图片时，替换 `assets/img/{名称}.webp` 后运行 `python3 build/build.py`；若更换了封面，还需重新运行 `python3 build/make_og.py`。
- 封面为 16 位像素画，正文允许动漫风、半写实风、写实风（本系列的例外）。写实风是模仿角色的虚构成年模特，并非真实人物。

## 创作方针
本网站的最终创作方针见 `docs/WRITING_POLICY.md`。

## 构建与检查
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理与出处
第1~4部的绘画原理属于一般素描原理，参考了伊达直人 『デジタルツールで描く！服のシワと影の描き方』（Mynavi）第2章实例篇整理而成。书中的照片、图画、文字、示意图均未搬用，而是以研究室角色和实验重新构成，书中的校服示例也改为研究室服装。褶距公式参考 Cerda·Mahadevan（2003），布料模拟参考 Baraff·Witkin（1998）和 Jakobsen（2001），遮挡区域重绘参考 RePaint（2022）和潜在扩散模型（2022）并简化说明。完整列表见各页页脚。

## 版权
文：安尚宣（M-Robo 株式会社 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定、插画未经版权所有者安尚宣的许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造からまず描く研究室01・衣装棚編

> 同じ原理、違う服 — 写真の服を絵に写す順番、フィット・体型・素材・動作によって変わるしわを実験で学び、AIプロンプト・隠れ領域・VFX布シミュレーションで服を着替えさせてみます。

**サイト：** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html
**前のシリーズ：** [構造からまず見るキャラクター描き研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/)（構造・光・しわの基礎）

## 言語

このシリーズは韓国語の原本と外国語版6種で見られます。

- 選び方：画面上部のメニューの🌐言語選択ボックスか、右下の🌐バナーで選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版へ移ります。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版ファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | 見る |
|---|---|---|
| 한국어 | `index.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [見る](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登場人物
| 役割 | キャラクター |
|---|---|
| モデル | インターン2 モア（第1・3部）、助手ハル（第2部）、インターン1 シア（第4部）、第5部は三人すべて |
| お客さんモデル | 博士（第3・5部、シャツ・ベスト・ネクタイ） |
| 画家 | アバボット（結果を急いで先に言う）、ショウジョウバエ研究員（原理から疑う） |
| 評価団 | X1·X2·X3 |
| 解説 | 博士 |

モデルはすべて20代の成人の研究員です。原理の実習は研究室の衣装（白衣・Tシャツ・カーディガン・ウールコート・メイド服・シャツとベスト）で行います。

## 構成
| 部 | ページ | 扱うこと |
|---|---|---|
| 目次 | `index.html` | 読む順番、全体の流れ、登場人物、原理と出典 |
| 第1部 | `01_photo_to_drawing.html` | 大きなしわから（割合で数える）、画風ごとの情報量、影の五段階、境界のぼかし（半径 × 角度） |
| 第2部 | `02_fit.html` | 余裕率、姿勢ごとの接点、体のボリュームと裾（ピタゴラス）、線の代わりに影 |
| 第3部 | `03_material.html` | 厚みとしわの間隔（厚み^(3/4)）、ひし形の影、癖のしわ（1 − (1 − p)ⁿ）、重ね着 |
| 第4部 | `04_motion.html` | 歩くときの空気（速度²）、プリーツスカートの見える裏側（cos）、折れの長さの違い、小物の接点 |
| 第5部 | `05_ai_vfx.html` | 服を固定する文、隠れ領域（インペインティング）、VFX素材表（布シミュレーション）、画風ごとのしわの量 |
| 第6部 | `06_failure_lab.html` | 服の絵の失敗8種の診断 + 服の名前が年齢を変える現象 |
| 第7部 | `practice/index.html` | 実践練習場：フィッティングルーム・素材実験室・服の文章工房・診断デスク |

第1〜6部の終わりには **プロンプトで自分で作ってみる** があります。このページの絵を作った実際のプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考画像（`assets/refs/`）のダウンロードを収めています。B結果の絵19枚の依頼文：`docs/image_requests_make/`。
その後（第7部は総まとめの前）には **練習問題 — プロンプトで自分で解く** が各部に2問ずつあります（予想する → 空欄を埋めて書く → 完成例 → 予想される結果 → 確認 → 行き詰まったら）。予想結果の絵14枚の依頼文：`docs/image_requests_exercise/`。

すべての実験は外部ライブラリなしで動作し、絵のファイルがなくてもページは完成した状態です。

## 図
- 絵34枚（表紙8 + 本文26）はGensparkで作ります。依頼文：`docs/image_requests/`（保存名は `checklist.csv`）。
- 34枚すべて反映済み（2026-11-23）。絵を変えるときは `assets/img/{名前}.webp` を差し替えて `python3 build/build.py` を、表紙を変えたなら `python3 build/make_og.py` を再実行します。
- 表紙は16bitのピクセルアート、本文はアニメ風・半実写風・実写風を許容します（このシリーズの例外）。実写風はキャラクターのコスプレをした架空の成人モデルで、実在の人物ではありません。

## 執筆方針
このサイトの最終的な執筆方針は `docs/WRITING_POLICY.md` にあります。

## ビルドと点検
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## 原理と出典
第1〜4部の描き方の原理は一般的なドローイングの原理で、伊達直人『デジタルツールで描く！服のシワと影の描き方』（マイナビ）第2章の実例編を参考に整理しました。本の写真・絵・文章・図は写しておらず、研究室のキャラクターと実験で新しく組み立てました。本の学校の制服の例は研究室の衣装に置き換えました。しわの間隔の式は Cerda・Mahadevan(2003)、布シミュレーションは Baraff・Witkin(1998) と Jakobsen(2001)、隠れ領域の描き直しは RePaint(2022)・潜在拡散モデル(2022) をもとにわかりやすくまとめました。全リストは各ページの最下部にあります。

## 著作権
文 · アン・サンソン（株式会社M-Robo 代表）· [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・絵は、著作権者アン・サンソンの許諾なしに使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 01 · Kiyim javoni

> Bir xil tamoyil, boshqa kiyim — foto ichidagi kiyimni rasmga o‘tkazish tartibini, posadka, tana tuzilishi, mato va harakatga qarab o‘zgaradigan burmalarni tajribalar orqali o‘rganing, AI promptlari, to‘ldirilgan soha va VFX mato simulyatsiyasi bilan kiyimni almashtirib ko‘ring.

**Sayt:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilma avval qaraydigan personaj chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (tuzilma, yorug‘lik, burma asoslari)

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki pastki o‘ng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirilganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirilsa, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Vazifa | Personaj |
|---|---|
| Model | Stajyor 2 Moa (1 va 3-bo‘lim), yordamchi Haru (2-bo‘lim), stajyor 1 Sia (4-bo‘lim), 5-bo‘limda uchovi |
| Mehmon modeli | Doktor (3 va 5-bo‘lim, ko‘ylak, jilet va galstuk) |
| Rassom | AbaBot (natijani shoshib aytadi), meva pashshasi tadqiqotchisi (tamoyildan shubhalanadi) |
| Ekspertlar guruhi | X1·X2·X3 |
| Izoh | Doktor |

Barcha modellar 20 yoshli kattalar tadqiqotchilari. Tamoyil mashqlari laboratoriya kiyimlarida (lab xalati, futbolka, kardigan, jun palto, xizmatkor kiyimi, ko‘ylak va jilet) bajariladi.

## Tuzilish
| Bo‘lim | Sahifa | Nimalar haqida |
|---|---|---|
| Mundarija | `index.html` | O‘qish tartibi, umumiy oqim, qahramonlar, tamoyillar va manbalar |
| 1-bo‘lim | `01_photo_to_drawing.html` | Katta burmalardan boshlab (kuch nisbati), rasm uslubiga ko‘ra ma’lumot hajmi, soyaning besh bosqichi, chegarani xiralashtirish (radius × burchak) |
| 2-bo‘lim | `02_fit.html` | Bo‘sh qolish nisbati, pozaga qarab aloqa nuqtalari, tana hajmi va etak (Pifagor), chiziq o‘rniga soya |
| 3-bo‘lim | `03_material.html` | Qalinlik va burma oralig‘i (qalinlik^(3/4)), romb soya, odat burmalari (1 − (1 − p)ⁿ), ustma-ust kiyish |
| 4-bo‘lim | `04_motion.html` | Yurishda havo (tezlik²), plissirovka yubkaning ko‘rinadigan orqa tomoni (cos), egilishda uzunlik farqi, aksessuar aloqa nuqtalari |
| 5-bo‘lim | `05_ai_vfx.html` | Kiyimni belgilovchi jumla, to‘siq sohasi (inpainting), VFX mato jadvali (mato simulyatsiyasi), uslubga qarab burmalar miqdori |
| 6-bo‘lim | `06_failure_lab.html` | Kiyim rasmi nosozliklarining 8 turi tashxisi + kiyim nomi yoshni o‘zgartirishi |
| 7-bo‘lim | `practice/index.html` | Amaliy mashq laboratoriyasi: kiyim qabulxonasi, mato laboratoriyasi, kiyim jumlasi ustaxonasi, tashxis stoli |

1–6-bo‘limlarning oxirida **Prompt bilan o‘zingiz yarating** bo‘limi bor. Unda bu sahifa rasmini yaratgan haqiqiy prompt (A), tamoyil olib tashlangan yoki o‘zgartirilgan solishtirma jumla (B), natija tekshiruv ro‘yxati va ma’lumotnoma rasmlar (`assets/refs/`) yuklab olish bor. B natijasidagi 19 rasm so‘rovlari: `docs/image_requests_make/`.
Undan keyin (7-bo‘lim xulosadan oldin) har bo‘limda **Mashq topshiriqlari — prompt bilan o‘zingiz yeching** 2 tadan bor (bashorat → bo‘sh joyni to‘ldirish → namuna → kutilgan natija → tekshirish → qiynalsangiz). Kutilgan natija rasmlari 14 ta so‘rov: `docs/image_requests_exercise/`.

Barcha tajribalar tashqi kutubxonasiz ishlaydi, rasm fayllari bo‘lmasa ham sahifa to‘liq holatda.

## Rasm
- 34 ta rasm (muqova 8 + asosiy matn 26) Genspark bilan yaratiladi. So‘rovlar: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- 34 ta rasmning hammasi kiritilgan (2026-11-23). Rasmni almashtirganda `assets/img/{nom}.webp`ni yangilang va `python3 build/build.py`, muqovani o‘zgartirgan bo‘lsangiz `python3 build/make_og.py`ni qayta ishga tushiring.
- Muqova 16-bitli piksel san’at, asosiy matnda anime, yarim-realistik va realistik uslublarga ruxsat (bu seriya istisnosi). Realistik uslub personajga o‘xshab kostyum kiygan xayoliy kattalar modeli, real shaxs emas.

## Yozish tamoyili
Saytning yakuniy yozish tamoyili `docs/WRITING_POLICY.md`da.

## Qurish va tekshirish
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Tamoyillar va manbalar
1–4-bo‘limlardagi chizish tamoyillari umumiy drawing tamoyillari bo‘lib, Date Naoto «デジタルツールで描く！服のシワと影の描き方» (Mynavi) kitobining 2-bob amaliy qismi asosida tartiblangan. Kitobning foto, rasm, matn va sxemalari ko‘chirilmagan, laboratoriya personajlari va tajribalari bilan yangidan tuzilgan, kitobdagi maktab forma misoli laboratoriya kiyimiga almashtirilgan. Burma oralig‘i formulasi Cerda·Mahadevan (2003), mato simulyatsiyasi Baraff·Witkin (1998) va Jakobsen (2001), to‘siq sohasini qayta chizish RePaint (2022) va latent diffuziya modeli (2022) asosida soddalashtirilgan. To‘liq ro‘yxat har sahifa pastidagi manbalarda.

## Mualliflik huquqi
Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Personaj nomlari, sozlamalari va rasmlaridan mualliflik huquqi egasi Ahn Sangsunning ruxsatisiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория «Сначала структура» 01 · Гардероб

> Один принцип, разная одежда — учимся переносить одежду с фото в рисунок, исследуем складки, которые меняются от посадки, телосложения, ткани и движения, а также пробуем переодевать персонажей через промпты ИИ, области перекрытия и симуляцию ткани VFX.

**Сайт:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория «Сначала структура» при рисовании персонажей](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (основы структуры, света и складок)

## Язык

Эта серия доступна в корейском оригинале и в 6 переводах.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница перейдёт на соответствующий перевод. Если вы открыли адрес перевода, он откроется как есть.
- Чтобы сразу открыть нужный язык, добавьте к адресу что-то вроде `?lang=en`.
- Файлы переводов называются по образцу `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Стажёр 2 Моа (части 1 и 3), ассистент Хару (часть 2), стажёр 1 Сия (часть 4); в части 5 — все трое |
| Модель-гость | Доктор (части 3 и 5: рубашка, жилет, галстук) |
| Художники | АбаБот (торопится к результату), Исследователь-дрозофила (сомневается, начиная с принципа) |
| Жюри | X1·X2·X3 |
| Пояснения | Доктор |

Все модели — взрослые научные сотрудники лет 20. Практика принципов проводится в лабораторной одежде (халат, футболка, кардиган, шерстяное пальто, платье горничной, рубашка с жилетом).

## Структура
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Порядок чтения, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_photo_to_drawing.html` | От крупных складок (соотношение по величине), объём информации по стилям рисунка, пять ступеней тени, размытие границ (радиус × угол) |
| Часть 2 | `02_fit.html` | Коэффициент свободы, контакт по позам, объём тела и подол (Пифагор), тень вместо линии |
| Часть 3 | `03_material.html` | Толщина и интервал складок (толщина^(3/4)), ромбовидная тень, привычные складки (1 − (1 − p)ⁿ), многослойная одежда |
| Часть 4 | `04_motion.html` | Воздух при ходьбе (скорость²), видимая изнанка юбки-колокола (cos), разница длины при изгибе, контакт с аксессуарами |
| Часть 5 | `05_ai_vfx.html` | Фиксированные фразы одежды, области перекрытия (инпейнтинг), таблица материалов VFX (симуляция ткани), количество складок по стилю рисунка |
| Часть 6 | `06_failure_lab.html` | 8 видов неудач при рисовании одежды + явление, при котором название одежды меняет возраст |
| Часть 7 | `practice/index.html` | Практическая мастерская: примерочная, лаборатория тканей, мастерская описания одежды, диагностический стол |

В конце частей 1–6 есть раздел **Попробуйте сами по промпту**: реальный промпт (A), которым сделан рисунок на этой странице, сравнительный вариант (B) с убранным или изменённым принципом, таблица для проверки результата и скачивание опорных рисунков (`assets/refs/`). Запросы на 19 рисунков для B: `docs/image_requests_make/`.
Дальше (перед частью 7 идёт финал) — раздел **Упражнения — решите сами по промпту**, по два на часть (предсказать → заполнить пропуски → готовый пример → ожидаемый результат → проверка → если застряли). Запросы на 14 рисунков ожидаемых результатов: `docs/image_requests_exercise/`.

Все эксперименты работают без внешних библиотек, а страницы полностью готовы даже без файлов изображений.

## Рисунок
- 34 рисунка (8 обложек + 26 в тексте) создаются в Genspark. Запросы: `docs/image_requests/` (имя для сохранения — `checklist.csv`).
- Все 34 рисунка внесены (2026-11-23). Чтобы заменить рисунок, поменяйте `assets/img/{имя}.webp` и запустите `python3 build/build.py`; если меняли обложку, дополнительно запустите `python3 build/make_og.py`.
- Обложки выполнены в 16-битном пиксель-арте, иллюстрации в тексте допускают аниме-стиль, полуреализм и реализм (исключение для этой серии). Реалистичные образы — вымышленные взрослые модели, одетые в образы персонажей, а не реальные люди.

## Правила написания
Окончательные правила написания сайта — в `docs/WRITING_POLICY.md`.

## Сборка и проверка
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Принципы и источники
Принципы рисования в частях 1–4 — общие принципы рисунка, систематизированные по главе 2 с практическими примерами книги Тэ Наото «デジタルツールで描く！服のシワと影の描き方» (Mynavi). Фотографии, рисунки, тексты и схемы книги не переносились: материал переработан на персонажах и экспериментах лаборатории, а школьная форма из книги заменена одеждой лаборатории. Формула интервала складок опирается на Cerda·Mahadevan (2003), симуляция ткани — на Baraff·Witkin (1998) и Jakobsen (2001), перерисовка областей перекрытия — на RePaint (2022) и латентные диффузионные модели (2022). Полный список — в нижнем колонтитуле каждой страницы.

## Авторские права
Текст · Ан Сансон (генеральный директор M-Robo) · [Об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена, настройки и рисунки персонажей нельзя использовать без разрешения правообладателя Ан Сансона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu vẽ theo cấu trúc trước 01 · Phần tủ quần áo

> Cùng nguyên lý, khác trang phục — Học bằng thí nghiệm cách chuyển trang phục trong ảnh thành tranh, và các nếp gấp thay đổi theo form, vóc dáng, chất liệu và động tác; thay đồ bằng prompt AI, vùng che khuất và mô phỏng vải VFX.

**Trang web:** https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html
**Series trước:** [Phòng nghiên cứu vẽ nhân vật theo cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) (nền tảng cấu trúc·ánh sáng·nếp gấp)

## Ngôn ngữ

Series này có thể xem bằng bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: Chọn ở hộp 🌐 Ngôn ngữ trên thanh menu đầu trang hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được ghi nhớ trên trình duyệt.
- Tự động chuyển: Khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngoại ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/structure_first_drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Thực tập sinh 2 Moa (Phần 1·3), trợ lý Haru (Phần 2), thực tập sinh 1 Sia (Phần 4), Phần 5 là cả ba |
| Người mẫu khách | Tiến sĩ (Phần 3·5, sơ mi·gile·cà vạt) |
| Họa sĩ | AbaBot (vội vàng xem kết quả trước), Nhà nghiên cứu Ruồi giấm (nghi ngờ bắt đầu từ nguyên lý) |
| Hội đồng đánh giá | X1·X2·X3 |
| Giải thích | Tiến sĩ |

Tất cả người mẫu đều là nhà nghiên cứu người lớn tuổi 20. Thực hành nguyên lý dùng trang phục phòng thí nghiệm (áo blouse·áo thun·cardigan·áo khoác len·váy hầu gái·sơ mi và gile).

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Thứ tự đọc, dòng chảy tổng thể, nhân vật, nguyên lý và nguồn tham khảo |
| Phần 1 | `01_photo_to_drawing.html` | Nếp lớn trước (tỷ lệ), lượng thông tin theo phong cách vẽ, năm bậc bóng, độ mờ viền (bán kính × góc) |
| Phần 2 | `02_fit.html` | Tỷ lệ dư, tiếp điểm theo tư thế, thể tích thân và vạt áo (Pythagoras), bóng thay vì nét |
| Phần 3 | `03_material.html` | Độ dày và khoảng cách nếp gấp (độ dày^(3/4)), bóng hình thoi, nếp gấp thói quen (1 − (1 − p)ⁿ), mặc chồng lớp |
| Phần 4 | `04_motion.html` | Không khí khi đi (tốc độ²), mặt sau váy xếp nếp hiện ra (cos), chênh lệch độ dài khi uốn, tiếp điểm phụ kiện |
| Phần 5 | `05_ai_vfx.html` | Câu cố định trang phục, vùng che khuất (inpainting), bảng vật liệu VFX (mô phỏng vải), lượng nếp theo phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Chẩn đoán 8 loại lỗi tranh trang phục + hiện tượng tên trang phục làm đổi tuổi |
| Phần 7 | `practice/index.html` | Xưởng thực hành: phòng thử đồ·phòng thí nghiệm chất liệu·xưởng câu trang phục·bàn chẩn đoán |

Các phần 1–6 kết thúc bằng **Tự tạo bằng prompt**. Gồm prompt thật (A) đã tạo ra tranh trên trang này, câu so sánh (B) với nguyên lý đã bỏ hoặc thay đổi, bảng kiểm tra kết quả, và tải tranh tham khảo (`assets/refs/`). Yêu cầu cho 19 tranh kết quả B: `docs/image_requests_make/`.
Sau đó (phần 7 đứng trước phần tổng kết) mỗi phần có 2 **Bài tập — tự giải bằng prompt** (dự đoán → điền chỗ trống → ví dụ hoàn chỉnh → kết quả dự kiến → kiểm tra → nếu bí). Yêu cầu cho 14 tranh kết quả dự kiến: `docs/image_requests_exercise/`.

Mọi thí nghiệm chạy không cần thư viện ngoài, và trang vẫn hoàn chỉnh khi thiếu tệp tranh.

## Hình
- 34 tranh (8 bìa + 26 nội dung) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (tên lưu là `checklist.csv`).
- Đã phản ánh đủ 34 tranh (2026-11-23). Khi đổi tranh hãy thay `assets/img/{tên}.webp` rồi chạy `python3 build/build.py`; nếu đổi bìa thì chạy thêm `python3 build/make_og.py`.
- Bìa là pixel art 16-bit, nội dung cho phép phong cách anime, bán thực tế và thực tế (ngoại lệ của series này). Phong cách thực tế là người mẫu trưởng thành hư cấu cosplay nhân vật, không phải người có thật.

## Nguyên tắc biên soạn
Nguyên tắc biên soạn cuối cùng của trang nằm trong `docs/WRITING_POLICY.md`.

## Xây dựng và kiểm tra
```
python3 build/build.py          # 페이지 만들기 (assets/panels.js는 build/js_*.js를 이어 붙여 만든다)
python3 build/check_numbers.py  # 본문 숫자 검산
python3 build/make_og.py        # 공유 미리보기 그림
python3 build/check_pages.py    # 화면 넘침·콘솔 오류 점검 (로컬 서버 8765번 필요)
python3 build/check_missions.py # 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요)
```

## Nguyên lý và nguồn tham khảo
Các nguyên lý vẽ ở phần 1–4 là nguyên lý vẽ chung, được tổng hợp dựa trên chương 2 (phần ví dụ thực tế) của 『デジタルツールで描く！服のシワと影の描き方』 (Mynavi) của Date Naoto. Ảnh, tranh, câu văn và sơ đồ trong sách không được sao chép; chúng được tái cấu trúc bằng nhân vật và thí nghiệm của phòng nghiên cứu, và ví dụ đồng phục học sinh trong sách được thay bằng trang phục phòng thí nghiệm. Công thức khoảng cách nếp gấp dựa trên Cerda·Mahadevan (2003), mô phỏng vải dựa trên Baraff·Witkin (1998) và Jakobsen (2001), vẽ lại vùng che khuất dựa trên RePaint (2022) và mô hình khuếch tán tiềm ẩn (2022), được diễn giải đơn giản. Danh mục đầy đủ nằm ở chân trang mỗi trang.

## Bản quyền
Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và tranh nhân vật không được sử dụng nếu không có sự cho phép của tác giả Ahn Sangsun. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).
