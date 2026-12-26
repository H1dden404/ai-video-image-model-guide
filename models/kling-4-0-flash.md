# Kling 4.0 Flash

각 회사와 관계없는 비공식 정리입니다.

4.0을 빠르고 싸게 줄인 모델입니다. 720p로 20초까지 만들고, 처음 그림과 옴니 참조와 고치기는 되지만 끝 그림과 가운데 그림과 목소리 참조는 안 됩니다.

클링 AI, 영상 모델, 2026년 11월 4일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 4.0 안내의 언어 목록에는 한국어가 있지만, Flash도 같다는 말은 없습니다. [클링](https://kling.ai/quickstart/kling-4-model-user-guide)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/kling-4-0-flash.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 영문만 쓰면 26,000자, 영문이 아닌 글만 쓰면 11,000자까지로 4.0과 같습니다. 영문과 다른 글을 섞으면 한도를 나눠 씁니다. 영문을 13,000자(절반) 썼다면 한국어는 5,500자(절반)까지입니다. 웹 앱에는 Flash의 한도가 따로 적혀 있지 않습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 넣은 것마다 무엇에 쓰는지 밝혀 적습니다. 번호만 적으면 모델이 쓰임을 짐작합니다. 글에서는 @id로 부르고, 이름(id)은 한 요청 안에서 겹치면 안 됩니다. | 그림 10장, 영상 5개, 등록한 주체 7개까지이고 모두 합쳐 15개를 넘지 못합니다. 영상을 넣어도 그림은 10장 그대로지만, 영상은 합쳐 20초까지로 4.0보다 짧습니다. 목소리, 끝 그림, 가운데 그림은 안 됩니다. | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남기라고 합니다. 3–20초까지 720p로만 나오니 시안을 여러 번 볼 때 알맞습니다. 몇 장일 때 가장 좋은지는 공식 글에 없습니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 쓰는 법은 4.0과 같은 설명서를 따릅니다. 주인공, 장소, 움직임, 감정을 먼저 또렷이 쓰고 카메라, 시간, 소리를 더합니다. 길이는 글보다 설정이 먼저입니다. | 글만 넣는 방식이라 참조는 없습니다. 그림이나 영상이나 등록한 주체를 넣으려면 옴니 API로 가야 합니다. 3–20초까지 720p로만 나오고 HDR은 안 됩니다. | 빨리 여러 번 시험하거나 짧은 영상을 만들 때 쓰라고 합니다. 길이 항목을 비우고 글에도 길이가 없으면 10초로 나옵니다. 몇 자일 때 가장 좋은지는 공식 글에 없습니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 처음 그림 뒤에 벌어질 움직임과 카메라, 그대로 둘 것을 적습니다. 이 API에는 그림에 이름(id)을 붙이는 항목이 없고, 글에서 어떻게 부르는지도 공식 글에 없습니다. | 처음 그림 1장만 됩니다. 끝 그림과 가운데 그림은 받지 않습니다. 참조 그림, 영상, 등록한 주체를 함께 넣으려면 옴니 API로 가야 하고, 목소리 참조는 Flash에서 아예 안 됩니다. | 빨리 여러 번 시험할 때 쓰라고 합니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. 3–20초까지 720p로만 나옵니다. 나오는 비율을 무엇으로 정하는지는 Flash 문서에 없습니다. |
| 처음과 끝 그림→영상 | 안 됩니다. Flash는 끝 그림과 가운데 그림을 받지 않고 처음 그림 1장만 됩니다. 처음과 끝을 함께 정하려면 4.0이나 4.5 Preview를 씁니다. 공식 스킬은 옴니 API로 보내라고 하지만 API 문서의 넣는 종류에는 끝 그림이 없습니다. | | | |
| 영상 고치기 | 「참조→영상」과 같습니다. | 「참조」라고만 적으면 새로 만들기로 읽힐 수 있어 「Edit @영상」이라고 적으라고 권합니다. 바꿀 것과 그대로 둘 것을 함께 적습니다. 웹 안내에는 Flash로 고칠 수 있다는 말이 없습니다. | 고칠 영상은 1개이고, 참조 영상까지 합쳐 5개, 20초까지입니다. 그림 10장과 등록한 주체 7개를 더하되 모두 합쳐 15개까지입니다. 목소리 참조는 안 되지만 넣은 영상의 원래 소리는 살릴 수 있습니다. | 고칠 영상은 가로와 세로 모두 700px 이상, 3–20초, 300MB 이하여야 합니다. 길이 항목을 비우고 글에도 길이가 없으면 고칠 영상의 길이를 따릅니다. 720p로만 나옵니다. |
| 영상 늘리기 | 안 됩니다. 아직 열리지 않은 기능입니다. 4.0과 Flash를 함께 다루는 설명서에 「곧 나온다」고만 적혀 있고, Flash에도 열릴지는 따로 적혀 있지 않습니다. 앞 영상의 마지막 그림을 처음 그림으로 넣어 이어 만듭니다. | | | |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 10장** 등록한 주체 7개까지 더해 모두 15개를 넘지 못합니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) | **그림 10장, 영상 5개** 영상을 넣어도 그림은 줄지 않습니다. 영상은 각각 3초 이상, 합쳐 20초까지로 4.0보다 짧습니다. 이렇게 넣으면 15개가 다 찹니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) | **안 됩니다.** Flash는 목소리 참조를 받지 않습니다. 넣은 영상의 원래 소리만 살릴 수 있습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) | **처음 · 끝 그림 1장, 그림 9장, 영상 5개** 처음 그림만 됩니다. 처음 그림도 그림 10장 안에 들고, 다른 참조와 함께 넣을 수 있습니다. 끝 그림과 가운데 그림은 안 됩니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남기라고 합니다. |

