# Kling Image 4.0

각 회사와 관계없는 비공식 정리입니다.

글과 참조 10장으로 2K, 4K, 8K 그림을 만들고, 이어진 묶음 10장과 상품 상세 페이지 같은 긴 그림까지 만드는 클링의 가장 최신 이미지 모델입니다.

클링 AI, 이미지 모델, 2026년 11월 17일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 그림 속 글자로 쓸 수 있는 언어에 한국어가 있습니다. 글자 한도는 영문이 아닌 글의 것을 따릅니다. [클링](https://kling.ai/quickstart/kling-image-4-user-guide)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/kling-image-4-0.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 참조가 7개 이하면 영문 50,000자, 그 밖의 글 21,000자입니다. 8–10개를 넣으면 10,000자와 4,200자로 5분의 1이 됩니다. 웹 앱은 15,000토큰까지라고 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 그림마다 이름(id)을 붙이고 글에서 @id로 부르며 맡은 일을 하나씩 정합니다. 부르지 않은 그림도 참조로 듣습니다. 물려받지 않을 배경이나 옷도 적으라고 합니다. | 그림과 등록한 주체를 합쳐 10개까지이고, 8개부터 글자 한도가 크게 줄어듭니다. 영상으로 만든 주체는 안 됩니다. 긴 그림의 상품 상세 페이지는 상품 그림 1–3장, 웹 디자인은 화풍 그림과 주체 그림 1장씩입니다. | 그림마다 맡은 일을 하나씩 정하고 목적과 상관없는 그림은 넣지 말라고 권합니다. 참조를 7개까지로 두면 글자 한도가 줄지 않습니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. |
| 글→이미지 | 영문만 쓰면 50,000자, 영문이 아닌 글만 쓰면 21,000자까지입니다. 긴 그림(글만으로는 웹 디자인만)은 166,000자와 71,000자입니다. 영문과 다른 글을 섞으면 한도를 나눠 씁니다. 영문을 25,000자(절반) 썼다면 한국어는 10,500자(절반)까지입니다. 웹 앱은 15,000토큰까지라고 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 무엇, 하는 일이나 상태, 장소, 구도, 빛과 화풍 차례로 쓰고 중요한 것을 앞에 둡니다. 그림 속 글자는 2,000자까지 되지만, 뽑은 뒤 이름과 숫자와 작은 글씨를 읽어 확인하라고 합니다. | 글만 넣는 방식이라 참조는 없습니다. 한 번에 낱장은 1–9장, 이어진 묶음은 2–10장까지 나옵니다. 긴 그림은 웹 디자인만 글로 만들 수 있고, 상품 상세 페이지는 상품 그림이 꼭 있어야 합니다. | 해상도는 2K, 4K, 8K 가운데 항목에서 고르고 비우면 2K입니다. 긴 그림은 1K와 2K만 됩니다. 길다고 좋은 글은 아니라고 하고, 몇 자일 때 가장 좋은지는 공식 글에 없습니다. |

## 공식이 말하는 만드는 차례

1. 낱장인지, 이어진 묶음인지, 긴 페이지 하나인지 먼저 정합니다. 세 가지는 부르는 API나 항목이 다릅니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
2. 중요한 것을 먼저 쓰고 눈에 보이는 자세한 것을 더합니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
3. 참조마다 id를 붙이고 맡은 일과 물려받지 않을 것을 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
4. 묶음이면 장 수와 전체 화풍을 먼저 쓰고, 번호마다 한 장씩 쓰고, 마지막에 같게 지킬 것을 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
5. 뽑은 뒤 이름, 숫자, 문장 부호, 작은 글씨를 꼭 읽어 봅니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)

## 프롬프트의 뼈대

```text
Use "subject + action/state + environment + composition + lighting/style."
```

