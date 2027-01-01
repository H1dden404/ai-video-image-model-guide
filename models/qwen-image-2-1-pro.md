# Qwen-Image-2.1-Pro

각 회사와 관계없는 비공식 정리입니다.

3.0보다 나중에 나온 큐원 그림 모델입니다(2026년 10월 2일). 가벼운 공개 모델 계열이라 3.0 Pro를 대신하는 모델은 아니고, 참조 그림을 10장까지 받는 것이 장점입니다. 더 싼 Turbo 모델(2026년 10월 9일)도 넣는 한도가 같습니다.

알리바바, 이미지 모델, 2026년 10월 2일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 프롬프트는 중문 간체나 영문으로 쓰라고 권합니다. 다른 언어는 결과가 들쭉날쭉할 수 있다고 합니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/qwen-image-2-1-pro.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 공식 문서에서 달라진 점

- Qwen-Image 편집 안내와 API 참조가 모두 참조 그림의 가로와 세로를 각각 384–2048픽셀로 권합니다. 입력 가능한 범위는 한 변에 1–8000픽셀입니다. [편집 안내 중문](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) · [편집 안내 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) · [API 중문](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) · [API 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) (2027-01-01)
- Qwen Cloud에서 Qwen-Image 3.0·2.1로 그림을 고칠 때 크기를 적지 않으면 모델이 입력한 글을 보고 해상도를 정합니다. 여러 장 중 마지막 그림의 크기를 따르는 기본 설정은 2.0에 해당합니다. [공식 문서](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) (2027-01-01)
- Qwen-Image 3.0 Pro·3.0·2.1 Pro·2.1 Turbo의 그림 생성과 편집에서 URL로 받으면 한 번에 1–6장입니다. b64_json으로 받으려면 동기 호출을 쓰고 n을 1로 지정하세요. 비동기 호출은 URL만 지원합니다. [API 중문](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) · [API 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) · [Qwen Cloud 생성](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) · [Qwen Cloud 편집](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) (2027-01-01)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니며, 글자로 바꾸는 세는 법은 공식 글에 없습니다. 큐원클라우드 문서에는 넘친 토큰을 잘라 낸다고 적혀 있습니다. | 그림마다 무엇을 가져오는지 적고, 넣은 차례대로 중문은 图1, 영문은 Image 1로 부릅니다. 네거티브 프롬프트 항목이 없으므로 빼고 싶은 것도 글에 적습니다. 중문 간체나 영문으로 쓰라고 권합니다. | 참조 그림은 10장까지입니다. 3.0의 3장보다 많습니다. 그림만 넣고 글을 비우면 오류가 납니다. 더 꼼꼼한 글 다듬기(agent)를 함께 켜도 오류가 납니다. 바탕이 비치는 그림은 글로 부탁합니다. 2.1 Pro는 한 장을 여러 겹으로 나누는 일을 한 번에 못 합니다. | 참조 그림은 가로와 세로 384–2048픽셀을 권합니다. 한 장은 10MB 까지입니다. 권하는 장 수는 공식 글에 없습니다. |
| 글→이미지 | 「참조→이미지」과 같습니다. | 중문과 영문을 받습니다. 네거티브 프롬프트 항목이 없으므로 빼고 싶은 것도 글에 적습니다. 글을 자동으로 고쳐 쓰는 기능이 켜져 있어, 자세히 적었다면 끄라고 권합니다. | 참조 그림을 넣지 않는 방식입니다. 글로 부탁하면 바탕이 비치는 그림도 뽑습니다. 그림을 넣으면 참조→이미지로 바뀌고, 더 꼼꼼한 글 다듬기(agent)를 못 씁니다. 넓이는 2048×2048 까지입니다. | 2K로 뽑을 때 1:1은 2048×2048, 16:9는 2688×1536을 권합니다. 그림 속 글자는 제목이나 짧은 말만 넣으라고 합니다. Turbo는 한도가 같고 한 장 값이 Pro보다 쌉니다. |

