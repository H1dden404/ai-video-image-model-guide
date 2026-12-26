# Seedream 5.5

각 회사와 관계없는 비공식 정리입니다.

바이트댄스의 가장 최신 이미지 모델로, 여러 번 이어 고쳐도 그림이 덜 흐트러지고 글만으로 투명 그림을 만들며 한 장을 레이어 99장까지 나눕니다.

바이트댄스, 이미지 모델, 2026년 10월 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 프롬프트로 쓸 수 있는 언어에 한국어가 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/seedream-5-5.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 글만 넣을 때와 같습니다. API는 중문 300자, 영문 600낱말 이하를 권하고, 막는 한도는 적혀 있지 않습니다. 웹 앱의 화면 설정값은 드리미나 5,000, 지몽 10,000이고 단위는 안 적혀 있습니다. | 그림을 「Image 1」(중문은 「图1」)처럼 번호로 부르고, 그림마다 맡은 일을 한 문장으로 먼저 적습니다. 이어서 고칠 때는 이번에 바꿀 것과 그대로 둘 것을 다시 적습니다. | 그림만 10장까지, 한 장에 30MB까지 넣습니다. 영상과 소리는 넣을 수 없습니다. 투명 배경으로 해도 10장이 그대로 되지만, 레이어 나누기를 켜면 1장으로 줄고 여러 장이면 오류가 납니다. | 꼭 필요한 참조만 넣으라고 합니다. 몇 장이 좋다는 수는 공식 글에 없습니다. 여러 번 이어서 고칠 때는 투명하지 않은 RGB 그림을 넣고 배경 항목을 opaque로 두라고 권합니다. |
| 글→이미지 | API는 중문 300자, 영문 600낱말 이하를 권합니다. 막는 한도는 적혀 있지 않고, 너무 길면 세부가 빠질 수 있다고 합니다. 웹 앱의 화면 설정값은 드리미나 5,000, 지몽 10,000이고 단위는 안 적혀 있습니다. | 만들 것을 먼저 적고 화풍은 뒤에 적습니다. 그림에 넣을 글자는 따옴표로 묶어 모두 적습니다. 지몽에서는 글에 「透明背景」 같은 말이 들어 있으면 투명 그림으로 만듭니다. | 글만 넣는 방식이라 참조는 없습니다. 한 번에 1장만 나오고 묶음 그림은 만들지 못합니다. 참조 없이도 투명 그림이 나오지만 PNG로 받아야 하고, JPEG를 고르면 오류가 납니다. | 크기는 1K, 1.5K, 2K(기본) 가운데 고르고 비율이나 모양이나 쓰임을 글로 적으라고 권합니다. 픽셀로 직접 정하면 모두 8,294,400픽셀까지, 16:9는 3840×2160까지 나옵니다. |

## 공식이 말하는 만드는 차례

1. 먼저 무엇을 만들지 또는 무엇으로 고칠지를 적고, 분위기와 재질과 화풍은 그다음에 적습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
2. 첫머리에서 어떤 그림이고 어떤 구도이며 화면을 어떻게 나누는지부터 정합니다. 처음부터 자세한 것을 쌓지 않습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
3. 꾸밈말보다 자리와 층위와 구도와 덩어리 사이의 관계를 또렷이 적습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
4. 눈에 보이는 것으로 적고 뜬구름 같은 낱말을 줄입니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
5. 화면에 넣을 글자는 한 글자도 빠짐없이 따옴표로 적고 글꼴, 굵기, 색, 맞춤, 줄 수를 덧붙입니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
6. 참조가 여러 장이면 그림마다 무엇을 맡는지 한 문장으로 먼저 말합니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
7. 이어서 고칠 때는 바로 앞 결과를 다음 입력으로 넣고, 바꿀 것과 지킬 것을 또렷이 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)

## 프롬프트의 뼈대

```text
图片类别（影视/写真等） + 整体调性 + 谁在什么场景做什么 + 镜头手法及质感
```