무엇, 하는 일이나 상태, 장소, 구도, 빛과 화풍 차례로 씁니다. 복잡하면 화풍, 지킬 것, 화면, 재질과 빛, 글자와 배치, 조건으로 나눠 씁니다. (클링 공식 틀을 줄여 옮김) [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)

## 영문으로 쓸 때

- 영문만 쓰면 50,000자까지지만, 참조가 8–10개면 10,000자로 줄어듭니다. [클링](https://kling.ai/document-api/api/image/4-0/image-generation)
- 영문 글꼴은 글자 바로 옆에 「Font: Nova Grid」처럼 이름을 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)

## 중문으로 쓸 때

- 중문만 쓰면 21,000자까지지만, 참조가 8–10개면 4,200자로 줄어듭니다. [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation)
- 중문 글꼴은 글자 옆에 「字体为：长风手书体」처럼 적습니다. 중문 글꼴 목록은 영문 목록과 따로입니다. [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0)

## 참조를 넣고 부르는 법

- 「이 두 그림을 참조해」보다 「색은 @style, 사람은 @person」처럼 나눠 말합니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 물려받지 않을 인물, 배경, 옷도 적습니다. 부르지 않은 그림도 참조로 듣습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 그림과 주체를 합쳐 10개까지입니다. 7개까지로 두면 긴 글을 쓸 수 있습니다. [클링](https://kling.ai/document-api/api/image/4-0/image-generation)
- 영상으로 만든 주체는 못 씁니다. 그림 여러 장으로 만든 주체만 됩니다. [클링](https://kling.ai/document-api/api/image/4-0/image-generation)

## 하지 말라는 것

- 목적과 상관없는 그림을 함께 넣지 않습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 원래 그림을 한 점도 안 바꾸고 고쳐 준다고 믿지 않습니다. 참조로 새로 그리는 것입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 「진짜 같은」, 「이야기가 있는」 같은 흐린 말만 쓰지 않습니다. 눈에 보이는 몸짓으로 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0-prompt-guide)
- 4:7처럼 목록에 없는 비율을 바라지 않습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)

## 가장 좋은 조건

- 흐린 화풍 말 대신 눈에 보이는 본보기를 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 나오면 안 되는 것은 글에 바로 적습니다. 이어 붙인 그림, 다른 사람, 상표 바꾸기를 하지 말라고 적는 식입니다. 넓은 말로 많이 쓰지는 않습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- 한 장에 여러 각도를 담으려면 낱장으로, 여러 장을 따로 받으려면 묶음으로 뽑습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)

## 다른 모델과 다른 점

