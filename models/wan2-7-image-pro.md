# Wan2.7-Image-Pro

각 회사와 관계없는 비공식 정리입니다.

완(Wan) 그림 모델의 최상위 모델입니다(2026년 4월 1일). 참조 그림을 9장까지 받고, 글만 넣으면 4K까지, 이어지는 그림을 한 번에 12장까지 만듭니다.

알리바바, 이미지 모델, 2026년 4월 1일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 프롬프트는 영문과 중문을 받는다고만 적혀 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/wan2-7-image-pro.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 5,000글자까지이고 꼭 지켜야 하는 한도입니다. 한자, 영문 글자, 숫자, 기호를 모두 1글자로 셉니다. 넘친 뒷부분은 자동으로 잘려 나갑니다. | 어느 그림의 무엇을 어디에 쓰는지 적고, 넣은 차례대로 중문은 图1, 영문은 Image 1로 부릅니다. 바꿀 것과 그대로 둘 것을 함께 적습니다. 네거티브 프롬프트 항목이 없으므로 빼고 싶은 것도 글에 적습니다. | 참조 그림은 9장까지입니다. 그림을 넣으면 4K가 2K로 줄고 생각하기(thinking) 기능도 쓸 수 없습니다. 나오는 비율은 마지막에 넣은 그림을 따릅니다. 고칠 자리는 그림 한 장에 네모 2개까지 찍습니다. | 권하는 장 수는 공식 글에 없습니다. 그림은 가로와 세로 240–8000픽셀이고 한 장이 20MB 까지입니다. 투명 정보가 든 PNG는 받지 않습니다. 다른 비율로 뽑으려면 가로와 세로 픽셀을 적습니다. |
| 글→이미지 | 「참조→이미지」과 같습니다. | 중문과 영문을 받는다고 적혀 있습니다. 네거티브 프롬프트 항목이 없으므로 빼고 싶은 것도 글에 적습니다. 글을 자동으로 고쳐 쓰는 기능은 없고, 대신 생각하기(thinking) 기능이 기본으로 켜져 있습니다. | 참조 그림을 넣지 않는 방식입니다. 4K는 그림을 안 넣고 여러 장 묶음도 끈 때만 됩니다. 묶음을 켜면 2K 까지로 줄고, 생각하기와 색 지정을 못 씁니다. 장 수를 안 적으면 12장까지 나올 수 있습니다. | 4K로 뽑을 때 1:1은 4096×4096, 16:9는 4096×2304를 권합니다. 크기를 이름으로만 적으면 정사각형으로 나옵니다. 색을 지정할 때는 8가지를 권합니다. 그림 속 글자는 짧게 둡니다. |

## 공식이 말하는 만드는 차례

1. 처음이면 「주인공 + 장소 + 화풍」으로 짧게 적고, 익숙해지면 카메라와 분위기와 자잘한 것을 붙입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)
2. 그림을 고칠 때는 넣은 차례대로 번호를 부르고, 번호와 그림이 하나씩 맞는지 봅니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-edit)
3. 자리를 정확히 고쳐야 하면 그림에 네모를 쳐 줍니다. 한 장에 2개까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
4. 장 수를 정합니다. 성공한 장 수만큼 돈이 듭니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)

## 프롬프트의 뼈대

```text
提示词 = 主体（主体描述）+ 场景（场景描述）+ 风格（定义风格）+ 镜头语言 + 氛围词 + 细节修饰 // Prompt = Subject + Setting + Style + Camera + Atmosphere + Detail modifiers
```

프롬프트 = 주인공(생김새와 움직임) + 장소(안팎, 계절, 날씨) + 화풍 + 카메라(크기, 각도, 렌즈) + 분위기 + 자잘한 것(빛의 자리, 소품). 짧게 쓸 때는 「주인공 + 장소 + 화풍」만으로 됩니다. (알리윈(중문) 공식 틀을 줄여 옮김) [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)

## 영문으로 쓸 때

- 그림은 Image 1, Image 2처럼 부르거나 \[Image 1\]처럼 대괄호로 감쌉니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-edit)

## 중문으로 쓸 때

- 그림은 图1, 图2처럼 부르거나 \[图1\]처럼 대괄호로 감쌉니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-edit)

## 참조를 넣고 부르는 법

