# Gemini Nano Banana 3

각 회사와 관계없는 비공식 정리입니다.

구글의 이미지 모델로, 참조 그림 14장과 영상까지 받아 8K 크기로도 내고, 투명 그림, 레이어 나누기, 마스크 고치기, 크기만 키우기를 한 모델에서 합니다.

구글, 이미지 모델, 2026년 12월 8일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 가장 잘되는 언어 목록에 한국어가 있습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/gemini-nano-banana-3.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→이미지 | 글자 수로 정한 한도는 없습니다. 글과 그림과 영상을 모두 합쳐 131,072토큰까지라서 참조를 많이 넣을수록 글의 몫이 줍니다. 구글 클라우드에서는 그림 한 장이 기본 1,120토큰을 씁니다. | 그림을 1부터 센 번호로 부르고(image 1, 중문은 图片 1) 맡은 일을 적습니다. 바꿀 것 하나와 그대로 둘 것을 함께 적습니다. 비슷한 물건이 많으면 표시를 그린 사본을 원본과 함께 넣습니다. | 그림은 14장까지입니다. 물건은 10장, 인물은 4장까지 모습을 지켜 줍니다. 영상도 넣을 수 있지만 그림과 섞을 때의 수는 공식 글에 없습니다. 소리는 못 넣고, 마스크 고치기에는 영상을 함께 못 넣습니다. | 구글 클라우드는 참조를 14장까지 권합니다. 마스크로 고칠 때는 2K 이하에서 하고, 4K나 8K가 필요하면 그다음에 크기만 키우라고 권합니다. 크기만 키울 때는 글을 넣지 않습니다. |
| 글→이미지 | 글자 수로 정한 한도는 없고 입력 131,072토큰까지입니다. API에서 넘으면 어떻게 되는지는 공식 글에 없습니다. Gemini 앱의 글자 한도는 공개된 값이 없습니다. | 하지 말라는 말보다 바라는 장면을 적습니다. 그림에 넣을 글은 먼저 글로 만든 다음 그 글을 넣어 달라고 합니다. 한국어와 중문은 가장 잘되는 언어 목록에 들어 있습니다. | 글만 넣는 방식이라 참조는 없습니다. Gemini API에서는 8K와 투명 배경이 v1beta 버전에서만 됩니다. 투명 배경과 JPEG를 함께 고르면 400 오류가 납니다. | 비율을 꼭 적는 편이 안전합니다. 안 적으면 Gemini API 글은 1:1, 구글 클라우드 글은 16:9로 나온다고 서로 다릅니다. 작은 글자가 빽빽하면 2K로, 생각 단계는 high로 두라고 권합니다. |

## 공식이 말하는 만드는 차례

1. 막연한 이름 대신 눈에 보이는 모습을 적습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
2. 어디에 쓸 그림인지 적습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
3. 복잡한 장면은 뒤에서 앞으로, 배경 → 가운데 → 앞의 주인공 차례로 적습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
4. 카메라와 빛을 말하는 글을 앞에 둡니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
5. 첫 그림이 완벽하기를 바라지 말고 짧은 명령으로 조금씩 고칩니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)

## 프롬프트의 뼈대

```text
A photorealistic [type of shot] of a [subject description] in a [setting description]. [Description of the light]. Shot from a [camera angle] with a [lens type].
```

사진 같은 \[찍는 크기\], \[주인공의 모습\], \[장소\], \[빛 설명\], \[카메라 각도\]와 \[렌즈\] 차례로 채웁니다. 공식 글에는 사진, 스티커, 글자 로고, 상품, 여백 그림, 만화 칸마다 이런 형식이 하나씩 있습니다. (구글 공식 틀을 줄여 옮김) [구글](https://aistudio.google.com/docs/image-generation.md)

## 영문으로 쓸 때

- 그림과 글을 함께 받는 설정이면 「Generate an image of…」라고 그림을 분명히 부탁합니다. 안 그러면 글만 돌아올 수 있습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 투명 그림을 부탁할 때 checkerboard, white background, solid background라는 말을 쓰지 않습니다. 그 무늬나 색이 그대로 그려질 수 있습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

## 중문으로 쓸 때

- 참조는 「图片 1」「图片 2」라고 1부터 센 번호로 부릅니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=zh-cn)
- 글과 그림을 함께 받는 설정이면 「生成一张…的图片」라고 그림을 분명히 부탁합니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=zh-cn)
- 투명 그림을 부탁할 때 「棋盘格」「白色背景」「纯色背景」이라는 말을 쓰지 않습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=zh-cn)
- 중문(zh-CN)과 한국어(ko-KR)는 가장 잘되는 언어 목록에 들어 있습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

## 참조를 넣고 부르는 법

