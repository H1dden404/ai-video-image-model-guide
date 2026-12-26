# GPT Image 2.6

각 회사와 관계없는 비공식 정리입니다.

오픈AI의 이미지 모델로, 정밀한 고치기에 쓰는 Sunburst와 빨리 만드는 Flare 두 모델이 있습니다. 고칠 그림까지 합쳐 16장을 넣고, SVG와 움직이는 GIF로도 받습니다.

오픈AI, 이미지 모델, 2026년 11월 4일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/gpt-image-2-6.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | API는 1글자부터 32,000글자까지 받습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. 참조를 넣는다고 글자 한도가 준다는 말도 없습니다. ChatGPT 앱의 한도는 공개된 값이 없습니다. | 그림마다 번호와 맡은 일을 적습니다. 「이것만 바꿔라」라고 적고 지킬 것을 늘어놓습니다. 한 번에 하나만 바꾸고, 다음에는 앞에서 나온 그림을 넣습니다. | 고칠 그림까지 합쳐 16장까지 넣고, 한 장은 50MB 미만이어야 합니다. 앞에서 만든 결과를 이어서 고치는 방식이면 많아야 2장으로 줄어듭니다. 마스크와 표시 그림은 함께 못 쓰고 각각 첫 그림에만 걸립니다. 영상과 소리는 넣을 수 없습니다. | 작은 것 하나를 고칠 때는 계획 단계(complexity)를 low로 시작하라고 권합니다. 바꿀 것 하나와 그대로 둘 것을 함께 적습니다. 참조를 몇 장 넣으라는 말은 공식 글에 없습니다. |
| 글→이미지 | API는 32,000글자까지이고 언어를 가리지 않습니다. 넘을 때 어떻게 되는지는 공식 글에 없고, ChatGPT 앱의 한도는 공개된 값이 없습니다. | 무엇을 어디에 쓸 그림인지부터 적고, 복잡하면 장면, 주인공, 세부, 조건으로 나눠 적습니다. 넣을 글자는 따옴표로 묶고 넣지 말 것도 적습니다. 중문으로 쓰는 법은 공식 글에 없습니다. | 글만 넣는 방식이라 참조는 없습니다. 보통은 한 번에 10장까지 나오지만 SVG로 받으면 1장으로 줄어듭니다. 투명 배경은 PNG, WebP, SVG로 받는다고 적혀 있습니다. | 크기는 1024×1024, 1536×1024, 1024×1536을 권합니다. 초안은 품질을 low로 만들고, 작은 글자가 많으면 medium이나 high로 비교해 보라고 합니다. 직접 정하면 한 변이 3,840픽셀까지입니다. |

## 공식이 말하는 만드는 차례

1. 무엇을 어디에 쓸 그림인지와 구도, 비율, 놓을 자리를 정합니다. 복잡하면 장면, 주인공, 세부, 조건으로 이름표를 붙여 나눠 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
2. 읽고 고치기 쉬운 형식을 고릅니다. 짧은 글, 문단, JSON 형식 모두 괜찮습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
3. 재질, 빛, 색, 매체를 눈에 보이게 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
4. 사람은 어디까지 보이는지, 크기, 눈길, 물건을 쥔 모습을 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
5. 넣을 글자는 따옴표로 적고 자리와 글꼴을 적습니다. 낯선 이름은 한 글자씩 풀어 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
6. 고칠 때는 「X만 바꿔라」라고 적고 지킬 것을 늘어놓습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
7. 참조마다 번호와 맡은 일을 적고 어떻게 합칠지 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
8. 앞 결과를 다음 입력으로 넣고 한 가지만 바꾸며 지킬 것을 다시 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 프롬프트의 뼈대

```text
For complex requests, organize the prompt as scene, subject, details, and constraints, using labeled sections.
```