## 공식이 말하는 만드는 차례

1. 인물, 장소, 화풍, 빛을 먼저 적습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video)
2. 누가 어떻게 움직이고 카메라가 어떻게 따라가는지, 무엇이 먼저인지 차례대로 적습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video)
3. 참조가 필요하면 옴니 API로 가서 참조마다 맡은 일을 적습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni)
4. 4.0으로 넘어가기 전에 싸게 여러 번 시험하는 데 씁니다. [클링](https://kling.ai/quickstart/kling-4-model-user-guide)

## 프롬프트의 뼈대

```text
Organize prompts around reference roles, overall settings, event sequences, and audio requirements.
```

4.0과 같은 네 부분입니다. 참조가 맡은 일, 전체 설정, 시간 차례, 소리 차례로 씁니다. 자세한 형식은 4.0의 뼈대를 그대로 씁니다. (클링 공식 틀을 줄여 옮김) [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni)

## 영문으로 쓸 때

- 글자 한도는 4.0과 같습니다. 영문만 쓰면 26,000자까지입니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video)

## 중문으로 쓸 때

- 글자 한도는 4.0과 같습니다. 중문만 쓰면 11,000자까지입니다. [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/text-to-video)

## 참조를 넣고 부르는 법

- 그림 10장, 영상 5개(합쳐 20초), 주체 7개(그 가운데 영상 주체 3개)까지이고 모두 합쳐 15개까지입니다. 목소리는 못 넣습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni)
- 쓰임을 적지 않고 부르기만 하면 모델이 짐작해서 바라던 것과 달라질 수 있습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni)

## 하지 말라는 것

- 끝 그림이나 가운데 그림을 넣지 않습니다. Flash는 처음 그림만 받습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video)
- 글→영상 API에 참조를 넣지 않습니다. 옴니 API를 써야 합니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video)

## 가장 좋은 조건

- 첫 그림 뒤에 벌어질 일, 카메라 움직임, 그대로 둘 것(얼굴, 장소, 화풍)을 함께 적습니다. [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video)

## 다른 모델과 다른 점

- 4.0에서 줄어든 것은 길이(30초 → 20초), 해상도(720p만), 끝 그림과 가운데 그림입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 목소리 만들기와 주체에 목소리 묶기가 안 됩니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 넣는 영상도 하나와 합계 모두 20초까지입니다. 4.0은 30초입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

