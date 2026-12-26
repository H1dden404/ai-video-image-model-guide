# FLUX 3.1 Image

각 회사와 관계없는 비공식 정리입니다.

블랙 포레스트 랩스의 이미지 모델로, 참조 10장과 마스크와 자리 상자로 고치고 4K(1,680만 픽셀)까지 만듭니다.

블랙 포레스트 랩스, 이미지 모델, 2026년 12월 3일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/flux-3-1-image.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 글자 한도와 넘으면 어떻게 되는지는 공식 글에 없습니다. 참조를 넣는다고 글자 수가 준다는 말도 없습니다. 자리를 잡는 상자의 설명만 하나에 1,000글자까지로 정해져 있습니다. | image 1, image 2처럼 늘 같은 말로 부르고 그림마다 무엇을 내놓는지 적습니다. 「합쳐 줘」라고만 쓰지 말고 서로 어떻게 놓이는지 적습니다. | 그림만 10장까지, 한 장에 20MB까지 넣습니다. 마스크를 넣으면 참조가 9장으로 줄고, 마스크는 첫 그림에만 걸립니다. 영상과 소리는 넣을 수 없습니다. | 중심 장면을 첫 자리에 두라고 권합니다. 마스크 없이 글로만 고칠 때는 비율과 해상도를 모두 match\_first\_image로 두면 손대지 않은 곳이 지켜집니다. 여러 참조에는 quality를 권합니다. |
| 글→이미지 | 글자 한도와 넘으면 어떻게 되는지는 공식 글에 없습니다. 길 필요는 없고 또렷해야 한다고 합니다. 자리를 잡는 상자의 설명만 하나에 1,000글자까지로 정해져 있습니다. | 첫 문장에서 그림의 종류와 매체를 정합니다. masterpiece 같은 칭찬 낱말은 빼고 빛이 나는 곳과 방향을 적습니다. 하지 말라는 말은 바라는 모습으로 바꿔 적습니다. | 글만 넣는 방식이라 참조는 없습니다. 자리를 잡는 상자는 32개까지 넣습니다. 크기를 hd, fhd, qhd, uhd 가운데서 고르면 비율이 16:9로 묶입니다. | 글자 그림, 고운 세부, 4K에는 quality(기본)를, 많이 빨리 만들 때는 fast를 쓰라고 권합니다. 픽셀로 직접 정하면 16,822,272픽셀, 비율 8:1까지 됩니다. |

## 공식이 말하는 만드는 차례

1. 첫 문장에서 그림의 종류와 매체를 정합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
2. 다음에 주인공과 하는 일을 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
3. 이어서 장소와 주변을 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
4. 빛의 나는 곳, 방향, 세기, 색을 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
5. 찍는 크기, 각도, 렌즈와 작은 세부로 마무리합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
6. 간단한 글로 시작해 맞은 것과 틀린 것을 보고 한 번에 중요한 것 하나씩 고칩니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_basics.md)

## 프롬프트의 뼈대

```text
[Subject], [location], [style], [camera settings], [lighting], [colors], [effect], [additional elements]
```

주인공, 장소, 화풍, 카메라, 빛, 색, 효과, 덧붙일 것 차례로 채웁니다. 꼭 지킬 틀이 아니라 시작점이고 맞지 않는 부분은 건너뜁니다. FLUX 3 Image를 놓고 쓴 글입니다. (블랙 포레스트 랩스 공식 틀을 줄여 옮김) [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_basics.md)

## 영문으로 쓸 때

- masterpiece, beautiful 같은 칭찬 낱말을 빼고 화면에서 손으로 짚을 수 있는 것만 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_basics.md)
- 다른 나라 글자를 넣을 때는 영문 글 안에 그 글자를 그대로 따옴표로 넣습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_basics.md)
- no로 시작하는 말 대신 빈 거리, 조용한 길처럼 바라는 모습의 낱말로 바꿉니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_technical.md)

## 참조를 넣고 부르는 법

