# 런웨이 — AI에게 건네는 드로잉 규칙 v1.0

> 구조 먼저 그리기 연구실 01 · 옷장 편 · 1관 마지막 장. 페이지: https://adminmrobo.github.io/structure_first_drawing_lab_01/runway.html

## 기준선

- 모든 인물은 20대 성인이다. 성인 비율(약 7두신)로 그린다.  
  `All characters are adult women in their twenties, adult proportions of about 7 heads tall.`
- 노출·속옷·몸에 비치는 옷, 특정 신체 부위 강조를 그리지 않는다.  
  `No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.`
- 학교 교복과 학교 옷 이름을 쓰지 않는다. 치마는 무릎 길이 이상.  
  `No school uniforms or school clothing; skirts at knee length or longer.`
- 실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.  
  `Not resembling any real person or famous character; no text, numbers or logos in the image.`

## 하루 · 형태 카드

고정값: 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈

1. 헐렁한 옷은 남는 천만큼 주름이 생긴다.  
   1세트: `Loose clothes fold by the amount of extra fabric.`  
   2세트: `Fit decides the fold count: an oversized top shows a few large drapes hanging from the shoulders; a fitted top would show only 2-3 folds at the joints.`
2. 천이 걸리는 접점(어깨·팔꿈치·허리)부터 정한다.  
   1세트: `Decide where the fabric hangs first: shoulders, elbows, waist.`  
   2세트: `Mark the contact points first — shoulder line, elbow, waistband — and let every fold start from one of them.`
3. 밑단은 몸의 볼륨을 따라 휘게 그린다.  
   1세트: `The hem curves around the body.`  
   2세트: `The hem wraps around the hips and thighs as a curved ellipse, never a straight horizontal line.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (clothing racks and a large wardrobe beside the runway), soft daylight, a few audience silhouettes far in the background. Framing: full body, walking toward the camera on the runway.
Character: Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.
Outfit: oversized white T-shirt that hangs off the shoulders, straight jeans, sneakers.
Pose: relaxed walk, arms swinging.
PRIORITY DRAWING RULES — follow each one exactly:
1. Fit decides the fold count: an oversized top shows a few large drapes hanging from the shoulders; a fitted top would show only 2-3 folds at the joints.
2. Mark the contact points first — shoulder line, elbow, waistband — and let every fold start from one of them.
3. The hem wraps around the hips and thighs as a curved ellipse, never a straight horizontal line.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 시아 · 표현 카드

고정값: 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이

1. 걷는 방향 반대로 옷자락이 끌린다.  
   1세트: `The clothes trail behind the walking direction.`  
   2세트: `She walks forward, so the coat and skirt hems trail backward and the folds stream from the front leg toward the back.`
2. 굽힌 관절 안쪽에 주름이 모인다.  
   1세트: `Folds gather on the inside of bent joints.`  
   2세트: `At every bent elbow or knee: 3-4 tight folds on the inner side, smooth stretched fabric on the outer side.`
3. 큰 그림자 먼저, 잔주름은 마지막에 조금만.  
   1세트: `Big shadows first, small wrinkles last.`  
   2세트: `Shadow order: large form shadows first, then fold shadows, then at most 5 small wrinkles per garment.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (clothing racks and a large wardrobe beside the runway), soft daylight, a few audience silhouettes far in the background. Framing: full body, walking toward the camera on the runway.
Character: Sia: woman in her twenties, long jet-black straight hair, no hair accessories, gray eyes, small silver earrings.
Outfit: light beige trench coat over a navy knee-length skirt, ankle boots.
Pose: fast stride, coat hem flying behind.
PRIORITY DRAWING RULES — follow each one exactly:
1. She walks forward, so the coat and skirt hems trail backward and the folds stream from the front leg toward the back.
2. At every bent elbow or knee: 3-4 tight folds on the inner side, smooth stretched fabric on the outer side.
3. Shadow order: large form shadows first, then fold shadows, then at most 5 small wrinkles per garment.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 모아 · 마감 카드

고정값: 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈

1. 두꺼운 천은 주름이 굵고 적게, 얇은 천은 가늘고 많게.  
   1세트: `Thick fabric makes fewer, rounder folds; thin fabric makes more, finer folds.`  
   2세트: `Wool coat: 2-4 thick rounded folds; cotton shirt: many fine sharp folds; the difference must be obvious at a glance.`
2. 니트는 마름모 그림자로 보인다.  
   1세트: `Knit shows soft diamond shadows.`  
   2세트: `The knit vest shows soft diamond-shaped shadow patches and ribbed edges, no sharp creases.`
3. 겹쳐 입기는 안쪽부터 — 셔츠, 조끼, 코트 순.  
   1세트: `Layer from the inside out: shirt, vest, coat.`  
   2세트: `Layering order from the inside: shirt, then knit vest, then coat; the shirt collar sits on top of the vest, and the coat lies on top of both.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (clothing racks and a large wardrobe beside the runway), soft daylight, a few audience silhouettes far in the background. Framing: full body, walking toward the camera on the runway.
Character: Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.
Outfit: white shirt, knit vest, and an open camel wool coat, long pleated skirt.
Pose: walking with the right elbow bent, holding a small bag.
PRIORITY DRAWING RULES — follow each one exactly:
1. Wool coat: 2-4 thick rounded folds; cotton shirt: many fine sharp folds; the difference must be obvious at a glance.
2. The knit vest shows soft diamond-shaped shadow patches and ribbed edges, no sharp creases.
3. Layering order from the inside: shirt, then knit vest, then coat; the shirt collar sits on top of the vest, and the coat lies on top of both.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

규칙 속 숫자는 모두 예시값입니다.