## 공식이 말하는 만드는 차례

1. 보고 싶은 것, 주인공, 장소, 화풍, 빛, 구도를 글로 적습니다. 뼈대를 갖춘 글이 대개 더 낫습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image)
2. 그림을 고칠 때는 그림을 넣은 차례대로 번호를 부르고, 번호와 그림이 하나씩 맞는지 봅니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
3. 글이 짧으면 자동 글 다듬기를 켜 두고, 자세히 적었으면 끕니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
4. 크기를 적습니다. 안 적으면 모델이 글을 보고 정합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)
5. 결과를 되도록 비슷하게 다시 뽑고 싶으면 시드 숫자를 고정합니다. 똑같이 나온다는 약속은 아닙니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)

## 프롬프트의 뼈대

```text
提示词 = 主体（主体描述）+ 场景（场景描述）+ 风格（定义风格）+ 镜头语言 + 氛围词 + 细节修饰 // Prompt = Subject + Setting + Style + Camera + Atmosphere + Detail modifiers
```

프롬프트 = 주인공(생김새와 움직임) + 장소(안팎, 계절, 날씨) + 화풍 + 카메라(크기, 각도, 렌즈) + 분위기 + 자잘한 것(빛의 자리, 소품). 짧게 쓸 때는 「주인공 + 장소 + 화풍」만으로 됩니다. 이 가이드는 첫머리에 옛 완(Wan) 글→그림 V1과 V2 용이라고 적어 둔 글입니다. 다만 글→그림 안내가 큐원 이미지에도 이 가이드를 보라고 합니다. 3.0이나 2.1이나 2.7을 위한 가이드는 따로 없습니다. (알리윈(중문) 공식 틀을 줄여 옮김) [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)

## 영문으로 쓸 때

- 그림은 Image 1, Image 2처럼 부르거나 \[Image 1\]처럼 대괄호로 감쌉니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide)
- 프롬프트는 영문이나 중문 간체로 씁니다. 다른 말은 결과가 들쭉날쭉할 수 있습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide)
- 네거티브 프롬프트 항목이 없으므로 빼고 싶은 것도 글에 적습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide)

## 중문으로 쓸 때

- 그림은 图1, 图2처럼 부르거나 \[图1\]처럼 대괄호로 감쌉니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
- 프롬프트는 중문 간체나 영문으로 씁니다. 다른 말은 결과가 고르지 않을 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)

## 참조를 넣고 부르는 법

- 한 문장 안에서 그림마다 무엇을 가져오는지 적습니다. 공식 예제는 「1번 그림의 여자가 2번 그림의 검은 치마를 입고 3번 그림의 자세로 앉는다」입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
- 선 그림, 깊이 그림, 자세 그림을 넣고 그 모양을 따르라고 적을 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
- 참조 그림은 가로와 세로가 384–2048픽셀일 때 가장 좋다고 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)

## 하지 말라는 것

- 그림 속 글자를 길게 시키지 않습니다. 틀린 글자나 빠진 글자가 나오기 쉽습니다. 제목과 짧은 말만 남깁니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image)
- 참조 그림을 넣을 때 agent 방식 글 다듬기를 고르지 않습니다. 400 오류가 납니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)
- 네거티브 프롬프트 항목(negative\_prompt)에 적지 않습니다. 이 모델은 받지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)

## 가장 좋은 조건

- 글은 뼈대를 갖춰 또렷하고 넉넉하게 적을수록 바라는 그림에 가까워진다고 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)
- 글은 4,500토큰 안으로 씁니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)
- 바탕이 비치는 그림이 필요하면 글에 그렇게 적습니다. 모델이 알아서 골라 뽑습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)

## 다른 모델과 다른 점

