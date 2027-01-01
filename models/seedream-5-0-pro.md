# Seedream 5.0 Pro

각 회사와 관계없는 비공식 정리입니다.

좌표와 상자와 손그림으로 고칠 자리를 콕 집을 수 있고 14개 언어의 글자를 그림에 넣는, 품질을 먼저 보는 시드림입니다.

바이트댄스, 이미지 모델, 2026년 6월 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 프롬프트로 쓸 수 있는 언어에 한국어가 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/seedream-5-0-pro.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 공식 문서에서 달라진 점

- 시드림 5.0 Pro와 Flash로 그림의 한 지점을 고칠 때는 좌표를 반올림한 뒤 x와 y가 각각 999를 넘지 않게 하세요. 오른쪽이나 아래쪽 가장자리에서 반올림한 값이 1,000이 될 수 있습니다. [공식 문서](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) (2027-01-01)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 글만 넣을 때와 같습니다. API는 중문 300자, 영문 600낱말 이하를 권하고, 막는 한도는 적혀 있지 않습니다. 웹 앱의 화면 설정값은 드리미나 5,000, 지몽 10,000이고 단위는 안 적혀 있습니다. | 그림을 번호로 부르고, 고칠 자리는 \<bbox\> 좌표(0–999)로 적거나 그림 위에 상자나 화살표로 표시합니다. 한 상자에 여럿이 있으면 어느 것을 고칠지 글로 덧붙입니다. | 그림만 10장까지, 한 장에 30MB까지 넣습니다. 투명 배경으로 하면 투명 정보가 있는 PNG 1장으로 줄고, 레이어 나누기를 켜도 1장으로 줄어 여러 장이면 오류가 납니다. 영상과 소리는 넣을 수 없습니다. | 바꿀 것과 그대로 둘 것을 함께 적습니다. 지몽의 5.0 Pro 설명서는 여러 요소를 합칠 때 여러 번에 나눠 고치라고 권합니다. 참조가 몇 장이면 좋다는 수는 공식 글에 없습니다. |
| 글→이미지 | API는 중문 300자, 영문 600낱말 이하를 권합니다. 막는 한도는 적혀 있지 않고, 너무 길면 세부가 빠질 수 있다고 합니다. 웹 앱의 화면 설정값은 드리미나 5,000, 지몽 10,000이고 단위는 안 적혀 있습니다. | 누가 무엇을 하고 어디인지를 짧고 이어지는 문장으로 적습니다. 중문 가이드는 낱말만 쉼표로 늘어놓지 말고, 그림에 넣을 글자는 겹따옴표로 묶으라고 합니다. | 글만 넣는 방식이라 참조는 없습니다. 한 번에 1장만 나오고, 글만 넣어서는 투명 그림을 만들 수 없습니다. 투명 그림을 바라면 5.5를 쓰거나, 투명 정보가 있는 PNG 한 장을 참조로 넣어 만듭니다. | 크기는 1K, 1.5K, 2K(기본) 가운데 고르고 비율이나 모양이나 쓰임을 글로 적으라고 권합니다. 픽셀로 직접 정하면 모두 4,624,220픽셀까지입니다. 5.0 Pro의 빠른 방식(fast)은 품질이 조금 낮습니다. |

## 공식이 말하는 만드는 차례

1. 짧고 이어지는 문장으로 누가, 무엇을 하고, 어디인지 적고, 화풍, 색, 빛, 구도를 덧붙입니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
2. 어디에 쓸 어떤 그림인지 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
3. 바라는 화풍이 있으면 정확한 화풍 낱말을 쓰거나 참조 그림을 넣습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
4. 넣을 글자는 겹따옴표로 묶습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
5. 고칠 것과 그대로 둘 것을 짧고 또렷하게 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
6. 말로 집기 어려운 자리는 화살표, 상자, 낙서로 표시하거나 좌표로 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)

## 프롬프트의 뼈대

```text
**主体 + 行为 + 环境**，若对画面美学有要求，可用自然语言或短语补充 **风格**、**色彩**、**光影**、**构图** 等美学元素
```

누가(무엇이) + 무엇을 하는지 + 어디인지를 먼저 적고, 바라는 멋이 있으면 화풍, 색, 빛, 구도를 덧붙입니다. (볼케이노(중문) 공식 틀을 줄여 옮김) [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)

## 영문으로 쓸 때