장면(Scene) → 주인공(Subject) → 세부(Details) → 조건(Constraints) 차례로 이름표를 붙여 나눠 적습니다. 공식 예시도 Scene, Mood, Style, Constraints라는 이름표를 씁니다. (오픈AI 공식 틀을 줄여 옮김) [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 영문으로 쓸 때

- 사진 같은 그림을 바라면 photorealistic이나 real photograph라고 분명히 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 합칠 때는 combine, merge보다 「첫 그림을 고쳐 둘째 그림의 이것을 더하라」처럼 edit, draw로 적습니다(Responses API 도구 글에 나온 말). [오픈AI](https://developers.openai.com/api/docs/guides/tools-image-generation.md)
- 넣을 문장은 EXACT, verbatim처럼 글자 그대로라고 못 박고 한 번만 나오게 하라고 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 참조를 넣고 부르는 법

- 첫 그림, 둘째 그림처럼 번호로 부르고, 무엇을 어디로 옮기고 무엇이 그대로여야 하는지 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 화풍 참조는 색, 결, 매체 가운데 무엇을 빌리는지 적고 새 주인공은 따로 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 고칠 자리는 투명한 PNG에 동그라미를 그려 따로 넣고(markup), 원본은 첫 그림으로 둡니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)
- 같은 인물이 여러 장에 나오면 인물 참조 그림을 먼저 만들고, 장면마다 생김새를 다시 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 하지 말라는 것

- 표시 그림을 원본에 합쳐 버리지 않습니다. 투명한 채로 따로 넣습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)
- 투명 배경에 바둑판무늬를 그려 달라고 하지 않습니다. 그린 무늬는 투명이 아닙니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 마스크 모양을 정확히 지킬 것이라고 믿지 않습니다. 안내로만 씁니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)
- 카메라 이름을 적었다고 물리까지 똑같기를 바라지 않습니다. 겉모습을 알려 주는 실마리로만 씁니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 가장 좋은 조건

- 빠르기가 먼저면 Flare, 세부와 글자 배치와 정밀한 고치기가 먼저면 Sunburst로 시작합니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 초안은 quality를 low로 두고, 마지막 것은 높은 값을 비교해 고릅니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)
- 글에 디자인이 덜 정해져 있으면 complexity를 high로, 한 가지만 고칠 때는 low로 시작합니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 안 바뀌어야 하는 곳이 픽셀까지 같아야 하면 고친 곳만 원본에 얹습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)
- 넣지 말 것(글자, 로고, 워터마크)도 적습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md)

## 다른 모델과 다른 점

