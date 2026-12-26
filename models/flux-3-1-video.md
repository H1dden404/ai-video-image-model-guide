# FLUX 3.1 Video

각 회사와 관계없는 비공식 정리입니다.

그림과 영상과 소리를 합쳐 8개까지 넣어 늘 소리가 든 5–20초 영상을 만들고, 있는 영상도 글로 고치는 블랙 포레스트 랩스의 모델입니다.

블랙 포레스트 랩스, 영상 모델, 2026년 12월 9일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 대사는 여러 언어로 된다고 적혀 있습니다. 한국어가 되는지는 공식 글에서 못 찾음. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_audio.md)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/flux-3-1-video.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 공식 글에 글자 한도가 없습니다. 다른 회사의 서비스를 거쳐 쓴다면 그 서비스의 한도를 따로 확인합니다. | 참조는 image 1, video 1처럼 종류마다 1부터 세고 @ 는 붙이지 않습니다. 영상에서 움직임만 가져올 때는 그 사람과 장소는 쓰지 말라고 함께 적으라고 합니다. | 그림과 영상과 소리를 모두 합쳐 8개까지입니다. 영상이나 소리를 하나 넣을 때마다 그림 자리가 하나씩 줄어듭니다. 영상과 소리는 앞 20초만 쓰입니다. 시작 그림과 함께 보내면 오류가 납니다. | 한 번에 짧은 컷 하나, 참조는 1개에서 3개가 가장 고르다고 합니다. 제품은 3–4 각도의 그림, 인물은 여러 방향에서 본 시트를 넣으라고 합니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 늘 소리가 함께 나오고 끌 수 없으니 바라는 소리를 글에 적습니다. 3.1 안내가 이어 보라고 한 소리 안내는, 대사를 따옴표에 넣고 누가 무슨 말로 하는지 적으라고 합니다. | 참조를 넣지 않는 방식입니다. 길이는 5초부터 20초까지이고, 정하지 않으면 글을 보고 저절로 정합니다. 크기가 32의 배수라 방송 크기와 조금 다릅니다. | 빠른 방식(fast)과 hd로 글을 다듬고, 마지막에 좋은 방식(quality)과 높은 해상도로 뽑으라고 합니다. 크기를 꼭 맞춰야 하면 나온 영상을 잘라 쓰라고 합니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 3.1의 시작 그림을 두고 쓴 글쓰기 조언은 공식 글에 없습니다. 공식 예시 글은 그림에서 무엇이 새로 나타나고 어떻게 움직이는지를 적습니다. 늘 소리가 함께 나옵니다. | 시작 그림 1장(20MB)뿐입니다. 참조를 하나라도 함께 보내면 오류가 납니다. 끝 그림을 정하거나 영상을 이어 늘리려면 이전 버전인 FLUX 3 Video를 쓰라고 합니다. | 글을 다듬을 때는 빠른 방식(fast), 마지막에는 좋은 방식(quality)을 쓰라고 합니다. 길이는 5초부터 20초까지입니다. 크기를 꼭 맞춰야 하면 나온 영상을 잘라 쓰라고 합니다. |
| 영상 고치기 | 「참조→영상」과 같습니다. | 원본을 video 1로 부르고, 바꿀 것과 지킬 것을 함께 적습니다. 소리는 바꾸라고 적지 않으면 원본이 남습니다. 사람을 바꿀 때는 얼굴만이 아니라 온몸을 바꾸라고 적습니다. | 원본까지 모두 합쳐 8개라, 참조 그림은 7장까지입니다. 소리를 넣으면 더 줄어듭니다. 원본은 50MB까지이고 앞 20초만 쓰입니다. 시작 그림과 함께 못 씁니다. | 원본에서 바라는 부분만 잘라 넣고, 만들 길이를 거기에 맞추라고 합니다. 길이는 5초부터 20초까지입니다. 이어 보라고 한 고치기 안내는 바꿀 것을 말하는 가장 짧은 글이 대개 맞다고 합니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 8장** 한 장이 20MB까지입니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) | **그림 7장, 영상 1개** 모두 합쳐 8개까지입니다. 영상을 하나 넣을 때마다 그림이 한 장씩 줄고, 영상은 앞 20초만 쓰입니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) | **그림 6장, 영상 1개, 소리 1개** 영상 1개와 소리 1개를 넣으면 그림은 6장까지입니다. 셋을 더한 수가 8을 넘지 못합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) | **처음 · 끝 그림 1장** 시작 그림 1장만 됩니다. 참조와 함께 보내면 오류가 나고, 끝 그림은 이전 버전인 FLUX 3 Video로만 정합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) | 한 번에 짧은 컷 하나, 참조는 1개에서 3개가 가장 고르다고 합니다. |