- 어느 그림의 무엇을 어느 그림의 어디에 놓는지 한 문장으로 적습니다. 공식 예제는 「2번 그림의 낙서를 1번 그림의 자동차에 뿌린다」입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 네모를 친 자리에 놓을 때는 주변의 장면과 빛에 자연스럽게 어울리게 하라고 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 여러 장이면 마지막에 넣은 그림의 비율로 나옵니다. 바라는 비율의 그림을 맨 뒤에 넣습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)

## 하지 말라는 것

- 네거티브 프롬프트 항목(negative\_prompt)과 자동 글 다듬기(prompt\_extend)를 쓰지 않습니다. 둘 다 받지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image)
- 여러 장 묶음을 켜고 장 수를 비워 두지 않습니다. 안 적으면 12장까지 나올 수 있어 12장 값이 들 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 참조 그림을 넣고 4K를 바라지 않습니다. 2K까지만 됩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 투명 정보(알파 채널)가 든 PNG는 넣지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)

## 가장 좋은 조건

- 이어지는 그림 묶음은 무엇이 똑같아야 하는지 먼저 적고, 첫째 장과 둘째 장처럼 장마다 나눠 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 색을 맞춰야 하면 색 번호 3–10개를 넣습니다. 8개를 권합니다. 색마다 적은 몫을 모두 더해 꼭 100%가 되어야 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 글은 넉넉하고 또렷할수록 바라는 그림에 가까워진다고 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)

## 다른 모델과 다른 점

- 4K를 뽑는 알리바바 그림 모델입니다. 큐원 이미지는 2K 까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/image-model)
- 참조 그림 9장, 네모 쳐서 고치기, 같은 인물로 여러 장 만들기가 됩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/image-model)
- 네거티브 프롬프트 항목과 자동 글 다듬기가 없고 대신 생각하기(thinking\_mode)가 있습니다. 생각하기는 그림을 안 넣고 여러 장 묶음을 끈 때만 듣습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- 표준 모델 wan2.7-image는 값이 더 싸지만 4K가 없고 2K까지만 나옵니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)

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

어느 그림의 무엇을 어느 그림의 어디로 옮기는지 적고, 그대로 둘 것을 적습니다. 바라는 비율의 그림을 맨 뒤에 넣습니다.

영문

```text
Place the [alarm clock] from Image 1 [beside the vase on the table] in Image 2. Keep [the scene, the light, the other objects] unchanged and blend it in naturally. Leave out [what should not carry over].
```

중문