- 글을 32,000글자까지 받습니다. [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate)
- 그리기 전에 얼마나 궁리할지(complexity)와 얼마나 곱게 그릴지(quality)를 따로 고릅니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)
- SVG와 움직이는 GIF로도 받습니다. [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

무엇을 어디에 쓸지 → 장면 → 주인공 → 세부 → 넣을 글자 → 조건 차례로 이름표를 붙여 채웁니다. 크기는 size 항목에서 정합니다. 중문 틀은 공식 영문 틀을 옮긴 것입니다(찾은 공식 글에 중문 틀이 없습니다).

영문

```text
Create a [deliverable, e.g. product photograph / poster] for [intended use].

Scene:
[place, time, background]

Subject:
[who or what, pose, gaze, body framing]

Details:
[materials, lighting, colors, visual medium, camera cues]

Include ONLY this text (verbatim): "[exact words]", [position, typography]

Constraints:
- [no extra text / no watermarks / no logos]
```

중문

```text
制作一张用于[用途]的[成品类型]。

场景：
[地点、时间、背景]

主体：
[人物或物体、姿势、视线、取景范围]

细节：
[材质、光线、颜色、媒介、镜头感]

只包含以下文字（逐字一致）：“[文字内容]”，[位置、字体]

限制：
- [不要多余文字 / 不要水印 / 不要标志]
```

### 참조→이미지

그림마다 번호와 맡은 일을 적고, 바꿀 것 하나 → 지킬 것 → 빛 맞추기 → 넣지 말 것 차례로 채웁니다. 자리를 집으려면 표시 그림(markup)을 따로 넣습니다.

영문

```text
Image 1 is [the photo to edit]. Image 2 is [clothing / style / background reference].
Change only [X]: [from what to what].
Preserve [identity, facial features, pose, geometry, layout, lighting, labels, camera angle].
Match lighting, shadows, and color temperature to image 1. Do not add [accessories, text, logos, watermarks].
```

중문

```text
图1是[要编辑的照片]，图2是[服装/风格/背景参考]。
只修改[X]：[从什么改成什么]。
保留[身份、五官、姿势、结构、版式、光线、标签、机位]。
光线、阴影和色温与图1一致。不要添加[配饰、文字、标志、水印]。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>GPT Image 2.6 Sunburst, OpenAI API(영문 문서) (값 65개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 32,000글자까지. 중문과 영문을 가르지 않습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 프롬프트 길이 한도 | 1–32,000글자. 빈 글은 넣을 수 없습니다. 중문과 영문을 가르지 않습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 보통 고치기(고치기 상태를 이어 쓰지 않을 때): 고칠 그림까지 합쳐 1–16장 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 참조 그림 수 | 저장된 고치기(previous\_request\_id)로 이으면: 그림을 빼도 됩니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 이 모델을 처음 쓰면: 조직 확인(API Organization Verification)을 마쳐야 할 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | SVG로 받으면: 한 번에 1장만 되고, 흘려 받기 · 중간 그림 · 압축 항목을 쓸 수 없습니다. 프로젝트에 권한이 있어야 합니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 프레임은 2–16장(기본 9), 한 프레임은 20–2,000밀리초(기본 200)이고 10밀리초 단위로 맞춰집니다. 프레임 수, 크기, 개수를 합친 픽셀이 한도를 넘으면 줄여야 합니다. 그 한도의 숫자는 적혀 있지 않습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면: PNG, WebP, SVG로 받는다고 적혀 있습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 조건에 따라 달라지는 값 | complexity를 적지 않으면: low, medium, high 가운데 high로 잡힙니다. 높으면 더 느리고 원하지 않은 변화가 생길 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 고른 모델의 GIF 미리보기를 쓸 권한이 있어야 합니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 요청에 적는 한 칸의 길이는 20밀리초부터입니다. 파일에는 10밀리초 단위로 맞춰 적고 655,350밀리초에서 끊습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 조건에 따라 달라지는 값 | 품질(quality)을 적지 않으면: auto로 잡힙니다. low, medium, high, xhigh, max 가운데 고를 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 흘려 받기를 켜면: 중간 그림을 0–3장 받을 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | SVG로 받으면: SVG를 그릴 모델을 고르는 기능이 켜진 프로젝트에서는 svg.model을 꼭 적고, 아니면 svg 항목을 뺍니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 글로 새 그림을 만들면: 모델 이름을 꼭 적어야 합니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 조건에 따라 달라지는 값 | Responses API의 그림 도구로 만들면: 그림 도구를 부르면 기본 모델이 gpt-image-2.6-sunburst입니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/responses/methods/create.md) |
| 조건에 따라 달라지는 값 | 한꺼번에 맡기면(Batch): 값 표에 한꺼번에 맡기는 값이 적혀 있습니다(그림이 나오는 토큰 100만 개에 15달러) |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/pricing.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면: PNG나 WebP로 받아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 요청에 적는 한 칸의 길이는 20밀리초부터입니다. 파일에는 10밀리초 단위로 맞춰 적고 655,350밀리초에서 끊습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 고치기 상태(encrypted\_edit\_state)로 이어서 고치면: 많아야 2장을 넣습니다. 고칠 그림 1장에 참조를 1장까지 더할 수 있고, 참조는 쓸 때마다 다시 넣어야 합니다. PNG, JPEG, WebP로 한 번에 1장만 나오고, 흘려 받기, 중간 그림, 마스크, 표시 그림을 쓸 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 저장된 고치기(previous\_request\_id)로 이으면: 그림을 다시 올리지 않고, 같은 프로젝트에서 가장 최근에 저장된 고치기의 번호(x-request-id)로 이어서 고칩니다. 첫 저장 뒤 30일이면 번호가 모두 끊기고, 조직에 권한이 있어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 첫 번째 그림에만 걸리고, 모양을 정확히 따르지 않을 수 있습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크 파일은: 고칠 그림과 형식과 크기가 같고 투명 정보(알파)가 있어야 하며 50MB보다 작아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 표시 그림(markup)을 넣으면: 첫 번째 그림에만 걸립니다. 투명한 픽셀이 있는 따로 만든 PNG여야 하고, 사진 방향 정보를 적용한 뒤 첫 그림과 가로세로가 똑같아야 합니다. 첫 그림과 표시 그림은 각각 16,777,216픽셀까지, 표시 파일은 50MB 까지입니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 고치면서 SVG로 받으면: 넣는 그림은 PNG · JPEG · WebP 같은 픽셀 그림이어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크 파일은(공식 파이썬 코드의 말): 4MB보다 작은 바른 PNG여야 하고, 고칠 그림과 가로세로가 같아야 합니다. 그림이 여러 장이면 마스크는 첫 그림에 걸립니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 조건에 따라 달라지는 값 | 고치기 상태(encrypted\_edit\_state)로 이어서 고치면: 바로 앞에서 나온 그림과 고치기 상태를 손대지 말고 그대로 보내고, 그 그림을 맨 앞에 둡니다. 조직과 프로젝트와 지역도 앞과 같아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 자료를 남기지 않는 정책(Zero Data Retention)이 걸린 조직이면: 저장된 고치기를 쓸 수 없습니다. 그림을 꼭 다시 넣어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 고치기 요청에서 모델을 적지 않으면: 새로 고치면 Sunburst로, 저장된 고치기를 이으면 앞에 쓴 모델로 잡힙니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 저장된 고치기를 쓸 수 있는 프로젝트에서 처음 고치면: 저장 요건을 갖춘 첫 고치기(JSON 요청)가 저절로 저장됩니다. store를 false로 적으면 그 저장을 건너뜁니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 마스크에서 완전히 투명한 곳이 바꿀 자리입니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 조건에 따라 달라지는 값 | 저장된 고치기(previous\_request\_id)로 이으면: 저장된 고치기를 쓸 수 있는 프로젝트에서 앞 고치기를 이으면 저절로 저장됩니다. 남기지 않으려면 store를 false로 적습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 함께 쓸 수 없는 것 | SVG로 받을 때는 여러 장, 흘려 받기, 중간 그림, 프롬프트 다시 쓰기(prompt\_rewriter), 압축을 쓸 수 없습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | GIF로 받을 때는 흘려 받기, 중간 그림, 마스크를 쓸 수 없고 압축 정도를 직접 정할 수 없습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 압축 항목(output\_compression)은 JPEG와 WebP에만 씁니다. 0–100이고 기본은 100입니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | 모델 페이지 표에는 이 모델을 Responses와 Batch로 직접 부르는 것이 「지원하지 않음」으로 적혀 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md) |
| 함께 쓸 수 없는 것 | 그림 항목 수(frame\_count)와 항목 길이(frame\_duration\_ms)는 GIF에만 씁니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 함께 쓸 수 없는 것 | 생각 요약(reasoning.summary)은 2.6에서 쓸 수 없습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 함께 쓸 수 없는 것 | 예전 화풍 항목(style)은 쓸 수 없습니다. 화풍은 글에 적습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | SVG로 받을 때는 여러 장 · 흘려 받기 · 중간 그림 · 압축을 쓸 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 압축 항목(output\_compression)은 JPEG와 WebP에만 쓰고 0–100입니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 표시 그림(markup)과 마스크(mask)를 함께 넣을 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 함께 쓸 수 없는 것 | 예전 항목 input\_fidelity는 넣지 않습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 넣을 그림 파일 | 파일로 올리면: PNG · WebP · JPEG, 한 장 50MB 미만 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 넣을 그림 파일 | JSON 요청에 글로 넣으면: 주소나 글로 바꾼 그림(base64)은 20,971,520글자까지 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 넣을 그림 파일 | JSON 요청으로 넣으면: 올려 둔 파일 번호(file\_id)로도 넣습니다. 그림마다 주소와 파일 번호 가운데 하나만 적습니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 넣을 그림 파일 | 보통 참조 그림의 픽셀과 비율: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 권하는 크기 = 1024×1024, 1536×1024, 1024×1536 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 직접 정하기 = 가로세로 모두 16의 배수, 한 변 3,840픽셀까지, 모두 655,360–8,294,400픽셀(4K) |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 크기를 적지 않으면: auto로 잡혀 모델이 글을 보고 정합니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 만들 수 있는 해상도 | 움직이는 GIF로 받으면: 한 칸의 크기를 가로세로 16의 배수로 적거나 auto로 둡니다. 보통 그림의 최소 픽셀이 GIF에도 걸리는지는 적혀 있지 않습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 움직이는 GIF로 받으면: 공식 예시는 512×512로 만들었습니다. 보통 그림의 최소 픽셀(655,360)보다 작습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 만들 수 있는 해상도 | 크기를 적지 않으면: auto로 잡혀 모델이 글을 보고 정합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 화면 비율 | 1:3–3:1 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 한 번에 만드는 개수 | 1–10장(기본 1장). SVG는 1장만 됩니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 한 번에 만드는 개수 | 1–10장(기본 1장). SVG로 받거나 고치기 상태를 이으면 1장만 됩니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 글에서 참조를 부르는 법 | 번호와 맡은 일(주인공, 화풍, 옷, 배경)을 함께 적으라고 권합니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 초안을 만들 때: 빠른 초안은 quality를 low로 만듭니다 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 공식이 권하는 값 | 작은 글자나 빽빽한 정보가 있거나 여러 글꼴을 쓸 때: quality를 medium이나 high로 비교해 봅니다 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 글 길이와 참조 장 수: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 이미 있는 그림에서 하나만 고칠 때: 작은 하나를 고칠 때는 complexity를 low부터 시작합니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 여러 번 고칠 때: 바꿀 것 하나만 적고 그대로 둘 것을 함께 적습니다. 다음 고치기에는 앞 결과를 넣습니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |

</details>

<details><summary>GPT Image 2.6 Flare, OpenAI API(영문 문서) (값 63개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 32,000글자까지. 중문과 영문을 가르지 않습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 프롬프트 길이 한도 | 1–32,000글자. 빈 글은 넣을 수 없습니다. 중문과 영문을 가르지 않습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 보통 고치기(고치기 상태를 이어 쓰지 않을 때): 고칠 그림까지 합쳐 1–16장 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 참조 그림 수 | 저장된 고치기(previous\_request\_id)로 이으면: 그림을 빼도 됩니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 이 모델을 처음 쓰면: 조직 확인(API Organization Verification)을 마쳐야 할 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | SVG로 받으면: 한 번에 1장만 되고, 흘려 받기 · 중간 그림 · 압축 항목을 쓸 수 없습니다. 프로젝트에 권한이 있어야 합니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 프레임은 2–16장(기본 9), 한 프레임은 20–2,000밀리초(기본 200)이고 10밀리초 단위로 맞춰집니다. 프레임 수, 크기, 개수를 합친 픽셀이 한도를 넘으면 줄여야 합니다. 그 한도의 숫자는 적혀 있지 않습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면: PNG, WebP, SVG로 받는다고 적혀 있습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 조건에 따라 달라지는 값 | complexity를 적지 않으면: low, medium, high 가운데 high로 잡힙니다. 높으면 더 느리고 원하지 않은 변화가 생길 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 고른 모델의 GIF 미리보기를 쓸 권한이 있어야 합니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 요청에 적는 한 칸의 길이는 20밀리초부터입니다. 파일에는 10밀리초 단위로 맞춰 적고 655,350밀리초에서 끊습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 조건에 따라 달라지는 값 | 품질(quality)을 적지 않으면: auto로 잡힙니다. low, medium, high, xhigh, max 가운데 고를 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 흘려 받기를 켜면: 중간 그림을 0–3장 받을 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | SVG로 받으면: SVG를 그릴 모델을 고르는 기능이 켜진 프로젝트에서는 svg.model을 꼭 적고, 아니면 svg 항목을 뺍니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 글로 새 그림을 만들면: 모델 이름을 꼭 적어야 합니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 조건에 따라 달라지는 값 | Responses API의 그림 도구로 만들면: 그림 도구의 모델로 gpt-image-2.6-flare를 고를 수 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/responses/methods/create.md) |
| 조건에 따라 달라지는 값 | 한꺼번에 맡기면(Batch): 값 표에 한꺼번에 맡기는 값이 적혀 있습니다(그림이 나오는 토큰 100만 개에 15달러) |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/pricing.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면: PNG나 WebP로 받아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 움직이는 GIF로 받으면: 요청에 적는 한 칸의 길이는 20밀리초부터입니다. 파일에는 10밀리초 단위로 맞춰 적고 655,350밀리초에서 끊습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 고치기 상태(encrypted\_edit\_state)로 이어서 고치면: 많아야 2장을 넣습니다. 고칠 그림 1장에 참조를 1장까지 더할 수 있고, 참조는 쓸 때마다 다시 넣어야 합니다. PNG, JPEG, WebP로 한 번에 1장만 나오고, 흘려 받기, 중간 그림, 마스크, 표시 그림을 쓸 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 저장된 고치기(previous\_request\_id)로 이으면: 그림을 다시 올리지 않고, 같은 프로젝트에서 가장 최근에 저장된 고치기의 번호(x-request-id)로 이어서 고칩니다. 첫 저장 뒤 30일이면 번호가 모두 끊기고, 조직에 권한이 있어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 첫 번째 그림에만 걸리고, 모양을 정확히 따르지 않을 수 있습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크 파일은: 고칠 그림과 형식과 크기가 같고 투명 정보(알파)가 있어야 하며 50MB보다 작아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 표시 그림(markup)을 넣으면: 첫 번째 그림에만 걸립니다. 투명한 픽셀이 있는 따로 만든 PNG여야 하고, 사진 방향 정보를 적용한 뒤 첫 그림과 가로세로가 똑같아야 합니다. 첫 그림과 표시 그림은 각각 16,777,216픽셀까지, 표시 파일은 50MB 까지입니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 고치면서 SVG로 받으면: 넣는 그림은 PNG · JPEG · WebP 같은 픽셀 그림이어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크 파일은(공식 파이썬 코드의 말): 4MB보다 작은 바른 PNG여야 하고, 고칠 그림과 가로세로가 같아야 합니다. 그림이 여러 장이면 마스크는 첫 그림에 걸립니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 조건에 따라 달라지는 값 | 고치기 상태(encrypted\_edit\_state)로 이어서 고치면: 바로 앞에서 나온 그림과 고치기 상태를 손대지 말고 그대로 보내고, 그 그림을 맨 앞에 둡니다. 조직과 프로젝트와 지역도 앞과 같아야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 자료를 남기지 않는 정책(Zero Data Retention)이 걸린 조직이면: 저장된 고치기를 쓸 수 없습니다. 그림을 꼭 다시 넣어야 합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 고치기 요청에서 모델을 적지 않으면: 새로 고치면 Sunburst로, 저장된 고치기를 이으면 앞에 쓴 모델로 잡힙니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 조건에 따라 달라지는 값 | 저장된 고치기(previous\_request\_id)로 이으면: 저장된 고치기를 쓸 수 있는 프로젝트에서 앞 고치기를 이으면 저절로 저장됩니다. 남기지 않으려면 store를 false로 적습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 마스크에서 완전히 투명한 곳이 바꿀 자리입니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 함께 쓸 수 없는 것 | SVG로 받을 때는 여러 장, 흘려 받기, 중간 그림, 프롬프트 다시 쓰기(prompt\_rewriter), 압축을 쓸 수 없습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | GIF로 받을 때는 흘려 받기, 중간 그림, 마스크를 쓸 수 없고 압축 정도를 직접 정할 수 없습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 압축 항목(output\_compression)은 JPEG와 WebP에만 씁니다. 0–100이고 기본은 100입니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | 모델 페이지 표에는 이 모델을 Responses와 Batch로 직접 부르는 것이 「지원하지 않음」으로 적혀 있습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md) |
| 함께 쓸 수 없는 것 | 그림 항목 수(frame\_count)와 항목 길이(frame\_duration\_ms)는 GIF에만 씁니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 함께 쓸 수 없는 것 | 생각 요약(reasoning.summary)은 2.6에서 쓸 수 없습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 함께 쓸 수 없는 것 | 예전 화풍 항목(style)은 쓸 수 없습니다. 화풍은 글에 적습니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 함께 쓸 수 없는 것 | SVG로 받을 때는 여러 장 · 흘려 받기 · 중간 그림 · 압축을 쓸 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 압축 항목(output\_compression)은 JPEG와 WebP에만 쓰고 0–100입니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 함께 쓸 수 없는 것 | 표시 그림(markup)과 마스크(mask)를 함께 넣을 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 함께 쓸 수 없는 것 | 예전 항목 input\_fidelity는 넣지 않습니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 넣을 그림 파일 | 파일로 올리면: PNG · WebP · JPEG, 한 장 50MB 미만 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 넣을 그림 파일 | JSON 요청에 글로 넣으면: 주소나 글로 바꾼 그림(base64)은 20,971,520글자까지 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 넣을 그림 파일 | JSON 요청으로 넣으면: 올려 둔 파일 번호(file\_id)로도 넣습니다. 그림마다 주소와 파일 번호 가운데 하나만 적습니다 | 참조→이미지 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/image_edit_params.py) |
| 넣을 그림 파일 | 보통 참조 그림의 픽셀과 비율: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 권하는 크기 = 1024×1024, 1536×1024, 1024×1536 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 직접 정하기 = 가로세로 모두 16의 배수, 한 변 3,840픽셀까지, 모두 655,360–8,294,400픽셀(4K) |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 크기를 적지 않으면: auto로 잡혀 모델이 글을 보고 정합니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 만들 수 있는 해상도 | 움직이는 GIF로 받으면: 한 칸의 크기를 가로세로 16의 배수로 적거나 auto로 둡니다. 보통 그림의 최소 픽셀이 GIF에도 걸리는지는 적혀 있지 않습니다 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 만들 수 있는 해상도 | 크기를 적지 않으면: auto로 잡혀 모델이 글을 보고 정합니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 화면 비율 | 1:3–3:1 |  | 공식 문서 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 한 번에 만드는 개수 | 1–10장(기본 1장). SVG는 1장만 됩니다 | 글→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/generate) |
| 한 번에 만드는 개수 | 1–10장(기본 1장). SVG로 받거나 고치기 상태를 이으면 1장만 됩니다 | 참조→이미지 | 공식 문서 | [오픈AI](https://developers.openai.com/api/reference/resources/images/methods/edit.md) |
| 글에서 참조를 부르는 법 | 번호와 맡은 일(주인공, 화풍, 옷, 배경)을 함께 적으라고 권합니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 초안을 만들 때: 빠른 초안은 quality를 low로 만듭니다 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-generation.md) |
| 공식이 권하는 값 | 작은 글자나 빽빽한 정보가 있거나 여러 글꼴을 쓸 때: quality를 medium이나 high로 비교해 봅니다 |  | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 글 길이와 참조 장 수: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 이미 있는 그림에서 하나만 고칠 때: 작은 하나를 고칠 때는 complexity를 low부터 시작합니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |
| 공식이 권하는 값 | 여러 번 고칠 때: 바꿀 것 하나만 적고 그대로 둘 것을 함께 적습니다. 다음 고치기에는 앞 결과를 넣습니다 | 참조→이미지 | 권장 | [오픈AI](https://developers.openai.com/api/docs/guides/image-prompting.md) |

</details>

<details><summary>GPT Image 2.6 (ChatGPT Images 2.6), ChatGPT(영문 도움말) (값 18개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 생각하며 그리기(Images with thinking)를 쓰려면: Plus, Pro, Business 요금제에서 쓸 수 있다고 적혀 있습니다 |  | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 조건에 따라 달라지는 값 | 많이 만들면: 만들 수 있는 수는 요금제마다 다릅니다 | 글→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 조건에 따라 달라지는 값 | 만들 수 있는 수를 다 쓰면: 화면에 나온 때에 다시 해 보라고 합니다. 때가 안 나오면 나중에 다시 해 보라고 합니다 | 글→이미지 | 권장 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 조건에 따라 달라지는 값 | 파일을 많이 올리면: 3시간에 80개까지입니다. 무료는 하루 3개입니다. 붐비는 때에는 더 줄 수 있습니다. 그림만이 아니라 모든 파일에 걸립니다 | 참조→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) |
| 조건에 따라 달라지는 값 | 자리를 골라서 고치면: 고른 자리 밖까지 바뀔 수 있습니다 | 참조→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 글→이미지 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 올린 움직이는 GIF는 고칠 수 없습니다 | 참조→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 넣을 그림 파일 | PNG · JPEG · 움직이지 않는 GIF, 한 장 20MB까지 | 참조→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq) |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 저장해 둔 참조 사진은 @ 와 이름 앞 글자로 부릅니다 | 참조→이미지 | 공식 문서 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |
| 공식이 권하는 값 | 틀(템플릿)로 만들 때: 중요한 것을 또렷이 적으라고 권합니다. 포스터라면 무엇에 쓸지와 넣을 글자를 적습니다 |  | 권장 | [오픈AI 도움말](https://help.openai.com/en/articles/11084440-images-in-chatgpt) |

</details>

## 읽은 공식 문서

- [Image prompting (GPT-Image-2.6 prompting guide)](https://developers.openai.com/api/docs/guides/image-prompting.md)
- [Image generation](https://developers.openai.com/api/docs/guides/image-generation.md)
- [Create image (API reference)](https://developers.openai.com/api/reference/resources/images/methods/generate)
- [Create image edit (API reference)](https://developers.openai.com/api/reference/resources/images/methods/edit.md)
- [GPT-Image-2.6 Sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md)
- [GPT-Image-2.6 Flare](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md)
- [Images in ChatGPT](https://help.openai.com/en/articles/11084440-images-in-chatgpt)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
