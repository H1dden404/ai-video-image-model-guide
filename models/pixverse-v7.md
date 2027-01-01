# PixVerse V7

각 회사와 관계없는 비공식 정리입니다.

한 번에 60초까지(시험 방식) 소리와 함께 만들고, 그림 30장과 영상 5개와 소리 5개를 참조로 받는 픽스버스의 새 모델입니다.

픽스버스, 영상 모델, 2026년 12월 15일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 예제에 한국어 대사가 있습니다. 지원하는 언어 목록은 공식 글에서 못 찾음. [픽스버스](https://pixverse.ai/en/model/pixverse-v7)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/pixverse-v7.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 공식 문서에서 달라진 점

- PixVerse V7은 CLI 1.5.7부터 create edit --extend로 3–30초짜리 영상을 늘릴 수 있습니다. --duration에는 이어 붙인 영상의 전체 길이를 4–60초 사이의 정수로 넣습니다. 원본 길이를 초 단위로 올림한 값보다 1초 이상 길어야 하며, 생략하면 60초입니다. [CLI 안내](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) · [CLI 설정표](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) · [옛 명령 설명](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) (2027-01-01)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | API 문서에 글자 한도가 없습니다. 글이 너무 길면 오류가 난다는 것만 공통 오류표에 있습니다. | API에서는 참조에 붙인 이름을 @ 와 함께 부르고, 픽스버스 CLI에서는 @image1처럼 번호로 부릅니다. 참조마다 맡은 일과 지킬 것을 적으라고 합니다. | 그림 30장, 영상 5개, 소리 5개까지이고, 섞는다고 그림이 줄어든다는 말은 없습니다. 영상과 소리는 각각 합쳐 30초까지입니다. 소리만 넣는 것은 참조 문서는 된다, 기능 표는 안 된다고 서로 다릅니다. | 인물이 흔들리면 사람 수를 줄이고 인물마다 참조를 하나씩 맡기라고 합니다. 만들 길이가 참조 영상과 다르면 빠르기가 달라질 수 있습니다. 권하는 참조 수는 공식 글에 없습니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 여러 컷 스위치가 없으니 컷 차례를 글에 적습니다. 시간은 0.1초 단위까지 적을 수 있습니다. 공식 글쓰기 안내는 쓰는 사람의 말로 적고 대사는 원래 말로 두라고 합니다. API로 만들 때는 스위치를 켜야 소리가 납니다. | 참조를 넣지 않는 방식입니다. 길이는 3초부터 60초까지입니다. 같은 페이지의 다른 항목에는 1초부터라고 적혀 있습니다. 60초로 이어 만드는 것은 아직 시험(베타) 방식이라고 합니다. | 만들 형식과 한 문장 줄거리로 시작해, 그대로 둘 인물과 소품, 시간, 카메라, 소리, 뺄 것의 차례로 적습니다. 30초짜리면 시간 조각을 다 더해 30초가 되게 하라고 합니다. |
| 처음 그림→영상 | API 문서에 글자 한도가 없고, V7은 글을 비워도 됩니다. 글이 너무 길면 오류가 난다는 것만 공통 오류표에 있습니다. | 그림에 있는 것을 다시 묘사하지 말고, 그림의 자세에서 시작해 다음에 바뀌는 것을 적으라고 합니다. API에서는 비율 항목을 보내지 않습니다. | 시작 그림 1장이고 비율은 그림을 따릅니다. 길이는 3초부터 60초까지입니다. 시작 그림과 참조를 함께 넣는 길은 공식 글에 없습니다. | 이 방식만 두고 권하는 조건은 공식 글에 없습니다. 그림은 20MB 안이고, 긴 변이 짧은 변의 4배를 넘지 않아야 합니다. |
| 처음과 끝 그림→영상 | API 문서에는 V7로 하는 이 방식이 없습니다. 앱 계정으로 쓰는 공식 도구(픽스버스 CLI)에서만 되고, 그 설명서에 글자 한도는 없습니다. 글은 비워도 됩니다. | 처음 그림과 끝 그림을 차례대로 꼭 두 장 넣습니다. 그림이 석 장 이상이면 이웃한 두 장마다 하나씩 나눠 만들라고 합니다. | CLI에서 그림 2장만 넣고, 참조를 더 넣는 항목은 없습니다. 비율은 그림을 따르고 길이는 3초부터 60초까지입니다. API로 해야 하면 V6을 쓰는데 15초까지입니다. | 이 방식만 두고 권하는 조건은 공식 글에 없습니다. 480p 초안 방식으로 먼저 뽑아 보고, 14일 안에 720p나 1080p 완성본으로 바꿀 수 있습니다. |
| 영상 고치기 | API 문서에는 V7로 고치는 방식이 없습니다. 앱 계정으로 쓰는 공식 도구(픽스버스 CLI)에서만 되고, 그 설명서에 글자 한도는 없습니다. 글은 꼭 적어야 합니다. | 원본은 @video1, 참조 그림은 @image1부터 번호로 부릅니다. 그대로 둘 것을 모두 적고, 바꿀 것 하나를 또렷하게 적으라고 합니다. | 원본 1개(3초부터 30초)에 그림 10장과 소리 5개까지입니다. 새로 만들 때 30장이던 그림이 10장으로 줄고, 참조 영상은 못 넣습니다. 길이와 비율은 원본을 따릅니다. | 참조마다 맡은 일을 주고 무엇을 지키고 무엇을 바꿀지 적으라고 합니다. 권하는 참조 수는 공식 글에 없습니다. 빠른 모델(V7 Flash)과 초안 방식은 고치기가 안 됩니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 30장** 한 장이 20MB까지입니다. [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) | **그림 30장, 영상 5개** 영상은 합쳐 30초까지입니다. 그림이 줄어든다는 말은 없습니다. 원본을 고치는 CLI 방식에서만 그림이 10장으로 줄어듭니다. [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) | **그림 30장, 영상 5개, 소리 5개** 셋을 한 번에 다 넣을 수 있다고 적습니다. 소리는 영상과 따로 세어 합쳐 30초까지입니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) | **안 됩니다.** API에서는 V7로 처음과 끝 그림을 못 정합니다. 픽스버스 CLI에서는 그림 2장만 넣어 됩니다. [픽스버스](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md) | 인물이 흔들리면 사람 수를 줄이고 인물마다 참조를 하나씩 맡기라고 합니다. 권하는 수는 공식 글에 없습니다. |