- 넣은 차례대로 image 1, image 2라고 늘 같은 말로 부릅니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_editing_multi_reference.md)
- 그림마다 주인공, 상품, 장소, 화풍 가운데 무엇을 내놓는지 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_editing_multi_reference.md)
- 조각만 적지 말고 서로 어떻게 놓이는지 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_editing_multi_reference.md)
- 중심 장면을 첫 자리에 둡니다. 비율을 auto나 match\_first\_image로 두면 그 그림의 비율과 구도를 따라갑니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md)
- 자리를 꼭 맞추려면 상자를 쓰고 글에서 \<이름\_1\> 로 가리킵니다. 상자는 자리를 이끌 뿐 픽셀을 잠그지 않습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md)

## 하지 말라는 것

- 「이 그림들을 합쳐 줘」라고만 쓰지 않습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_editing_multi_reference.md)
- 센 효과를 여럿 쌓지 않습니다. 하나나 둘만 씁니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
- 마스크의 회색을 넓게 칠하지 않습니다. 새로 그린 것이 유령처럼 겹칩니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md)

## 가장 좋은 조건

- 한 문장으로 시작하고 결과를 보며 자세히 적습니다. 길 필요는 없고 또렷해야 합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_unified_building.md)
- 글자 그림, 고운 세부, 여러 참조, 4K에는 quality로 만듭니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md)
- 글로만 한 곳을 고칠 때 비율과 해상도를 모두 match\_first\_image로 두면 손대지 않은 곳이 지켜집니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md)
- 제목과 날짜는 줄마다 상자를 하나씩 주고 상자 설명 안에 글자를 따옴표로 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md)
- 바랄 색은 HEX 숫자로 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_editing_single_reference.md)

## 다른 모델과 다른 점

- 마스크의 검은 곳을 원본 픽셀 그대로 잠급니다. GPT Image의 마스크는 안내일 뿐입니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md)
- 픽셀 크기가 16의 배수가 아니어도 됩니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md)
- 상자 32개까지로 놓기, 옮기기, 바꾸기, 지우기를 숫자로 시킵니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

첫 문장에 종류와 매체 → 주인공과 하는 일 → 장소 → 화풍, 카메라, 빛, 색, 효과 → 넣을 글자 차례로 채웁니다. 맞지 않는 부분은 뺍니다. 중문 틀은 공식 영문 틀을 옮긴 것입니다(찾은 공식 글에 중문 틀이 없습니다).

영문

```text
[Image type and medium in one opening sentence]. [Subject] [doing what], [location]. [Style], [camera settings], [lighting: source, direction, quality], [colors], [effect], [additional elements]. [Where] the text reads "[exact words]" in [type style].
```

중문

```text
[一句话说明图片类型和媒介]。[主体][在做什么]，[地点]。[风格]，[相机设置]，[光线：来源、方向、质感]，[色彩]，[效果]，[其他元素]。[位置]的文字为“[文字内容]”，[字体样式]。
```

### 참조→이미지

그림마다 맡은 일과 놓일 자리를 적고, 바꿀 것을 「지금 → 바랄 모습」으로, 지킬 것은 이름을 불러 적습니다. 중심 장면을 image 1로 둡니다.

영문

```text
Place [the subject] from image 2 [position and relation] in [the setting] from image 1, in the style of image 3, [lit by what]. Change [X] from [as it is now] to [as it should be]. Keep [pose, layout, all other named elements] exactly unchanged.
```

중문