첫 줄에 화풍과 길이와 장소를, 다음 줄부터 시간 차례로 일과 카메라를, 마지막 줄에 대사와 소리를 적습니다. 자막이나 음악이 싫으면 없다고 적습니다.

영문

```text
[Style] video, [N] seconds, at [place and time].
0–[X] s: [who does what]. Camera: [framing, one move].
[X]–[N] s: [what changes]. Camera: [framing, one move].
Sound: [who] says in [language], "[line]". Around them: [ambience]. Music: [style, or none]. No subtitles.
```

중문

```text
[风格]，[N]秒，在[地点和时间]。
0–[X]秒：[谁做什么]。镜头：[景别、一种运动]。
[X]–[N]秒：[有什么变化]。镜头：[景别、一种运动]。
声音：[谁]用[语种]说：“[台词]”。周围：[环境声]。音乐：[风格，或不要]。不要字幕。
```

### 처음 그림→영상

첫 그림을 부르고 그다음 벌어질 일만 적습니다. Sound 줄에는 바라는 소리를 적습니다. API에서는 @Image1 자리에 그림에 붙인 이름(id)을 씁니다. (클링 공식 틀을 줄여 옮김)

영문

```text
Use @Image1 as the first frame. [What happens next, in order, with camera movement].
Sound: [ambience, effects, or a spoken line in quotation marks]. No subtitles.
```

중문

```text
@图片1 作为首帧，[后续发生什么，按顺序写动作与镜头]。
声音：[环境声、音效，或用引号写出的台词]。无字幕。
```

### 참조→영상

참조마다 맡은 일을 먼저 적고, 화풍과 길이, 시간 차례의 일, 소리를 이어 적습니다. API에서는 @Image1 대신 직접 붙인 @id를 씁니다. Flash는 목소리 참조를 받지 않아 목소리 줄이 없습니다.

영문

```text
@Image1 is [person A]: same face, same clothes. @Image2 is [the place]: its space and light. @Video1: only [the camera path].
[Style], [N] seconds.
0–[X] s: [what A does, camera].
[X]–[N] s: [what comes next, camera].
Background: [ambience]. No subtitles.
```

중문

```text
@图片1 是[人物A]：脸和衣服不变。@图片2 是[地点]：用它的空间和光线。@视频1：只用[镜头路线]。
[风格]，[N]秒。
0–[X]秒：[A做什么、镜头]。
[X]–[N]秒：[接着发生什么、镜头]。
背景：[环境声]。不要字幕。
```

### 영상 고치기

「Edit(编辑)」로 시작합니다. 「Reference(参考)」라고 쓰면 새로 만들기로 갈 수 있습니다. 바꿀 것 하나와 그대로 둘 것을 함께 적습니다.

영문

```text
Edit @Video1. Change [what] to [what / @Image1]. Keep [camera, framing, timing, audio, other people] and everything else unchanged.
```

중문