## 공식이 말하는 만드는 차례

1. 처음과 걸림돌과 끝을 한 문장씩 적습니다. [픽스버스](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)
2. 시간을 카메라가 아니라 행동에 나눠 줍니다. [픽스버스](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)
3. 참조마다 다른 일을 맡깁니다. [픽스버스](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)
4. 한 번은 끝까지 멈추지 않고 보고, 그다음 컷마다 살핍니다. [픽스버스](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)

## 프롬프트의 뼈대

```text
Duration, ratio, style → Who, where, what → Light, color, music → shot1 | 0–X s → shot2 | X–Y s
```

첫 세 줄에 길이와 비율과 화풍, 누가 어디서 무엇을 하는지, 영상 전체에 걸리는 빛과 음악을 적습니다. 그다음에 컷마다 이름과 시간을 붙이고, 보는 자리와 행동과 소리와 끝나는 모습을 적습니다. 컷 이름이 있어야 컷이 갈리고, 시간만 적으면 이어진 한 컷입니다. (깃허브 공식 틀을 줄여 옮김) [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md)

## 참조를 넣고 부르는 법

- API에서는 참조마다 이름을 붙이고, 글에서 @이름 다음에 빈칸을 하나 둡니다. [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md)
- 그림마다 무엇을 맡는지 적고, 새로 지은 것도 밝힙니다. 화풍 그림이 저절로 인물까지 정해 주지는 않습니다. [픽스버스](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)
- 그림은 주인공을, 영상은 움직임이나 컷의 박자를, 소리는 소리의 길잡이를 맡깁니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-vs-v6)
- 인물이 흔들리면 사람 수를 줄이고 인물마다 참조를 하나씩 맡깁니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- CLI에서는 넣은 차례대로 @image1, @video1, @audio1처럼 부르고, 참조마다 무엇을 지키고 바꿀지 적습니다. [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md)

## 하지 말라는 것

- 「역동적으로」라고만 하지 않고 카메라가 지나는 길을 적습니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- 시간 표시를 믿고 한 장까지 맞을 것으로 기대하지 않습니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- 「걸작」 「4K」 같은 품질 말을 빼고, 화풍을 가리키는 말만 남깁니다. [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md)
- V7에는 여러 컷 스위치가 없으니 컷 차례를 글에 적습니다. [픽스버스](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md)
- 납품 일정을 60초 방식에 기대지 않고, 먼저 시험해 봅니다. 아직 시험(베타) 방식입니다. [픽스버스](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7)