## 공식이 말하는 만드는 차례

1. fast와 hd로 글을 다듬습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md)
2. 참조가 섞이면 맡은 일부터 적고, 영상에서 버릴 것을 말합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
3. 둘째 고침은 앞 결과를 다시 넣어 따로 시킵니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_editing.md)

## 프롬프트의 뼈대

```text
Image 1 is the wooden fox traveler. Image 2 is the miniature cardboard-and-felt workshop desk. Video 1 is the sprint and leap timing only, not its person or rooftops.
```

「그림 1은 누구, 그림 2는 어디, 영상 1은 움직임만이고 사람과 장소는 아님」을 먼저 적고, 그다음에 장면과 행동과 빛과 소리를 씁니다. (블랙 포레스트 랩스 공식 틀을 줄여 옮김) [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)

## 참조를 넣고 부르는 법

- image 1, video 1, audio 1처럼 종류마다 1부터 셉니다. @ 는 붙이지 않습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
- 영상에서 가져올 것만 말하고 나머지는 버리라고 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
- 한 그림에 한 사람만 담고, 여럿이면 왼쪽 여자처럼 자리를 붙입니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
- 소리를 그대로 틀려면 use audio 1 as, 목소리만 빌리려면 same voice as audio 1이라고 적습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)

## 하지 말라는 것

- 「그림 1과 2를 영상 1에 넣어 줘」처럼 흐리게 쓰지 않습니다. 영상의 원래 장소가 그대로 남습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
- 시작 그림과 참조를 함께 보내지 않습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
- 글에 너무 많이 채우지 않습니다. 움직임이 흐트러집니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_text_to_video.md)
- 사람을 바꿀 때 얼굴만 바꾸라고 하지 않습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)

## 가장 좋은 조건

