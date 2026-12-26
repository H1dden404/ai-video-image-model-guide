# Muse Image 2

각 회사와 관계없는 비공식 정리입니다.

메타가 뮤즈 비디오 2와 함께 2026년 12월에 내놓은 이미지 모델입니다. 글이나 그림 10장까지를 받아 그림을 만들고 고치며, 영상에 넣을 인물 시트와 처음 그림을 만드는 데 알맞습니다.

메타, 이미지 모델, 2026년 12월 15일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/muse-image-2.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 글자 한도가 공식 글에 없습니다. 빈 글이나 빈칸만 있는 글이 400 오류라는 말만 있습니다. | 그림은 넣은 차례대로 @Image1, @Image2라고 부르고, 그림마다 무엇에 쓰는지 적습니다. 화풍 그림은 선이나 색처럼 가져올 것을 말하고, 고칠 때는 바꿀 것 하나와 그대로 둘 것을 함께 적으라고 합니다. | 그림 10장까지입니다. 글에서 같은 그림을 두 번 부르면 두 장으로 세고, 부르지 않은 그림도 한 장으로 셉니다. 합쳐 10장을 넘으면 400 오류가 납니다. | 한 번에 하나만 고치고, 나온 그림을 다음 지시와 함께 다시 넣으라고 합니다. 한 장만 고칠 때는 보통 그 그림의 모양과 크기를 따릅니다. |
| 참조→이미지 | 글자 한도가 공식 글에 없습니다. 빈 글이나 빈칸만 있는 글이 400 오류라는 말만 있습니다. 지금도 쓸 수 있는 이전 버전입니다. | @Image1 같은 이름표를 쓰지 못합니다. 그 대신 어느 그림인지를 어떻게 적으라는 말은 공식 글에 없습니다. 이름표로 부르려면 Muse Image 2를 써야 합니다. | 고치기는 그림 10장까지 받습니다. 대화하며 고치는 길에서 몇 장까지인지는 공식 글에 없습니다. 크기 항목은 비율만 정합니다. | 실제 세상의 참조나 지금의 사실이 필요 없는 글이면 도구를 꺼서 더 빠르게 만들 수 있다고 합니다. 기본값은 여러 번 다듬는 쪽이고, 낮추면 한 번만 그립니다. |
| 글→이미지 | 글자 한도가 공식 글에 없습니다. 빈 글이나 빈칸만 있는 글이 400 오류라는 말만 있습니다. 메타 앱의 한도도 공개되지 않았습니다. | 그림에 들어갈 글자는 따옴표로 정확히 적습니다. 사실적으로 해 달라는 말보다 빛과 물체가 닿는 모습을 구체적으로 적으라고 합니다. 중문으로 쓰는 법은 공식 글에 없습니다. | 글만 넣는 방식이라 참조는 없습니다. 한 번에 10장까지 나옵니다. 넓이는 4,608,000픽셀까지, 비율은 1:4에서 4:1 사이에서 고를 수 있습니다. | 사실적인 그림은 찍는 방식, 장면, 물리적 흔적, 주변, 마무리 차례로 적으라고 합니다. 비율을 꼭 맞춰야 하면 크기를 1920x1080처럼 숫자로 적습니다. |
| 글→이미지 | 「참조→이미지」과 같습니다. | 그리기 전에 웹에서 실제 장소나 제품 같은 참조 그림과 지금의 사실을 찾아볼 수 있고, 이 기능은 처음부터 켜져 있습니다. 중문으로 쓰는 법은 공식 글에 없습니다. | 글만 넣는 방식이라 참조는 없습니다. 한 번에 10장까지 나옵니다. 크기 항목은 비율만 정하고 해상도는 모델이 정합니다. | 「참조→이미지」과 같습니다. |

## 공식이 말하는 만드는 차례