## 가장 좋은 조건

- 글은 쓰는 사람의 말로 적고, 대사는 원래 말 그대로 둡니다. [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md)
- 시간 조각을 다 더해 만들 길이가 되게 합니다. 30초짜리면 합이 30초입니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- 시간은 0.1초 단위까지 적을 수 있습니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7)
- 말이 흐리면 대사를 줄이고 문장마다 행동 하나를 붙입니다. [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- 480p로 박자를 보고 고른 것만 납품 해상도로 뽑습니다. [픽스버스](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7)

## 다른 모델과 다른 점

- 참조 그림을 30장까지 받고, 영상과 소리의 길이 한도를 따로 셉니다. [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md)
- 처음과 끝 그림 방식이 API에 없습니다. API로 하려면 V6이나 C1을 써야 하고, V7로 하려면 픽스버스 CLI를 써야 합니다. [픽스버스](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md)
- CLI에서 있는 영상을 고칠 때는 참조 그림을 10장까지만 넣고, 원본 말고 다른 참조 영상은 못 넣습니다. [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md)
- 참조 영상을 넣으면 그 길이까지 값을 매기고, 그림과 소리는 값이 붙지 않습니다. [픽스버스](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0.md)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

첫 세 줄에 길이와 비율과 화풍, 누가 어디서 무엇을 하는지, 영상 전체에 걸리는 빛과 음악을 적습니다. 컷마다 이름과 시간을 붙이고 끝나는 모습까지 적습니다. 시간은 끊기지 않고 전체 길이를 다 채워야 합니다. 한 컷으로 이어 찍으려면 첫머리에 one continuous take라고 적고 컷 이름을 지웁니다. 공식 스킬은 쓰는 사람의 말로 적으라고 하며, 중문 틀은 영문 뼈대를 옮긴 것입니다. (깃허브 공식 틀을 줄여 옮김)

영문

```text
[Duration], [aspect ratio], [genre or style].
[Who is where, and what happens].
[Light, color and music that apply throughout].

shot1 | 0–[4] s
[Shot size, camera position, subject]. [Pose, gaze, key props].
[Actions in order, with camera moves and sounds beside the action]. [Speaker] says in [language], [tone], "[exact line]"
[End state].

shot2 | [4]–[10] s
Cut to [new camera position and what is seen first]. [Actions]. [Final composition, hold, or fading sound].
```

중문

```text
[时长]，[画幅]，[类型或风格]。
[谁在哪里，发生什么]。
[贯穿全片的光线、色彩和音乐]。

shot1 | 0–[4] 秒
[景别、机位、主体]。[姿态、视线、关键道具]。
[按顺序写动作，运镜和声音写在动作旁边]。[说话人]用[语言]、[语气]说：“[台词原文]”
[结束时的状态]。

shot2 | [4]–[10] 秒
切到[新机位，先看到什么]。[动作]。[最后的构图、停留或声音淡出]。
```

### 참조→영상

참조마다 맡은 일과 지킬 것을 먼저 적고, 그다음에 컷을 적습니다. 쓰지 않는 참조 줄은 지웁니다. CLI와 앱의 예시 글은 @image1처럼 번호로 부르고, API는 참조에 붙인 이름을 @ 와 함께 부른 뒤 빈칸을 하나 둡니다. 그림 30장, 영상 5개, 소리 5개까지입니다. 중문 틀은 영문 뼈대를 옮긴 것입니다.

영문

```text
[Duration], [aspect ratio], [genre or style].
@image1 is [who or what]; keep [what must not change].
@image2 is [the place].
Take only the [movement and rhythm] from @video1.
Use the voice in @audio1 for [the speaker].

shot1 | 0–[5] s
@image1 [does what] in @image2 . [Camera move]. [Sound beside the action].
[End state].

shot2 | [5]–[10] s
Cut to [new view]. [Action]. [Final composition].
```

중문

```text
[时长]，[画幅]，[类型或风格]。
@image1 是[人物或物品]，保持[不能变的部分]。
@image2 是[地点]。
只取 @video1 的[动作和节奏]。
[说话人]使用 @audio1 的声音。

shot1 | 0–[5] 秒
@image1 在 @image2 中[做什么]。[运镜]。[动作旁边的声音]。
[结束时的状态]。

shot2 | [5]–[10] 秒
切到[新视角]。[动作]。[最后的构图]。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>PixVerse V7, PixVerse API(영문 문서) (값 54개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류가 납니다(API 공통 오류표의 400018 · 400019. 방식마다 따로 적지는 않습니다) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/error-codes-2394992m0.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 1장 | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 참조 그림 수 | 30장까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 영상 수 | 5개까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 영상 길이(한 개) | 각각 3–30초(영상을 모두 더해 30초 안에서) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 30초까지(소리와 따로 계산) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 소리 수 | 5개까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 소리 길이 | 각각 3–30초 · 모두 합쳐 30초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조를 모두 합친 수 | 그림 30장 · 영상 5개 · 소리 5개를 한 번에 함께 넣을 수 있다고 적습니다. 섞는다고 줄어든다는 말은 없습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 조건에 따라 달라지는 값 | 여러 컷을 바라면: 여러 컷 스위치가 없습니다. 컷 차례를 글에 적습니다 | 글→영상, 처음 그림→영상 | 공식 문서 | [픽스버스 1](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) [픽스버스 2](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 조건에 따라 달라지는 값 | 소리를 바라면: generate\_audio\_switch를 true로 적어야 소리가 납니다 | 글→영상, 처음 그림→영상 | 공식 문서 | [픽스버스 1](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) [픽스버스 2](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 조건에 따라 달라지는 값 | 길게(60초까지) 만들면: 출시 글은 60초까지 이어 만드는 것을 시험(베타) 방식이라 하고, 한 번에 40컷까지 된다고 적습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 조건에 따라 달라지는 값 | V7로 그림 한 장에서 시작하면: 글을 비워도 됩니다 | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 조건에 따라 달라지는 값 | 그림을 주소로 올리면: 그림 형식(image MIME)로 답하는 주소여야 합니다. application/octet-stream은 안 됩니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-image-13016631e0.md) |
| 조건에 따라 달라지는 값 | 그림을 주소로 넣으면: 공개된 HTTP · HTTPS 주소만 됩니다(포트 80 · 443 · 주소 하나 2,048바이트까지) | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 조건에 따라 달라지는 값 | 소리만 넣으면: 글을 비워도 되고 길이를 안 적으면 5초. 비율은 정해진 값으로 꼭 적습니다(auto 안 됩니다) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 참조 방식이면: 참조를 하나는 꼭 넣고, 해상도와 비율도 늘 적어야 합니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 먼저 올린 파일 번호로 넣으면: 만들기를 시킬 계정과 지역에서 올린 것이어야 합니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 파일을 주소로 넣으면: 공개된 HTTP · HTTPS 주소만 됩니다(포트 80 · 443 · 주소 하나 2,048바이트까지) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 소리를 바라면: generate\_audio\_switch를 true로 적어야 소리가 납니다. 참조 소리를 넣는 것과는 따로입니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 그림이나 영상을 넣으면: 글과 길이(3–60초)를 꼭 적습니다. 비율은 auto도 됩니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 만들 길이가 참조 영상의 길이와 다르면: 모델이 빠르기를 맞추느라 결과가 달라질 수 있습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면: 넣은 영상의 길이까지 값을 매깁니다. 참조 영상을 모두 더해 1초 단위로 한 번 올리고, 나오는 초와 더해 계산 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0.md) |
| 조건에 따라 달라지는 값 | 소리를 참조로 넣으면(모델 기능 표의 말): 그림이나 영상이 하나는 함께 있어야 한다고 적습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/model-capability-map-2394982m0.md) |
| 함께 쓸 수 없는 것 | 템플릿(template\_id)은 V7에서 못 씁니다 | 글→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) |
| 함께 쓸 수 없는 것 | 보통 만들기에서 효과음 · 입 모양 맞추기 항목(sound\_effect · lip\_sync)은 V3.5 · V4 · V4.5 · V5에서만 씁니다. V7은 이 목록에 없습니다 | 글→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) |
| 함께 쓸 수 없는 것 | 올린 그림 번호(img\_id)와 주소(img\_url) 가운데 하나만 보냅니다 | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 함께 쓸 수 없는 것 | 비율 항목은 보내지 않습니다(그림 비율을 따릅니다) | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 함께 쓸 수 없는 것 | 참조 하나에는 올린 파일 번호와 주소 가운데 하나만 씁니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 함께 쓸 수 없는 것 | V7은 주체 · 배경 종류(type)를 쓰지 않으니 빼야 합니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 넣을 그림 파일 | JPEG · PNG · WebP · 하나 20MB까지 · 변마다 10,000px 안 · 긴 변이 짧은 변의 4배 안 | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-image-13016631e0.md) |
| 넣을 그림 파일 | JPEG · PNG · WebP · 하나 20MB까지 · 변마다 10,000px 안 · 긴 변이 짧은 변의 4배 안(올릴 때의 한도) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-image-13016631e0.md) |
| 넣을 그림 파일 | 하나 20MB까지 · 긴 변이 짧은 변의 4배 안 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 넣을 영상 파일 | MP4 · MOV · WebM · 하나 50MB까지 · 긴 변이 짧은 변의 4배 안 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-media-video-and-audio-43051206e0.md) |
| 넣을 소리 파일 | MP3 · WAV · M4A · AAC · 하나 15MB까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-media-video-and-audio-43051206e0.md) |
| 만들 수 있는 길이 | 3–60초(1초 단위 · 모델별 표의 값). 같은 페이지 항목 설명에는 1–60초라고 적혀 있어 가장 짧은 길이가 서로 다름 | 글→영상, 처음 그림→영상 | 공식 문서 | [픽스버스 1](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) [픽스버스 2](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 만들 수 있는 길이 | 3–60초(1초 단위) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 2k(소문자로 적습니다) | 글→영상, 처음 그림→영상 | 공식 문서 | [픽스버스 1](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) [픽스버스 2](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 2k(소문자로 적습니다) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 16:9 · 9:16 · 4:3 · 3:4 · 1:1 · 2:3 · 3:2 · 21:9 | 글→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md) |
| 화면 비율 | 넣은 그림을 따릅니다 | 처음 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/model-capability-map-2394982m0.md) |
| 화면 비율 | auto · 16:9 · 9:16 · 4:3 · 3:4 · 1:1 · 2:3 · 3:2 · 21:9(소리만 넣을 때는 auto 안 됩니다) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 참조에 붙인 이름(ref\_name)을 글에서 @이름 으로 부르고 빈칸을 하나 둡니다. 이름은 안 붙여도 됩니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 글에서 참조를 부르는 법 | 이름에는 @ 를 붙이지 않고 큰 글자와 작은 글자를 가림. 한 요청에서 같은 이름을 두 번 쓰지 못합니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 공식이 권하는 값 | 나올 영상의 형식과 한 문장 줄거리 → 그대로 둘 인물과 소품 → 컷이나 박자의 시간 → 카메라 길 → 소리 → 뺄 것 차례로 씁니다(참조가 있으면 줄거리 다음에 무엇을 먼저 따를지 우선순위를 적습니다). 30초짜리면 시간 항목을 다 더해 30초가 되게 합니다 | 글→영상, 처음 그림→영상 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 공식이 권하는 값 | 시간을 0.1초 단위까지 적을 수 있습니다(예 \[0.5s\]) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 공식이 권하는 값 | 인물이 흔들리면 나오는 사람 수를 줄이고 인물마다 참조를 하나씩 맡깁니다 | 참조→영상 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 공식이 권하는 값 | 나올 영상의 형식과 한 문장 줄거리 → 참조 가운데 무엇을 먼저 따를지(우선순위) → 그대로 둘 인물과 소품 → 컷이나 박자의 시간 → 카메라 길 → 소리 → 뺄 것 차례로 씁니다. 30초짜리면 시간 항목을 다 더해 30초가 되게 합니다 | 참조→영상 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 지원 여부 | V7은 이 API의 모델 목록에 없습니다(C1 · V6 · V5.6 · V5만 됩니다) | 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md) |
| 지원 여부 | V7은 안 되고 V6만 됩니다 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |

</details>

<details><summary>PixVerse V6, PixVerse API(영문 문서) (값 36개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 5,000자까지 | 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [픽스버스 1](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md) [픽스버스 2](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 오류가 납니다(API 공통 오류표의 400018 · 400019. 방식마다 따로 적지는 않습니다) |  | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/error-codes-2394992m0.md) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 2장(처음 · 끝 모두 꼭 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md) |
| 참조 그림 수 | 그림만 넣는 보통 방식 1–7장 · omni 방식 10장까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 영상 수 | 늘릴 영상 1개 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 참조 영상 수 | 2개까지(omni 방식) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 영상 길이(한 개) | 늘릴 영상은 30초까지 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | omni 방식일 때: 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조 소리 수 | 소리는 못 넣습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 이어 늘리면: 원본과 늘린 것을 합쳐 40초 안이어야 합니다 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으려면: reference\_mode를 omni로 적어야 합니다. 보통 그림 방식에는 영상을 못 넣습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 소리를 바라면: generate\_audio\_switch를 true로 적어야 소리가 납니다. 적지 않으면 소리가 없습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면: 길이를 고를 수 없습니다. 0으로 적고, 가장 긴 참조 영상의 길이를 따라감 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 함께 쓸 수 없는 것 | 그림마다 올린 번호와 주소 가운데 하나만 씁니다. 처음과 끝은 서로 다른 방법으로 넣어도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/first-and-last-frame-video-43051213e0.md) |
| 함께 쓸 수 없는 것 | 픽스버스가 만든 영상 번호와 올린 영상 번호 가운데 하나만 넣습니다 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 함께 쓸 수 없는 것 | 참조 영상 하나에는 올린 번호 · 주소 · 픽스버스가 만든 영상 번호 가운데 하나만 씁니다 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 넣을 그림 파일 | JPEG · PNG · WebP · 하나 20MB까지 · 변마다 10,000px 안 | 참조→영상, 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-image-13016631e0.md) |
| 넣을 영상 파일 | 50MB까지 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 넣을 영상 파일 | 올리기 API(Upload Media)로 먼저 올려 넣을 때(API가 받는 형식이고, V6만 따로 다룬 말은 없음): MP4 · MOV · WebM | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/upload-media-video-and-audio-43051206e0.md) |
| 만들 수 있는 길이 | 1–15초(모델 기능 표의 V6 값) | 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/model-capability-map-2394982m0.md) |
| 만들 수 있는 길이 | 1–15초를 더 붙입니다 | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 만들 수 있는 길이 | 그림만 넣으면 1–15초 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 만들 수 있는 해상도 | 360p · 540p · 720p · 1080p(모델 기능 표의 V6 값) | 처음과 끝 그림→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/model-capability-map-2394982m0.md) |
| 만들 수 있는 해상도 | 360p · 540p · 720p · 1080p | 영상 늘리기 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/video-extend-43051216e0.md) |
| 만들 수 있는 해상도 | 360p · 540p · 720p · 1080p | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 16:9 · 9:16 · 4:3 · 3:4 · 1:1 · 2:3 · 3:2 · 21:9(omni 방식은 auto도 됩니다) | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 부르는 말: @이름 다음에 빈칸 | 참조→영상 | 공식 문서 | [픽스버스](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |

</details>

<details><summary>PixVerse V7, 픽스버스 앱(공식 소개 글) (값 27개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 30장까지 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 참조 영상 수 | 5개까지 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 5개까지 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리를 참조로 넣으면: 그림이나 영상이 하나는 함께 있어야 합니다 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7) |
| 조건에 따라 달라지는 값 | 앱에서 만들면: 요금제가 해상도의 천장을 정합니다. 베이직 540p · 스탠더드 720p 까지라 1080p와 2K는 더 높은 요금제가 있어야 합니다 |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7) |
| 조건에 따라 달라지는 값 | 길게 만들면: 60초 방식은 아직 시험(베타)이니, 납품 일정을 거기에 기대기보다 먼저 시험해 보라고 권합니다 |  | 권장 | [픽스버스](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7) |
| 조건에 따라 달라지는 값 | V7을 쓰려면: 계정마다 열려 있어야 씁니다(시험 버전) |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/model/pixverse-v7) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 3–60초 |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/model/pixverse-v7) |
| 만들 수 있는 해상도 | 480p\~2K |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/model/pixverse-v7) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 여덟 가지(16:9 · 9:16 · 1:1 따위) |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/model/pixverse-v7) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 예시 글에서 @image1 · @image2처럼 부르고 무엇의 참조인지 함께 적습니다 | 참조→영상 | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 공식이 권하는 값 | 나올 영상의 형식과 한 문장 줄거리 → 참조 가운데 무엇을 먼저 따를지(우선순위) → 그대로 둘 인물과 소품 → 컷이나 박자의 시간 → 카메라 길 → 소리 → 뺄 것 차례로 씁니다. 30초짜리면 시간 항목을 다 더해 30초가 되게 합니다 | 참조→영상 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 공식이 권하는 값 | 시간을 0.1초 단위까지 적을 수 있습니다(예 \[0.5s\]) |  | 공식 문서 | [픽스버스](https://pixverse.ai/en/blog/pixverse-unveils-v7) |
| 공식이 권하는 값 | 나올 영상의 형식과 한 문장 줄거리 → 그대로 둘 인물과 소품 → 컷이나 박자의 시간 → 카메라 길 → 소리 → 뺄 것 차례로 씁니다(참조가 있으면 줄거리 다음에 무엇을 먼저 따를지 우선순위를 적습니다). 30초짜리면 시간 항목을 다 더해 30초가 되게 합니다 | 글→영상 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |

</details>

<details><summary>PixVerse V7, 픽스버스 CLI(공식 깃허브 · 앱 계정으로 씀) (값 62개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 | 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 30장까지. 화소를 모두 더해 4억(400MP) 미만이어야 합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 그림 수 | 1장(시작 그림) | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/create-video.md) |
| 참조 그림 수 | 꼭 2장(처음 · 끝 차례로) | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 참조 그림 수 | 10장까지(고칠 영상과 함께) | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 참조 영상 수 | 5개까지 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 영상 수 | 고칠 원본 1개뿐(다른 참조 영상은 못 넣습니다) | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 참조 영상 길이(한 개) | 각각 3–30초 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 영상 길이(한 개) | 원본은 3–30초 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 30초까지(소리와 따로 계산) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 소리 수 | 5개까지 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 소리 수 | 5개까지 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 참조 소리 길이 | 각각 3–30초 · 모두 합쳐 30초까지(영상과 따로 계산) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 영상 고치기 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | V7로 글이나 그림 한 장에서 만들면: 늘 소리가 함께 나옵니다 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-models.md) |
| 조건에 따라 달라지는 값 | V7 Flash로 만들면: 480p와 720p만 됩니다. 고치기는 안 되고, 그림 한 장에서 시작할 때도 글을 꼭 적어야 합니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |
| 조건에 따라 달라지는 값 | 초안 방식(V7 Draft Mode)으로 만들면: 480p로만 나옵니다. 14일 안에 720p · 1080p(기본) · 1440p 완성본으로 바꿀 수 있습니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |
| 조건에 따라 달라지는 값 | 참조 영상을 딱 하나 넣으면: 그림이나 소리를 함께 넣어도 길이와 비율이 그 영상을 따르는 것이 기본입니다(따로 정할 수 있습니다) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 조건에 따라 달라지는 값 | 소리만 넣으면: 글을 비워도 됩니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 조건에 따라 달라지는 값 | 참조 그림을 여러 장 넣으면: 화소를 모두 더해 4억(400MP) 미만이어야 합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 조건에 따라 달라지는 값 | V7로 만들면: 소리를 켜고 끄는 말(--audio · --no-audio)을 듣지 않습니다. 소리가 든 영상이 나올 수 있습니다 | 참조→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) |
| 조건에 따라 달라지는 값 | 그림 한 장에서 시작하면: 글을 비워도 됩니다(V7과 초안 방식) | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |
| 조건에 따라 달라지는 값 | 이어 갈 그림이 석 장 이상이면: 이웃한 두 장마다 하나씩 나눠 만듭니다(첫째와 둘째, 둘째와 셋째) | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 조건에 따라 달라지는 값 | V7로 두 그림을 이으면: 글을 비워도 됩니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 조건에 따라 달라지는 값 | 원본 영상을 넣어 고치면(create edit): 참조 그림은 10장, 참조 소리는 5개까지이고, 원본 말고 다른 참조 영상은 못 넣습니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 조건에 따라 달라지는 값 | 고치면: 원본이 길이와 화면 형식을 정합니다. 따로 고르는 항목이 없습니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 조건에 따라 달라지는 값 | V7 Flash나 초안 방식이면: 고치기가 안 됩니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | JPEG · PNG · WebP. 올릴 때 4096×4096과 20MB 안에 들도록 필요하면 눌러(압축해) 올립니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 하나 200MiB까지(올리기 한도) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 영상 고치기 | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 하나 15MB까지 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 영상 고치기 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 3–60초(정하지 않으면 5초) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-models.md) |
| 만들 수 있는 길이 | 3–60초. 정하지 않으면 5초이고, 참조 영상을 딱 하나 넣었을 때만 auto가 기본 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) |
| 만들 수 있는 길이 | 3–60초(정하지 않으면 5초) | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 만들 수 있는 길이 | 원본과 같습니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 만들 수 있는 해상도 | 480p(기본) · 720p · 1080p · 1440p | 참조→영상, 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-models.md) |
| 만들 수 있는 해상도 | 480p(기본) · 720p · 1080p · 1440p | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 만들 수 있는 해상도 | 480p(기본) · 720p · 1080p · 1440p | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 16:9(기본) · 21:9 · 4:3 · 1:1 · 3:4 · 9:16 · 3:2 · 2:3 | 글→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) |
| 화면 비율 | 16:9(기본) 따위의 정해진 비율. 그림 한 장만 넣거나 영상을 하나 넣으면 auto가 기본 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 화면 비율 | 넣은 그림을 따릅니다 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |
| 화면 비율 | 넣은 그림을 따릅니다(비율을 정하는 항목이 없습니다) | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 화면 비율 | 원본을 따릅니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 한 번에 만드는 개수 | 1–4개 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/create-video.md) |
| 한 번에 만드는 개수 | 1–4개 | 참조→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브 1](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) [깃허브 2](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/transition.md) |
| 한 번에 만드는 개수 | 1개 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 글에서 참조를 부르는 법 | 부르는 말: @image1 · @video1 · @audio1처럼 넣은 차례대로 종류마다 번호로 부름 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md) |
| 글에서 참조를 부르는 법 | 원본은 @video1, 참조 그림은 @image1부터, 소리는 @audio1부터 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) |
| 공식이 권하는 값 | 글은 쓰는 사람의 말로 적고, 대사는 원래 말 그대로 둡니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 권장 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md) |
| 공식이 권하는 값 | 컷마다 「shot1 \| 0–4 s」 형식의 이름을 붙입니다. 시간만 나눠 적으면 컷이 갈리지 않습니다. 한 컷으로 이어 찍으려면 첫머리에 「one continuous take」라고 적고, 컷 이름 없이 시간 조각만 적습니다 | 참조→영상, 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md) |
| 공식이 권하는 값 | 시간 조각마다 큰 변화는 하나. 단순한 행동이면 컷 목록 말고 몇 문장으로 적습니다 | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md) |
| 공식이 권하는 값 | 참조마다 맡은 일을 주고, 무엇을 지키고 무엇을 바꿀지 적습니다 | 참조→영상, 영상 고치기 | 권장 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md) |
| 공식이 권하는 값 | 그림에 있는 것을 다시 묘사하지 말고, 그림의 자세에서 시작해 다음에 바뀌는 것을 적습니다 | 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md) |
| 공식이 권하는 값 | 그대로 둘 것을 모두 적고 바꿀 것 하나를 또렷이 적습니다(앱 프롬프트 안내의 말) | 영상 고치기 | 권장 | [픽스버스](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide) |
| 지원 여부 | CLI 1.5.0에서 create extend가 빠졌습니다. 1.5.7부터 create edit --extend로 3–30초 영상을 전체 길이 최대 60초까지 늘릴 수 있습니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) |

</details>

## 읽은 공식 문서

- [PixVerse V7 Prompting(공식 글쓰기 스킬, 깃허브)](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/pixverse-v7-prompting/SKILL.md)
- [PixVerse V7 Prompt Guide(프롬프트 안내)](https://pixverse.ai/en/blog/pixverse-v7-prompt-guide)
- [How to Make a 60-Second AI Video With PixVerse V7(60초 만들기)](https://pixverse.ai/en/blog/how-to-make-a-60-second-ai-video-with-pixverse-v7)
- [PixVerse Unveils V7(소개 글)](https://pixverse.ai/en/blog/pixverse-unveils-v7)
- [PixVerse V7 vs V6(바뀐 점)](https://pixverse.ai/en/blog/pixverse-v7-vs-v6)
- [Seedance 2.6 vs PixVerse V7(비교)](https://pixverse.ai/en/blog/seedance-2-6-vs-pixverse-v7)
- [Text-to-Video(API)](https://docs.platform.pixverse.ai/text-to-video-13016634e0.md)
- [Image-to-Video(API)](https://docs.platform.pixverse.ai/image-to-video-13016633e0.md)
- [Reference-to-Video(API)](https://docs.platform.pixverse.ai/reference-to-video-fusion-43051214e0.md)
- [Model Capability Map(모델 기능 표)](https://docs.platform.pixverse.ai/model-capability-map-2394982m0.md)
- [PixVerse API Pricing(요금)](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0.md)
- [Video reference generation(CLI의 참조 한도)](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/references/video-reference.md)
- [Edit Video(CLI의 고치기 한도)](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