```text
将图2的[主体]放到图1的[场景]中[位置和关系]，采用图3的风格，[光线来源]。把[X]从[现状]改为[目标状态]。[姿势、布局、其他点名元素]完全保持不变。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BFL API(영문 문서) (값 42개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 네거티브 프롬프트 항목이 없습니다. 요청 틀의 목록에 없는 항목은 받지 않습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 참조 그림 수 | 1–10장. 마스크를 함께 넣으면 9장까지 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 참조를 모두 합친 수 | 그림과 마스크를 합쳐 10장. 마스크가 열 번째 그림으로 들어갑니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 비율, 해상도, 가로세로를 모두 적지 않으면: 글을 보고 모델이 비율과 크기를 정합니다 | 글→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 가로세로를 픽셀로 정하면: 비율과 해상도 항목은 무시됩니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | hd · fhd · qhd · uhd를 고르면: 비율이 16:9로 묶입니다. 세로로 받으려면 비율에 9:16을 함께 적습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 상자(bounding\_boxes)로 자리를 잡으면: 자리는 0–1 숫자로 \[위, 왼쪽, 아래, 오른쪽\] 차례로 적습니다. 상자 설명은 하나에 1,000글자까지입니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 웹 찾아보기(grounding)를 force로 하면: 늘 웹에서 찾아봅니다. 찾기에 실패하면 그냥 만듭니다. 적지 않으면 찾지 않고(off), auto로 두면 모델이 그때그때 정합니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 거르기 느슨함(safety\_tolerance)은: 0(가장 엄격)\~6이고 적지 않으면 2입니다. 조직의 검토 정책을 승인받지 않으면 4까지만 됩니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 다 만들어지면: 결과 주소가 1시간 뒤 끊깁니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 나오는 형식(output\_format)을 적지 않으면: JPEG로 나옵니다. PNG도 고를 수 있습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 상자(bounding\_boxes)로 자리를 잡으면: 상자 이름은 서로 달라야 하고, 문자로 시작해 문자와 숫자와 밑줄만 씁니다. 글에서는 \<title\_1\> 처럼 꺾쇠로 부릅니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 조건에 따라 달라지는 값 | 상자(bounding\_boxes)로 자리를 잡으면: 상자 이름은 64글자까지입니다. 적지 않으면 차례대로 obj\_N이 붙습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 상자(bounding\_boxes)로 자리를 잡으면: 상자를 1–32개 넣습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 조건에 따라 달라지는 값 | 비율, 해상도, 가로세로를 모두 적지 않으면: 글이나 첫 번째 그림을 보고 모델이 비율과 크기를 정합니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 참조가 10장에서 9장으로 줄어듭니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 마스크를 넣으면: 첫 번째 그림에만 걸리고, 마스크 비율이 첫 그림과 같아야 합니다. 검은 곳은 첫 그림의 픽셀 그대로 남고, 흰 곳은 바뀔 수 있고, 회색은 밝기만큼 섞입니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 조건에 따라 달라지는 값 | 비율과 해상도를 match\_first\_image로 하면: 첫 그림의 크기를 따라갑니다. 25만\~1,682만 픽셀 안에서만 됩니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 조건에 따라 달라지는 값 | 그림을 넣고 상자로 고치면: bbox 대신 from과 tgt\_bbox로 적습니다. 넣은 그림의 물건을 가리킬 때만 src\_bbox를 씁니다. 그대로 두려면 두 상자를 같게, 옮기려면 tgt\_bbox를 새 자리로, 지우려면 tgt\_bbox를 null로 합니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 조건에 따라 달라지는 값 | 상자로 고치면: 자리만 이끌 뿐 픽셀을 그대로 지켜 주지는 않습니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 조건에 따라 달라지는 값 | 흑백 마스크는: 마스크 항목 대신 참조 그림 가운데 한 장으로 보내도 됩니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 함께 쓸 수 없는 것 | 픽셀로 정할 때는 가로와 세로를 둘 다 적어야 합니다. 하나만 적을 수 없습니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 함께 쓸 수 없는 것 | 새로 그릴 상자(from: target)에 원래 자리(src\_bbox)를 함께 적으면 422 오류가 납니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 넣을 그림 파일 | 한 장 20MB까지, 주소나 base64로 넣습니다. 참조 그림의 파일 형식은 적혀 있지 않습니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 넣을 그림 파일 | 마스크는: 주소나 base64로 바꾼 PNG로 넣습니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 만들 수 있는 해상도 | 1MP, 2MP, 4MP, 8MP, 12MP, 16MP, 1k, 2k, 4k(약 1,680만 픽셀), hd 1280×720, fhd 1920×1080, qhd 2560×1440, uhd 3840×2160. 적지 않으면 auto | 글→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 만들 수 있는 해상도 | 직접 정하기 = 250,000–16,822,272픽셀, 짧은 변 177픽셀 이상, 비율 8:1까지. 16의 배수가 아니어도 됩니다 |  | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md) |
| 만들 수 있는 해상도 | 1MP, 2MP, 4MP, 8MP, 12MP, 16MP, 1k, 2k, 4k(약 1,680만 픽셀), hd 1280×720, fhd 1920×1080, qhd 2560×1440, uhd 3840×2160. 적지 않으면 auto. 첫 그림의 픽셀 수를 따르는 match\_first\_image도 있습니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 화면 비율 | 15가지 = 21:9, 2:1, 16:9, 3:2, 7:5, 4:3, 5:4, 1:1, 4:5, 3:4, 5:7, 2:3, 9:16, 1:2, 9:21, 또는 auto | 글→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 화면 비율 | 15가지 = 21:9, 2:1, 16:9, 3:2, 7:5, 4:3, 5:4, 1:1, 4:5, 3:4, 5:7, 2:3, 9:16, 1:2, 9:21, 또는 auto, 첫 그림을 따르는 match\_first\_image | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 글에서는 image 1, image 2라고 부르라고 권합니다 | 참조→이미지 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 글에서 참조를 부르는 법 | 상자로 고칠 때: ref\_image\_0이 첫 그림, ref\_image\_1이 둘째 그림입니다 | 참조→이미지 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 공식이 권하는 값 | 글자 그림 · 고운 세부 · 여러 참조 · 4K에는 quality(기본), 많이 빨리 만들 때는 fast를 씁니다 |  | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md) |
| 공식이 권하는 값 | 상자로 자리를 잡을 때: 상자를 그린 화면과 같은 비율을 함께 적습니다. 상자 자리는 나오는 화면에 맞춰 늘고 줍니다 |  | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 공식이 권하는 값 | 상자로 글자를 넣을 때: 제목과 날짜는 줄마다 상자를 따로 만들고, 넣을 글자를 상자 설명에 따옴표로 정확히 적습니다 |  | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |
| 공식이 권하는 값 | 비율을 auto나 match\_first\_image로 둘 때: 중심 장면을 첫 자리에 둡니다. 그 그림의 비율과 구도를 따라갑니다 | 참조→이미지 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 공식이 권하는 값 | 마스크 없이 글로만 고칠 때: 손대지 않은 곳을 지키려면 비율과 해상도를 모두 match\_first\_image로 둡니다 | 참조→이미지 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 공식이 권하는 값 | 마스크를 그릴 때: 새 물건이나 그림자가 커질 자리를 흰색으로 넉넉히 남기고, 회색은 가장자리에만 좁게 씁니다 | 참조→이미지 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md) |
| 공식이 권하는 값 | 고친 곳 밖을 첫 그림의 픽셀 그대로 되살려야 할 때: 마스크를 씁니다 | 참조→이미지 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md) |

</details>

## 읽은 공식 문서

- [FLUX 3.1 Image](https://docs.bfl.ml/flux_3_1/flux31_image_overview.md)
- [Edit and control with FLUX 3.1 Image](https://docs.bfl.ml/flux_3_1/flux31_image_edit.md)
- [Bounding boxes with FLUX 3.1 Image](https://docs.bfl.ml/flux_3_1/flux31_image_bounding_boxes.md)
- [Generate an image with FLUX 3.1 (API reference)](https://docs.bfl.ml/api-reference/utility/generate-an-image-with-flux-3-1.md)
- [FLUX Prompting Guide (FLUX 3 Image를 놓고 쓴 글)](https://docs.bfl.ml/guides/prompting_summary.md)
- [Building a Good Prompt (FLUX 3 Image)](https://docs.bfl.ml/guides/prompting_unified_building.md)
- [Multi-Reference Editing (FLUX 3 Image)](https://docs.bfl.ml/guides/prompting_editing_multi_reference.md)
- [Release Notes](https://docs.bfl.ml/release-notes.md)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