- 한 번에 짧은 컷 하나, 참조는 1–3개가 가장 고릅니다. [블랙 포레스트 랩스](https://bfl.ai/blog/flux-3-1-video)
- 제품은 3–4 각도, 인물은 돌려 본 시트를 넣습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
- 대사는 한 번에 12낱말쯤 안쪽, 1초에 2낱말쯤으로 씁니다. 여럿이 말하면 누가 먼저인지 적고, 참조 소리는 앞의 빈 소리를 잘라 넣습니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
- 참조 영상은 바라는 박자만 잘라 길이를 맞춥니다. [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)

## 다른 모델과 다른 점

- 참조 한도를 종류마다가 아니라 모두 합쳐 8개로 셉니다. 영상을 넣으면 그만큼 그림 자리가 줄어듭니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
- 소리를 끌 수 없습니다. 늘 소리가 든 영상이 나옵니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md)
- 끝 그림과 이어 늘리기가 빠졌습니다. 그 둘은 이전 버전 FLUX 3 Video로 합니다. [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

공식 뼈대의 여섯 부분입니다. 전체 줄거리 한 줄, 장면, 바뀌지 않을 인물 묘사, 시간마다의 행동과 카메라, 소리, 화풍과 색을 적습니다. 이전 버전(FLUX 3)을 두고 쓴 안내에서 온 형식이고, 짧은 문장으로만 적어도 된다고 합니다. 3.1은 소리를 끌 수 없으니 바라는 소리를 꼭 적습니다. 중문 틀은 영문 틀을 옮긴 것이고, 어느 말로 쓰라는 말은 공식 글에 없습니다.

영문

```text
Core summary: [Who, where, and what happens from start to end, in one line].
Scene: [Setting, light, depth of field].
Subject description: [Look and clothes, kept the same in every shot].
Dynamic narrative:
  Shot 1 [0.0s-3.0s]: [Camera move and action].
  Shot 2 [3.0s-6.0s]: [Cut to new view, action, and how it ends].
Audio: [Ambient sound, effects]. [Speaker] says in [language], "[exact words]"
Style and color: [Realism, palette, grain].
```

중문

```text
Core summary：[一句话写清谁、在哪里、从头到尾发生什么]。
Scene：[场景、光线、景深]。
Subject description：[外貌与服装，每个镜头保持一致]。
Dynamic narrative：
  Shot 1 [0.0s-3.0s]：[运镜与动作]。
  Shot 2 [3.0s-6.0s]：[切到新视角，动作，如何结束]。
Audio：[环境声、音效]。[说话人]用[语言]说：“[台词原文]”
Style and color：[写实程度、色调、颗粒]。
```

### 참조→영상

맡은 일부터 적고, 영상에서 버릴 것을 말한 다음 장면을 적습니다. 종류마다 1부터 세고 @ 는 붙이지 않습니다. 모두 합쳐 8개까지라, 영상과 소리를 하나씩 넣으면 그림은 6장까지입니다. 여러 컷이면 마지막 문장을 지우고 0–3 s처럼 시간을 나눠 적습니다. 중문 틀은 영문 틀을 옮긴 것이라, 부르는 이름은 영문 그대로 둡니다.

영문

```text
Image 1 is [who or what]. Image 2 is [the place]. Video 1 is the [motion and timing] only, not its [person, clothing, or place]. Audio 1 is [the voice or the music]. [Style]: the [subject] from image 1 [does what] in image 2 with the timing of video 1. [Light], [sound]. Single continuous shot, no cuts.
```

중문

```text
image 1 是[人物或物品]。image 2 是[地点]。video 1 只取[动作和节奏]，不取其中的[人物、服装或地点]。audio 1 是[声音或音乐]。[风格]：image 1 的[主体]在 image 2 中[做什么]，节奏跟随 video 1。[光线]，[声音]。一镜到底，不切镜。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BFL API(영문 문서) (값 52개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 네거티브 프롬프트 항목이 없습니다. 목록에 없는 항목은 받지 않습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 참조 그림 수 | 8장까지(영상과 소리를 합쳐 8개 안에서) | 참조→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 그림 수 | 7장까지(원본 영상이 8자리 가운데 하나를 씁니다 · 소리를 넣으면 더 줄어듭니다) | 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 그림 수 | 1장(시작 그림) | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 영상 수 | 8개까지(그림과 소리를 합쳐 8개 안에서) | 참조→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 영상 수 | 고칠 원본 1개를 넣고 남는 자리에 더 넣을 수 있습니다(모두 합쳐 8개) | 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 영상 수 | 함께 못 넣습니다(422 오류) | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 참조 영상 길이(한 개) | 앞 20초만 쓰임 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 8개까지(그림과 영상을 합쳐 8개 안에서) | 참조→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 소리 수 | 7개까지(원본 영상이 한 자리를 씁니다) | 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 참조 소리 수 | 함께 못 넣습니다(422 오류) | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 참조 소리 길이 | 앞 20초만 쓰임 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 참조를 모두 합친 수 | 1–8개(그림 + 영상 + 소리를 합친 수) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 참조를 모두 합친 수 | 시작 그림 1장뿐 | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 조건에 따라 달라지는 값 | 요청할 때: 글(prompt)은 어떤 방식이든 꼭 있어야 합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 빠르기를 고를 때: 빠른 방식(fast)도 모든 만들기 방식 · 해상도 · 참조 종류를 받습니다. 정하지 않으면 quality | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 조건에 따라 달라지는 값 | 방송 크기에 맞춰야 하면: 크기가 늘 32의 배수라 방송 크기와 조금 다름(16:9 hd는 1280×720이 아니라 1280×704) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: 소리를 끄는 항목이 없어졌고 늘 소리가 함께 나옵니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 조건에 따라 달라지는 값 | 비율과 길이를 auto로 두면: 비율과 길이를 BFL 페이지 실행 틀(harness)이 글과 넣은 것을 보고 정합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 조건에 따라 달라지는 값 | 그림에 영상이나 소리를 더하면: 모두 합쳐 8개라, 영상이나 소리를 하나 넣을 때마다 그림이 한 장씩 줄어듭니다(예 = 영상 1개와 소리 1개면 그림 6장까지) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 조건에 따라 달라지는 값 | 긴 참조와 긴 길이를 함께 쓰면: 요청 수 계산을 넘겨 오류가 날 수 있습니다. 길이를 줄이거나 참조를 자르거나 줄입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리가 20초보다 길면: 20초 뒤는 쓰이지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 조건에 따라 달라지는 값 | 소리를 바꾸라고 적지 않으면: 원본의 소리가 그대로 남음 | 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md) |
| 조건에 따라 달라지는 값 | 시작 그림을 넣으면: 참조(그림 · 영상 · 소리)를 하나도 못 넣습니다 | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 함께 쓸 수 없는 것 | 시작 그림(start\_frame)과 참조(references)는 함께 못 씁니다. 함께 보내면 422 오류 | 참조→영상, 처음 그림→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 함께 쓸 수 없는 것 | 참조 하나에는 주소와 Base64 가운데 하나만 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 넣을 그림 파일 | 하나 20MB까지(받는 형식 목록은 없습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 넣을 그림 파일 | 20MB까지(주소나 Base64) | 처음 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 넣을 영상 파일 | 하나 50MB까지(받는 형식 목록은 없습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 넣을 소리 파일 | 하나 20MB까지(받는 형식 목록은 없습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 넣을 소리 파일 | Base64로 넣으면: 형식을 밝히지 않은 Base64는 wav로 읽습니다. 형식을 밝힌 주소 글(data URI)로 넣으면 거기 적힌 형식을 따릅니다 | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 만들 수 있는 길이 | 5–20초(1초 단위) 또는 auto(기본) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 만들 수 있는 해상도 | hd(기본 · 16:9이면 1280×704) · fhd(1920×1088) · qhd(2560×1440) · uhd(3840×2176) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 초당 프레임 수 | 24장 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 화면 비율 | auto(기본) · 21:9 · 2:1 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 9:21 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | image 1 · video 1 · audio 1(종류마다 1부터 · @ 를 붙이지 않습니다 · IMAGE\_1도 됩니다) | 참조→영상, 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 글에서 참조를 부르는 법 | 고칠 원본을 영상 참조로 넣고 글에서 video 1로 부름(VIDEO\_1도 됩니다). 바꿔 넣을 그림이나 소리는 골라서 덧붙입니다 | 영상 고치기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md) |
| 공식이 권하는 값 | 글을 다듬을 때는 fast와 hd, 마지막에 quality와 높은 해상도 | 글→영상 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md) |
| 공식이 권하는 값 | 크기를 꼭 맞춰야 하면 나온 영상을 잘라 씁니다 | 참조→영상, 글→영상, 처음 그림→영상 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 공식이 권하는 값 | 한 번에 짧은 컷 하나 · 참조는 1–3개가 가장 고릅니다 | 참조→영상 | 권장 | [블랙 포레스트 랩스](https://bfl.ai/blog/flux-3-1-video) |
| 공식이 권하는 값 | 제품은 3–4 각도, 인물은 돌려 본 시트나 여러 각도 | 참조→영상 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_references.md) |
| 공식이 권하는 값 | 대사는 한 번에 12낱말쯤 안쪽 · 1초에 2낱말쯤 | 참조→영상 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md) |
| 공식이 권하는 값 | 미리 보거나 글을 다듬을 때는 fast, 마지막에는 quality. 참조가 여럿이거나 컷이 여럿이면 quality | 참조→영상, 영상 고치기 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 공식이 권하는 값 | 「Keep video 1's camera, framing, lighting, and timing」처럼 그대로 둘 것을 못 박고 길이를 원본에 맞춤 | 영상 고치기 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/guides/prompting_video_omni_reference.md) |
| 공식이 권하는 값 | 원본을 바라는 부분만 잘라 넣고 길이를 맞춤(5–20초) | 영상 고치기 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md) |
| 공식이 권하는 값 | 미리 보거나 글을 다듬을 때는 fast, 마지막에 뽑을 때나 컷이 여럿이면 quality | 처음 그림→영상 | 권장 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |
| 지원 여부 | 3.1은 시작 그림 하나만 받습니다. 여러 장을 잇는 것은 이전 버전 FLUX 3 Video를 쓰라고 합니다 | 처음과 끝 그림→영상 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md) |
| 지원 여부 | 3.1에서는 이어 늘리는 항목(start\_video)이 빠졌습니다. 이어 늘리기는 이전 버전 FLUX 3 Video를 쓰라고 합니다 | 영상 늘리기 | 공식 문서 | [블랙 포레스트 랩스](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md) |

</details>

## 읽은 공식 문서

- [FLUX 3.1 Video(개요와 한도)](https://docs.bfl.ml/flux_3_1/flux31_video_overview.md)
- [Omni Reference with FLUX 3.1 Video(참조 쓰기)](https://docs.bfl.ml/flux_3_1/flux31_video_references.md)
- [Omni Reference(참조 프롬프트 안내)](https://docs.bfl.ml/guides/prompting_video_omni_reference.md)
- [Edit and animate(고치기와 시작 그림)](https://docs.bfl.ml/flux_3_1/flux31_video_edit_and_animate.md)
- [Generate a video with FLUX 3.1(API)](https://docs.bfl.ml/api-reference/utility/generate-a-video-with-flux-3-1.md)
- [Text-to-Video(글로 만들기 프롬프트 안내, FLUX 3을 두고 쓴 글)](https://docs.bfl.ml/guides/prompting_video_text_to_video.md)
- [Audio and speech(소리와 말, FLUX 3을 두고 쓴 글)](https://docs.bfl.ml/guides/prompting_video_audio.md)
- [Video Editing(고치기 말하는 법, FLUX Video Edit를 두고 쓴 글)](https://docs.bfl.ml/guides/prompting_video_editing.md)
- [Release Notes(바뀐 것)](https://docs.bfl.ml/release-notes.md)
- [FLUX 3.1 Video 소개 글](https://bfl.ai/blog/flux-3-1-video)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