그림의 종류(영화 장면, 인물 사진 등) + 전체 분위기 + 누가 어떤 곳에서 무엇을 하는지 + 찍는 방법과 질감 차례로 적습니다. (지몽(중문) 공식 틀을 줄여 옮김) [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)

## 영문으로 쓸 때

- 영문은 600낱말을 넘기지 않습니다. 길면 정보가 흩어져 세부를 놓칠 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-tutorial.md)

## 중문으로 쓸 때

- 중문은 300자를 넘기지 않습니다. 길면 세부를 놓치고 일부 요소가 빠질 수 있습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-tutorial.md)
- 넣을 글자는 중문 따옴표 “” 로 묶고, 글자끼리의 층위(제목, 작은 제목)를 덧붙입니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
- 투명 그림을 바라면 「透明背景」「PNG 透明底」「无背景」「alpha 通道」 가운데 한 말을 넣습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
- 고칠 때는 「将参考图 X……」로 시작하고 바꿀 것, 남길 것, 더할 것을 이어 적습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)

## 참조를 넣고 부르는 법

- 화면에 보이는 차례로 image 1, image 2라고 부르고, 화풍을 말하기 전에 맡은 일을 한 문장으로 적습니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- 주인공, 장소, 색, 자리, 화풍으로 맡은 일을 나눕니다. 색만 빌릴 그림이라면 색만 빌린다고 적습니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- 꼭 필요한 물음에 답하는 그림만 넣습니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- 참조끼리 빛이 다르면 어느 쪽 빛을 따를지 적습니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- 자리를 정확히 집으려면 점이나 상자 좌표(0–999)를 글에 넣습니다. 5.5도 5.0과 부르는 방법이 같습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md)

## 하지 말라는 것

- 이어서 고칠 때 「앞에서 말한 그것」이라고 쓰지 않습니다. 이번에 바꿀 것과 그대로 둘 것을 다시 적습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
- 「고급스러운 느낌」 「분위기 있는 느낌」 같은 말만 적지 않습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
- 서로 상관없는 완성 디자인을 여러 장 넣지 않습니다. 바라는 구도를 말하기 더 어려워집니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- 참조 어디에도 또렷이 안 보이는 면을 정확히 그려 달라고 하지 않습니다. [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)

## 가장 좋은 조건

- 여러 번 이어 고칠 때는 투명하지 않은 RGB 그림을 넣고 background를 opaque로 둡니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- 크기는 1K, 1.5K, 2K 가운데 고르고, 비율이나 모양이나 쓰임을 글로 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)
- 사람이 많고 움직임이 복잡하면 조건을 좁히고 여러 번에 나눠 고칩니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5)
- 레이어를 곱게 나누려면 최대 장 수를 크게 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- 중문과 영문 말고 한국어를 비롯한 14개 언어로도 쓸 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)

## 다른 모델과 다른 점

- 글만 넣어도 투명 그림이 나옵니다. 5.0 Pro와 5.0 Flash는 투명 정보(알파 채널)가 있는 PNG 한 장을 넣어야만 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- 레이어를 99장까지 나누고, 반듯한 글자는 내용, 자리, 비슷한 글꼴까지 돌려줍니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- 비율을 설정이 아니라 글로 적게 합니다. 나노바나나와 FLUX는 비율 항목이, GPT Image는 크기 항목이 따로 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- 묶음 그림은 만들지 못합니다. 묶음 그림은 5.0 Lite, 4.5, 4.0이 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-tutorial.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

그림의 종류와 쓰임 → 화면을 나누는 방법 → 누가 어디서 무엇을 하는지 → 화풍, 색, 빛, 찍는 방법, 질감 → 넣을 글자(따옴표로) → 비율 차례로 채웁니다. 비율은 설정이 아니라 글로 적습니다.

영문

```text
[Image type and what it is for], [overall layout or composition]. [Subject] [doing what] in [place]. [Style], [color], [lighting], [camera or framing], [texture]. The text "[exact words]" appears [where], in [font, weight, color, alignment]. Aspect ratio [16:9].
```

중문