- 참조는 1부터 센 번호로 부르며 맡은 일을 묶습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 물건은 10장, 인물은 4장까지 그대로 지켜 준다고 합니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 비슷한 물건이 많으면 사본에 빨간 상자나 화살표를 그려 원본과 함께 넣습니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 바뀌면 안 되는 얼굴이나 로고는 모습을 아주 자세히 적습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

## 하지 말라는 것

- 「자동차 없음」이라고 쓰지 말고 바라는 장면을 적습니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 레이어 나누기에서 배경을 transparent로 두지 않습니다. 바탕까지 투명해집니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 마스크를 물건에 딱 맞게 그리지 않습니다. 그림자와 비친 모습까지 조금 넓게 그립니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 「레이어로 나눠 줘」라고만 쓰지 않습니다. 나눌 것의 이름을 적습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

## 가장 좋은 조건

- 작은 글자가 빽빽하거나 결이 고우면 2K로, 초안은 1K로 만듭니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 그림 속 글은 먼저 글로 만든 다음 그 글을 넣어 달라고 합니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 색은 HEX 숫자로, 글꼴은 이름으로 적을 수 있습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 비율이 꼭 맞아야 하면 비율 항목에 적습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- 참조는 14장 안에서 씁니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)

## 다른 모델과 다른 점