1. 대상, 장소, 화풍, 구도를 적고, 그림에 들어갈 글자는 따옴표로 적습니다. [메타](https://dev.meta.ai/docs/muse-image.md)
2. 지금의 사실이나 웹 페이지에 기대는 그림이면, 먼저 찾아 확인한 내용을 글에 넣습니다. 이 모델은 인터넷을 보지 못합니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
3. 고칠 때는 한 번에 하나만 바꾸고, 나온 그림을 다시 넣어 다음 것을 바꿉니다. [메타](https://dev.meta.ai/docs/cookbook/precise-multi-turn-edit.md)

## 프롬프트의 뼈대

```text
Use shot → scene → physical evidence → context → finish as a flexible scaffold.
```

사실적인 그림의 뼈대입니다. 거리와 각도와 구도를 담은 찍는 방식, 장면, 눈에 보이는 물리적 흔적, 주변, 마무리 느낌 차례로 적습니다. 물리적 흔적은 무엇이 닿고 무게가 어디에 실리는지를 말합니다. 그림체나 만화는 이 뼈대 대신 바라는 화풍을 지킵니다. (메타 공식 틀을 줄여 옮김) [메타](https://dev.meta.ai/docs/skills/image-generation.md)

## 참조를 넣고 부르는 법

- 넣은 차례대로 @Image1, @Image2라고 부르고 각각 무엇에 쓰는지 적습니다. [메타](https://dev.meta.ai/docs/muse-image.md)
- 화풍 그림은 선, 색, 종이 느낌처럼 가져올 특징을 이름으로 적습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 인물 그림은 새 장면에서 보여야 할 부분이 담긴 각도로 고릅니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 같은 그림을 글에서 두 번 부르면 두 장으로 셉니다. 10장을 다 넣었으면 한 장에 한 번씩만 부릅니다. [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md)

## 하지 말라는 것

- 사실적으로 해 달라는 말이나 살결 묘사, 거친 입자, 흐림으로 사실감을 고치려 하지 않습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 카메라 규격을 늘어놓지 말고 눈에 보이는 결과를 적습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 모든 면을 똑같이 또렷하고 밝고 진하게 만들지 않습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 배경을 물건으로 가득 채우거나 표정을 하나하나 시키지 않습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)

## 가장 좋은 조건

- 비율을 꼭 맞춰야 하면 크기를 1920x1080처럼 적고, 바라기만 하면 글에 적고 크기는 auto로 둡니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 영상의 처음 그림은 영상과 같은 비율로 만듭니다. 16:9 영상이면 1280x720입니다. [메타](https://dev.meta.ai/docs/muse-image.md)
- 빛은 어디가 하얗게 날아가고 그림자에 무엇이 남는지부터 적습니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 잘라 낸 자리가 정확해야 하면 먼저 자르고 그 크기로 부탁합니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)

## 다른 모델과 다른 점

- 인터넷을 찾아보지 못합니다. 이전 버전인 뮤즈 이미지 1은 그리기 전에 스스로 찾아봅니다. [메타](https://dev.meta.ai/docs/skills/image-generation.md)
- 요청마다 따로라 앞의 대화를 기억하지 않습니다. [메타](https://dev.meta.ai/docs/muse-image.md)
- 한 장에 0.01달러입니다. [메타](https://dev.meta.ai/docs/pricing-rate-limits.md)
- 영상보다 빠르고 싸므로 느낌을 여기서 먼저 정하라고 합니다. [메타](https://dev.meta.ai/docs/muse-image.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

찍는 방식, 대상과 장소, 물리적 흔적, 빛, 주변, 마무리, 화면 글자 차례로 적습니다. 낱말만 늘어놓지 않고 문장으로 이어 씁니다. 공식 중문 안내가 없어서 중문 틀은 영문 뼈대를 옮긴 것입니다.

영문

```text
[SHOT: genre of photo, viewpoint, distance, framing] of [SUBJECT] in [SETTING]. [PHYSICAL EVIDENCE: what touches what, how weight is supported, how the surroundings respond]. [LIGHT: source and direction, where highlights lose detail, what the shadows keep]. [A FEW CONTEXT DETAILS]. [FINISH: color, grain, mood]. The [SURFACE] reads "[EXACT WORDS]".
```

중문

```text
[拍法：照片类型、视角、距离、构图]，[主体]在[环境]。[物理依据：什么接触什么、重量如何支撑、周围如何反应]。[光线：来源与方向、哪里过曝、阴影保留什么]。[少量环境细节]。[收尾：色彩、颗粒、氛围]。[某处]写着“[准确文字]”。
```

### 참조→이미지

첫 형식은 그림을 참조로 새로 만들 때, 둘째 형식은 그림 한 장을 고칠 때 씁니다. 번호는 한 번씩만 부릅니다. 두 번 부르면 두 장으로 셉니다.

영문

```text
Draw [SUBJECT] from @Image1 [NEW ACTION OR SETTING]. Keep [FEATURES THAT MUST STAY]. Use the [LINEWORK, PALETTE, TEXTURE] of @Image2. Frame [COMPOSITION].
(edit) Change only [ONE THING] to [NEW LOOK]. Keep [EVERYTHING ELSE, every line of text included].
```

중문

```text
画出 @Image1 中的[主体]，[新动作或新场景]。保留[必须不变的特征]。使用 @Image2 的[线条、配色、质感]。构图：[取景]。
（修改）只把[一处]改成[新样子]。[其余部分，包括每一行文字]保持不变。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Muse Image 2, 메타 모델 API(영문 문서 · dev.meta.ai) (값 27개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 가장 긴 글자 수는 적혀 있지 않습니다. 빈 글이나 빈칸만 있는 글은 400 오류 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 참조를 모두 합친 수 | 그림만 10장까지 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 나오는 파일 형식을 고르면: webp(기본) · png · jpeg(jpg라고 적어도 됩니다) 가운데 하나이고 대소문자는 가리지 않습니다. 그 밖의 값은 400 오류 | 글→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 가장 이름난 유명인 · 나라 정치인 · 큰 영화사의 이름난 인물이면: 막힘(400 오류 · content\_policy\_violation) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 조건에 따라 달라지는 값 | 되는 범위를 벗어난 크기나 16x9 같은 비율을 적으면: 400 오류. 글에 가장 가까운 되는 크기를 알려 줌 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 조건에 따라 달라지는 값 | 글만으로 만들면서 크기를 안 적거나 auto로 두면: 모델이 글을 보고 모양을 고르고 약 260만 픽셀까지만 나옵니다(예를 들어 정사각은 1600x1600, 16:9는 2048x1152) | 글→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 조건에 따라 달라지는 값 | 고치기를 JSON 형식으로 보내면서 나오는 파일 형식을 고르면: webp(기본) · png · jpeg(jpg라고 적어도 됩니다) 가운데 하나이고 대소문자는 가리지 않습니다. 그 밖의 값은 400 오류. 그림을 파일로 바로 올려 고치는 형식의 항목 목록에는 이 항목이 없습니다 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 글에서 같은 그림을 여러 번 부르면: 부른 횟수마다 한 장으로 계산하고 안 부른 그림도 한 장으로 계산합니다. 합쳐 10장을 넘으면 400 오류 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 넣지 않은 그림 번호를 부르면: 10장 안이어도 400 오류 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 크기를 안 적거나 auto로 두면: 그림 한 장을 고칠 때는 보통 그 그림의 모양을 따르고 크기는 같거나 더 큼. 여러 장을 합칠 때는 모델이 글을 보고 모양을 고르고 약 260만 픽셀까지 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 함께 쓸 수 없는 것 | stream: true(조금씩 받기) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 함께 쓸 수 없는 것 | temperature 값 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 함께 쓸 수 없는 것 | response\_format을 url 로(그림은 base64로만 옵니다) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 함께 쓸 수 없는 것 | 웹 찾기 같은 도구 켜기(tool\_enablement의 true) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 함께 쓸 수 없는 것 | 그림 한 항목에 주소와 파일 번호를 같이 적기: 둘 가운데 하나만 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 넣을 그림 파일 | JPEG · PNG · GIF · WebP · ICO / 한 장 50,000,000바이트까지 / 파일을 바로 올릴 때 적은 종류가 실제 파일과 다르면 400 오류 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 만들 수 있는 해상도 | 가로와 세로를 각각 16의 배수로 올려 계산한 넓이가 262,144–4,608,000픽셀(정사각 512x512–2144x2144 · 16:9는 약 2848x1600까지). 비율까지 1:4–4:1 안이면 적은 크기 그대로 나옵니다 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 화면 비율 | 1:4–4:1 사이 어떤 비율이든(크기를 1280x720 형식으로 적습니다) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 한 번에 만드는 개수 | 1–10장(기본 1장) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 글에서 참조를 부르는 법 | 부르는 말: @Image1 · @Image2(넣은 차례 · 대소문자를 가림) | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/skills/image-generation.md) |
| 공식이 권하는 값 | 비율을 바라기만 하면 글에 적고 크기는 auto, 꼭 맞춰야 하면 크기를 1920x1080 형식으로 적기 |  | 권장 | [메타](https://dev.meta.ai/docs/skills/image-generation.md) |
| 공식이 권하는 값 | 사실적인 그림은 컷 → 장면 → 눈에 보이는 물리적 흔적 → 주변 → 마무리 차례로 |  | 권장 | [메타](https://dev.meta.ai/docs/skills/image-generation.md) |
| 공식이 권하는 값 | 한 번에 하나만 고치고 그대로 둘 것을 함께 적기 | 참조→이미지 | 권장 | [메타](https://dev.meta.ai/docs/cookbook/precise-multi-turn-edit.md) |
| 공식이 권하는 값 | 더 고칠 때는 앞서 고친 그림과 다음 지시를 다시 함께 보내기(요청끼리 기억이 없습니다) | 참조→이미지 | 권장 | [메타](https://dev.meta.ai/docs/muse-image.md) |

</details>

<details><summary>Muse Image 1, 메타 모델 API(영문 문서 · dev.meta.ai) (값 17개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 가장 긴 글자 수는 적혀 있지 않습니다. 빈 글이나 빈칸만 있는 글은 400 오류 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 참조를 모두 합친 수 | 그림만 10장까지 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 나오는 파일 형식을 고르면: webp(기본) · png · jpeg(jpg라고 적어도 됩니다) 가운데 하나이고 대소문자는 가리지 않습니다. 그 밖의 값은 400 오류 | 글→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 조건에 따라 달라지는 값 | 안에 든 찾기 도구를 끄지 않으면: 그리기 전에 웹에서 참조할 그림(실제 장소 · 제품 · 로고 따위)과 지금의 사실을 찾아볼 수 있습니다. 처음부터 켜져 있고 한 장 값에 들어 있습니다 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 조건에 따라 달라지는 값 | reasoning\_strength를 low로 두면: 한 번만 그려 빨라지고 값은 같습니다(기본 high는 여러 번 다듬음) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 조건에 따라 달라지는 값 | 고치기를 JSON 형식으로 보내면서 나오는 파일 형식을 고르면: webp(기본) · png · jpeg(jpg라고 적어도 됩니다) 가운데 하나이고 대소문자는 가리지 않습니다. 그 밖의 값은 400 오류. 그림을 파일로 바로 올려 고치는 형식의 항목 목록에는 이 항목이 없습니다 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 함께 쓸 수 없는 것 | web\_search 도구를 따로 넣기(이미 안에 들어 있어 넣으면 400 오류) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 함께 쓸 수 없는 것 | 그림 한 항목에 주소와 파일 번호를 같이 적기: 둘 가운데 하나만 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 넣을 그림 파일 | JPEG · PNG · GIF · WebP · ICO / 한 장 50,000,000바이트까지 / 파일을 바로 올릴 때 적은 종류가 실제 파일과 다르면 400 오류 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 만들 수 있는 해상도 | 크기 항목은 비율만 정하고 해상도는 모델이 정합니다(그 숫자는 적혀 있지 않습니다) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 1–10장(기본 1장) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/images/schemas.md) |
| 글에서 참조를 부르는 법 | 부르는 말: @Image1 형식의 이름표는 되지 않습니다 | 참조→이미지 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 공식이 권하는 값 | 실제 세상의 참조나 지금의 사실이 필요 없는 글이면, 도구를 꺼서 더 빠르게 할 수 있습니다 |  | 권장 | [메타](https://dev.meta.ai/docs/muse-image.md) |

</details>

<details><summary>Muse Image 2, 메타 앱(Muse · Meta AI · Vibes) (값 15개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 여러 장(몇 장인지는 적혀 있지 않습니다 · 2026-11 중순쯤 고친 도움말) | 글→이미지 | 공식 문서 | [메타](https://www.meta.com/help/artificial-intelligence/1337455336906126/) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→이미지 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 고칠 말을 자세히 적기 | 참조→이미지 | 권장 | [메타](https://www.meta.com/help/artificial-intelligence/517678174532704/) |

</details>

## 읽은 공식 문서

- [Image generation with Muse Image](https://dev.meta.ai/docs/muse-image.md)
- [Prompting Muse Image(공식 프롬프트 가이드)](https://dev.meta.ai/docs/skills/image-generation.md)
- [Images schemas(API 틀)](https://dev.meta.ai/docs/api-reference/images/schemas.md)
- [Edit precisely over several turns](https://dev.meta.ai/docs/cookbook/precise-multi-turn-edit.md)
- [Pricing and rate limits](https://dev.meta.ai/docs/pricing-rate-limits.md)
- [Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