```text
[图片类别和用途]，[整体构图/版面]，[整体调性]。[谁]在[什么场景][做什么]。[镜头手法及质感]。画面文字“[文字内容]”，位于[位置]，[字体、字重、颜色、对齐方式、行数]。宽高比[16:9]。
```

### 참조→이미지

그림마다 맡은 일을 먼저 한 문장씩 적고, 바꿀 것을 「지금 모습 → 바랄 모습」으로 적은 다음, 그대로 둘 것을 적습니다. 자리가 헷갈리면 \<bbox\>x1 y1 x2 y2\</bbox\> 를 붙입니다.

영문

```text
Use Image 1 for [the subject's appearance]. Use Image 2 for [the scene and viewpoint]. Use Image 3 only for [palette / style]. [Change / place / replace] [what] [where]: from [current state] to [new state]. Keep [identity, composition, lighting, all other objects] unchanged.
```

중문

```text
参考图1提供[主体形象]，参考图2提供[场景/版式]，参考图3只提供[配色/风格]。将参考图1中的[什么]从[现状]改为[新状态]，新增[什么]，删除[什么]。[构图、光影、其他部分]保持不变。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 프롬프트 가이드가 다루는 버전이 다릅니다. 중문 가이드는 5.0 Pro, 5.0 Flash, 4.0을, 영문 가이드는 4.5와 4.0만 다룹니다. 5.5 만을 위한 글은 두 문서 모두 API 문서에 없고, 지몽의 중문 사용 설명서와 드리미나의 영문 안내 글(2026-12-19)에 있습니다. | 중문판이 최신입니다. 나중에 나온 5.0 Pro(2026-06)와 5.0 Flash(2026-09)를 다루기 때문입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-4-0-5-0-prompt-guide.md) |
| 영문 문서는 5.5와 5.0이 웹 검색을 못 쓴다고 적었고, 중문 문서는 묶음 그림과 흘려 받기만 못 쓴다고 적었습니다. | 어느 쪽이 최신인지 날짜로 가를 수 없습니다. 못 쓴다고 적힌 쪽을 따르는 편이 안전합니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 영문 문서에는 5.0 Lite와 4.5가 남아 있고 중문 문서에는 4.0만 남아 있습니다. 묶음 그림을 만들 수 있는 모델도 그래서 다르게 적혀 있습니다. | 서비스마다 파는 버전이 다릅니다. 볼케이노 엔진에서는 4.5와 5.0 Lite가 2026-11-24에 끝났습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-tutorial.md) |
| 레이어 나누기에서 프롬프트를 비울 수 있는지가 다르게 적혀 있습니다. 영문 문서는 파이썬 SDK와 OpenAI SDK 라면 프롬프트를 꼭 적어야 한다고 덧붙였습니다. | 영문판이 더 자세합니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 같은 결과 그림에 붙은 고치기 예시의 방향이 서로 반대입니다. 중문은 「그림 1의 주인공을 그림 2 자리에 놓아라」, 영문은 「그림 2의 주인공으로 그림 1의 주인공을 바꿔라」라고 적었습니다. | 날짜로 가를 수 없습니다. 영문 문서의 다른 자리에는 중문과 같은 방향의 예시가 있습니다. 예시를 베끼지 말고 어느 그림이 바탕인지 직접 적어야 합니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro-editing-guide.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) |
| 중문 글자 수 권장이 영문 그림 교재에는 빠져 있습니다. 중문 교재는 중문 300자와 영문 600낱말을 함께 적었고, 영문 교재는 영문 600낱말만 적었습니다(영문 API 문서에는 둘 다 있습니다). | 값은 같습니다. 중문 문서와 영문 API 문서가 더 온전합니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-tutorial.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-tutorial.md) |
| 모델 ID의 앞머리가 다릅니다. 중국판 서비스는 doubao-, 국제판 서비스는 dola- 로 시작합니다. 서비스를 옮기면 ID도 바꿔야 합니다. | 같은 날짜(260628)가 붙은 같은 버전입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 저절로 들어가는 표시의 글자가 다릅니다. 중국판 서비스는 「AI 生成」, 국제판 서비스는 「AI-generated」이고 두 문서 모두 기본값이 켜짐입니다. | 서비스마다 다른 값입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 앱의 글 입력란 한도가 다릅니다. 화면 설정값이 지몽(중문 앱)은 10,000, 드리미나(영문 앱)는 5,000이고 단위는 적혀 있지 않습니다. | 같은 날(2026-12-26) 받은 값이라 새 문서와 옛 문서가 아니라 앱마다 다른 값입니다. | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 영문 문서끼리도 다릅니다. 5.5 교재는 한 장이 2880×2880 넓이까지, 묶음 요금제(Agent Plan) 문서는 2048×2048×1.1025 까지라고 적었습니다. | 일반 API는 2026-11 제품 갱신 글에서 8.2944M 픽셀로 올렸다고 적었습니다. 묶음 요금제의 값도 함께 올랐는지는 적혀 있지 않습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/agent-plan-personal-visual-models.md) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BytePlus ModelArk API(영문 문서) (값 51개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문으로 쓸 때: 영문 600낱말 이하 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 프롬프트 길이 한도 | 중문으로 쓸 때: 중문 300자 이하 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 프롬프트 길이 한도 | 강제 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류나 잘림이라는 말은 없습니다. 글이 너무 길면 세부를 놓치고 큰 것만 그려 일부가 빠질 수 있다고 적혀 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 레이어 나누기를 켜지 않으면: 1–10장 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 참조를 모두 합친 수 | 참조는 그림만 받으므로 10장이 전부입니다. 「넣은 그림 + 나온 그림 ≤ 15장」 규칙은 묶음 그림을 만드는 이전 버전(5.0 Lite · 4.5 · 4.0)에만 걸립니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 픽셀로 정하면서 비율을 16:9로 하면: 3840×2160 픽셀까지 나옵니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 한 계정에서 이어서 부르면: 2026-11-30 21:00(UTC+8)부터 이 모델을 연 계정은 1분에 50장이 기본입니다. 그 앞에 연 계정은 2026-12-05부터 1분에 50장으로 바뀝니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 워터마크 항목을 적지 않으면: 오른쪽 아래에 「AI-generated」 표시가 저절로 들어갑니다. 빼려면 watermark를 false로 적습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조 그림 없이도 투명 그림이 나옵니다. 형식은 PNG여야 합니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 배경 항목(background)을 적지 않으면: 모델이 글과 나오는 형식을 보고 투명인지 아닌지를 정합니다. JPEG로 받으면 투명 정보가 없습니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: PNG로 나옵니다. 투명 배경이 아니면 JPEG도 고를 수 있습니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 넣는 그림이 10장에서 1장으로 줄어듭니다. 여러 장을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 크기를 픽셀로 정할 수 없습니다. 1K · 1.5K · 2K · auto(기본)만 됩니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 크기를 auto로 두면: 바탕과 레이어마다 따로 따집니다. 각각 원래 크기가 1K보다 작으면 1K로, 2K보다 크면 2K로 나오고, 그 사이(921,600–4,624,220픽셀)면 원래 크기로 나옵니다. 비율은 원래대로 지킵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 고른 형식은 바탕 그림에만 걸리고 레이어는 늘 PNG로 나옵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 글을 적지 않으면: 모델이 그림의 주요 요소를 모두 알아보고 각각 레이어로 나눕니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 하나라도 실패하면: 요청 전체가 실패합니다. 일부만 받을 수 없습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어를 한도보다 많이 나눠 달라고 적으면: 일부 레이어의 정보가 빠질 수 있다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 바탕 1장과 레이어 99장을 합쳐 많아야 100장이 나옵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 최대 장 수를 적지 않으면: 최대 장 수(max\_images)는 2–100이고, 적지 않으면 30장(바탕 1 + 레이어 29)에서 멈춥니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 적은 최대 장 수만큼 1분 한도를 먼저 빼고, 덜 나오면 돌려줍니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 글자 읽기(text\_recognition)를 켜면: 레이어 나누기를 켰을 때만 됩니다. 모양이 반듯한 글자의 레이어만 읽고, 바탕 그림, 글자가 아닌 레이어, 멋글씨, 손글씨는 읽어 주지 않습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조 10장을 그대로 넣을 수 있고 넣는 그림이 투명하지 않아도 됩니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 어떻게 나눌지 적지 않거나 흐리게 적으면: 최대 장 수(max\_images)와 그림이 얼마나 복잡한지를 함께 보고 나눕니다. 최대 장 수를 크게 잡을수록 대체로 더 잘게 나눕니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않고 배경 항목(background)을 적지 않으면: 모델이 글과 나오는 형식을 보고 투명인지 아닌지를 정합니다. JPEG로 받으면 투명 정보가 없습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: PNG로 나옵니다. 투명 배경이 아니면 JPEG도 고를 수 있습니다. 레이어 나누기에서는 바탕 그림의 형식만 고르고 레이어는 늘 PNG입니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않으면: 참조 그림을 넣어도 프롬프트를 꼭 적어야 합니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 나누는 차례와 글 쓰는 법이 5.0 Pro, Flash와 같다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 묶음 그림 · 웹 검색 · 흘려 받기(스트리밍)를 쓸 수 없습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 크기를 단계(1K · 1.5K · 2K)와 픽셀로 함께 정할 수 없습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 투명 배경과 JPEG 형식을 함께 고르면 오류가 납니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 빠른 방식(fast)은 고를 수 없습니다. standard만 됩니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 레이어 나누기와 배경 항목(background)을 함께 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜지 않으면: jpeg · png · webp · bmp · tiff · gif · heic · heif, 한 장 30MB까지, 가로와 세로가 각각 14픽셀 초과, 비율 1/16–16, 한 장의 가로×세로가 196–36,000,000픽셀 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜면: png, jpeg만. 한 장 30MB까지, 가로÷세로 1/16–16, 한 장의 가로×세로가 262,144(512×512)\~36,000,000픽셀 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 주소(URL)나 base64 글로 넣습니다. base64는 data:image/\<그림 형식\>;base64, 로 시작하고 그림 형식 이름을 소문자로 적습니다(예 data:image/png;base64,) | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 만들 수 있는 해상도 | 단계로 고르기 = 1K · 1.5K · 2K (기본 2K) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 만들 수 있는 해상도 | 픽셀로 정하기 = 모두 921,600–8,294,400픽셀 (1280×720–2880×2880) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 만들 수 있는 해상도 | 묶음 요금제(Agent Plan) 문서의 말로는: 1280×720–2048×2048×1.1025. 일반 API의 2880×2880과 다른 값입니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/agent-plan-personal-visual-models.md) |
| 화면 비율 | 픽셀로 정할 때: 가로÷세로 1/16–16. 모두 합친 픽셀 한도도 함께 맞아야 합니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 화면 비율 | 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 글→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 화면 비율 | 레이어 나누기를 켜지 않고 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 화면 비율 | 레이어 나누기에서 크기를 단계로 고르면: 바탕은 고른 단계의 크기와 원래 그림의 가로세로 비율로 나옵니다. 레이어는 고른 단계에 가까운 크기로 나오고, 그 부분이 원래 그림에서 지닌 가로세로 비율을 지킵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 한 번에 만드는 개수 | 1장 (묶음 그림을 만들지 못합니다) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 글에서 참조를 부르는 법 | 공식 예시는 글에서 「Image 1」「Image 2」처럼 번호로 부릅니다. 꼭 이렇게 불러야 한다는 말은 없습니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 글에서 참조를 부르는 법 | 골라 고치기를 부르는 차례가 5.0 Pro, Flash와 같다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 공식이 권하는 값 | 크기는 1K, 1.5K, 2K 가운데 고르고, 비율이나 모양이나 쓰임을 글로 적는 쪽을 권합니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 공식이 권하는 값 | 여러 번 이어서 고칠 때: 여러 번 이어서 고칠 때는 투명하지 않은 RGB 그림을 넣고 background를 opaque로 둡니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 공식이 권하는 값 | 여러 번 이어서 고칠 때: 바로 앞에서 나온 그림을 다음에 넣고, 이번에 바꿀 것과 그대로 둘 것을 또렷이 적습니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |

</details>

<details><summary>볼케이노 엔진 API(중문 문서) (값 49개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문으로 쓸 때: 영문 600낱말 이하 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 프롬프트 길이 한도 | 중문으로 쓸 때: 중문 300자 이하 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 프롬프트 길이 한도 | 강제 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류나 잘림이라는 말은 없습니다. 글이 너무 길면 세부를 놓치고 큰 것만 그려 일부가 빠질 수 있다고 적혀 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 레이어 나누기를 켜지 않으면: 1–10장 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 참조를 모두 합친 수 | 참조는 그림만 받으므로 10장이 전부입니다. 「넣은 그림 + 나온 그림 ≤ 15장」 규칙은 묶음 그림을 만드는 이전 버전(4.0)에만 걸립니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 픽셀로 정하면서 비율을 16:9로 하면: 3840×2160 픽셀까지 나옵니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 한 계정에서 이어서 부르면: 2026-11-30 21:00(UTC+8)부터 이 모델을 연 계정은 1분에 50장이 기본입니다. 그 앞에 연 계정은 2026-12-05부터 1분에 50장으로 바뀝니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 워터마크 항목을 적지 않으면: 오른쪽 아래에 「AI 生成」 표시가 저절로 들어갑니다. 빼려면 watermark를 false로 적습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조 그림 없이도 투명 그림이 나옵니다. 형식은 PNG여야 합니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 배경 항목(background)을 적지 않으면: 모델이 글과 나오는 형식을 보고 투명인지 아닌지를 정합니다. JPEG로 받으면 투명 정보가 없습니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: PNG로 나옵니다. 투명 배경이 아니면 JPEG도 고를 수 있습니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 넣는 그림이 10장에서 1장으로 줄어듭니다. 여러 장을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 크기를 픽셀로 정할 수 없습니다. 1K · 1.5K · 2K · auto(기본)만 됩니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 크기를 auto로 두면: 바탕과 레이어마다 따로 따집니다. 각각 원래 크기가 1K보다 작으면 1K로, 2K보다 크면 2K로 나오고, 그 사이(921,600–4,624,220픽셀)면 원래 크기로 나옵니다. 비율은 원래대로 지킵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 고른 형식은 바탕 그림에만 걸리고 레이어는 늘 PNG로 나옵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 글을 적지 않으면: 모델이 그림의 주요 요소를 모두 알아보고 각각 레이어로 나눕니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 하나라도 실패하면: 요청 전체가 실패합니다. 일부만 받을 수 없습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어를 한도보다 많이 나눠 달라고 적으면: 일부 레이어의 정보가 빠질 수 있다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 바탕 1장과 레이어 99장을 합쳐 많아야 100장이 나옵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 최대 장 수를 적지 않으면: 최대 장 수(max\_images)는 2–100이고, 적지 않으면 30장(바탕 1 + 레이어 29)에서 멈춥니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 적은 최대 장 수만큼 1분 한도를 먼저 빼고, 덜 나오면 돌려줍니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 글자 읽기(text\_recognition)를 켜면: 레이어 나누기를 켰을 때만 됩니다. 모양이 반듯한 글자의 레이어만 읽고, 바탕 그림, 글자가 아닌 레이어, 멋글씨, 손글씨는 읽어 주지 않습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조 10장을 그대로 넣을 수 있고 넣는 그림이 투명하지 않아도 됩니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 어떻게 나눌지 적지 않거나 흐리게 적으면: 최대 장 수(max\_images)와 그림이 얼마나 복잡한지를 함께 보고 나눕니다. 최대 장 수를 크게 잡을수록 대체로 더 잘게 나눕니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않고 배경 항목(background)을 적지 않으면: 모델이 글과 나오는 형식을 보고 투명인지 아닌지를 정합니다. JPEG로 받으면 투명 정보가 없습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: PNG로 나옵니다. 투명 배경이 아니면 JPEG도 고를 수 있습니다. 레이어 나누기에서는 바탕 그림의 형식만 고르고 레이어는 늘 PNG입니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않으면: 참조 그림을 넣어도 프롬프트를 꼭 적어야 합니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 묶음 그림 · 흘려 받기(스트리밍)를 쓸 수 없습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 크기를 단계(1K · 1.5K · 2K)와 픽셀로 함께 정할 수 없습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 투명 배경과 JPEG 형식을 함께 고르면 오류가 납니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 빠른 방식(fast)은 고를 수 없습니다. standard만 됩니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 레이어 나누기와 배경 항목(background)을 함께 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜지 않으면: jpeg · png · webp · bmp · tiff · gif · heic · heif, 한 장 30MB까지, 가로와 세로가 각각 14픽셀 초과, 비율 1/16–16, 한 장의 가로×세로가 196–36,000,000픽셀 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜면: png, jpeg만. 한 장 30MB까지, 가로÷세로 1/16–16, 한 장의 가로×세로가 262,144(512×512)\~36,000,000픽셀 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 주소(URL)나 base64 글로 넣습니다. base64는 data:image/\<그림 형식\>;base64, 로 시작하고 그림 형식 이름을 소문자로 적습니다(예 data:image/png;base64,) | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 만들 수 있는 해상도 | 단계로 고르기 = 1K · 1.5K · 2K (기본 2K) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 만들 수 있는 해상도 | 픽셀로 정하기 = 모두 921,600–8,294,400픽셀 (1280×720–2880×2880) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 화면 비율 | 픽셀로 정할 때: 가로÷세로 1/16–16. 모두 합친 픽셀 한도도 함께 맞아야 합니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 글→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 레이어 나누기를 켜지 않고 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 레이어 나누기에서 크기를 단계로 고르면: 바탕은 고른 단계의 크기와 원래 그림의 가로세로 비율로 나옵니다. 레이어는 고른 단계에 가까운 크기로 나오고, 그 부분이 원래 그림에서 지닌 가로세로 비율을 지킵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 한 번에 만드는 개수 | 1장 (묶음 그림을 만들지 못합니다) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 글에서 참조를 부르는 법 | 공식 예시는 글에서 「图1」「图2」처럼 번호로 부릅니다. 꼭 이렇게 불러야 한다는 말은 없습니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 글에서 참조를 부르는 법 | 골라 고치기를 부르는 차례가 5.0 Pro, Flash와 같다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 공식이 권하는 값 | 크기는 1K, 1.5K, 2K 가운데 고르고, 비율이나 모양이나 쓰임을 글로 적는 쪽을 권합니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 공식이 권하는 값 | 여러 번 이어서 고칠 때: 여러 번 이어서 고칠 때는 투명하지 않은 RGB 그림을 넣고 background를 opaque로 둡니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 공식이 권하는 값 | 여러 번 이어서 고칠 때: 바로 앞에서 나온 그림을 다음에 넣고, 이번에 바꿀 것과 그대로 둘 것을 또렷이 적습니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |

</details>

<details><summary>드리미나 웹 앱(영문판) (값 18개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 화면 설정값 5,000(단위는 안 적힘) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 배경 항목을 쓰면: 배경을 자동 · 배경 있습니다 · 투명 가운데 고를 수 있습니다(처음 값은 자동) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 조건에 따라 달라지는 값 | 투명 배경으로 만들면: 투명해지기만 하고 글자와 물건이 따로 나뉜 레이어가 되지는 않습니다 |  | 공식 문서 | [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-capabilities) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 글→이미지 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 참조로 고치기는 얼굴 바꾸기 · 화풍 참조 · 윤곽 · 깊이 · 자세 · 배경 칠하기 같은 다른 참조 방식과 함께 쓸 수 없습니다 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 넣을 그림 파일 | 36,000,000픽셀까지(설정값 max\_total\_pixels). 한 장의 넓이인지 모두 합친 것인지는 적혀 있지 않고, 파일 형식과 크기도 적혀 있지 않습니다 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 만들 수 있는 해상도 | 1.5K(처음 값) · 2K · 3K |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 화면 비율 | 1:1 · 3:4 · 16:9 · 4:3 · 9:16 · 2:3 · 3:2 · 21:9 (설정값에 실린 가로세로에서 읽은 비율) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 화면 비율 | 가로세로를 직접 정할 수도 있습니다 |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 한 번에 만드는 개수 | 1–8장 (처음 값 4장) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 글에서 참조를 부르는 법 | 화면에 보이는 차례를 그대로 지켜 부르라고 권합니다. 공식 예시는 image 1, image 2라고 부릅니다 | 참조→이미지 | 권장 | [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images) |
| 공식이 권하는 값 | 인물 사진을 만들 때: 주인공 · 장소 · 찍는 크기 · 결을 적습니다 | 글→이미지 | 권장 | [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-capabilities) |
| 공식이 권하는 값 | 이미 있는 그림의 일부를 골라 고칠 때: 바꿀 것과 그대로 둘 것을 함께 적습니다 | 참조→이미지 | 권장 | [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-capabilities) |
| 공식이 권하는 값 | 참조를 여러 장 넣을 때: 참조마다 맡은 일을 한 문장으로 먼저 적고, 꼭 필요한 그림만 넣습니다 | 참조→이미지 | 권장 | [드리미나](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images) |

</details>

<details><summary>지몽 웹 앱(중문판) (값 17개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 화면 설정값 10,000(단위는 안 적힘) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→이미지 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 배경 항목을 쓰면: 배경을 자동 · 배경 있습니다 · 투명 가운데 고를 수 있습니다(처음 값은 자동) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 조건에 따라 달라지는 값 | 투명 배경을 바라면: 글에 「透明背景」「PNG 透明底」「无背景」「alpha 通道」 가운데 하나가 들어 있으면 투명 그림으로 만듭니다 |  | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 36,000,000픽셀까지(설정값 max\_total\_pixels). 한 장의 넓이인지 모두 합친 것인지는 적혀 있지 않고, 파일 형식과 크기도 적혀 있지 않습니다 | 참조→이미지 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 만들 수 있는 해상도 | 1.5K(처음 값) · 2K · 3K |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 화면 비율 | 1:1 · 3:4 · 16:9 · 4:3 · 9:16 · 2:3 · 3:2 · 21:9 (설정값에 실린 가로세로에서 읽은 비율) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 화면 비율 | 가로세로를 직접 정할 수도 있습니다 |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 한 번에 만드는 개수 | 1–8장 (처음 값 4장) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 글에서 참조를 부르는 법 | 참조를 여러 장 넣고 고칠 때: 「将参考图 X……」로 문장을 시작하고, 무엇을 바꾸고 남기고 더할지 이어 적으라고 권합니다 | 참조→이미지 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5) |
| 공식이 권하는 값 | 먼저 할 일을 적고 화풍은 그다음에 적습니다 |  | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5) |
| 공식이 권하는 값 | 이어서 고칠 때: 「앞에서 말한 그것」이라고 쓰지 말고, 이번에 바꿀 것과 그대로 둘 것을 다시 적습니다 | 참조→이미지 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5) |
| 공식이 권하는 값 | 참조를 여러 장 넣을 때: 참조마다 무엇을 맡는지 한 문장으로 먼저 적습니다(주인공 · 색과 화풍 · 자리 뼈대) | 참조→이미지 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-5) |

</details>

## 읽은 공식 문서

- [Dola-Seedream-5.5 tutorial](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md)
- [Doubao-Seedream-5.5 教程](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md)
- [即梦 Seedream 5.5 用户手册](https://jimeng.jianying.com/tutorials/seedream-5-5)
- [Image generation (API)](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)
- [图片生成 API](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md)
- [Image generation tutorial](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-tutorial.md)
- [图片生成教程](https://docs.volcengine.com/docs/zh/ark/image-generation-tutorial.md)
- [Give Every Reference a Job in Seedream 5.5](https://dreamina.capcut.com/ai-image/seedream-5-5-prompts-reference-images)
- [Meet Seedream 5.5](https://dreamina.capcut.com/ai-image/seedream-5-5-capabilities)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