```text
把图1的[闹钟]放在图2的[餐桌花瓶旁边]，[场景、光线、其他物品]保持不变，融合自然。不要带入[不需要的内容]。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 참조를 부르는 형식이 다릅니다. 중문은 띄어쓰기 없이 图1, 영문은 한 자리 띄운 Image 1로 적습니다. 두 말 모두 대괄호로 감싸도 됩니다. | 중문 2026-12-01, 영문 2026-12-11입니다. 값의 차이는 없습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-edit) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-edit) |
| 한도 값은 세 문서가 모두 같습니다. 5,000글자, 그림 9장, 한 장 20MB, 한 변 240–8000픽셀입니다. | 중문 API 참조 2026-11-18, 영문 2026-12-11, 큐원클라우드는 고친 날이 없습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>알리윈 백련 API(중문 문서 · help.aliyun.com) (값 34개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 5,000글자까지. 한자 · 영문 글자 · 숫자 · 기호를 모두 1글자로 셉니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 잘립니다. 5,000글자 뒤는 버려집니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 참조 그림 수 | 1–9장 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 9장까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣거나 여러 장 묶음으로 뽑으면: 4K는 그림을 안 넣고 묶음도 끈 때만 됩니다. 그림을 넣거나 묶음을 켜면 2K 까지로 줄어듭니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 여러 장 묶음(enable\_sequential=true)을 켜면: 장 수 항목(n)이 「많아야 몇 장」이라는 뜻으로 바뀝니다. 1–12장 사이로 적고, 안 적으면 12장까지 나올 수 있습니다. 실제 장 수는 모델이 정합니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 요금 계산: 성공한 장 수만큼 듭니다. 묶음을 켜고 장 수를 안 적으면 12장 값까지 나올 수 있습니다(직접 계산한 값) |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 여러 장 묶음을 켜면: 생각하기(thinking\_mode)와 색 지정(color\_palette)을 못 씁니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K · 4K로만 적으면: 정사각형으로 나옵니다. 다른 비율은 가로와 세로 픽셀을 적어야 합니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다. 대신 여러 장 묶음을 끈 때 생각하기(thinking\_mode)로 화질을 높일 수 있다고 합니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 조건에 따라 달라지는 값 | 생각하기(thinking\_mode) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 묶음을 켜거나 그림을 넣으면 안 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 색을 지정하려면(묶음을 끈 때만 된다): 색을 3–10가지 적고, 색마다 몫을 25.00%처럼 소수점 아래 두 자리까지 적습니다. 몫을 모두 더해 100.00%가 되어야 합니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K로만 적으면: 나오는 비율이 넣은 그림을 따릅니다. 여러 장이면 마지막 그림을 따릅니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 고칠 자리를 네모(bbox\_list)로 찍어 주면: 그림 한 장에 네모를 2개까지 칩니다. 네모 목록의 길이는 넣은 그림 수와 같아야 하고, 고치지 않는 그림 자리에는 빈 목록을 넣습니다. 네모는 원본 그림의 픽셀로 왼쪽 위와 오른쪽 아래 점을 적습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 생각하기(thinking\_mode)가 안 듣습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-edit) |
| 함께 쓸 수 없는 것 | 4K와 참조 그림, 4K와 여러 장 묶음 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 함께 쓸 수 없는 것 | 크기를 이름(1K, 2K 같은 말)으로 적는 것과 가로세로 픽셀로 적는 것. 한꺼번에 못 적습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명 정보가 든 것은 안 받습니다) · BMP · WEBP. 가로와 세로 240–8000픽셀, 1:8–8:1, 한 장 20MB까지 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 묶음을 끄면(기본): 1K · 2K(기본값) · 4K, 또는 가로 곱하기 세로가 768×768–4096×4096 안 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 묶음을 켜면: 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048, 4K는 4096×4096 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 글→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로(픽셀로 적을 때) |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | 묶음을 끄면(기본): 1–4장(안 적으면 1장) |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | 묶음을 켜면: 많아야 몇 장인지를 1–12장 사이로 정합니다(안 적으면 12장). 실제 장 수는 모델이 그 안에서 정합니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 图1 · 图2, 또는 \[图1\] · \[图2\] | 참조→이미지 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-edit) |
| 공식이 권하는 값 | 색을 지정할 때: 색은 8가지를 권합니다 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 묶음을 끄고 4K로 뽑을 때의 크기: 1:1은 4096×4096, 16:9는 4096×2304, 9:16은 2304×4096, 4:3은 4096×3072, 3:4는 3072×4096을 권합니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/text-to-image) |

</details>

<details><summary>알리바바 클라우드 API(영문 문서 · alibabacloud.com) (값 34개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 5,000글자까지. 한자 · 영문 글자 · 숫자 · 기호를 모두 1글자로 셉니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 길이 한도를 넘기면 | 잘립니다. 5,000글자 뒤는 버려집니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 참조 그림 수 | 1–9장 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 참조를 모두 합친 수 | 그림 9장까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣거나 여러 장 묶음으로 뽑으면: 4K는 그림을 안 넣고 묶음도 끈 때만 됩니다. 그림을 넣거나 묶음을 켜면 2K 까지로 줄어듭니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 여러 장 묶음(enable\_sequential=true)을 켜면: 장 수 항목(n)이 「많아야 몇 장」이라는 뜻으로 바뀝니다. 1–12장 사이로 적고, 안 적으면 12장까지 나올 수 있습니다. 실제 장 수는 모델이 정합니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 요금 계산: 성공한 장 수만큼 듭니다. 묶음을 켜고 장 수를 안 적으면 12장 값까지 나올 수 있습니다(직접 계산한 값) |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 여러 장 묶음을 켜면: 생각하기(thinking\_mode)와 색 지정(color\_palette)을 못 씁니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K · 4K로만 적으면: 정사각형으로 나옵니다. 다른 비율은 가로와 세로 픽셀을 적어야 합니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다. 대신 여러 장 묶음을 끈 때 생각하기(thinking\_mode)로 화질을 높일 수 있다고 합니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 조건에 따라 달라지는 값 | 생각하기(thinking\_mode) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 묶음을 켜거나 그림을 넣으면 안 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 색을 지정하려면(묶음을 끈 때만 된다): 색을 3–10가지 적고, 색마다 몫을 25.00%처럼 소수점 아래 두 자리까지 적습니다. 몫을 모두 더해 100.00%가 되어야 합니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K로만 적으면: 나오는 비율이 넣은 그림을 따릅니다. 여러 장이면 마지막 그림을 따릅니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 고칠 자리를 네모(bbox\_list)로 찍어 주면: 그림 한 장에 네모를 2개까지 칩니다. 네모 목록의 길이는 넣은 그림 수와 같아야 하고, 고치지 않는 그림 자리에는 빈 목록을 넣습니다. 네모는 원본 그림의 픽셀로 왼쪽 위와 오른쪽 아래 점을 적습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 생각하기(thinking\_mode)가 안 듣습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-edit) |
| 함께 쓸 수 없는 것 | 4K와 참조 그림, 4K와 여러 장 묶음 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 함께 쓸 수 없는 것 | 크기를 이름(1K, 2K 같은 말)으로 적는 것과 가로세로 픽셀로 적는 것. 한꺼번에 못 적습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명 정보가 든 것은 안 받습니다) · BMP · WEBP. 가로와 세로 240–8000픽셀, 1:8–8:1, 한 장 20MB까지 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 묶음을 끄면(기본): 1K · 2K(기본값) · 4K, 또는 가로 곱하기 세로가 768×768–4096×4096 안 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 묶음을 켜면: 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048, 4K는 4096×4096 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 글→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로(픽셀로 적을 때) |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | 묶음을 끄면(기본): 1–4장(안 적으면 1장) |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 한 번에 만드는 개수 | 묶음을 켜면: 많아야 몇 장인지를 1–12장 사이로 정합니다(안 적으면 12장). 실제 장 수는 모델이 그 안에서 정합니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2, 또는 \[Image 1\] · \[Image 2\] | 참조→이미지 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-edit) |
| 공식이 권하는 값 | 색을 지정할 때: 색은 8가지를 권합니다 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference) |
| 공식이 권하는 값 | 묶음을 끄고 4K로 뽑을 때의 크기: 1:1은 4096×4096, 16:9는 4096×2304, 9:16은 2304×4096, 4:3은 4096×3072, 3:4는 3072×4096을 권합니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/text-to-image) |

</details>

<details><summary>큐원클라우드 API(영문 문서 · docs.qwencloud.com) (값 36개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 5,000글자까지. 한자 · 영문 글자 · 숫자 · 기호를 모두 1글자로 셉니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 길이 한도를 넘기면 | 잘립니다. 5,000글자 뒤는 버려집니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 네거티브 프롬프트 | 항목을 안 받습니다. 빼고 싶은 것은 프롬프트 글에 적습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 참조 그림 수 | 1–9장 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 참조를 모두 합친 수 | 그림 9장까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣거나 여러 장 묶음으로 뽑으면: 4K는 그림을 안 넣고 묶음도 끈 때만 됩니다. 그림을 넣거나 묶음을 켜면 2K 까지로 줄어듭니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 여러 장 묶음(enable\_sequential=true)을 켜면: 장 수 항목(n)이 「많아야 몇 장」이라는 뜻으로 바뀝니다. 1–12장 사이로 적고, 안 적으면 12장까지 나올 수 있습니다. 실제 장 수는 모델이 정합니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 요금 계산: 성공한 장 수만큼 듭니다. 묶음을 켜고 장 수를 안 적으면 12장 값까지 나올 수 있습니다(직접 계산한 값) |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 여러 장 묶음을 켜면: 생각하기(thinking\_mode)와 색 지정(color\_palette)을 못 씁니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K · 4K로만 적으면: 정사각형으로 나옵니다. 다른 비율은 가로와 세로 픽셀을 적어야 합니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다. 대신 여러 장 묶음을 끈 때 생각하기(thinking\_mode)로 화질을 높일 수 있다고 합니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 조건에 따라 달라지는 값 | 생각하기(thinking\_mode) 항목을 안 적으면: 켜진 채로 돕니다(기본값). 묶음을 켜거나 그림을 넣으면 안 듣습니다. 그림이 나아지는 대신 시간이 더 걸립니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: 공식 글은 중문과 영문을 받는다고만 적었습니다. 한국어가 되는지는 적혀 있지 않습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 글을 꼭 하나 넣어야 합니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 색을 지정하려면(묶음을 끈 때만 된다): 색을 3–10가지 적고, 색마다 몫을 25.00%처럼 소수점 아래 두 자리까지 적습니다. 몫을 모두 더해 100.00%가 되어야 합니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 크기를 1K · 2K로만 적으면: 나오는 비율이 넣은 그림을 따릅니다. 여러 장이면 마지막 그림을 따릅니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 고칠 자리를 네모(bbox\_list)로 찍어 주면: 그림 한 장에 네모를 2개까지 칩니다. 네모 목록의 길이는 넣은 그림 수와 같아야 하고, 고치지 않는 그림 자리에는 빈 목록을 넣습니다. 네모는 원본 그림의 픽셀로 왼쪽 위와 오른쪽 아래 점을 적습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 생각하기(thinking\_mode)가 안 듣습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 조건에 따라 달라지는 값 | 자동 글 다듬기(prompt\_extend)를 바라면: 이 모델에는 없습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/wan-image-editing) |
| 조건에 따라 달라지는 값 | 글을 비우거나 여럿으로 나눠 넣으면: 글을 꼭 하나 넣어야 합니다. 글 하나에 그림은 9장까지 붙습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 함께 쓸 수 없는 것 | 4K와 참조 그림, 4K와 여러 장 묶음 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 함께 쓸 수 없는 것 | 크기를 이름(1K, 2K 같은 말)으로 적는 것과 가로세로 픽셀로 적는 것. 한꺼번에 못 적습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명 정보가 든 것은 안 받습니다) · BMP · WEBP. 가로와 세로 240–8000픽셀, 1:8–8:1, 한 장 20MB까지 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소나 글자로 바꾼 형식(Base64)로 넣습니다. SDK 예제에는 내 컴퓨터의 파일 경로도 있습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 만들 수 있는 해상도 | 묶음을 끄면(기본): 1K · 2K(기본값) · 4K, 또는 가로 곱하기 세로가 768×768–4096×4096 안 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 만들 수 있는 해상도 | 묶음을 켜면: 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048, 4K는 4096×4096 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 글→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 만들 수 있는 해상도 | 1K · 2K(기본값), 또는 가로 곱하기 세로가 768×768–2048×2048 안 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 만들 수 있는 해상도 | 크기를 이름으로 적으면: 1K는 1024×1024, 2K는 2048×2048 만큼의 넓이입니다. 실제로 나온 픽셀은 조금 다를 수 있습니다 | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 화면 비율 | 1:8에서 8:1 사이면 마음대로(픽셀로 적을 때) |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 한 번에 만드는 개수 | 묶음을 끄면(기본): 1–4장(안 적으면 1장) |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 한 번에 만드는 개수 | 묶음을 켜면: 많아야 몇 장인지를 1–12장 사이로 정합니다(안 적으면 12장). 실제 장 수는 모델이 그 안에서 정합니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 글에서 참조를 부르는 법 | 넣은 차례대로 번호를 붙입니다. 예시로 든 형식은 Image 1 · Image 2(소문자로 적은 예제도 있습니다) | 참조→이미지 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/wan-image-editing) |
| 공식이 권하는 값 | 색을 지정할 때: 색은 8가지를 권합니다 |  | 권장 | [큐원클라우드](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous) |
| 공식이 권하는 값 | 묶음을 끄고 4K로 뽑을 때의 크기: 1:1은 4096×4096, 16:9는 4096×2304, 9:16은 2304×4096, 4:3은 4096×3072, 3:4는 3072×4096을 권합니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |
| 공식이 권하는 값 | 그림 속 글자는 짧게(제목이나 짧은 말만). 긴 글은 틀린 글자가 나오기 쉽습니다 | 글→이미지 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/image-generation/text-to-image) |

</details>

## 읽은 공식 문서

- [万相-图像生成与编辑2.7 API参考](https://help.aliyun.com/zh/model-studio/wan-image-generation-and-editing-api-reference)
- [图像编辑-万相2.5至2.7(그림 고치기 안내)](https://help.aliyun.com/zh/model-studio/wan-image-edit)
- [文本生成图像(글→그림 안내)](https://help.aliyun.com/zh/model-studio/text-to-image)
- [文生图Prompt指南(글→그림 프롬프트 가이드)](https://help.aliyun.com/zh/model-studio/text-to-image-prompt)
- [Wan Image Generation and Editing 2.7 API Reference](https://www.alibabacloud.com/help/en/model-studio/wan-image-generation-and-editing-api-reference)
- [Image Editing - Wan2.5 to 2.7](https://www.alibabacloud.com/help/en/model-studio/wan-image-edit)
- [Text-to-image](https://www.alibabacloud.com/help/en/model-studio/text-to-image)
- [Wan 2.7 synchronous(큐원클라우드 API 참조)](https://docs.qwencloud.com/api-reference/image-generation/wan27-image-gen-edit/synchronous)
- [Image editing - Wan2.7/2.6/2.5(큐원클라우드)](https://docs.qwencloud.com/developer-guides/image-generation/wan-image-editing)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