- 영문은 600낱말을 넘기지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)
- 영문 가이드는 4.5와 4.0을 놓고 쓴 글입니다. 화려한 꾸밈말을 쌓기보다 짧고 정확한 말이 낫다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-4-0-5-0-prompt-guide.md)

## 중문으로 쓸 때

- 중문은 300자를 넘기지 않습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md)
- 「它」처럼 무엇을 가리키는지 흐린 말을 쓰지 않습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- 낱말만 쉼표로 늘어놓지 말고 문장으로 씁니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)

## 참조를 넣고 부르는 법

- 빌려 올 것과 새로 그릴 장면을 나눠 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- 여러 장이면 몇 번째 그림의 무엇을 어떻게 할지 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- 상자 안에 여럿이 들어 있으면 어느 것인지 말로 더 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md)
- 그대로 둘 것도 상자로 묶고 「그대로 두라」고 적을 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md)

## 하지 말라는 것

- 투명 배경으로 고칠 때 JPEG를 넣지 않습니다. 투명 정보(알파 채널)가 있는 PNG 한 장만 넣습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)
- 무엇에 쓸지 없이 막연하게 적지 않습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- 픽셀 하나까지 맞춰야 하는 화면 설계나 아주 복잡한 글자 배치는 맡기지 않습니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-0-pro)

## 가장 좋은 조건

- 프롬프트를 중문과 영문 말고 한국어를 비롯한 14개 언어로도 쓸 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md)
- 크기는 단계로 고르고, 비율이나 모양이나 쓰임을 글로 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)
- 평면도나 손그림에서 만들 때는 또렷한 원본을 넣고, 원본과 똑같아야 할 것을 짚어 적습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- 한국어를 비롯한 14개 언어의 글자를 그림에 넣을 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)
- 여러 요소를 합치거나 곱게 고칠 때는 여러 번에 나눠 합니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-0-pro)
- 빨리 받아야 하면 fast 방식이나 5.0 Flash를 씁니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)

## 다른 모델과 다른 점

- 투명 배경은 투명 정보(알파 채널)가 있는 PNG 한 장을 넣을 때만 됩니다. 5.5는 글만으로도 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)
- 레이어는 16장까지만 나눕니다. 5.5는 99장까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

쓰임과 종류 → 누가 무엇을 하고 어디인지 → 화풍, 색, 빛, 구도 → 넣을 글자(겹따옴표) → 비율 차례로 채웁니다. (볼케이노(중문) 공식 틀을 줄여 옮김)

영문

```text
[Image purpose and type]. [Subject] [action] in [environment]. [Style], [color], [lighting], [composition]. The text "[exact words]" [where and how it looks]. Aspect ratio [3:2].
```

중문

```text
[图像用途和类型]，[主体][行为]，[环境]。[风格]，[色彩]，[光影]，[构图]。文字“[文字内容]”，[位置和样式]。宽高比[3:2]。
```

### 참조→이미지

몇 번째 그림의 어디를(상자 좌표 0–999), 무엇으로 바꾸는지 적고, 그대로 둘 것과 그 자리도 적습니다. 좌표가 없으면 그림 위에 상자나 화살표를 그려 넣고 말로 가리킵니다.

영문

```text
Replace [the target in words] in Image 1 <bbox>[x1 y1 x2 y2]</bbox> with [the subject] from Image 2, in the style of Image 3. Keep [pose, composition, area Image 1 <bbox>[x1 y1 x2 y2]</bbox>] unchanged.
```

중문