- 영상을 참조로 넣어 그림을 만들 수 있습니다. 여기 모은 모델 가운데 이것뿐입니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 구글 검색으로 찾은 사실과 그림을 바탕으로 만들 수 있습니다. [구글](https://aistudio.google.com/docs/image-generation.md)
- 이미 있는 그림의 크기만 8K까지 키웁니다. 이때는 글을 넣지 않습니다. [구글](https://aistudio.google.com/docs/image-generation.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→이미지

주인공의 보이는 모습과 장소, 찍는 크기와 빛, 카메라 각도와 렌즈, 넣을 글자 차례로 채웁니다. 비율은 글이 아니라 비율 설정에 적습니다.

영문

```text
Make a photo: [the subject, as it looks] at [place].
Framing: [close-up, wide …]. Light: [where it comes from, how soft].
Camera: [angle], [lens].
Words in the picture: "[exact text]", [where and how it looks].
```

중문

```text
生成一张照片：[主体看上去的样子]，在[地点]。
景别：[特写、全景……]。光线：[从哪里来、多柔和]。
相机：[角度]，[镜头]。
画面里的字：“[准确文字]”，[位置和样式]。
```

### 참조→이미지

그림마다 무엇인지 밝히고, 옮길 것과 놓을 자리, 맞출 빛, 그대로 둘 것을 차례로 적습니다. 상품 사진이라면 상표와 글자를 그대로 둘 것에 꼭 넣습니다.

영문

```text
Image 1 shows [what]. Image 2 shows [what].
Put the [thing] of Image 1 into Image 2 at [spot]; its light and shadow follow Image 2.
Change nothing else: [faces, logo, background, framing].
```

중문

```text
图片 1 是[内容]，图片 2 是[内容]。
把图片 1 的[东西]放到图片 2 的[位置]，光和影子跟着图片 2。
别的都不改：[脸、标志、背景、构图]。
```

### 참조→이미지(사진 한 장 고치기)

상품 사진 한 장으로 배경만 바꿀 때 씁니다. 새 배경과 빛을 적고, 그대로 둘 것에 상표와 라벨 글자를 꼭 넣습니다. 비율은 글이 아니라 비율 설정에서 고릅니다.

영문

```text
Start from the attached photo of [the product].
New background: [surface and place]. Light: [where it comes from, how soft].
Leave the product exactly as it is: [shape, color, logo, every word on the label].
Leave out: [people, extra props, new text].
```

중문

```text
以我附上的[产品]照片为底图。
新背景：[台面和地点]。光线：[从哪里来、多柔和]。
产品本身一点都不改：[形状、颜色、标志、标签上的每个字]。
不要出现：[人物、多余的道具、新的文字]。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Gemini API(영문 문서) (값 73개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 입력 131,072토큰까지. 글과 그림과 영상을 모두 합친 값입니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-nano-banana-3.md) |
| 프롬프트 길이 한도 | 글자나 낱말로 센 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 14장까지 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 참조 그림 수 | 물건을 그대로 지키려면: 10장까지 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 참조 그림 수 | 인물을 같게 지키려면: 4장까지 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 참조 영상 수 | 유튜브 주소로 넣으면: 요청 하나에 10개까지입니다. 공개 영상만 됩니다(Gemini 2.5 이후 모델에 적힌 값) | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 참조 영상 수 | 파일로 올리면: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 유료로 유튜브 주소를 넣으면: 길이로 막는 한도는 없다고 적혀 있습니다. 그래도 입력 131,072토큰 안에 들어야 합니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 참조 영상 길이(한 개) | 파일로 올리면: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 소리는 받지 않습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 참조를 모두 합친 수 | 그림은 물건 10장과 인물 4장을 합쳐 14장까지입니다. 영상과 함께 넣을 때 합친 수는 적혀 있지 않습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 여러 장을 부탁하면: 부탁한 장 수를 늘 지키지는 않습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 8K로 받으면: v1beta 버전 API에서만 됩니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 투명 배경으로 하면: 나오는 형식이 PNG로 묶이고, v1beta 버전 API에서만 됩니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 나오는 형식을 정하지 않으면: 불투명한 그림은 JPEG로, 투명한 그림은 PNG로 저절로 바뀌어 나옵니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 비율을 정하지 않으면: 넣은 그림의 크기에 맞추고, 넣은 그림이 없으면 1:1 네모로 나옵니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 어떻게 만들든: 모든 그림에 SynthID 표시가 들어갑니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 구글 검색을 켜면: 웹에서 찾은 실제 사람 사진은 쓰지 못합니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 겹으로 나뉜 SVG(svg\_layering)로 받으면: 한 번으로 끝납니다. 이어서 고치기와 검색 도구를 쓸 수 없고, v1beta 버전 API에서만 됩니다 | 글→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 생각 단계(thinking)를 정하면: minimal · medium(기본) · high 가운데 고릅니다. 끌 수는 없고 생각에 쓴 토큰도 값을 매깁니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 겹으로 나뉜 SVG(svg\_layering)로 받으면: 고칠 수 있는 SVG와 한 장으로 합친 PNG 미리보기가 함께 나옵니다 | 글→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 크기를 항목에 적을 때: 1K, 2K, 4K, 8K처럼 K를 대문자로 적습니다. 소문자로 적으면 거절됩니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 배경 항목이나 나오는 형식 항목을 직접 적으면: v1beta 버전 API로 불러야 합니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-understanding.md) |
| 조건에 따라 달라지는 값 | 그림만 받고 싶으면: 처음 설정은 글과 그림을 함께 돌려줍니다. 그림만 받으려면 response\_format에 그림 형식을 적습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 구글 검색을 켜면: 웹 검색만 켜면 찾은 그림은 모델에 넘어가지 않습니다. 그림을 찾아 참고하게 하려면 search\_types에 image\_search를 적습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 8K로 받으면: 키우는 시간이 더 들어서 기다리는 시간을 300초 이상으로 잡으라고 합니다 |  | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음). 겹으로 나뉜 SVG(svg\_layering)로 받으면: 한 번으로 끝납니다. 이어서 고치기와 검색 도구를 쓸 수 없고, v1beta 버전 API에서만 됩니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 부탁하면: v1beta 버전 API에서만 되고 3–6장으로 나뉩니다. 첫 장이 배경이고 그 뒤가 투명한 앞쪽 물건들입니다. 배경 항목은 비우거나 auto로 두라고 하고, transparent로 하면 배경까지 투명해집니다. 배경도 PNG로 받으려면 형식을 image/png로 적습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크로 고치면: 바탕 그림은 512×512 이상, 2K 단계의 조각 수 이내이고 비율은 8:1 까지입니다. 마스크는 PNG여야 하고, 사진 방향 정보(EXIF)를 적용한 뒤의 바탕 그림과 가로세로가 똑같아야 합니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 크기만 키우면(upscale): 그림만 1–14장 넣습니다. 글을 넣으면 400 오류가 나고 크기는 2K(기본) · 4K · 8K만 됩니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 크기만 키워서 8K로 받으려면: 넣는 그림이 약 210만 픽셀(32×32 조각 2,048개)을 넘거나 긴 변이 4,096픽셀 이상이어야 합니다. 작은 그림은 400 오류가 나니 2K로 먼저 키웁니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 크기만 키울 때 넣는 그림은: 한 장마다 한 변 16–16,384픽셀, 가로×세로가 8192×8192픽셀까지, 비율 1:8–8:1이어야 합니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 이미 투명한 PNG를 고치면: 투명을 지키려면 배경 항목에 transparent를 적습니다. 적지 않으면 auto로 잡혀 모델이 글과 넣은 그림을 보고 정합니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음). 겹으로 나뉜 SVG(svg\_layering)로 받으면: 고칠 수 있는 SVG와 한 장으로 합친 PNG 미리보기가 함께 나옵니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 물건 가르기를 부탁하면(v1beta 버전): 물건마다 한 장씩 한 번에 받을 수 있습니다. 배경 항목을 transparent로 하면 그 답의 그림이 모두 투명해집니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 물체 구분, 깊이, 표면 방향 지도를 만들면(v1beta 버전): 넣는 그림이 한 장입니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 조건에 따라 달라지는 값 | 마스크로 고치면: v1beta 버전 API에서만 됩니다. 바탕 한 장에 base\_image, 마스크에 mask 표시를 붙입니다. 마스크에서 값이 127을 넘는 흰 곳은 바뀔 수 있고 127 이하인 검은 곳은 그대로 남습니다. 흰 픽셀이 하나는 있어야 합니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | 투명 배경과 JPEG를 함께 고르면 400 오류가 납니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | 나오는 토큰 한도 항목(max\_output\_tokens)은 쓰면 안 됩니다. 그림이 덜 나오거나 실패할 수 있습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | Interactions API로 부르면: temperature와 top\_p는 쓰지 않기로 한(deprecated) 항목이고 글 모델에만 걸립니다. 그림을 그리는 데는 듣지 않습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | 크기만 키우기와 비율 항목을 함께 적으면 400 오류가 납니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | 크기만 키우기에서는 검색 같은 도구를 쓸 수 없고 생각 단계도 듣지 않습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 함께 쓸 수 없는 것 | 마스크를 JPEG로 넣으면 400 오류가 납니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 넣을 그림 파일 | PNG · JPEG · WEBP · HEIC · HEIF | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-understanding.md) |
| 넣을 그림 파일 | 요청에 바로 넣으면: 요청 하나에 모두 합쳐 100MB 까지(PDF는 50MB) | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/file-input-methods.md) |
| 넣을 그림 파일 | 파일 API로 올리면: 파일마다 2GB, 프로젝트마다 20GB. 48시간 뒤 지워집니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/file-input-methods.md) |
| 넣을 그림 파일 | 바깥 주소로 넣으면: 파일마다 15MB. 이때의 형식 목록에는 BMP, JPEG, PNG, WebP만 적혀 있습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/file-input-methods.md) |
| 넣을 그림 파일 | 구글 클라우드 저장소(GCS)의 주소를 파일 API에 등록해서 넣으면: 파일마다 2GB 까지이고 전체 저장량 한도는 없습니다. 한 번 등록하면 길게는 30일 동안 씁니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/file-input-methods.md) |
| 넣을 그림 파일 | 보통 참조 그림의 픽셀과 비율: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 요청에 바로 넣으면(그림 이해 안내의 말): 요청 전체가 20MB 까지라고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-understanding.md) |
| 넣을 그림 파일 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음). 2026-01-08 변경 기록의 말: 파일 크기 한도를 20MB에서 100MB로 올렸다고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/changelog.md) |
| 넣을 영상 파일 | mp4 · mpeg · mov · avi · x-flv · mpg · webm · wmv · 3gpp | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 넣을 영상 파일 | 요청에 바로 넣으면: 100MB 미만 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 넣을 영상 파일 | 요청에 바로 넣으면: 파일과 글과 시스템 지시를 합친 요청이 20MB를 넘으면 늘 파일 API를 쓰라고 적혀 있습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 넣을 영상 파일 | 파일 API로 올리면: 파일마다 2GB, 프로젝트마다 20GB | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/video-understanding.md) |
| 넣을 영상 파일 | 바깥 주소로 넣으면: 파일마다 15MB | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/file-input-methods.md) |
| 만들 수 있는 해상도 | 1K(기본) · 2K · 4K · 8K |  | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-nano-banana-3.md) |
| 만들 수 있는 해상도 | 16:9로 받으면: 1K 1344×756 · 2K 2720×1530 · 4K 5440×3060 · 8K 10880×6120 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 만들 수 있는 해상도 | 크기만 키우기에서 4K를 고르면: 넣는 그림이 32×32 조각 2,048개 이하면 가로세로 4배, 넘으면 2배로 커집니다. 512×512를 넣으면 2048×2048이 나옵니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 화면 비율 | 14가지 = 1:1 · 1:4 · 1:8 · 2:3 · 3:2 · 3:4 · 4:1 · 4:3 · 4:5 · 5:4 · 8:1 · 9:16 · 16:9 · 21:9 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 한 번에 만드는 개수 | 요청 하나에 나오는 토큰이 65,536 까지입니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-nano-banana-3.md) |
| 한 번에 만드는 개수 | 한 장이 1K 1,120, 2K 1,680, 4K 3,780, 8K 11,340토큰을 씁니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 한 번에 만드는 개수 | 크기만 키우면: 넣은 그림마다 한 장씩, 넣은 차례대로 나옵니다. 바로 앞 차례에서 나온 그림을 이어서 키울 수도 있습니다 | 참조→이미지 | 공식 문서 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 글에서 참조를 부르는 법 | 공식 틀과 예시는 image 1, image 2 또는 첫 번째 그림, 두 번째 그림이라고 차례로 부릅니다 | 참조→이미지 | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 글에서 참조를 부르는 법 | 비슷한 물건이 여럿이라 표시해서 고를 때: 깨끗한 원본을 Image 1, 표시를 그린 사본을 Image 2로 넣고, Image 1에서 표시 없이 뽑으라고 적습니다 | 참조→이미지 | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 공식이 권하는 값 | 글자나 물건이 빽빽한 배치에는 생각 단계를 high로 둡니다 | 글→이미지 | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 공식이 권하는 값 | 그림에 글자를 넣을 때는 글을 먼저 만들고 나서 그 글이 든 그림을 부탁합니다 |  | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 공식이 권하는 값 | 글 길이: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 빽빽한 배치, 여러 물건 가르기, 복잡한 레이어 나누기에는 생각 단계를 high로 둡니다 | 참조→이미지 | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |
| 공식이 권하는 값 | 레이어 나누기를 할 때: 비율은 넣은 그림과 똑같이 맞추고, 나눌 것의 이름을 하나하나 적습니다 | 참조→이미지 | 권장 | [구글](https://aistudio.google.com/docs/image-generation.md) |

</details>

<details><summary>Google Cloud Gemini 플랫폼 API(영문 문서) (값 77개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 입력 131,072토큰까지. 글과 그림과 영상과 PDF를 모두 합친 값입니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 프롬프트 길이 한도 | 글자나 낱말로 센 한도: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 글→이미지 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 콘솔 스튜디오에서 영상으로 그림을 만들 때 토큰 한도를 넘으면(다른 때는 적혀 있지 않다): 잘립니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 14장까지 권합니다. 강제로 막는 것은 크기만 키울 때와 콘솔에서입니다 | 참조→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 참조 영상 수 | 영상 파일 10개까지, 또는 유튜브 주소 1개. 둘을 더해 세지 않습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 참조 영상 수 | 유튜브 주소로 넣으면: 1개만. 공개 영상이거나 콘솔에 로그인한 계정의 영상이어야 합니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 참조 영상 길이(한 개) | 약 25분. 소리를 뺀 영상이 131,072토큰 안에 드는 길이입니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 소리는 받지 않습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 참조를 모두 합친 수 | 공개 주소(HTTP, HTTPS)로 넣으면 요청 하나에 그림 14장 또는 영상 10개까지입니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 참조를 모두 합친 수 | Interactions API로 부르면: 서로 다른 클라우드 저장소 주소를 종류를 모두 합쳐 100개까지 씁니다. 앞 차례에서 이어진 주소도 셉니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 조건에 따라 달라지는 값 | 여러 장을 부탁하면: 부탁한 장 수와 다르게 나올 수 있습니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 가로세로를 픽셀로 직접 정하면: 가로와 세로를 각각 양의 정수로 적습니다. 넓이가 약 512×512–2048×2048(약 26만\~420만 픽셀)이고 비율이 1:8–8:1이어야 합니다. 비율 항목과 함께 적으면 400 오류가 납니다. API와 SDK에서만 되고 콘솔에서는 못 씁니다 | 글→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 글만으로 만들면서 비율을 정하지 않으면: 글에서 알맞은 비율을 고르고, 단서가 없으면 16:9로 나옵니다 | 글→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 목록에 없는 비율을 쓰려면: 비율 항목에 적으면 400 오류가 납니다. 1:8–8:1 사이라면 글로 적어야 합니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 크기를 정하지 않으면: 1K 까지로 나옵니다(기본 천장이 1K입니다) | 글→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 4K · 8K로 받으면: 8K 투명 PNG는 80–155MB까지 커지고 몇 분이 걸립니다. 클라우드 저장소로 바로 받거나, 흘려 받으면서 기다리는 시간을 300초 이상으로 잡으라고 권합니다 |  | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 겹으로 나뉜 SVG(SVG\_LAYERING)로 받으면: 한 번으로 끝납니다. 크기는 적지 않으면 2K이고 1K, 2K, 2K 이하의 직접 정한 픽셀이 됩니다. 안에 담기는 그림은 2K 까지이고 4K, 8K를 고르면 합친 미리보기만 커집니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | generateContent로 부르면: 돌려받을 종류(responseModalities)에 IMAGE가 꼭 들어가야 합니다. TEXT만 적으면 400 오류가 납니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 1K\~8K로 받으면서 나오는 형식을 정하지 않으면: 불투명한 그림은 JPEG로, 투명한 그림은 PNG로 나옵니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 배경 항목(background)은: 적지 않으면 AUTO입니다. AUTO에 JPEG를 고르면 흰 바탕에 합쳐져 나옵니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) |
| 조건에 따라 달라지는 값 | 콘솔에 나오는 형식 고르개가 보일 때 투명 배경을 고르면: 나오는 형식이 JPEG에서 PNG로 저절로 바뀌고 JPEG를 고를 수 없습니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) |
| 조건에 따라 달라지는 값 | 마스크 고치기와 크기만 키우기가 아닐 때 가로세로를 픽셀로 직접 정하면: 가로와 세로를 각각 양의 정수로 적습니다. 넓이가 약 512×512–2048×2048(약 26만\~420만 픽셀)이고 비율이 1:8–8:1이어야 합니다. 비율 항목과 함께 적으면 400 오류가 납니다. API와 SDK에서만 되고 콘솔에서는 못 씁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 마스크 없이 고치면서 크기를 정하지 않으면: 넣은 그림 크기를 1K까지 따라가고, 약 512×512보다 작은 그림은 약 512픽셀로 키웁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 마스크로 고치면: 바탕 그림과 마스크는 각각 1장씩만 되고, 두 장 모두 넓이가 약 512×512 이상 2K(약 420만 픽셀) 이하, 비율이 1:8–8:1이어야 합니다. 다른 참조 그림은 더 넣을 수 있습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 마스크로 고치면: 나오는 크기가 바탕 그림 크기로 묶입니다. 4K, 8K를 고르면 400 오류가 나고, 1K, 2K, 직접 정한 픽셀, 비율 항목은 무시됩니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 마스크로 고치면: 바탕 그림에 투명한 픽셀이 하나라도 있으면 안 됩니다. 마스크는 바탕과 가로세로가 똑같은(사진 방향 정보를 적용한 뒤) 흑백 PNG이고, 바꿀 곳을 흰색으로 칠한 픽셀이 하나는 있어야 합니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 마스크와 함께 다른 그림을 두 장 이상 넣으면: 고칠 그림에 BASE\_IMAGE 표시를 꼭 붙여야 합니다. 안 붙이면 400 오류가 납니다. 마스크 없이 BASE\_IMAGE 표시만 붙여도 400 오류가 납니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/mask-edit-images) |
| 조건에 따라 달라지는 값 | 크기만 키우면(UPSCALE): 그림만 1–14장 넣고 크기는 2K(기본), 4K, 8K만 됩니다. 512, 1K, 직접 정한 픽셀은 400 오류가 납니다. 생각 단계는 적어도 무시됩니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 조건에 따라 달라지는 값 | 크기만 키워서 8K로 받으려면: 2,097,152픽셀(약 210만)보다 크거나 긴 변이 4,096픽셀 이상이어야 합니다. 작은 그림은 2K로 먼저 키운 다음 8K로 키웁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 하면: 따로 켜는 항목 없이 글로 부탁하고, 나오는 형식을 image/png로 적습니다. 배경 항목은 비우거나 AUTO로 둡니다. 투명으로 하면 맨 아래 배경까지 투명해집니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) |
| 조건에 따라 달라지는 값 | 레이어 나누기를 하면: 레이어 하나하나를 따로 한 장으로 쳐서 값을 매깁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 그림 한 장이 기본 1,120토큰을 씁니다(낮음 70 · 중간 280 · 아주 높음 2,240) | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 조건에 따라 달라지는 값 | 고치면서 비율을 정하지 않으면: 작은 고치기는 넣은 그림의 비율을 지키지만, 장면을 크게 바꾸면 비율이 달라질 수 있습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 파일을 주소(fileURI)로 넣으면: 파일 종류(mimeType)를 함께 적어야 합니다. VPC Service Controls를 켜면 미디어 파일의 주소(URL)를 적을 수 없습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면: 1초에 한 장씩 읽을 때 한 장이 70토큰입니다(화질 단계 LOW가 기본이고 MEDIUM도 같습니다). HIGH와 ULTRA\_HIGH는 한 장이 280토큰입니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 조건에 따라 달라지는 값 | PDF를 넣으면: 한 페이지마다 1,120토큰을 씁니다. 파일 수와 페이지 수는 131,072토큰 안에서 정해집니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 조건에 따라 달라지는 값 | 크기만 키울 때 넣는 그림은: 한 장마다 짧은 변 16픽셀 이상, 긴 변 16,384픽셀 이하, 가로×세로 6,710만 픽셀 이하, 비율 1:8–8:1이어야 합니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 조건에 따라 달라지는 값 | 앞에서 나온 그림을 다시 올리지 않고 키우면: 바로 앞 한 차례의 그림까지만 이어서 키웁니다. 앞의 사용자 차례와 모델 차례를 생각 기록까지 그대로 넘깁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 조건에 따라 달라지는 값 | 여러 번 이어서 고칠 때: 이전 버전 Gemini 그림 모델과는 생각 기록(thought signature)이 맞지 않습니다. 끝까지 같은 모델로 고치고, 차례마다 돌려받은 생각 기록을 다음 차례에 넘깁니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 조건에 따라 달라지는 값 | 앞에서 나온 그림을 다시 올리지 않고 키우면: 마지막 사용자 차례를 통째로 빼거나 빈 글 조각을 넣습니다. 빈 parts 목록을 보내면 400 오류가 납니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | 픽셀로 정한 크기와 비율 항목을 함께 적으면 400 오류가 납니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | 투명 배경과 JPEG를 함께 고르면 400 오류가 납니다. WebP로는 받을 수 없습니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | temperature, topP, topK, seed, logprobs, responseMimeType, responseSchema 같은 항목을 적으면 400 오류가 납니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | 겹으로 나뉜 SVG는 검색 도구, 크기만 키우기, 마스크와 함께 쓸 수 없습니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | 마스크 고치기는 크기만 키우기 · 겹 SVG · 시스템 지시 · 영상이나 PDF와 함께 쓸 수 없습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/mask-edit-images) |
| 함께 쓸 수 없는 것 | 크기만 키우기에 내용이 있는 글, 비율, 시스템 지시, 도구, 소리, 영상, PDF, 마스크를 넣으면 400 오류가 납니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 함께 쓸 수 없는 것 | 크기만 키우기 요청에 배경 항목이나 BASE\_IMAGE 표시가 있으면 받지 않습니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 넣을 그림 파일 | png · jpeg · webp · heic · heif | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | generateContent 요청에 바로 넣으면: 조각마다 256MB, 요청 전체는 압축한 크기로 500MiB | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | 클라우드 저장소에서 넣으면: 파일마다 2GiB에서 500KiB를 뺀 크기 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | 공개 주소로 넣으면: 파일마다 15MiB | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | 콘솔에서 바로 올리면: 파일마다 7MiB. 클라우드 저장소를 거치면 50MiB | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | Interactions API 요청에 바로 넣으면: 요청 전체가 압축한 크기로 256MiB 까지입니다. 뒤로 미뤄 돌리기(background와 store를 켬)는 압축하지 않은 크기로 9.75MiB 까지입니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | 그림을 겹으로 나뉜 SVG로 바꿀 때: PNG, JPEG, WebP만 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 넣을 그림 파일 | 콘솔에서 구글 드라이브로 가져오면: 파일마다 7MB, 모두 합쳐 10MB까지 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 그림 파일 | 보통 참조 그림의 픽셀과 비율: 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | x-flv · quicktime · mpeg · mpegs · mpg · mp4 · webm · wmv · 3gpp | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 넣을 영상 파일 | 바로 넣으면 256MB, 클라우드 저장소 2GiB−500KiB, 공개 주소 15MiB | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 넣을 영상 파일 | 콘솔에서 올리면: 바로 올리면 7MiB, 클라우드 저장소를 거치면 50MiB까지 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 넣을 영상 파일 | 콘솔에서 구글 드라이브로 가져오면: 파일마다 7MB, 모두 합쳐 10MB까지 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/video-to-image-generation) |
| 만들 수 있는 해상도 | 1K(기본), 2K, 4K, 8K(약 6,700만 픽셀). 픽셀로 직접 정하기는 약 26만\~420만 픽셀, 비율 1:8–8:1이고 API와 SDK에서만 됩니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 만들 수 있는 해상도 | 4K · 8K로 받으면: 구글 클라우드 블로그(2026-12-09)는 1K와 2K를 그대로 그리고 4K와 8K는 키워서 낸다고 적었습니다. 문서의 해상도 표에는 이 말이 없습니다 |  | 공식 문서 | [구글 클라우드](https://cloud.google.com/blog/products/ai-machine-learning/announcing-nano-banana-3) |
| 만들 수 있는 해상도 | 크기만 키우면: 작은 그림은 고른 크기까지 안 커집니다. 512×512를 넣으면 2K를 골라도 1024×1024, 4K를 골라도 2048×2048이 나옵니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 화면 비율 | 14가지 = 1:1, 3:2, 2:3, 3:4, 1:4, 4:1, 4:3, 4:5, 5:4, 1:8, 8:1, 9:16, 16:9, 21:9 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 한 번에 만드는 개수 | 장 수로 정하지 않고 나오는 토큰 65,536으로 묶습니다(한 장이 1K 1,120 · 2K 1,680 · 4K 3,780 · 8K 11,340토큰) |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/gemini/nano-banana-3) |
| 한 번에 만드는 개수 | 크기만 키우면: 넣은 그림마다 한 장씩, 넣은 차례대로 나옵니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/upscale-images) |
| 한 번에 만드는 개수 | 레이어 나누기를 하면: 보통 배경 1장과 앞쪽 레이어 3–6장이 나옵니다. 꼭 이 수라는 말은 아닙니다 | 참조→이미지 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/transparent-images) |
| 글에서 참조를 부르는 법 | 1부터 세는 번호(image 1, image 2)나 파일 이름표, 또는 그림 바로 앞에 적은 이름표로 각각 맡은 일을 적으라고 권합니다 | 참조→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices) |
| 공식이 권하는 값 | 작은 글자가 빽빽하거나 결이 고운 그림은 2K로 만듭니다 |  | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations) |
| 공식이 권하는 값 | 생각 단계는 초안 MINIMAL, 보통 MEDIUM, 빽빽한 글자와 여러 물건 배치 HIGH | 글→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices) |
| 공식이 권하는 값 | 글 길이: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 생각 단계는 초안 MINIMAL, 보통 MEDIUM, 빽빽한 글자와 여러 물건 배치와 레이어 나누기 HIGH | 참조→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices) |
| 공식이 권하는 값 | 큰 그림을 마스크로 고칠 때: 마스크 고치기는 2K 이하로 하고, 4K · 8K가 필요하면 그다음에 크기만 키웁니다 | 참조→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices) |
| 공식이 권하는 값 | 레이어 나누기를 할 때: 2K에 생각 단계 HIGH를 쓰고, 나눌 물건의 이름을 아래쪽부터 위쪽 차례로 적습니다. 그림자는 그 물건의 레이어에 넣으라고 적습니다 | 참조→이미지 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices) |

</details>

<details><summary>Gemini 앱(영문 도움말) (값 24개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 파일 붙이기의 일반 한도: 파일 10개까지(때에 따라 달라짐). 그림만의 수는 따로 적혀 있지 않습니다 | 참조→이미지 | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14903178?hl=en) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 그림 · 문서 · 영상을 합쳐 파일 10개까지(때에 따라 달라짐) | 참조→이미지 | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14903178?hl=en) |
| 조건에 따라 달라지는 값 | 개인 계정 사용자가 18세 미만이면: Nano Banana 3를 쓸 수 없습니다. 그림 고치기도 18세부터입니다. 학교 계정에는 다른 제한이 걸릴 수 있습니다 |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 조건에 따라 달라지는 값 | 개인 계정으로 많이 쓰면: 그림만이 아니라 앱 전체에 걸리는 한도입니다. 한 주 한도에 닿을 때까지 5시간마다 다시 찹니다. 한도에 닿으면 다시 찰 때까지 기다리거나 요금제를 올릴 수 있고, AI Pro와 Ultra는 AI 크레딧을 살 수 있습니다 |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/16275805?hl=en) |
| 조건에 따라 달라지는 값 | 투명 배경으로 만들면: 투명한 PNG로 내려받습니다 |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 파일마다 100MB까지 | 참조→이미지 | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14903178?hl=en) |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 참조→이미지 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 내려받는 크기 = 요금제 없음 1K · AI Plus 2K · AI Pro와 Ultra 2K |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | Google AI Pro나 Ultra 요금제가 아니면: 4장까지 |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 한 번에 만드는 개수 | Google AI Pro · Ultra 요금제면: 10장까지 |  | 공식 문서 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 글에서 참조를 부르는 법 | 저장해 둔 화풍은 @\[화풍 이름\]으로 부릅니다 | 글→이미지 | 권장 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 글에서 참조를 부르는 법 | 저장해 둔 화풍은 @\[화풍 이름\]으로 부릅니다. 올린 그림을 번호로 부르라는 말은 없습니다 | 참조→이미지 | 권장 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |
| 공식이 권하는 값 | 「draw」「generate」「create」 같은 말로 시작합니다 |  | 권장 | [구글 도움말](https://support.google.com/gemini/answer/14286560?hl=en) |

</details>

## 읽은 공식 문서

- [Nano Banana image generation](https://aistudio.google.com/docs/image-generation.md)
- [Gemini Nano Banana 3 (model page)](https://aistudio.google.com/docs/models/gemini-nano-banana-3.md)
- [Gemini image generation best practices (Google Cloud)](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices)
- [Gemini 图片生成最佳实践 (Google Cloud)](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-best-practices?hl=zh-cn)
- [Gemini image generation limitations (Google Cloud)](https://docs.cloud.google.com/gemini/platform/models/capabilities/gemini-image-generation-limitations)
- [Generate images with Gemini (Google Cloud)](https://docs.cloud.google.com/gemini/platform/models/capabilities/image-generation)
- [Edit images with binary masks (Google Cloud)](https://docs.cloud.google.com/gemini/platform/models/capabilities/mask-edit-images)
- [Generate & edit images with Gemini Apps](https://support.google.com/gemini/answer/14286560?hl=en)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