- 참조 그림을 10장까지 받습니다. 3.0은 3장까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)
- 속도와 화질과 값이 가장 고른 모델이라고 소개합니다. 으뜸 화질로 권하는 것은 3.0 Pro입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
- 바탕이 비치는 그림(RGBA)을 바로 만듭니다. 다만 한 장을 여러 겹으로 한 번에 나누지는 못합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-2-1-pro)
- 더 싼 Turbo 모델이 따로 있습니다. 참조 그림을 10장까지 받는 것도, 글을 보고 바탕이 비치는 그림을 뽑는 것도 같습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

주인공의 생김새와 움직임을 먼저 적고, 장소, 화풍, 카메라, 분위기, 빛과 소품을 차례로 붙입니다. 그림 속 글자는 따옴표 안에 그대로 적고 짧게 둡니다.

영문

```text
[Subject with features and action], [setting: place, season, weather], [style], [shot size + angle + lens], [mood], [light position, props, fine details]. The text "[exact words]" in [lettering look], placed at [position]. Do not include [what to leave out].
```

중문

```text
[主体：特征与动作]，[场景：地点、季节、天气]，[风格]，[景别+视角+镜头]，[氛围词]，[光源位置、道具、细节]。画面文字“[准确文字]”，[字体样子]，位于[位置]。不要出现[要排除的内容]。
```

### 참조→이미지

그림마다 가져올 것을 하나씩 적고, 장소와 빛, 꼭 같아야 할 것, 가져오지 않을 것을 차례로 적습니다.

영문

```text
Take the person from Image 1, the [garment] from Image 2 and the pose from Image 3, and make one photo at [place] in [light]. [The face and hair] must match Image 1. Do not bring over [what to leave out].
```

중문