```text
把图1 <bbox>[x1 y1 x2 y2]</bbox> 区域内的[目标对象]换成图2的[主体]，参考图3的风格。[动作、构图]保持不变，图1 <bbox>[x1 y1 x2 y2]</bbox> 区域保持不变。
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

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BytePlus ModelArk API(영문 문서) (값 49개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문으로 쓸 때: 영문 600낱말 이하 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 프롬프트 길이 한도 | 중문으로 쓸 때: 중문 300자 이하 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 프롬프트 길이 한도 | 강제 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류나 잘림이라는 말은 없습니다. 글이 너무 길면 세부를 놓치고 큰 것만 그려 일부가 빠질 수 있다고 적혀 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 레이어 나누기와 투명 배경을 쓰지 않으면: 1–10장 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 참조를 모두 합친 수 | 참조는 그림만 받으므로 10장이 전부입니다. 「넣은 그림 + 나온 그림 ≤ 15장」 규칙은 묶음 그림을 만드는 이전 버전(5.0 Lite · 4.5 · 4.0)에만 걸립니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 한 계정에서 같은 모델을 이어서 부르면: 1분에 500장까지. 넘으면 오류가 납니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 워터마크 항목을 적지 않으면: 오른쪽 아래에 「AI-generated」 표시가 저절로 들어갑니다. 빼려면 watermark를 false로 적습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 프롬프트 다듬기를 빠른 방식(fast)으로 고르면: 더 빨리 나오지만 품질이 조금 낮습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 배경 항목(background)을 적지 않으면: 불투명한 배경으로 나옵니다. 모델이 알아서 고르는 auto는 없습니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: JPEG로 나옵니다. PNG도 고를 수 있습니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 넣는 그림이 10장에서 1장으로 줄어듭니다. 여러 장을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 크기를 픽셀로 정할 수 없습니다. 1K · 1.5K · 2K · auto(기본)만 됩니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 크기를 auto로 두면: 바탕과 레이어마다 따로 따집니다. 각각 원래 크기가 1K보다 작으면 1K로, 2K보다 크면 2K로 나오고, 그 사이(921,600–4,624,220픽셀)면 원래 크기로 나옵니다. 비율은 원래대로 지킵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 고른 형식은 바탕 그림에만 걸리고 레이어는 늘 PNG로 나옵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 글을 적지 않으면: cURL, Java, Go에서는 프롬프트를 빼면 모델이 알아서 나눕니다. 파이썬 SDK와 OpenAI SDK는 프롬프트 항목이 꼭 있어야 해서 「주요 요소를 나눠 달라」는 글을 적습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 하나라도 실패하면: 요청 전체가 실패합니다. 일부만 받을 수 없습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어를 한도보다 많이 나눠 달라고 적으면: 일부 레이어의 정보가 빠질 수 있다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 바탕 1장과 레이어 16장을 합쳐 많아야 17장이 나옵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 요청마다 1분 한도에서 17장을 먼저 빼고, 덜 나오면 돌려줍니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조가 10장에서 1장으로 줄어듭니다. 그 한 장은 투명 정보(알파 채널)가 있는 PNG여야 합니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: JPEG처럼 투명을 담지 못하는 형식을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면서 형식을 적지 않으면: 나오는 형식이 PNG로 저절로 잡힙니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않고 배경 항목(background)을 적지 않으면: 불투명한 배경으로 나옵니다. 모델이 알아서 고르는 auto는 없습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기와 투명 배경을 쓰지 않으면서 나오는 형식(output\_format)을 적지 않으면: JPEG로 나옵니다. PNG도 고를 수 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않으면: 참조 그림을 넣어도 프롬프트를 꼭 적어야 합니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 묶음 그림 · 웹 검색 · 흘려 받기(스트리밍)를 쓸 수 없습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 크기를 단계(1K · 1.5K · 2K)와 픽셀로 함께 정할 수 없습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 함께 쓸 수 없는 것 | 글만 넣어서는 투명 배경 그림을 만들 수 없습니다 | 글→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 참조를 넣어 투명 그림을 만들 때: 투명 배경과 JPEG 형식을 함께 고르면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 함께 쓸 수 없는 것 | 레이어 나누기와 배경 항목(background)을 함께 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 바탕까지 더한 최대 장 수 정하기(max\_images)와 글자 읽기(text\_recognition)는 5.5에만 있습니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기와 투명 배경을 쓰지 않으면: jpeg · png · webp · bmp · tiff · gif · heic · heif, 한 장 30MB까지, 가로와 세로가 각각 14픽셀 초과, 비율 1/16–16, 한 장의 가로×세로가 196–36,000,000픽셀 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜면: png, jpeg만. 한 장 30MB까지, 가로÷세로 1/16–16, 한 장의 가로×세로가 262,144(512×512)\~36,000,000픽셀 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 넣을 그림 파일 | 주소(URL)나 base64 글로 넣습니다. base64는 data:image/\<그림 형식\>;base64, 로 시작하고 그림 형식 이름을 소문자로 적습니다(예 data:image/png;base64,) | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 만들 수 있는 해상도 | 단계로 고르기 = 1K · 1.5K · 2K (기본 2K) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 만들 수 있는 해상도 | 픽셀로 정하기 = 모두 921,600–4,624,220픽셀 (1280×720–2048×2048×1.1025) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 화면 비율 | 픽셀로 정할 때: 가로÷세로 1/16–16. 모두 합친 픽셀 한도도 함께 맞아야 합니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 화면 비율 | 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 글→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 화면 비율 | 레이어 나누기를 켜지 않고 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 화면 비율 | 레이어 나누기에서 크기를 단계로 고르면: 바탕은 고른 단계의 크기와 원래 그림의 가로세로 비율로 나옵니다. 레이어는 고른 단계에 가까운 크기로 나오고, 그 부분이 원래 그림에서 지닌 가로세로 비율을 지킵니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 한 번에 만드는 개수 | 1장 (묶음 그림을 만들지 못합니다) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/image-generation-api.md) |
| 글에서 참조를 부르는 법 | 공식 예시는 글에서 「Image 1」「Image 2」처럼 번호로 부릅니다. 꼭 이렇게 불러야 한다는 말은 없습니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) |
| 글에서 참조를 부르는 법 | 좌표로 고칠 자리를 집을 때: \<point\>x y\</point\> 나 \<bbox\>x1 y1 x2 y2\</bbox\>(왼쪽 위, 오른쪽 아래 차례)를 글에 넣습니다. 숫자는 그림마다 가로세로를 1,000칸으로 나눈 0–999의 정수입니다. 점만 찍으면 어디까지 바뀔지는 모델이 정합니다 | 참조→이미지 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) |
| 글에서 참조를 부르는 법 | 고칠 곳을 그림 위에 손으로 그리거나 동그라미로 표시하고, 표시한 자리와 바꿀 내용을 글로 적어도 됩니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 공식이 권하는 값 | 크기는 1K, 1.5K, 2K 가운데 고르고, 비율이나 모양이나 쓰임을 글로 적는 쪽을 권합니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 공식이 권하는 값 | 레이어 나누기에서 나눌 곳을 정확히 집을 때: 0–999로 적은 \<bbox\> 좌표를 글에 넣습니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md) |
| 공식이 권하는 값 | 여러 물건 가운데 하나만 고칠 때: 한 상자 안에 여러 물건이 있으면 고칠 것의 생김새나 자리를 글로 덧붙입니다. 그대로 둘 것도 상자로 묶어 「바꾸지 말라」고 적을 수 있습니다 | 참조→이미지 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) |

</details>

<details><summary>볼케이노 엔진 API(중문 문서) (값 49개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문으로 쓸 때: 영문 600낱말 이하 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 프롬프트 길이 한도 | 중문으로 쓸 때: 중문 300자 이하 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 프롬프트 길이 한도 | 강제 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류나 잘림이라는 말은 없습니다. 글이 너무 길면 세부를 놓치고 큰 것만 그려 일부가 빠질 수 있다고 적혀 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 레이어 나누기와 투명 배경을 쓰지 않으면: 1–10장 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 참조를 모두 합친 수 | 참조는 그림만 받으므로 10장이 전부입니다. 「넣은 그림 + 나온 그림 ≤ 15장」 규칙은 묶음 그림을 만드는 이전 버전(4.0)에만 걸립니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 한 계정에서 같은 모델을 이어서 부르면: 1분에 500장까지. 넘으면 오류가 납니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 워터마크 항목을 적지 않으면: 오른쪽 아래에 「AI 生成」 표시가 저절로 들어갑니다. 빼려면 watermark를 false로 적습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 프롬프트 다듬기를 빠른 방식(fast)으로 고르면: 더 빨리 나오지만 품질이 조금 낮습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 배경 항목(background)을 적지 않으면: 불투명한 배경으로 나옵니다. 모델이 알아서 고르는 auto는 없습니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: JPEG로 나옵니다. PNG도 고를 수 있습니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 넣는 그림이 10장에서 1장으로 줄어듭니다. 여러 장을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 크기를 픽셀로 정할 수 없습니다. 1K · 1.5K · 2K · auto(기본)만 됩니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 크기를 auto로 두면: 바탕과 레이어마다 따로 따집니다. 각각 원래 크기가 1K보다 작으면 1K로, 2K보다 크면 2K로 나오고, 그 사이(921,600–4,624,220픽셀)면 원래 크기로 나옵니다. 비율은 원래대로 지킵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 고른 형식은 바탕 그림에만 걸리고 레이어는 늘 PNG로 나옵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜고 글을 적지 않으면: 모델이 그림의 주요 요소를 모두 알아보고 각각 레이어로 나눕니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기에서 하나라도 실패하면: 요청 전체가 실패합니다. 일부만 받을 수 없습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어를 한도보다 많이 나눠 달라고 적으면: 일부 레이어의 정보가 빠질 수 있다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 바탕 1장과 레이어 16장을 합쳐 많아야 17장이 나옵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜면: 요청마다 1분 한도에서 17장을 먼저 빼고, 덜 나오면 돌려줍니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: 참조가 10장에서 1장으로 줄어듭니다. 그 한 장은 투명 정보(알파 채널)가 있는 PNG여야 합니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 조건에 따라 달라지는 값 | 투명 배경(background=transparent)으로 하면: JPEG처럼 투명을 담지 못하는 형식을 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면서 형식을 적지 않으면: 나오는 형식이 PNG로 저절로 잡힙니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않고 배경 항목(background)을 적지 않으면: 불투명한 배경으로 나옵니다. 모델이 알아서 고르는 auto는 없습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기와 투명 배경을 쓰지 않으면서 나오는 형식(output\_format)을 적지 않으면: JPEG로 나옵니다. PNG도 고를 수 있습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 켜지 않으면: 참조 그림을 넣어도 프롬프트를 꼭 적어야 합니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 묶음 그림 · 흘려 받기(스트리밍)를 쓸 수 없습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 크기를 단계(1K · 1.5K · 2K)와 픽셀로 함께 정할 수 없습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 글만 넣어서는 투명 배경 그림을 만들 수 없습니다 | 글→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-5.md) |
| 함께 쓸 수 없는 것 | 참조를 넣어 투명 그림을 만들 때: 투명 배경과 JPEG 형식을 함께 고르면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 함께 쓸 수 없는 것 | 레이어 나누기와 배경 항목(background)을 함께 넣으면 오류가 납니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 함께 쓸 수 없는 것 | 바탕까지 더한 최대 장 수 정하기(max\_images)와 글자 읽기(text\_recognition)는 5.5에만 있습니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기와 투명 배경을 쓰지 않으면: jpeg · png · webp · bmp · tiff · gif · heic · heif, 한 장 30MB까지, 가로와 세로가 각각 14픽셀 초과, 비율 1/16–16, 한 장의 가로×세로가 196–36,000,000픽셀 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 레이어 나누기를 켜면: png, jpeg만. 한 장 30MB까지, 가로÷세로 1/16–16, 한 장의 가로×세로가 262,144(512×512)\~36,000,000픽셀 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 넣을 그림 파일 | 주소(URL)나 base64 글로 넣습니다. base64는 data:image/\<그림 형식\>;base64, 로 시작하고 그림 형식 이름을 소문자로 적습니다(예 data:image/png;base64,) | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 만들 수 있는 해상도 | 단계로 고르기 = 1K · 1.5K · 2K (기본 2K) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 만들 수 있는 해상도 | 픽셀로 정하기 = 모두 921,600–4,624,220픽셀 (1280×720–2048×2048×1.1025) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 화면 비율 | 픽셀로 정할 때: 가로÷세로 1/16–16. 모두 합친 픽셀 한도도 함께 맞아야 합니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 글→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 레이어 나누기를 켜지 않고 1K · 1.5K · 2K로 고를 때: 비율이나 모양이나 쓰임을 글로 적으면 모델이 마지막 크기를 정합니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 화면 비율 | 레이어 나누기에서 크기를 단계로 고르면: 바탕은 고른 단계의 크기와 원래 그림의 가로세로 비율로 나옵니다. 레이어는 고른 단계에 가까운 크기로 나오고, 그 부분이 원래 그림에서 지닌 가로세로 비율을 지킵니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 한 번에 만드는 개수 | 1장 (묶음 그림을 만들지 못합니다) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 글에서 참조를 부르는 법 | 공식 예시는 글에서 「图1」「图2」처럼 번호로 부릅니다. 꼭 이렇게 불러야 한다는 말은 없습니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro-editing-guide.md) |
| 글에서 참조를 부르는 법 | 좌표로 고칠 자리를 집을 때: \<point\>x y\</point\> 나 \<bbox\>x1 y1 x2 y2\</bbox\>(왼쪽 위, 오른쪽 아래 차례)를 글에 넣습니다. 숫자는 그림마다 가로세로를 1,000칸으로 나눈 0–999의 정수입니다. 점만 찍으면 어디까지 바뀔지는 모델이 정합니다 | 참조→이미지 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro-editing-guide.md) |
| 글에서 참조를 부르는 법 | 고칠 곳을 그림 위에 손으로 그리거나 동그라미로 표시하고, 표시한 자리와 바꿀 내용을 글로 적어도 됩니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 공식이 권하는 값 | 크기는 1K, 1.5K, 2K 가운데 고르고, 비율이나 모양이나 쓰임을 글로 적는 쪽을 권합니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/image-generation-api.md) |
| 공식이 권하는 값 | 레이어 나누기에서 나눌 곳을 정확히 집을 때: 0–999로 적은 \<bbox\> 좌표를 글에 넣습니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md) |
| 공식이 권하는 값 | 여러 물건 가운데 하나만 고칠 때: 한 상자 안에 여러 물건이 있으면 고칠 것의 생김새나 자리를 글로 덧붙입니다. 그대로 둘 것도 상자로 묶어 「바꾸지 말라」고 적을 수 있습니다 | 참조→이미지 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro-editing-guide.md) |

</details>

<details><summary>드리미나 웹 앱(영문판) (값 14개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 화면 설정값 5,000(단위는 안 적힘) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 글→이미지 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 참조로 고치기는 얼굴 바꾸기 · 화풍 참조 · 윤곽 · 깊이 · 자세 · 배경 칠하기 같은 다른 참조 방식과 함께 쓸 수 없습니다 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 넣을 그림 파일 | 36,000,000픽셀까지(설정값 max\_total\_pixels). 한 장의 넓이인지 모두 합친 것인지는 적혀 있지 않고, 파일 형식과 크기도 적혀 있지 않습니다 | 참조→이미지 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 만들 수 있는 해상도 | 1.5K(처음 값) · 2K · 4K |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 화면 비율 | 1:1 · 3:4 · 16:9 · 4:3 · 9:16 · 2:3 · 3:2 · 21:9 (설정값에 실린 가로세로에서 읽은 비율) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 한 번에 만드는 개수 | 1–4장 (처음 값 2장) |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/generate/?type=image) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 주제 · 화풍 · 빛 · 색 · 구도 · 분위기를 적습니다 |  | 권장 | [드리미나](https://dreamina.capcut.com/seedream/how-to-use-seedream-5-0-pro) |

</details>

<details><summary>지몽 웹 앱(중문판) (값 13개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 화면 설정값 10,000(단위는 안 적힘) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→이미지 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 정보를 시각화한 그림이면: 작은 글자가 아직 고르지 않아 만든 뒤 사람이 다시 손보라고 권합니다 |  | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-0-pro) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 36,000,000픽셀까지(설정값 max\_total\_pixels). 한 장의 넓이인지 모두 합친 것인지는 적혀 있지 않고, 파일 형식과 크기도 적혀 있지 않습니다 | 참조→이미지 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 만들 수 있는 해상도 | 1.5K(처음 값) · 2K · 4K |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 화면 비율 | 1:1 · 3:4 · 16:9 · 4:3 · 9:16 · 2:3 · 3:2 · 21:9 (설정값에 실린 가로세로에서 읽은 비율) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 한 번에 만드는 개수 | 1–4장 (처음 값 2장) |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/generate?type=image) |
| 글에서 참조를 부르는 법 | 점이나 영역을 골라 고칠 때: 공식 예시는 「图一 \<point\>518 135\</point\> 照片替换成图二」처럼 그림 번호와 자리 좌표를 함께 적습니다 | 참조→이미지 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-0-pro) |
| 공식이 권하는 값 | 여러 요소를 합치거나 자세히 고칠 때는 여러 번에 나눠 합니다 |  | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedream-5-0-pro) |

</details>

## 읽은 공식 문서

- [Dola-Seedream-5.0-pro / flash tutorial](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro.md)
- [Doubao-Seedream-5.0 系列教程](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro.md)
- [Dola-Seedream-5.0-pro / flash interactive editing guide](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md)
- [Doubao-Seedream 实现交互编辑指南](https://docs.volcengine.com/docs/zh/ark/seedream-5-0-pro-editing-guide.md)
- [Seedream 4.0-5.0 提示词指南](https://docs.volcengine.com/docs/zh/ark/seedream-4-0-5-0-prompt-guide.md)
- [Seedream 4.0-4.5 prompt guide](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-4-0-5-0-prompt-guide.md)
- [即梦 Seedream 5.0 Pro 用户手册](https://jimeng.jianying.com/tutorials/seedream-5-0-pro)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