```text
编辑 @视频1，将[对象]改为[目标／@图片1]，保持[镜头、构图、节奏、声音、其他人物]，其余保持不变。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| Flash의 소리 항목 설명에 「목소리 참조를 함께 쓸 수 없다」는 말이 두 글 모두 남아 있으나, Flash는 처음부터 목소리를 받지 않습니다. 숫자는 두 글이 같습니다. | 두 글의 숫자가 같습니다. 어느 쪽이 최신인지 가릴 날짜는 적혀 있지 않습니다. | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>클링 API(영문 문서 · kling.ai) (값 71개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 26,000자까지 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 11,000자까지 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 26,000) + (영문 아닌 글자 수 ÷ 11,000)이 1을 넘지 않아야 합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 참조 그림 수 | 0–10장(처음 그림 포함) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 수 | 이 API에는 넣을 수 없습니다(옴니 API에서만) | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 참조 영상 수 | 0–5개(영상으로 만든 캐릭터 주체가 있으면 그것까지 합쳐 5개) | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 수 | 고칠 영상과 참조 영상을 합쳐 5개까지 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 참조 영상 길이(한 개) | 하나마다 3–20초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 길이(모두 합쳐) | 합쳐서 3–20초. 참조 영상 · 고칠 영상 · 영상으로 만든 캐릭터 주체의 길이를 모두 더합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 참조 소리 수 | Flash는 목소리 참조를 쓸 수 없습니다 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조 소리 수 | 목소리 참조를 쓸 수 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 참조를 모두 합친 수 | 그림 + 영상 + 주체를 합쳐 15개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 10초로 나옵니다 | 글→영상, 처음 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음). 컷 수나 소리를 따로 말하지 않으면: API에서도 화면에 맞춘 소리 만들기와 여러 컷 나누기가 기본으로 켜져 있습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 그래도 Flash에서 끝 그림을 정하려면: 공식 스킬은 Flash의 끝 그림, 또는 처음과 끝 그림을 옴니 API로 보내라고 안내합니다 | 처음과 끝 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/references/capabilities.md) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 참조 영상과 영상으로 만든 캐릭터 주체를 합쳐 5개까지 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면(그림 수): 그림은 줄지 않고 10장 그대로입니다. 다만 모두 합쳐 15개라서 영상 5개와 그림 10장이면 꽉 찹니다(주체를 더 넣을 자리가 없습니다) | 참조→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 주체(Element)를 쓰면: 주체는 모두 7개까지, 그 가운데 영상으로 만든 캐릭터 주체는 3개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 영상을 넣으면: 요금 계산이 바뀝니다. 넣은 영상이 나온 영상보다 짧거나 같으면 나온 길이의 2배, 더 길면 넣은 길이와 나온 길이를 더한 만큼의 초에 값을 매깁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이 → 고칠 영상이 있으면 그 길이(반올림한 초) → 없으면 10초 차례로 정해집니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 소리 항목을 original(원래 소리)로 두면: 원래 소리를 살리려면 고칠 영상이나 참조 영상이 하나는 있어야 합니다. 고칠 영상의 소리를 쓰고, 그것이 없으면 맨 앞 참조 영상의 소리를 씁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 항목을 비우거나 소리 없이 뽑으려면: 소리 항목에는 native(그림에 맞춰 새로 만듭니다. 비우면 이것)와 original(넣은 영상의 원래 소리) 둘뿐이라 무음을 고르는 값이 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 주체를 새로 만들 때: 이름은 20자까지, 설명은 100자까지이고 둘 다 꼭 적습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 영상으로 캐릭터 주체를 만들 때: mp4나 mov, 3–8초, 1080p, 16:9나 9:16, 200MB 이하 영상 1개로 만듭니다. 사실풍 사람 모습만 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 주체를 만들 때: 정면 그림이 적어도 1장, 정면과 다른 그림(다른 각도나 가까이 찍은 것)이 1–3장 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 주체를 만드는 방식을 고를 때: 그림으로 만드는 방식(image\_refer)이면 그림 목록이 꼭 있어야 하고 영상 목록은 듣지 않습니다. 영상으로 만드는 방식이면 영상 목록이 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 사람 말소리가 든 영상으로 주체를 만들면: 목소리가 저절로 만들어져 목소리 보관함에 들어가고 그 주체에 묶입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율 → 고칠 영상 → 처음 그림 → 참조 영상 → 16:9 차례로, 맨 먼저 맞는 것을 따릅니다. 참조 영상까지 내려왔을 때 하나면 그 비율, 여럿이면 16:9입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 자동(adaptive)이 아닌 비율을 항목에 넣고 글에는 다르게 적으면: 비율 항목의 값이 프롬프트에 적은 비율보다 먼저입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 참조 영상과 영상으로 만든 캐릭터 주체를 합쳐 5개까지. 고칠 영상은 1개까지 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 영상을 고칠 때: 고칠 영상(base\_video)은 1개까지 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 고치기인데 프롬프트에 참조라고 적으면: 「참조」라고만 적으면 고치기가 아니라 새로 만들기로 갈 수 있습니다. 「편집(Edit) @영상」이라고 적고 바꿀 것과 그대로 둘 것을 함께 적기를 권합니다 | 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 참조 그림 · 참조 영상 · 주체(넣으려면 옴니 API를 써야 합니다) | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림 · 가운데 그림 · 참조 그림 · 참조 영상 · 주체 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림과 가운데 그림(Flash의 넣는 종류에 없습니다. 처음 그림만 됩니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 함께 쓸 수 없는 것 | 주체에 묶은 목소리(Flash에는 주체에 목소리를 묶는 기능이 없습니다. 주체는 쓸 수 있습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 원래 소리 살리기(original)와 목소리 참조 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하 | 참조→영상, 처음 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 넣을 그림 파일 | 가로와 세로 모두 300px 이상, 가로세로 비율 2:5–5:2여야 합니다. 영문 문서의 말은 should입니다 | 참조→영상, 처음 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 넣을 그림 파일 | 그림으로 주체를 만들 때: 주체를 만드는 그림은 jpg · jpeg · png, 한 장 10MB 이하, 300px 이상, 비율 1:2.5–2.5:1 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 넣을 영상 파일 | mp4 · mov, 하나에 300MB 이하, 전체 화소 8,294,400 이하, 초당 24–60장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 넣을 영상 파일 | 가로와 세로 모두 700–4,553px(두 끝도 됩니다), 비율 2:5–5:2여야 합니다. 영문 문서의 말은 should입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 넣을 영상 파일 | 영상은 주소(URL)로 넣습니다. base64로도 되는지는 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 길이 | 3–20초(1초 단위) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 해상도 | 720p만 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR만 됩니다(HDR 없습니다) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 초당 24장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4. 비우면 16:9(이 API의 항목에는 자동이 없습니다) | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) |
| 화면 비율 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 자동. 비우면 자동 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 글에서 @id로 부릅니다(예 = @image\_1). id는 같은 요청 안에서 겹치면 안 됩니다. 주체는 id가 꼭 있어야 하고 영상은 없어도 됩니다. 그림은 꼭 있어야 하는지 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 글에서 참조를 부르는 법 | 주체를 부를 때: 주체는 시스템이 준 등록 번호(element\_id)와 글에서 부를 id를 둘 다 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/video-omni) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 길다고 좋은 것이 아닙니다. 주인공 · 장소 · 움직임 · 감정을 먼저 또렷이 쓰고 카메라 · 시간 · 소리 · 지킬 조건을 더합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 참조마다 무엇에 쓰는지 꼭 밝혀 적으라고 합니다. 번호만 적으면 모델이 쓰임을 짐작합니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남깁니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 따라 만들 영상은 흐름 · 구도 · 카메라가 바라는 것과 비슷한 것으로 고릅니다 | 참조→영상 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 지원 여부 | Flash는 끝 그림과 가운데 그림을 받지 않습니다. 처음 그림 1장만 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0-flash/image-to-video) |
| 지원 여부 | 아직 열리지 않은 기능입니다. 4.0과 Flash를 함께 다루는 설명서의 기능 표에 「곧 나온다」라고 적혀 있습니다 | 영상 늘리기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |

</details>

<details><summary>클링 API(중문 문서 · klingai.com) (값 69개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 26,000자까지 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 11,000자까지 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 26,000) + (영문 아닌 글자 수 ÷ 11,000)이 1을 넘지 않아야 합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 참조 그림 수 | 0–10장(처음 그림 포함) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 수 | 이 API에는 넣을 수 없습니다(옴니 API에서만) | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 참조 영상 수 | 0–5개(영상으로 만든 캐릭터 주체가 있으면 그것까지 합쳐 5개) | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 수 | 고칠 영상 1개와 참조 영상을 합쳐 5개까지(영상으로 만든 캐릭터 주체도 이 5개에 듭니다) | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 길이(한 개) | 하나마다 3–20초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 영상 길이(모두 합쳐) | 합쳐서 3–20초. 참조 영상 · 고칠 영상 · 영상으로 만든 캐릭터 주체의 길이를 모두 더합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 참조 소리 수 | Flash는 목소리 참조를 쓸 수 없습니다 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 참조 소리 수 | 목소리 참조를 쓸 수 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 참조를 모두 합친 수 | 그림 + 영상 + 주체를 합쳐 15개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 10초로 나옵니다 | 글→영상, 처음 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음). 컷 수나 소리를 따로 말하지 않으면: API에서도 화면에 맞춘 소리 만들기와 여러 컷 나누기가 기본으로 켜져 있습니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 그래도 Flash에서 끝 그림을 정하려면: 공식 스킬은 Flash의 끝 그림, 또는 처음과 끝 그림을 옴니 API로 보내라고 안내합니다 | 처음과 끝 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/references/capabilities.md) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 참조 영상과 영상으로 만든 캐릭터 주체를 합쳐 5개까지 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면(그림 수): 그림은 줄지 않고 10장 그대로입니다. 다만 모두 합쳐 15개라서 영상 5개와 그림 10장이면 꽉 찹니다(주체를 더 넣을 자리가 없습니다) | 참조→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 주체(Element)를 쓰면: 주체는 모두 7개까지, 그 가운데 영상으로 만든 캐릭터 주체는 3개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 영상을 넣으면: 요금 계산이 바뀝니다. 넣은 영상이 나온 영상보다 짧거나 같으면 나온 길이의 2배, 더 길면 넣은 길이와 나온 길이를 더한 만큼의 초에 값을 매깁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이 → 고칠 영상이 있으면 그 길이(반올림한 초) → 없으면 10초 차례로 정해집니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 소리 항목을 original(원래 소리)로 두면: 원래 소리를 살리려면 고칠 영상이나 참조 영상이 하나는 있어야 합니다. 고칠 영상의 소리를 쓰고, 그것이 없으면 맨 앞 참조 영상의 소리를 씁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 항목을 비우거나 소리 없이 뽑으려면: 소리 항목에는 native(그림에 맞춰 새로 만듭니다. 비우면 이것)와 original(넣은 영상의 원래 소리) 둘뿐이라 무음을 고르는 값이 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 주체를 새로 만들 때: 이름은 20자까지, 설명은 100자까지이고 둘 다 꼭 적습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 영상으로 캐릭터 주체를 만들 때: mp4나 mov, 3–8초, 1080p, 16:9나 9:16, 200MB 이하 영상 1개로 만듭니다. 사실풍 사람 모습만 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 주체를 만들 때: 정면 그림이 적어도 1장, 정면과 다른 그림(다른 각도나 가까이 찍은 것)이 1–3장 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 주체를 만드는 방식을 고를 때: 그림으로 만드는 방식(image\_refer)이면 그림 목록이 꼭 있어야 하고 영상 목록은 듣지 않습니다. 영상으로 만드는 방식이면 영상 목록이 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 사람 말소리가 든 영상으로 주체를 만들면: 목소리가 저절로 만들어져 목소리 보관함에 들어가고 그 주체에 묶입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율 → 고칠 영상 → 처음 그림 → 참조 영상 → 16:9 차례로, 맨 먼저 맞는 것을 따릅니다. 참조 영상까지 내려왔을 때 하나면 그 비율, 여럿이면 16:9입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 자동(adaptive)이 아닌 비율을 항목에 넣고 글에는 다르게 적으면: 비율 항목의 값이 프롬프트에 적은 비율보다 먼저입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 고칠 영상 · 참조 영상 · 영상으로 만든 캐릭터 주체를 모두 합쳐 5개까지로 줍니다 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 영상을 고칠 때: 고칠 영상(base\_video)은 1개까지 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 조건에 따라 달라지는 값 | 고치기인데 프롬프트에 참조라고 적으면: 「참조」라고만 적으면 고치기가 아니라 새로 만들기로 갈 수 있습니다. 「편집(Edit) @영상」이라고 적고 바꿀 것과 그대로 둘 것을 함께 적기를 권합니다 | 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 참조 그림 · 참조 영상 · 주체(넣으려면 옴니 API를 써야 합니다) | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림 · 가운데 그림 · 참조 그림 · 참조 영상 · 주체 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림과 가운데 그림(Flash의 넣는 종류에 없습니다. 처음 그림만 됩니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 함께 쓸 수 없는 것 | 주체에 묶은 목소리(Flash에는 주체에 목소리를 묶는 기능이 없습니다. 주체는 쓸 수 있습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 원래 소리 살리기(original)와 목소리 참조 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상, 가로세로 비율 2:5–5:2 | 참조→영상, 처음 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 넣을 그림 파일 | 그림으로 주체를 만들 때: 주체를 만드는 그림은 jpg · jpeg · png, 한 장 10MB 이하, 300px 이상, 비율 1:2.5–2.5:1 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 넣을 영상 파일 | mp4 · mov, 하나에 300MB 이하, 가로와 세로 모두 700–4,553px, 전체 화소 8,294,400 이하, 비율 2:5–5:2, 초당 24–60장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 넣을 영상 파일 | 영상은 주소(URL)로 넣습니다. base64로도 되는지는 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 길이 | 3–20초(1초 단위) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 해상도 | 720p만 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR만 됩니다(HDR 없습니다) | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 초당 24장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4. 비우면 16:9(이 API의 항목에는 자동이 없습니다) | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/text-to-video) |
| 화면 비율 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 자동. 비우면 자동 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 글에서 @id로 부릅니다(예 = @image\_1). id는 같은 요청 안에서 겹치면 안 됩니다. 주체는 id가 꼭 있어야 하고 영상은 없어도 됩니다. 그림은 꼭 있어야 하는지 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 글에서 참조를 부르는 법 | 주체를 부를 때: 주체는 시스템이 준 등록 번호(element\_id)와 글에서 부를 id를 둘 다 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/video-omni) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 길다고 좋은 것이 아닙니다. 주인공 · 장소 · 움직임 · 감정을 먼저 또렷이 쓰고 카메라 · 시간 · 소리 · 지킬 조건을 더합니다 | 처음과 끝 그림→영상, 영상 늘리기 빼고 모두 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 참조마다 무엇에 쓰는지 꼭 밝혀 적으라고 합니다. 번호만 적으면 모델이 쓰임을 짐작합니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남깁니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 따라 만들 영상은 흐름 · 구도 · 카메라가 바라는 것과 비슷한 것으로 고릅니다 | 참조→영상 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 지원 여부 | Flash는 끝 그림과 가운데 그림을 받지 않습니다. 처음 그림 1장만 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0-flash/image-to-video) |
| 지원 여부 | 아직 열리지 않은 기능입니다. 4.0과 Flash를 함께 다루는 설명서의 기능 표에 「곧 나온다」라고 적혀 있습니다 | 영상 늘리기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |

</details>

<details><summary>클링 웹 앱(kling.ai · CLI와 MCP 포함) (값 26개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 안 됩니다 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | CLI나 MCP로 고치려면: who\_am\_i가 따로 작업 흐름을 알려 주지 않으면 영상 고치기는 4.0으로 보내고, 빠르기나 크레딧 아끼기가 먼저면 Flash로 보냅니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/SKILL.md) |
| 함께 쓸 수 없는 것 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 처음과 끝 그림을 함께 쓰는 방식과 여러 키프레임은 아직 안 됩니다 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 3–20초 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 만들 수 있는 해상도 | 720p만 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 만들 수 있는 해상도 | 밝기 범위는 8비트 SDR | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 빨리 여러 번 시험하거나 짧은 영상을 만들 때 씁니다 | 참조→영상, 글→영상, 처음 그림→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 지원 여부 | Flash는 처음과 끝 그림, 여러 키프레임을 아직 받지 않습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |

</details>

## 읽은 공식 문서

- [Text to Video - Create Task](https://kling.ai/document-api/api/video/4-0-flash/text-to-video)
- [文生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0-flash/text-to-video)
- [Image to Video - Create Task](https://kling.ai/document-api/api/video/4-0-flash/image-to-video)
- [图生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0-flash/image-to-video)
- [Omni Video Generation - Create Task](https://kling.ai/document-api/api/video/4-0-flash/video-omni)
- [全能参考生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0-flash/video-omni)
- [Kling 4.0 Video User Manual(4.0과 Flash를 함께 다룸)](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- [Kling 4.0 视频使用手册](https://klingai.com/document-api/api/usage-guide/kling-4-0)
- [Kling 4.0 User Guide(웹 앱 안내)](https://kling.ai/quickstart/kling-4-model-user-guide)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