```text
用图1的人、图2的[衣服]、图3的姿势，合成一张在[地点]、[光线]下的照片。[脸和发型]要和图1一样。不要带入[不需要的东西]。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 글이 넘쳤을 때의 처리와 네거티브 프롬프트 항목의 한도가 큐원클라우드 문서에만 있습니다. 넘친 토큰은 잘리고, 네거티브 프롬프트는 500글자까지입니다. 중문과 영문 API 참조에는 두 값이 없습니다. | 중문 2026-12-04, 영문 2026-12-11, 큐원클라우드는 고친 날이 없습니다. 값이 부딪치지는 않고 한쪽에만 적혀 있습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Qwen-Image-2.1-Pro, 알리윈 백련 API(중문 문서 · help.aliyun.com) (값 36개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁하면 바탕이 비치는 그림(RGBA)도 뽑는다고 모델 소개 페이지에 적혀 있습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-2-1-pro) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체와 영문을 받는다고 적혀 있습니다. 다른 말로 쓰면 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 그림 한 장을 여러 겹(레이어)으로 나누려면: 한 번에 여러 겹으로 나누지 못합니다. 물건을 하나씩 뽑아 볼 수 있다고 합니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-2-1-pro) |
| 조건에 따라 달라지는 값 | 고칠 자리를 짚어 주고 싶으면: 동그라미, 손으로 그린 표시, 따로 만든 마스크로 고칠 자리를 알려 줄 수 있다고 모델 소개 페이지에 적혀 있습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-2-1-pro) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF. 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 图1 · 图2, 또는 \[图1\] · \[图2\] | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 짧은 글이면 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 그림 고치기 안내와 API 참조 모두 가로와 세로를 각각 384–2048픽셀로 권합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |

</details>

<details><summary>Qwen-Image-2.1-Pro, 알리바바 클라우드 API(영문 문서 · alibabacloud.com) (값 35개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁하면 바탕이 비치는 그림(RGBA)도 뽑는다고 모델 소개 페이지에 적혀 있습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-2-1-pro) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체나 영문으로 쓰라고 권합니다. 다른 말은 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 그림 한 장을 여러 겹(레이어)으로 나누려면: 한 번에 여러 겹으로 나누지 못합니다. 물건을 하나씩 뽑아 볼 수 있다고 합니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-2-1-pro) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF. 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2, 또는 \[Image 1\] · \[Image 2\] | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 짧은 글이면 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 그림 고치기 안내와 API 참조 모두 가로와 세로를 각각 384–2048픽셀로 권합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |

</details>

<details><summary>Qwen-Image-2.1-Pro, 큐원클라우드 API(영문 문서 · docs.qwencloud.com) (값 37개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 길이 한도를 넘기면 | 잘립니다. 넘친 토큰은 버려집니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 글을 꼭 하나 넣어야 합니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁하면 바탕이 비치는 그림(RGBA)도 뽑는다고 모델 소개 페이지에 적혀 있습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/models/qwen-image-2-1-pro) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 글을 꼭 하나 함께 넣어야 합니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체나 영문으로 쓰라고 권합니다. 다른 말은 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 그림 한 장을 여러 겹(레이어)으로 나누려면: 한 번에 여러 겹으로 나누지 못합니다. 물건을 하나씩 뽑아 볼 수 있다고 합니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/models/qwen-image-2-1-pro) |
| 조건에 따라 달라지는 값 | 그림을 여러 장 넣으면: 크기를 안 적으면 글을 보고 해상도를 정합니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF(움직이는 GIF는 첫 장만). 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 화면 비율 | 1:8에서 8:1 사이면 됩니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2 · Image 3 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 글이 짧거나 설명이 모자랄 때 결과를 크게 높일 수 있다고 합니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |

</details>

<details><summary>Qwen-Image-2.1-Turbo, 알리윈 백련 API(중문 문서 · help.aliyun.com) (값 34개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 투명한 그림을 바로 뽑고, 만들기와 고치기를 한 모델이 한다고 모델 소개 페이지에 적혀 있습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-2-1-turbo) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체와 영문을 받는다고 적혀 있습니다. 다른 말로 쓰면 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF. 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 图1 · 图2, 또는 \[图1\] · \[图2\] | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 짧은 글이면 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 그림 고치기 안내와 API 참조 모두 가로와 세로를 각각 384–2048픽셀로 권합니다 | 참조→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) |

</details>

<details><summary>Qwen-Image-2.1-Turbo, 알리바바 클라우드 API(영문 문서 · alibabacloud.com) (값 34개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) 바탕이 비치는 그림을 바라면: 글을 보고 보통 그림이나 투명 채널이 든 그림을 알아서 고른다고 적혀 있습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 오류가 납니다. 글은 꼭 하나만 넣어야 합니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체나 영문으로 쓰라고 권합니다. 다른 말은 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF. 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2, 또는 \[Image 1\] · \[Image 2\] | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 짧은 글이면 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 그림 고치기 안내와 API 참조 모두 가로와 세로를 각각 384–2048픽셀로 권합니다 | 참조→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) |

</details>

<details><summary>Qwen-Image-2.1-Turbo, 큐원클라우드 API(영문 문서 · docs.qwencloud.com) (값 36개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 프롬프트 길이 한도 | 4,500토큰 안을 권합니다. 토큰은 글자 수가 아니고, 글자로 바꾸는 세는 법은 공식 글에 없습니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 길이 한도를 넘기면 | 잘립니다. 넘친 토큰은 버려집니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 참조 그림 수 | 1–10장 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 참조를 모두 합친 수 | 그림 10장까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 끄면: 생각하기(enable\_thinking)도 함께 안 듣습니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 크기(size)를 안 적으면: 크기를 모델이 글을 보고 알아서 정합니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 생각하기(enable\_thinking) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 다만 자동 글 다듬기가 켜져 있을 때만 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기를 더 꼼꼼히 시키려면: 글 다듬기 방식(prompt\_extend\_mode)을 agent로 바꿉니다. 안 적으면 direct입니다. 그림을 넣을 때는 agent를 못 씁니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 글을 꼭 하나 넣어야 합니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) 바탕이 비치는 그림을 바라면: 글을 보고 보통 그림이나 투명 채널이 든 그림을 알아서 고른다고 적혀 있습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 조건에 따라 달라지는 값 | 아무 설정도 안 하면: 글을 자동으로 다시 씁니다(prompt\_extend). 끄려면 false로 적습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 그림만 넣고 글을 비우면: 글을 꼭 하나 함께 넣어야 합니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 한국어처럼 다른 말로 프롬프트를 쓰면: 중문 간체나 영문으로 쓰라고 권합니다. 다른 말은 결과가 들쭉날쭉할 수 있다고 합니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 바탕이 비치는 그림을 바라면: 글로 부탁합니다. 글을 보고 보통 그림이나 바탕이 비치는 그림을 알아서 고릅니다. 배경을 고르는 항목(background)은 없습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 조건에 따라 달라지는 값 | 그림을 여러 장 넣으면: 크기를 안 적으면 글을 보고 해상도를 정합니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 함께 쓸 수 없는 것 | 이 모델과 negative\_prompt 항목 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 함께 쓸 수 없는 것 | 이 모델과 배경을 고르는 항목(background). OpenAI 호환 방식에서 받지 않습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 함께 쓸 수 없는 것 | 참조 그림과 agent 방식 글 다듬기(prompt\_extend\_mode=agent). 넣으면 400 오류 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 함께 쓸 수 없는 것 | 이 모델과 마스크 항목, 파일을 바로 올리는 방식(multipart). OpenAI 호환 방식에서 받지 않습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 넣을 그림 파일 | JPG · JPEG · PNG · BMP · TIFF · WEBP · GIF(움직이는 GIF는 첫 장만). 가로와 세로 1–8000픽셀, 긴 변과 짧은 변이 10대 1 안, 한 장 10MB까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 넣을 그림 파일 | GIF를 넣으면: 움직이는 GIF는 첫 장만 씁니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 만들 수 있는 해상도 | 가로 곱하기 세로가 512×512에서 2048×2048 사이 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 만들 수 있는 해상도 | 파일 형식: 주소로 받으면 PNG 그림입니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) |
| 화면 비율 | 1:8에서 8:1 사이면 됩니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 한 번에 만드는 개수 | URL로 받으면 1–6장(기본 1장)입니다. b64\_json으로 받으면 동기 호출에서만 1장입니다 |  | 공식 문서 | [큐원클라우드 1](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) [큐원클라우드 2](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2 · Image 3 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |
| 공식이 권하는 값 | 짧거나 두루뭉술한 글이면 자동 글 다듬기를 켜고, 자세히 적었거나 빨리 받아야 하면 끄기를 권합니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 2K로 뽑을 때의 크기: 1:1은 2048×2048, 16:9는 2688×1536, 9:16은 1536×2688, 4:3은 2368×1728, 3:4는 1728×2368을 권합니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 그림을 고칠 때의 자동 글 다듬기: 글이 짧거나 설명이 모자랄 때 결과를 크게 높일 수 있다고 합니다 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/image-editing) |
| 공식이 권하는 값 | 참조 그림은 가로와 세로 384–2048픽셀 | 참조→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) |

</details>

## 읽은 공식 문서

- [千问-图像生成与编辑 API参考](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference)
- [千问-图像编辑Qwen-Image-Edit(그림 고치기 안내)](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide)
- [文本生成图像(글→그림 안내)](https://help.aliyun.com/zh/model-studio/text-to-image)
- [文生图Prompt指南(글→그림 프롬프트 가이드)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)
- [Qwen-Image Generation and Editing API Reference](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference)
- [Qwen-Image-Edit](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide)
- [Text-to-image](https://www.alibabacloud.com/help/en/model-studio/text-to-image)
- [Text-to-image prompt guide](https://www.alibabacloud.com/help/en/model-studio/text-to-image-prompt)
- [Qwen synchronous(큐원클라우드 API 참조 · 글→그림)](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image)
- [Qwen(큐원클라우드 API 참조 · 고치기)](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing)
- [Text-to-image(큐원클라우드 프롬프트 가이드)](https://docs.qwencloud.com/developer-guides/accuracy-tuning/image-generation)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