- 8K로 바로 만듭니다. 이전 버전(3.0 옴니)은 4K 까지였습니다. [클링](https://kling.ai/document-api/guides/capability-map/image)
- 글자 한도가 이전 버전들의 2,500자에서 영문 50,000자로 크게 늘었습니다. [클링](https://kling.ai/document-api/guides/capability-map/image)
- 넣은 참조 그림 장 수에도 값을 매깁니다. [클링](https://kling.ai/document-api/updates/api)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

무엇, 하는 일, 장소, 구도, 빛, 화풍 차례입니다. 화면 글자가 없으면 글자 부분을 뺍니다. 비율과 해상도는 글이 아니라 설정에서 고릅니다.

영문

```text
[Subject], [action or state], in [place]. [Shot size, angle, placement in the frame]. [Light source, direction, color]. [Style or medium]. Text on the image: "[exact words]" in (Font: [font name]) at [position], [size and color]. No [collage / extra people / logo changes].
```

중문

```text
[主体]，[动作或状态]，在[环境]。[景别、角度、画面位置]。[光源、方向、色调]。[风格或媒介]。画面文字：“[逐字文案]”，字体为：[字体名]，放在[位置]，[大小与颜色]。不要[拼图／额外人物／改变标识]。
```

### 참조→이미지

그림마다 맡은 일을 하나씩 나누고 지킬 것과 가져오지 않을 것을 적습니다. 참조는 7개까지로 두면 글자 한도가 줄지 않습니다. 고치기도 이 형식으로 하되 바꿀 것과 그대로 둘 것을 함께 적습니다.

영문

```text
Reference @[person] for identity, @[outfit] for clothing, and @[style] for colors only. Preserve [facial features, clothing color, cut, pattern, logo]. Do not carry over [the background of @outfit]. [Pose and expression], [scene], [composition], [light]. No [extra people / text].
```

중문

```text
人物身份参考 @[person]，服装参考 @[outfit]，仅配色参考 @[style]。保留[五官、服装颜色、剪裁、图案、标识]，不要带入[@outfit 的背景]。[姿态与表情]，[场景]，[构图]，[光线]。不要[额外人物／文字]。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 프롬프트를 빼도 되는지가 두 문서에서 어긋납니다. 기능 목록(영문, 중문)는 참조가 있으면 빼도 된다고 하고, 만들기 문서(영문, 중문)는 꼭 있어야 한다고 합니다. | 기능 목록은 2026-11-09, API는 2026-11-17에 열렸으므로 만들기 문서 쪽이 최신입니다. 프롬프트를 꼭 넣습니다. | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 글꼴 보기와 목록이 다릅니다. 중문은 중문 글꼴 목록, 영문은 영문 글꼴 목록으로 이어집니다. | 글의 언어에 맞춘 것입니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 중문 묻고 답하기에만 「HTML이나 PPTX로 받을 수 없다」는 물음이 있습니다. 영문은 긴 그림 설명에서 HTML은 안 준다고만 적습니다. | 두 글의 숫자가 같습니다. 어느 쪽이 최신인지 가릴 날짜는 적혀 있지 않습니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>클링 API(영문 문서 · kling.ai) (값 56개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문만 쓸 때: 영문만 쓰면 50,000자까지 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 21,000자까지 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때(참조 7개 이하): 섞어 쓰면 (영문 글자 수 ÷ 50,000) + (영문 아닌 글자 수 ÷ 21,000)이 1을 넘지 않아야 합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 영문만 쓰면 166,000자까지 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 영문이 아닌 글만 쓰면 71,000자까지 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 섞어 쓰면 (영문 글자 수 ÷ 166,000) + (영문 아닌 글자 수 ÷ 71,000)이 1을 넘지 않아야 합니다 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문만 쓸 때: 영문만 쓰면 50,000자까지(그림과 주체를 합쳐 7개까지일 때) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 21,000자까지(그림과 주체를 합쳐 7개까지일 때) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 영문만 쓰면 166,000자까지 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 영문이 아닌 글만 쓰면 71,000자까지 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 섞어 쓰면 (영문 글자 수 ÷ 166,000) + (영문 아닌 글자 수 ÷ 71,000)이 1을 넘지 않아야 합니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 참조 그림과 주체가 합쳐 8–10개이고 영문만 쓸 때: 참조가 8–10개면 영문 10,000자까지로 줍니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조 그림과 주체가 합쳐 8–10개이고 영문이 아닌 글만 쓸 때: 참조가 8–10개면 영문이 아닌 글은 4,200자까지로 줍니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 참조 그림 수 | 0–10장(주체와 합친 수) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 참조를 모두 합친 수 | 그림과 주체를 합쳐 10개까지 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 낱장 수를 정하는 n 항목은 듣지 않습니다. 묶음 장 수 항목(series\_amount)으로 정합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 낱장인지 묶음인지 고르지 않으면: 낱장(single)으로 나옵니다. 묶음 장 수 항목은 묶음(series)일 때만 듣습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 프롬프트가 꼭 있어야 합니다 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 나오는 그림의 크기를 정할 때: 가로와 세로 화소 수를 마음대로 적을 수 없습니다. 해상도 단계와 비율로만 정합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 1K와 2K만 되고(4K · 8K 안 됩니다) 비율은 고를 수 없으며 한 번에 1장만 나옵니다 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림 API에서 해상도 항목을 비우면: 1K로 나옵니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 무엇을 만들지(skill) 항목을 꼭 채웁니다. 웹 디자인은 webpage입니다 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 프롬프트가 꼭 있어야 하고 비울 수 없습니다 | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 길이(짧게 · 중간 · 길게) 항목은 듣지 않습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 그림 안에 글자를 그려 넣을 때: 한 장에 2,000자까지 만들 수 있습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 참조 그림을 넣었어도 프롬프트가 꼭 있어야 합니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림(상품 상세 페이지 · 웹 디자인) API를 쓰면: 1K와 2K만 되고(4K · 8K 안 됩니다) 비율은 고를 수 없으며 한 번에 1장만 나옵니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 무엇을 만들지(skill)를 꼭 고릅니다. 상품 상세 페이지는 ecommerce, 웹 디자인은 webpage입니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 참조 그림을 넣었어도 프롬프트가 꼭 있어야 합니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지를 만들면: 길이를 고를 수 있습니다. 짧게는 2–5구역, 중간은 6–10구역, 길게는 11–18구역쯤이고 비우면 중간입니다(구역은 한 장 안의 내용 덩이입니다) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 참조 그림과 주체를 합쳐 8–10개 넣으면: 글자 한도가 5분의 1로 줍니다. 영문 50,000 → 10,000자, 영문이 아닌 글 21,000 → 4,200자. 섞으면 (영문 ÷ 10,000) + (영문 아닌 글 ÷ 4,200)이 1을 넘지 않아야 합니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 넣은 그림을 글에서 부르지 않으면: 글에서 부르지 않은 그림과 주체도 참조로 듣습니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 만들기 문서는 참조를 넣어도 프롬프트가 꼭 있어야 하고 비울 수 없다고 적습니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 기능 목록(2026-11-09)는 낱장일 때 참조가 있으면 프롬프트를 빼도 된다고 적습니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 요금 계산에 참조 그림 장 수도 들어갑니다(예전에는 나온 그림만 셌습니다) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/updates/api) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지를 만들면: 참조 그림이 1–3장 꼭 있어야 합니다(글만으로는 안 됩니다) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 화풍 참조 그림 1장까지, 주체 참조 그림 1장까지, 합쳐 2장까지입니다. 둘 다 없이 글만 넣어도 됩니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 얼굴이나 캐릭터를 닮게 하려면: 예전 버전에 있던 캐릭터 전용 참조와 얼굴 닮은 정도 항목은 없습니다. 참조 그림과 글로 시킵니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 함께 쓸 수 없는 것 | 글만으로 상품 상세 페이지 긴 그림 만들기(상품 그림이 꼭 있어야 합니다. 글만으로 되는 긴 그림은 웹 디자인입니다) | 글→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/image) |
| 함께 쓸 수 없는 것 | 영상으로 만든 주체(그림 여러 장으로 만든 주체만 됩니다) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 함께 쓸 수 없는 것 | 긴 그림 API에서 상품 그림(refer\_image)과 웹 디자인용 그림. 상품 상세 페이지는 상품 그림만 받고, 웹 디자인은 화풍 그림 1장과 주체 그림 1장을 함께 받습니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 함께 쓸 수 없는 것 | 긴 그림 API와 주체(Element) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/long-image-generation) |
| 넣을 그림 파일 | 그림은 열 수 있는 주소(URL)나 base64로 넣고, 비워 둘 수 없습니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상, 비율 2:5–5:2 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 만들 수 있는 해상도 | 2K · 4K · 8K. 비우면 2K |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 화면 비율 | 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 3:2 · 2:3 · 21:9 · 자동. 비우면 자동 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 한 번에 만드는 개수 | 낱장(single)으로 뽑을 때: 낱장 방식 1–9장. 비우면 1장 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 한 번에 만드는 개수 | 이어진 묶음(series)으로 뽑을 때: 이어진 묶음 방식 2–10장 또는 자동. 비우면 4장. 자동이면 모델이 넣은 것을 보고 2–10장 사이에서 정합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/image/4-0/image-generation) |
| 글에서 참조를 부르는 법 | 주체를 넣을 때: 그림으로 만든 주체를 등록 번호(element\_id)로 넣습니다. 참조 그림과 10개 자리를 함께 씁니다 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 글에서 참조를 부르는 법 | 그림마다 같은 요청 안에서 겹치지 않는 id를 붙입니다. 글에서 부를 때는 @id를 씁니다(예 = @person · @outfit) | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 그림 안에 글자를 넣었으면 뽑은 뒤 이름 · 숫자 · 문장 부호 · 작은 글씨를 읽어 확인합니다 |  | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 「무엇 + 하는 일이나 상태 + 장소 + 구도 + 빛과 화풍」 차례로 쓰고, 중요한 것을 앞에 둡니다. 길다고 좋은 것이 아닙니다 | 글→이미지 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 그림마다 맡은 일을 하나씩 정하고, 물려받지 않을 것(배경 · 옷 등)도 적습니다. 목적과 상관없는 그림은 넣지 않습니다 | 참조→이미지 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-image-4-0) |

</details>

<details><summary>클링 API(중문 문서 · klingai.com) (값 56개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문만 쓸 때: 영문만 쓰면 50,000자까지 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 21,000자까지 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때(참조 7개 이하): 섞어 쓰면 (영문 글자 수 ÷ 50,000) + (영문 아닌 글자 수 ÷ 21,000)이 1을 넘지 않아야 합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 영문만 쓰면 166,000자까지 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 영문이 아닌 글만 쓰면 71,000자까지 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 웹 디자인을 만들면: 섞어 쓰면 (영문 글자 수 ÷ 166,000) + (영문 아닌 글자 수 ÷ 71,000)이 1을 넘지 않아야 합니다 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문만 쓸 때: 영문만 쓰면 50,000자까지(그림과 주체를 합쳐 7개까지일 때) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조가 7개 이하이고 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 21,000자까지(그림과 주체를 합쳐 7개까지일 때) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 영문만 쓰면 166,000자까지 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 영문이 아닌 글만 쓰면 71,000자까지 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 섞어 쓰면 (영문 글자 수 ÷ 166,000) + (영문 아닌 글자 수 ÷ 71,000)이 1을 넘지 않아야 합니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 프롬프트 길이 한도 | 참조 그림과 주체가 합쳐 8–10개이고 영문만 쓸 때: 참조가 8–10개면 영문 10,000자까지로 줍니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 프롬프트 길이 한도 | 참조 그림과 주체가 합쳐 8–10개이고 영문이 아닌 글만 쓸 때: 참조가 8–10개면 영문이 아닌 글은 4,200자까지로 줍니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 참조 그림 수 | 0–10장(주체와 합친 수) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 참조를 모두 합친 수 | 그림과 주체를 합쳐 10개까지 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 낱장 수를 정하는 n 항목은 듣지 않습니다. 묶음 장 수 항목(series\_amount)으로 정합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 낱장인지 묶음인지 고르지 않으면: 낱장(single)으로 나옵니다. 묶음 장 수 항목은 묶음(series)일 때만 듣습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 프롬프트가 꼭 있어야 합니다 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 나오는 그림의 크기를 정할 때: 가로와 세로 화소 수를 마음대로 적을 수 없습니다. 해상도 단계와 비율로만 정합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 1K와 2K만 되고(4K · 8K 안 됩니다) 비율은 고를 수 없으며 한 번에 1장만 나옵니다 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림 API에서 해상도 항목을 비우면: 1K로 나옵니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 무엇을 만들지(skill) 항목을 꼭 채웁니다. 웹 디자인은 webpage입니다 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 프롬프트가 꼭 있어야 하고 비울 수 없습니다 | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 길이(짧게 · 중간 · 길게) 항목은 듣지 않습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 그림 안에 글자를 그려 넣을 때: 한 장에 2,000자까지 만들 수 있습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 이어진 묶음(series)으로 뽑으면: 참조 그림을 넣었어도 프롬프트가 꼭 있어야 합니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림(상품 상세 페이지 · 웹 디자인) API를 쓰면: 1K와 2K만 되고(4K · 8K 안 됩니다) 비율은 고를 수 없으며 한 번에 1장만 나옵니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 무엇을 만들지(skill)를 꼭 고릅니다. 상품 상세 페이지는 ecommerce, 웹 디자인은 webpage입니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지이나 웹 디자인을 만들면: 참조 그림을 넣었어도 프롬프트가 꼭 있어야 합니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지를 만들면: 길이를 고를 수 있습니다. 짧게는 2–5구역, 중간은 6–10구역, 길게는 11–18구역쯤이고 비우면 중간입니다(구역은 한 장 안의 내용 덩이입니다) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 참조 그림과 주체를 합쳐 8–10개 넣으면: 글자 한도가 5분의 1로 줍니다. 영문 50,000 → 10,000자, 영문이 아닌 글 21,000 → 4,200자. 섞으면 (영문 ÷ 10,000) + (영문 아닌 글 ÷ 4,200)이 1을 넘지 않아야 합니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 넣은 그림을 글에서 부르지 않으면: 글에서 부르지 않은 그림과 주체도 참조로 듣습니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 만들기 문서는 참조를 넣어도 프롬프트가 꼭 있어야 하고 비울 수 없다고 적습니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 기능 목록(2026-11-09)는 낱장일 때 참조가 있으면 프롬프트를 빼도 된다고 적습니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 요금 계산에 참조 그림 장 수도 들어갑니다(예전에는 나온 그림만 셌습니다) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/updates/api) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 상품 상세 페이지를 만들면: 참조 그림이 1–3장 꼭 있어야 합니다(글만으로는 안 됩니다) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 조건에 따라 달라지는 값 | 긴 그림 API로 웹 디자인을 만들면: 화풍 참조 그림 1장까지, 주체 참조 그림 1장까지, 합쳐 2장까지입니다. 둘 다 없이 글만 넣어도 됩니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 조건에 따라 달라지는 값 | 얼굴이나 캐릭터를 닮게 하려면: 예전 버전에 있던 캐릭터 전용 참조와 얼굴 닮은 정도 항목은 없습니다. 참조 그림과 글로 시킵니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 함께 쓸 수 없는 것 | 글만으로 상품 상세 페이지 긴 그림 만들기(상품 그림이 꼭 있어야 합니다. 글만으로 되는 긴 그림은 웹 디자인입니다) | 글→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/image) |
| 함께 쓸 수 없는 것 | 영상으로 만든 주체(그림 여러 장으로 만든 주체만 됩니다) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 함께 쓸 수 없는 것 | 긴 그림 API에서 상품 그림(refer\_image)과 웹 디자인용 그림. 상품 상세 페이지는 상품 그림만 받고, 웹 디자인은 화풍 그림 1장과 주체 그림 1장을 함께 받습니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 함께 쓸 수 없는 것 | 긴 그림 API와 주체(Element) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/long-image-generation) |
| 넣을 그림 파일 | 그림은 열 수 있는 주소(URL)나 base64로 넣고, 비워 둘 수 없습니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상, 비율 2:5–5:2 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 만들 수 있는 해상도 | 2K · 4K · 8K. 비우면 2K |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 화면 비율 | 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 3:2 · 2:3 · 21:9 · 자동. 비우면 자동 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 한 번에 만드는 개수 | 낱장(single)으로 뽑을 때: 낱장 방식 1–9장. 비우면 1장 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 한 번에 만드는 개수 | 이어진 묶음(series)으로 뽑을 때: 이어진 묶음 방식 2–10장 또는 자동. 비우면 4장. 자동이면 모델이 넣은 것을 보고 2–10장 사이에서 정합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/image/4-0/image-generation) |
| 글에서 참조를 부르는 법 | 주체를 넣을 때: 그림으로 만든 주체를 등록 번호(element\_id)로 넣습니다. 참조 그림과 10개 자리를 함께 씁니다 | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 글에서 참조를 부르는 법 | 그림마다 같은 요청 안에서 겹치지 않는 id를 붙입니다. 글에서 부를 때는 @id를 씁니다(예 = @person · @outfit) | 참조→이미지 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 그림 안에 글자를 넣었으면 뽑은 뒤 이름 · 숫자 · 문장 부호 · 작은 글씨를 읽어 확인합니다 |  | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 「무엇 + 하는 일이나 상태 + 장소 + 구도 + 빛과 화풍」 차례로 쓰고, 중요한 것을 앞에 둡니다. 길다고 좋은 것이 아닙니다 | 글→이미지 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |
| 공식이 권하는 값 | 그림마다 맡은 일을 하나씩 정하고, 물려받지 않을 것(배경 · 옷 등)도 적습니다. 목적과 상관없는 그림은 넣지 않습니다 | 참조→이미지 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-image-4-0) |

</details>

<details><summary>클링 웹 앱(kling.ai · CLI와 MCP 포함) (값 15개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 15,000토큰까지(글자 수로는 적혀 있지 않습니다) |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→이미지 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 그림 안에 글자를 그려 넣을 때: 한 장에 2,000자까지 또렷하게 만든다고 합니다 |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 조건에 따라 달라지는 값 | 참조 그림을 8장 넘게 넣으면: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 2K · 4K · 8K |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 화면 비율 | 자동 · 3:4 · 4:3 · 9:16 · 16:9 · 2:3 · 3:2 · 21:9 · 1:1 |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 한 번에 만드는 개수 | 묶음 방식: 이어진 묶음은 한 번에 10장까지 |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 한 번에 만드는 개수 | 낱장 방식: 낱장 방식은 한 장이나 여러 장(가장 많은 수는 적혀 있지 않습니다) |  | 공식 문서 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 글에서 참조를 부르는 법 | 상품 묶음 그림에서는 「Reference Image 1」처럼 번호로 부르고 무엇을 지킬지 적으라고 권합니다 | 참조→이미지 | 권장 | [클링](https://kling.ai/quickstart/kling-image-4-user-guide) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |

</details>

## 읽은 공식 문서

- [Kling Image 4.0 User Manual](https://kling.ai/document-api/api/usage-guide/kling-image-4-0)
- [Kling Image 4.0 使用手册](https://klingai.com/document-api/api/usage-guide/kling-image-4-0)
- [Kling Image 4.0 Prompt Guide](https://kling.ai/document-api/api/usage-guide/kling-image-4-0-prompt-guide)
- [Kling Image 4.0 提示词案例](https://klingai.com/document-api/api/usage-guide/kling-image-4-0-prompt-guide)
- [Image Generation - Create Task](https://kling.ai/document-api/api/image/4-0/image-generation)
- [图片生成 - 创建任务](https://klingai.com/document-api/api/image/4-0/image-generation)
- [Long Image Generation - Create Task](https://kling.ai/document-api/api/image/4-0/long-image-generation)
- [长图生成 - 创建任务](https://klingai.com/document-api/api/image/4-0/long-image-generation)
- [Image Capability Map](https://kling.ai/document-api/guides/capability-map/image)
- [图片能力地图](https://klingai.com/document-api/guides/capability-map/image)
- [Kling Image 4.0 User Guide(웹 앱 안내)](https://kling.ai/quickstart/kling-image-4-user-guide)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
