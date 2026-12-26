# Kling 4.0

각 회사와 관계없는 비공식 정리입니다.

그림, 영상, 주체, 목소리를 15개까지 섞어 30초 영상을 만들고, 있는 영상을 고치며, 4K와 HDR까지 뽑는 클링의 옴니 영상 모델입니다.

클링 AI, 영상 모델, 2026년 10월 28일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/kling-4-0.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 영문만 쓰면 26,000자, 영문이 아닌 글만 쓰면 11,000자까지이고, 참조를 넣어도 글이 꼭 있어야 합니다. 섞어 쓰면 두 한도에서 쓴 몫을 더해 1을 넘지 않아야 합니다. 웹 앱은 8,000토큰까지라고 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 넣은 것마다 무엇에 쓰는지 밝혀 적습니다. 번호만 적으면 모델이 쓰임을 짐작합니다. API는 직접 붙인 @id로, 웹 앱은 @Image1처럼 부릅니다. 음악과 효과음은 파일로 못 넣으니 글로 적습니다. | 그림 10장, 영상 5개, 목소리 3개, 등록한 주체 7개까지이고 모두 합쳐 15개를 넘지 못합니다. 영상을 넣어도 그림은 10장 그대로입니다. 영상은 합쳐 30초까지이고, 영상으로 만든 주체도 이 5개에 듭니다. | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남기라고 합니다. 따라 만들 영상은 흐름, 구도, 카메라가 비슷한 것으로 고릅니다. 몇 장일 때 가장 좋은지는 공식 글에 없습니다. |
| 글→영상 | 영문만 쓰면 26,000자, 영문이 아닌 글만 쓰면 11,000자까지입니다. 섞어 쓰면 두 한도에서 쓴 몫을 더해 1을 넘지 않아야 합니다. 웹 앱은 8,000토큰까지라고 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 주인공, 장소, 움직임, 감정을 먼저 또렷이 쓰고 카메라, 시간, 소리를 더합니다. 자막과 배경 음악은 저절로 붙을 수 있으니 싫으면 「없음」이라고 적습니다. 네거티브 프롬프트는 길게 늘어놓지 않습니다. | 글만 넣는 방식이라 참조는 없습니다. 그림이나 영상이나 등록한 주체를 넣으려면 옴니 API로 가야 합니다. 3–30초까지 나오고, HDR은 1080p와 4K에서만 됩니다. | 해상도와 HDR은 글로 적어도 켜지지 않으니 설정에서 고릅니다. 길이 항목을 비우고 글에도 길이가 없으면 10초로 나옵니다. 길다고 좋은 글은 아니라고 하고, 몇 자가 좋은지는 공식 글에 없습니다. |
| 처음 그림→영상 | 「글→영상」과 같습니다. | 처음 그림에는 그다음에 벌어질 일을 적습니다. 그림마다 이름(id)을 붙이고 글에서 @id로 부르기를 권합니다. 부를 때는 넣은 차례와 부르는 차례가 같아야 합니다. | 처음 그림 1장으로 만들 수 있고, 가운데 그림을 더하면 모두 10장까지입니다. 이 API는 그림만 받습니다. 참조 영상, 등록한 주체, 목소리와 함께 쓰려면 옴니 API로 가야 하고 그때는 모두 합쳐 15개까지입니다. | 비율을 맨 앞 그림이 정하니 바라는 비율의 그림을 넣습니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. 그림과 한 점까지 똑같아야 하면 키프레임 방식을 쓰라고 합니다. |
| 처음과 끝 그림→영상 | 「글→영상」과 같습니다. | 처음, 가운데, 끝 차례로 넣고, 가운데 그림이 여럿이면 영상에 나올 차례대로 놓습니다. 끝 그림에는 거기까지 가는 과정을 적습니다. 글에서는 @id로 부르기를 권합니다. | 처음, 가운데, 끝 그림을 모두 합쳐 10장까지입니다. 4.5와 달리 끝 그림만 넣어도 됩니다. 참조 영상, 등록한 주체, 목소리와 함께 쓰려면 옴니 API로 가야 하고 그때는 모두 합쳐 15개까지입니다. | 비율을 맨 앞 그림이 정합니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. 길이는 3–30초이고, 항목을 비우고 글에도 길이가 없으면 10초로 나옵니다. 몇 장일 때 가장 좋은지는 공식 글에 없습니다. |
| 영상 고치기 | 「글→영상」과 같습니다. | 「참조」라고만 적으면 새로 만들기로 읽힐 수 있어 「Edit @영상」이라고 적으라고 권합니다. 바꿀 것과 그대로 둘 것을 함께 적습니다. 원래 소리를 살리면 목소리 참조는 함께 못 씁니다. | 고칠 영상은 1개이고, 참조 영상까지 합쳐 5개, 30초까지입니다. 그림 10장, 목소리 3개, 등록한 주체 7개를 더하되 모두 합쳐 15개까지입니다. 처음 그림이나 끝 그림을 함께 써도 되는지는 API 문서에 없습니다. | 고칠 영상은 가로와 세로 모두 700px 이상, 3–30초, 300MB 이하여야 합니다. 길이 항목을 비우고 글에도 길이가 없으면 고칠 영상의 길이를 따릅니다. 영상을 넣으면 요금 계산이 달라지니 먼저 확인합니다. |
| 영상 늘리기 | 안 됩니다. 설명서에 「곧 나온다, 여러 번 이어 최대 2분」이라고만 적혀 있습니다. 지금은 앞 영상의 마지막 그림을 처음 그림으로 넣어 이어 만듭니다. | | | |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 10장** 등록한 주체 7개까지 더해 모두 15개를 넘지 못합니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni) | **그림 10장, 영상 5개** 영상을 넣어도 그림은 줄지 않습니다. 영상은 한 개에 3초 이상, 합쳐 30초까지입니다. 이렇게 넣으면 15개가 다 차서 주체와 목소리를 더 넣을 자리가 없습니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni) | **그림 10장, 영상 2개, 소리 3개** 목소리만 3개까지 되고 음악과 효과음 파일은 안 됩니다. 셋을 다 채우면 18개라 15개를 넘으므로, 목소리 3개를 넣을 때는 그림 10장에 영상 2개, 또는 그림 7장에 영상 5개까지입니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni) | **처음 · 끝 그림 2장, 그림 8장, 영상 5개** 옴니 API에서는 처음, 가운데, 끝 그림을 다른 참조와 함께 넣을 수 있고, 이 그림들도 그림 10장 안에 듭니다. 키프레임 방식의 API와 웹 앱의 키프레임 메뉴는 그림만 10장까지 받습니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni) | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남기라고 합니다. |

## 공식이 말하는 만드는 차례

1. 할 일에 맞는 API를 고릅니다. 참조가 있으면 옴니, 보여 줄 순간이 정해졌으면 키프레임(그림→영상), 글뿐이면 글→영상입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
2. 한 문장으로 주인공, 장소, 움직임, 감정을 씁니다. 그다음 카메라, 시간, 소리, 조건 가운데 결과를 정말 바꾸는 것만 더합니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
3. 참조마다 맡은 일을 적고, 가져오지 말 것도 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
4. 시간 구간으로 사건을 나누고, 구간마다 화면, 움직임, 감정, 카메라와 앞뒤 이음을 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
5. 결과가 다르면 참조마다 맡은 일을 적었는지, 「고급스럽게」 같은 흐린 말을 썼는지부터 살핍니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 프롬프트의 뼈대

```text
Asset Roles → Overall Settings → Sequence of Events → Audio
```

네 부분으로 씁니다. ① 참조마다 맡은 일입니다. 이것은 무엇이고 무엇을 지키는지, 영상에서는 무엇만 가져오는지 적습니다. ② 전체 설정입니다. 장소와 질감, 화풍, 카메라 느낌을 적습니다. ③ 시간 차례입니다. 0–X초, X–Y초, 끝으로 나눕니다. ④ 소리입니다. 누가 무슨 말을 하는지, 배경 소리, 음악, 효과음을 적습니다. (클링 공식 틀을 줄여 옮김) [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 영문으로 쓸 때

- 영문만 쓰면 26,000자, 영문이 아닌 글만 쓰면 11,000자입니다. 참조와 컷이 많은 긴 글은 영문이 자리를 덜 먹습니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni)
- 영문 글에서 참조는 @Image1, @Video1, @Element1 형식으로 부릅니다. 웹 앱은 올린 차례대로 번호가 붙고, API는 직접 붙인 id를 씁니다. [클링](https://kling.ai/quickstart/kling-4-model-user-guide)
- 다른 언어 대사는 영문 글 안에서도 그 언어 글자 그대로 따옴표에 넣습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 중문으로 쓸 때

- 중문만 쓰면 11,000자까지입니다. 영문을 섞으면 (영문 ÷ 26,000) + (중문 ÷ 11,000)이 1을 넘지 않게 합니다. [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni)
- 중문 글에서 참조는 @图片1, @视频1, @主体1 형식으로 부릅니다. 고치기는 「编辑」, 참조는 「参考」로 가려 씁니다. [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0)
- 콘티 그림에 적힌 격자, 제목, 중문 주석이 영상에 찍혀 나올 수 있으니, 다 된 화면을 만들라고 적습니다. [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0)
- 공식 스킬은 글자 수와 토큰 수 사이에 딱 맞는 환산이 없다고 적습니다. 쓰는 곳의 단위로 셉니다. 웹 앱은 토큰, API는 글자입니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/references/capabilities.md)

## 참조를 넣고 부르는 법

- 넣는 종류를 가려 씁니다. 움직임이나 카메라만 본뜰 영상은 feature\_video, 고칠 영상은 base\_video, 얼굴이나 물건 그림은 refer\_image, 만들어 둔 주체는 element, 목소리는 voice입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 그림 10장, 영상 5개(합쳐 30초), 주체 7개(그 가운데 영상 주체 3개), 목소리 3개까지이고 모두 합쳐 15개까지입니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 영상에서 무엇만 가져오는지 적고, 사람과 장소는 가져오지 말라고 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 처음 그림, 끝 그림, 참조 그림을 함께 넣으면 그림들 가운데 처음 그림을 맨 앞에, 끝 그림을 맨 뒤에 둡니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni)
- 세 방향 그림은 한 인물을 고정하는 데, 여러 칸으로 나뉜 장소 그림은 한 공간을 알려 주는 데 씁니다. 글씨나 테두리까지 따라 그리지 말라고 적습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/SKILL.md)
- 콘티 그림은 컷 차례, 구도, 카메라 길의 참조로 쓰고, 인물 생김새는 따로 인물 그림에 맡깁니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 하지 말라는 것

- 영상을 고칠 때 「Reference」라고 쓰지 않습니다. 새로 만들기로 갈 수 있습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 네거티브 프롬프트를 길게 늘어놓지 않습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 배경 음악이나 효과음 파일을 넣으려 하지 않습니다. 받지 않으니 글로 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 「컷 없이 한 번에」와 「딱 끊어 바꾸기」를 한 글에 함께 적지 않습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/SKILL.md)
- 원래 소리를 살리는 설정과 목소리 참조를 함께 쓰지 않습니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni)
- 키프레임 API에 참조 영상, 주체, 목소리를 넣지 않습니다. 옴니 API로 가야 합니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 가장 좋은 조건

- 자막과 배경 음악은 저절로 붙을 수 있습니다. 싫으면 「no subtitles」, 「no background music」을 꼭 적습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 화풍을 바꿀 때는 바라는 화풍을 쓰고 섞이면 안 될 것을 콕 집어 뺍니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0-prompt-guide)
- 따라 만들 때는 흐름과 컷 짜임이 바라는 것과 비슷한 영상을 고를수록 잘 됩니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 흐린 말 대신 눈에 보이는 것을 적습니다. 「고급스러운 느낌」 대신 「옆 뒤에서 온 빛이 테두리를 그리고 배경은 흐리며 표면에 고운 무광 알갱이가 보인다」처럼 씁니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 복잡한 움직임은 「준비 → 닿거나 힘주기 → 과정 → 결과」 차례로 적습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/SKILL.md)
- 시간 구간은 흐름을 권하는 것이지 한 장 한 장 지켜 준다는 뜻이 아닙니다. 꼭 맞춰야 할 순간은 키프레임으로 잡습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/SKILL.md)
- 감정은 눈에 보이는 몸짓으로 적고, 시간을 맞출 움직임은 초와 묶습니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)

## 다른 모델과 다른 점

- 참조 영상과 영상 고치기가 됩니다. 4.5는 안 됩니다. [클링](https://kling.ai/document-api/guides/capability-map/video)
- 이전 버전인 3.0 옴니는 참조 영상을 넣으면 그림과 주체가 7개에서 4개로 줄었습니다. [클링](https://kling.ai/document-api/api/video/3-0-omni/video-omni)
- 4.0에는 그 규칙이 없습니다. 영상을 넣어도 그림은 10장까지이고, 모두 합쳐 15개만 넘지 않으면 됩니다. [클링](https://kling.ai/document-api/api/video/4-0/video-omni)
- 끝 그림만 넣는 것도 됩니다. 4.5는 처음 그림이 꼭 있어야 합니다. [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- 4K와 10비트 HDR이 됩니다. [클링](https://kling.ai/document-api/guides/capability-map/video)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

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

첫 그림을 부르고 그다음 벌어질 일만 적습니다. API에서는 @Image1 자리에 그림에 붙인 id를 씁니다. (클링 공식 틀을 줄여 옮김)

영문

```text
Use @Image1 as the first frame. [What happens next, in order, with camera movement].
[Audio] [ ]. No subtitles.
```

중문

```text
@图片1 作为首帧，[后续发生什么，按顺序写动作与镜头]。
【声音】[ ]。无字幕。
```

### 처음과 끝 그림→영상

시작 그림과 끝 그림을 부르고, 그 사이에 바뀌는 일을 시간 차례로 적습니다.

영문

```text
Start on @Image1, finish on @Image2. [N] seconds, [style].
0–[X] s: [first change], camera [move].
[X]–[N] s: [second change], camera [move], and settle on @Image2.
```

중문

```text
从@图片1开始，停在@图片2。[N]秒，[风格]。
0–[X]秒：[第一个变化]，镜头[运动]。
[X]–[N]秒：[第二个变化]，镜头[运动]，最后落在@图片2。
```

### 참조→영상

참조마다 맡은 일을 먼저 적고, 화풍과 길이, 시간 차례의 일, 소리를 이어 적습니다. API에서는 @Image1 대신 직접 붙인 @id를 씁니다.

영문

```text
@Image1 is [person A]: same face, same clothes. @Image2 is [the place]: its space and light. @Video1: only [the camera path].
[Style], [N] seconds.
0–[X] s: [what A does, camera].
[X]–[N] s: [what comes next, camera].
[Voice name] says: "[line]". Background: [ambience]. No subtitles.
```

중문

```text
@图片1 是[人物A]：脸和衣服不变。@图片2 是[地点]：用它的空间和光线。@视频1：只用[镜头路线]。
[风格]，[N]秒。
0–[X]秒：[A做什么、镜头]。
[X]–[N]秒：[接着发生什么、镜头]。
[声音名称]说：“[台词]”。背景：[环境声]。不要字幕。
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
| 영상을 고칠 때 길이 항목을 비우면 원래 영상 길이를 따른다는 말이 영문 설명서의 고치기 절(6.4)에는 있고 중문의 같은 절에는 없습니다. 중문은 7.3 절에서 같은 규칙을 적습니다. | 규칙은 같습니다. 날짜가 없어 앞뒤를 가릴 수 없습니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조를 부르는 형식이 다릅니다. 중문 글은 @图片1과 @视频1, 영문 글은 @Image1과 @Video1입니다. | 글의 언어에 맞춘 것입니다. API에서는 둘 다 직접 붙인 id를 씁니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 프롬프트 글 묶음의 이름과 예시가 다릅니다. 중문은 「예시 모음(案例)」이고 거리 추격 예시가 20초짜리 긴 글인데, 영문은 「안내(Guide)」이고 같은 예시를 30초짜리 짧은 시간표 글로 다시 썼습니다. | 영문판이 간추려 다시 쓴 형식입니다. 날짜가 없어 앞뒤를 가릴 수 없습니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0-prompt-guide) | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0-prompt-guide) |
| 화면 글자 절의 이름이 다릅니다. 중문은 「자막 만들기」, 영문은 「글자 만들기」입니다. | 두 글의 숫자가 같습니다. 어느 쪽이 최신인지 가릴 날짜는 적혀 있지 않습니다. | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0-prompt-guide) | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0-prompt-guide) |
| 값의 돈 단위가 다릅니다. 1080p 1초가 중국판 서비스는 1.5위안, 국제판 서비스는 0.235달러입니다. | 서비스가 달라 값이 다릅니다. | [클링(중문)](https://klingai.com/document-api/pricing/base/video) | [클링](https://kling.ai/document-api/pricing/base/video) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>클링 API(영문 문서 · kling.ai) (값 96개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 26,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 11,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 26,000) + (영문 아닌 글자 수 ÷ 11,000)이 1을 넘지 않아야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 설명서는 같은 한도를 8,000토큰이라고도 적습니다(글자 수는 이 토큰 한도를 바꿔 적은 값입니다. 영문 설명서의 표 하나는 「8,000토큰 미만」이라고 적습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 네거티브 프롬프트 | 넣는 종류에 네거티브 프롬프트 항목이 없습니다. 자막이나 배경 음악이 싫으면 프롬프트 글에 「없음」이라고 적으라고 권합니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조 그림 수 | 처음 그림 1장으로 만들 수 있습니다. 가운데 그림을 더하면 모두 10장까지 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 참조 그림 수 | 처음 그림 · 가운데 그림 · 끝 그림을 모두 합쳐 10장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 참조 그림 수 | 0–10장(처음 · 가운데 · 끝 그림 포함) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 참조 영상 수 | 이 API에는 넣을 수 없습니다(옴니 API에서만) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 참조 영상 수 | 0–5개(영상으로 만든 캐릭터 주체가 있으면 그것까지 합쳐 5개) | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 참조 영상 수 | 고칠 영상 1개와 참조 영상을 합쳐 5개까지(영상으로 만든 캐릭터 주체도 이 5개에 듭니다) | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조 영상 길이(한 개) | 하나마다 3–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 참조 영상 길이(모두 합쳐) | 합쳐서 3–30초. 참조 영상 · 고칠 영상 · 영상으로 만든 캐릭터 주체의 길이를 모두 더합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 참조 소리 수 | 이 API에는 넣을 수 없습니다(목소리는 옴니 API에서만) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조 소리 수 | 목소리만 3개까지. 소리 항목을 original(원래 소리)로 두면 목소리를 넣을 수 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 참조 소리 길이 | 목소리를 만들 때 쓰는 소리는 5–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 참조를 모두 합친 수 | 처음 그림만이면 1장, 가운데 그림까지 쓰면 모두 10장까지 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 참조를 모두 합친 수 | 처음과 끝 그림만이면 2장, 가운데 그림까지 쓰면 모두 10장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 참조를 모두 합친 수 | 그림 + 영상 + 주체 + 목소리를 합쳐 15개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 10초로 나옵니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음). 컷 수나 소리를 따로 말하지 않으면: API에서도 화면에 맞춘 소리 만들기와 여러 컷 나누기가 기본으로 켜져 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 밝기 범위 항목을 비우면: SDR로 나옵니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 1080p나 4K에서만 됩니다. 720p는 SDR만 됩니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | HDR을 켜면: 나온 영상 1초마다 HDR 값이 더 붙습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 해상도나 밝기 범위를 프롬프트 글로만 적으면: 글에 「4K」나 「HDR」이라고만 적으면 켜지지 않습니다. 해상도는 해상도 항목에서, HDR은 밝기 범위 항목에서 골라야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면 길이가 짧아지는지: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 처음 · 끝 그림에 참조 영상 · 주체 · 목소리를 더하려면: 옴니 API로 가면 처음 · 가운데 · 끝 그림과 함께 넣을 수 있습니다(그림 10장, 모두 합쳐 15개 안) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 처음 그림 없이 만들려면: 끝 그림이나 가운데 그림으로도 화면의 자리를 정할 수 있다고 적혀 있습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 처음 · 가운데 · 끝 그림을 함께 넣으면: 그림 목록을 처음 → 가운데 → 끝 차례로 놓고, 가운데 그림이 여럿이면 영상에 나올 차례대로 놓습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 참조 영상과 영상으로 만든 캐릭터 주체를 합쳐 5개까지 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면(그림 수): 그림은 줄지 않고 10장 그대로입니다. 다만 모두 합쳐 15개라서 영상 5개와 그림 10장이면 꽉 찹니다(주체와 목소리를 더 넣을 자리가 없습니다) | 참조→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 참조 영상을 5개 올리면: 영상으로 만든 캐릭터 주체를 더 넣을 수 없습니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 주체(Element)를 쓰면: 주체는 모두 7개까지, 그 가운데 영상으로 만든 캐릭터 주체는 3개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 영상을 넣으면: 요금 계산이 바뀝니다. 넣은 영상이 나온 영상보다 짧거나 같으면 나온 길이의 2배, 더 길면 넣은 길이와 나온 길이를 더한 만큼의 초에 값을 매깁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이 → 고칠 영상이 있으면 그 길이(반올림한 초) → 없으면 10초 차례로 정해집니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 소리 항목을 original(원래 소리)로 두면: 원래 소리를 살리려면 고칠 영상이나 참조 영상이 하나는 있어야 합니다. 고칠 영상의 소리를 쓰고, 그것이 없으면 맨 앞 참조 영상의 소리를 씁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 항목을 비우거나 소리 없이 뽑으려면: 소리 항목에는 native(그림에 맞춰 새로 만듭니다. 비우면 이것)와 original(넣은 영상의 원래 소리) 둘뿐이라 무음을 고르는 값이 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 주체를 새로 만들 때: 이름은 20자까지, 설명은 100자까지이고 둘 다 꼭 적습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 영상으로 캐릭터 주체를 만들 때: mp4나 mov, 3–8초, 1080p, 16:9나 9:16, 200MB 이하 영상 1개로 만듭니다. 사실풍 사람 모습만 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 주체를 만들 때: 정면 그림이 적어도 1장, 정면과 다른 그림(다른 각도나 가까이 찍은 것)이 1–3장 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 주체를 만드는 방식을 고를 때: 그림으로 만드는 방식(image\_refer)이면 그림 목록이 꼭 있어야 하고 영상 목록은 듣지 않습니다. 영상으로 만드는 방식이면 영상 목록이 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 사람 말소리가 든 영상으로 주체를 만들면: 목소리가 저절로 만들어져 목소리 보관함에 들어가고 그 주체에 묶입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 만든 주체에 목소리를 묶으려면: 인물(캐릭터) 주체나 사람처럼 생긴 주체에만 목소리를 묶을 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 목소리를 새로 만들 때: 이름은 20자까지입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/voice-customization) |
| 조건에 따라 달라지는 값 | 예전 영상 번호로 목소리를 만들려면: 소리를 켜고 만든 2.6 버전 영상, 아바타 API 영상, 입 모양 맞추기 API 영상만 됩니다. 잡음 없이 깨끗한 한 사람 목소리가 5–30초여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/voice-customization) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 그림이나 영상을 넣어도 프롬프트가 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율 → 고칠 영상 → 키프레임 그림(처음 그림이 먼저, 없으면 맨 앞에 넣은 키프레임 그림) → 참조 영상 → 16:9 차례로, 맨 먼저 맞는 것을 따릅니다. 참조 영상까지 내려왔을 때 하나면 그 비율, 여럿이면 16:9입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림 · 끝 그림 · 참조 그림을 함께 넣으면: 그림들 가운데 처음 그림을 첫째로, 끝 그림을 마지막으로 놓아야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 가운데 그림이나 참조 그림을 여러 장 넣으면: 그림마다 id를 반드시 붙여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 자동(adaptive)이 아닌 비율을 항목에 넣고 글에는 다르게 적으면: 비율 항목의 값이 프롬프트에 적은 비율보다 먼저입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 고칠 영상 · 참조 영상 · 영상으로 만든 캐릭터 주체를 모두 합쳐 5개까지로 줍니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 고칠 영상과 참조 영상으로 5개를 다 채우면: 영상으로 만든 캐릭터 주체를 더 넣을 수 없습니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 영상을 고칠 때: 고칠 영상(base\_video)은 1개까지 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 고치기인데 프롬프트에 참조라고 적으면: 「참조」라고만 적으면 고치기가 아니라 새로 만들기로 갈 수 있습니다. 「편집(Edit) @영상」이라고 적고 바꿀 것과 그대로 둘 것을 함께 적기를 권합니다 | 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 고칠 영상에 처음 · 끝 그림을 함께 넣으려면: 공식 스킬의 코드는 이렇게 넣는 것을 3.0 옴니와 O1에서만 막습니다. 4.0은 막는 목록에 없습니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 고칠 영상에 처음 · 끝 그림을 함께 넣으려면: 공식 글에서 못 찾음 | 영상 고치기 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 참조 그림 · 참조 영상 · 주체(넣으려면 옴니 API를 써야 합니다) | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/text-to-video) |
| 함께 쓸 수 없는 것 | 참조 영상 · 주체 · 목소리 · 참조 그림(함께 쓰려면 옴니 API로 가야 합니다) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 함께 쓸 수 없는 것 | 배경 음악이나 효과음 파일(올릴 수 있는 소리는 목소리뿐입니다. 음악과 효과음은 프롬프트에 글로 적습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 원래 소리 살리기(original)와 목소리 참조 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 함께 쓸 수 없는 것 | 목소리를 만들 때 소리 파일 주소와 예전 영상 번호(둘 가운데 꼭 하나만 넣습니다. 둘 다 넣거나 둘 다 비우면 오류가 납니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/voice-customization) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 넣을 그림 파일 | 가로와 세로 모두 300px 이상, 가로세로 비율 2:5–5:2여야 합니다. 영문 문서의 말은 should입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 넣을 그림 파일 | 그림으로 주체를 만들 때: 주체를 만드는 그림은 jpg · jpeg · png, 한 장 10MB 이하, 300px 이상, 비율 1:2.5–2.5:1 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/elements) |
| 넣을 영상 파일 | mp4 · mov, 하나에 300MB 이하, 전체 화소 8,294,400 이하, 초당 24–60장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 넣을 영상 파일 | 가로와 세로 모두 700–4,553px(두 끝도 됩니다), 비율 2:5–5:2여야 합니다. 영문 문서의 말은 should입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 넣을 영상 파일 | 영상은 주소(URL)로 넣습니다. base64로도 되는지는 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 넣을 소리 파일 | 목소리 만들기용 mp3 · wav · mp4 · mov, 잡음 없는 한 사람 목소리만, 5–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/voice-customization) |
| 넣을 소리 파일 | 목소리를 만드는 파일은 하나에 50MB 이하 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 만들 수 있는 길이 | 3–30초(1초 단위) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 만들 수 있는 해상도 | 720p · 1080p · 4K. 비우면 1080p | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-0/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-0/image-to-video) [클링 3](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR과 10비트 HDR(1080p와 4K에서만) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 초당 24장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4. 비우면 16:9(이 API의 항목에는 자동이 없습니다) | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/text-to-video) |
| 화면 비율 | 맨 앞에 넣은 그림의 비율을 그대로 따릅니다. 이 API는 비율 항목(settings.aspect\_ratio)을 받지 않습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 자동. 비우면 자동 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 그림마다 id를 붙이고 글에서 @id로 부르기를 권합니다(예 = @frame\_1) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 글에서 참조를 부르는 법 | 그림을 글에서 부를 때: 그림을 넣는 차례와 글에서 부르는 차례가 같아야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/image-to-video) |
| 글에서 참조를 부르는 법 | 글에서 @id로 부릅니다(예 = @image\_1). id는 같은 요청 안에서 겹치면 안 됩니다. 주체와 목소리는 id가 꼭 있어야 하고, 영상은 없어도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 글에서 참조를 부르는 법 | 처음 그림 · 끝 그림 · 참조 그림을 함께 넣으면: 글에서 그림의 id를 @id로 부르기를 권합니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 글에서 참조를 부르는 법 | 주체나 목소리를 부를 때: 주체와 목소리는 시스템이 준 등록 번호(element\_id · voice\_id)와 글에서 부를 id를 둘 다 넣습니다. 목소리는 시스템에 있는 기본 목소리도 쓸 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-0/video-omni) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 길다고 좋은 것이 아닙니다. 주인공 · 장소 · 움직임 · 감정을 먼저 또렷이 쓰고 카메라 · 시간 · 소리 · 지킬 조건을 더합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 참조마다 무엇에 쓰는지 꼭 밝혀 적으라고 합니다. 번호만 적으면 모델이 쓰임을 짐작합니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남깁니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 따라 만들 영상은 흐름 · 구도 · 카메라가 바라는 것과 비슷한 것으로 고릅니다 | 참조→영상 | 권장 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |
| 지원 여부 | 아직 안 됩니다. 「곧 나온다, 여러 번 이어 최대 2분」이라고만 적혀 있습니다 | 영상 늘리기 | 공식 문서 | [클링](https://kling.ai/document-api/api/usage-guide/kling-4-0) |

</details>

<details><summary>클링 API(중문 문서 · klingai.com) (값 94개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 26,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 11,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 26,000) + (영문 아닌 글자 수 ÷ 11,000)이 1을 넘지 않아야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 프롬프트 길이 한도 | 설명서는 같은 한도를 8,000토큰까지라고도 적습니다(글자 수는 이 토큰 한도를 바꿔 적은 값입니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 네거티브 프롬프트 | 넣는 종류에 네거티브 프롬프트 항목이 없습니다. 자막이나 배경 음악이 싫으면 프롬프트 글에 「없음」이라고 적으라고 권합니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 참조 그림 수 | 처음 그림 1장으로 만들 수 있습니다. 가운데 그림을 더하면 모두 10장까지 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 참조 그림 수 | 처음 그림 · 가운데 그림 · 끝 그림을 모두 합쳐 10장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 참조 그림 수 | 0–10장(처음 · 가운데 · 끝 그림 포함) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 참조 영상 수 | 이 API에는 넣을 수 없습니다(옴니 API에서만) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 참조 영상 수 | 0–5개(영상으로 만든 캐릭터 주체가 있으면 그것까지 합쳐 5개) | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 참조 영상 수 | 고칠 영상 1개와 참조 영상을 합쳐 5개까지(영상으로 만든 캐릭터 주체도 이 5개에 듭니다) | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 참조 영상 길이(한 개) | 하나마다 3–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 참조 영상 길이(모두 합쳐) | 합쳐서 3–30초. 참조 영상 · 고칠 영상 · 영상으로 만든 캐릭터 주체의 길이를 모두 더합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 참조 소리 수 | 이 API에는 넣을 수 없습니다(목소리는 옴니 API에서만) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 참조 소리 수 | 목소리만 3개까지. 소리 항목을 original(원래 소리)로 두면 목소리를 넣을 수 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 참조 소리 길이 | 목소리를 만들 때 쓰는 소리는 5–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 참조를 모두 합친 수 | 처음 그림만이면 1장, 가운데 그림까지 쓰면 모두 10장까지 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 참조를 모두 합친 수 | 처음과 끝 그림만이면 2장, 가운데 그림까지 쓰면 모두 10장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 참조를 모두 합친 수 | 그림 + 영상 + 주체 + 목소리를 합쳐 15개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 10초로 나옵니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음). 컷 수나 소리를 따로 말하지 않으면: API에서도 화면에 맞춘 소리 만들기와 여러 컷 나누기가 기본으로 켜져 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 밝기 범위 항목을 비우면: SDR로 나옵니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 1080p나 4K에서만 됩니다. 720p는 SDR만 됩니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | HDR을 켜면: 나온 영상 1초마다 HDR 값이 더 붙습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 해상도나 밝기 범위를 프롬프트 글로만 적으면: 글에 「4K」나 「HDR」이라고만 적으면 켜지지 않습니다. 해상도는 해상도 항목에서, HDR은 밝기 범위 항목에서 골라야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면 길이가 짧아지는지: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 처음 · 끝 그림에 참조 영상 · 주체 · 목소리를 더하려면: 옴니 API로 가면 처음 · 가운데 · 끝 그림과 함께 넣을 수 있습니다(그림 10장, 모두 합쳐 15개 안) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 처음 그림 없이 만들려면: 끝 그림이나 가운데 그림으로도 화면의 자리를 정할 수 있다고 적혀 있습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 처음 · 가운데 · 끝 그림을 함께 넣으면: 그림 목록을 처음 → 가운데 → 끝 차례로 놓고, 가운데 그림이 여럿이면 영상에 나올 차례대로 놓습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 참조 영상과 영상으로 만든 캐릭터 주체를 합쳐 5개까지 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면(그림 수): 그림은 줄지 않고 10장 그대로입니다. 다만 모두 합쳐 15개라서 영상 5개와 그림 10장이면 꽉 찹니다(주체와 목소리를 더 넣을 자리가 없습니다) | 참조→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 참조 영상을 5개 올리면: 영상으로 만든 캐릭터 주체를 더 넣을 수 없습니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 주체(Element)를 쓰면: 주체는 모두 7개까지, 그 가운데 영상으로 만든 캐릭터 주체는 3개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 영상을 넣으면: 요금 계산이 바뀝니다. 넣은 영상이 나온 영상보다 짧거나 같으면 나온 길이의 2배, 더 길면 넣은 길이와 나온 길이를 더한 만큼의 초에 값을 매깁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/pricing/base/video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이 → 고칠 영상이 있으면 그 길이(반올림한 초) → 없으면 10초 차례로 정해집니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 소리 항목을 original(원래 소리)로 두면: 원래 소리를 살리려면 고칠 영상이나 참조 영상이 하나는 있어야 합니다. 고칠 영상의 소리를 쓰고, 그것이 없으면 맨 앞 참조 영상의 소리를 씁니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 컷 나누기를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 항목을 비우거나 소리 없이 뽑으려면: 소리 항목에는 native(그림에 맞춰 새로 만듭니다. 비우면 이것)와 original(넣은 영상의 원래 소리) 둘뿐이라 무음을 고르는 값이 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 주체를 새로 만들 때: 이름은 20자까지, 설명은 100자까지이고 둘 다 꼭 적습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 영상으로 캐릭터 주체를 만들 때: mp4나 mov, 3–8초, 1080p, 16:9나 9:16, 200MB 이하 영상 1개로 만듭니다. 사실풍 사람 모습만 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 주체를 만들 때: 정면 그림이 적어도 1장, 정면과 다른 그림(다른 각도나 가까이 찍은 것)이 1–3장 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 주체를 만드는 방식을 고를 때: 그림으로 만드는 방식(image\_refer)이면 그림 목록이 꼭 있어야 하고 영상 목록은 듣지 않습니다. 영상으로 만드는 방식이면 영상 목록이 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 사람 말소리가 든 영상으로 주체를 만들면: 목소리가 저절로 만들어져 목소리 보관함에 들어가고 그 주체에 묶입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 그림으로 만든 주체에 목소리를 묶으려면: 인물(캐릭터) 주체나 사람처럼 생긴 주체에만 목소리를 묶을 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 조건에 따라 달라지는 값 | 목소리를 새로 만들 때: 이름은 20자까지입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/voice-customization) |
| 조건에 따라 달라지는 값 | 예전 영상 번호로 목소리를 만들려면: 소리를 켜고 만든 2.6 버전 영상, 아바타 API 영상, 입 모양 맞추기 API 영상만 됩니다. 잡음 없이 깨끗한 한 사람 목소리가 5–30초여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/voice-customization) |
| 조건에 따라 달라지는 값 | 참조만 넣고 글을 비우려면: 그림이나 영상을 넣어도 프롬프트가 꼭 있어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율 → 고칠 영상 → 키프레임 그림(처음 그림이 먼저, 없으면 맨 앞에 넣은 키프레임 그림) → 참조 영상 → 16:9 차례로, 맨 먼저 맞는 것을 따릅니다. 참조 영상까지 내려왔을 때 하나면 그 비율, 여럿이면 16:9입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림 · 끝 그림 · 참조 그림을 함께 넣으면: 그림들 가운데 처음 그림을 첫째로, 끝 그림을 마지막으로 놓아야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 가운데 그림이나 참조 그림을 여러 장 넣으면: 그림마다 id를 반드시 붙여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 자동(adaptive)이 아닌 비율을 항목에 넣고 글에는 다르게 적으면: 비율 항목의 값이 프롬프트에 적은 비율보다 먼저입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 영상으로 만든 캐릭터 주체를 넣으면: 고칠 영상 · 참조 영상 · 영상으로 만든 캐릭터 주체를 모두 합쳐 5개까지로 줍니다 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 고칠 영상과 참조 영상으로 5개를 다 채우면: 영상으로 만든 캐릭터 주체를 더 넣을 수 없습니다 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 영상을 고칠 때: 고칠 영상(base\_video)은 1개까지 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 조건에 따라 달라지는 값 | 고치기인데 프롬프트에 참조라고 적으면: 「참조」라고만 적으면 고치기가 아니라 새로 만들기로 갈 수 있습니다. 「편집(Edit) @영상」이라고 적고 바꿀 것과 그대로 둘 것을 함께 적기를 권합니다 | 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 조건에 따라 달라지는 값 | 고칠 영상에 처음 · 끝 그림을 함께 넣으려면: 공식 스킬의 코드는 이렇게 넣는 것을 3.0 옴니와 O1에서만 막습니다. 4.0은 막는 목록에 없습니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/scripts/video.mjs) |
| 조건에 따라 달라지는 값 | 고칠 영상에 처음 · 끝 그림을 함께 넣으려면: 공식 글에서 못 찾음 | 영상 고치기 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 참조 그림 · 참조 영상 · 주체(넣으려면 옴니 API를 써야 합니다) | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/text-to-video) |
| 함께 쓸 수 없는 것 | 참조 영상 · 주체 · 목소리 · 참조 그림(함께 쓰려면 옴니 API로 가야 합니다) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 함께 쓸 수 없는 것 | 배경 음악이나 효과음 파일(올릴 수 있는 소리는 목소리뿐입니다. 음악과 효과음은 프롬프트에 글로 적습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 함께 쓸 수 없는 것 | 원래 소리 살리기(original)와 목소리 참조 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 함께 쓸 수 없는 것 | 목소리를 만들 때 소리 파일 주소와 예전 영상 번호(둘 가운데 꼭 하나만 넣습니다. 둘 다 넣거나 둘 다 비우면 오류가 납니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/voice-customization) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상, 가로세로 비율 2:5–5:2 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 넣을 그림 파일 | 그림으로 주체를 만들 때: 주체를 만드는 그림은 jpg · jpeg · png, 한 장 10MB 이하, 300px 이상, 비율 1:2.5–2.5:1 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/elements) |
| 넣을 영상 파일 | mp4 · mov, 하나에 300MB 이하, 가로와 세로 모두 700–4,553px, 전체 화소 8,294,400 이하, 비율 2:5–5:2, 초당 24–60장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 넣을 영상 파일 | 영상은 주소(URL)로 넣습니다. base64로도 되는지는 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 넣을 소리 파일 | 목소리 만들기용 mp3 · wav · mp4 · mov, 잡음 없는 한 사람 목소리만, 5–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/voice-customization) |
| 넣을 소리 파일 | 목소리를 만드는 파일은 하나에 50MB 이하 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 만들 수 있는 길이 | 3–30초(1초 단위) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 만들 수 있는 해상도 | 720p · 1080p · 4K. 비우면 1080p | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-0/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-0/image-to-video) [클링(중문) 3](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR과 10비트 HDR(1080p와 4K에서만) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 초당 24장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4. 비우면 16:9(이 API의 항목에는 자동이 없습니다) | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/text-to-video) |
| 화면 비율 | 맨 앞에 넣은 그림의 비율을 그대로 따릅니다. 이 API는 비율 항목(settings.aspect\_ratio)을 받지 않습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 화면 비율 | 21:9 · 16:9 · 9:16 · 1:1 · 4:3 · 3:4 · 자동. 비우면 자동 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 그림마다 id를 붙이고 글에서 @id로 부르기를 권합니다(예 = @frame\_1) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 글에서 참조를 부르는 법 | 그림을 글에서 부를 때: 그림을 넣는 차례와 글에서 부르는 차례가 같아야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/image-to-video) |
| 글에서 참조를 부르는 법 | 글에서 @id로 부릅니다(예 = @image\_1). id는 같은 요청 안에서 겹치면 안 됩니다. 주체와 목소리는 id가 꼭 있어야 하고, 영상은 없어도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 글에서 참조를 부르는 법 | 처음 그림 · 끝 그림 · 참조 그림을 함께 넣으면: 글에서 그림의 id를 @id로 부르기를 권합니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 글에서 참조를 부르는 법 | 주체나 목소리를 부를 때: 주체와 목소리는 시스템이 준 등록 번호(element\_id · voice\_id)와 글에서 부를 id를 둘 다 넣습니다. 목소리는 시스템에 있는 기본 목소리도 쓸 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-0/video-omni) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 길다고 좋은 것이 아닙니다. 주인공 · 장소 · 움직임 · 감정을 먼저 또렷이 쓰고 카메라 · 시간 · 소리 · 지킬 조건을 더합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 참조마다 무엇에 쓰는지 꼭 밝혀 적으라고 합니다. 번호만 적으면 모델이 쓰임을 짐작합니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남깁니다 | 참조→영상, 영상 고치기 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 공식이 권하는 값 | 따라 만들 영상은 흐름 · 구도 · 카메라가 바라는 것과 비슷한 것으로 고릅니다 | 참조→영상 | 권장 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |
| 지원 여부 | 아직 안 됩니다. 「곧 나온다, 여러 번 이어 최대 2분」이라고만 적혀 있습니다 | 영상 늘리기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/usage-guide/kling-4-0) |

</details>

<details><summary>클링 웹 앱(kling.ai · CLI와 MCP 포함) (값 50개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 8,000토큰까지(글자 수로는 적혀 있지 않습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 네거티브 프롬프트는 틀릴 일을 늘릴 수 있어 줄이라고 합니다. 정말 필요한 네거티브 프롬프트는 「자막 없음」과 「배경 음악 없음」 둘뿐이고, 자막이나 음악이 필요 없으면 또렷이 빼라고 적으라고 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 그림 수 | 처음 그림 1장(가운데 그림을 더하면 모두 10장까지) | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 그림 수 | 처음 · 가운데 · 끝 그림을 모두 합쳐 10장까지. 끝 그림만도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 그림 수 | 0–10장 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 영상 수 | 키프레임 입구에는 넣을 수 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 영상 수 | 0–5개(영상으로 만든 주체가 있으면 그것까지 합쳐 5개) | 참조→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 영상 수 | 고칠 영상 1개를 넣어 모두 5개까지 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 영상 길이(한 개) | 하나마다 3–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 영상 길이(모두 합쳐) | 합쳐서 30초까지. 참조 영상 · 고칠 영상 · 영상으로 만든 주체가 함께 쓰는 몫입니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 소리 수 | 키프레임 입구에는 넣을 수 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 소리 수 | 목소리 3개까지. 배경 음악과 효과음은 넣을 수 없습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조 소리 길이 | 목소리를 만들 때 쓰는 소리는 5–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조를 모두 합친 수 | 그림 10장까지 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 참조를 모두 합친 수 | 그림 + 영상 + 목소리 + 주체를 합쳐 15개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR을 따로 켜야 합니다. 4K만 고르면 HDR이 켜지지 않고, 720p는 HDR이 안 됩니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄려면: 소리 만들기와 여러 컷 나누기가 기본으로 켜져 있고 따로 끄는 단추가 없습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | 키프레임 그림과 참조를 함께 쓰려면: 클링 블로그는 키프레임과 옴니 참조를 함께 쓸 수 있다고 적습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/blog/kling-4-multiple-keyframes-guide) |
| 조건에 따라 달라지는 값 | 주체(Element)를 쓰면: 주체는 모두 7개까지, 그 가운데 영상으로 만든 주체는 3개까지(만들 때 쓰는 영상은 3–8초) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | 참조 영상을 5개 다 넣으면: 영상으로 만든 주체를 더 넣을 수 없습니다. 영상 몫 5개 · 30초를 함께 씁니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | HDR 영상을 참조나 고칠 영상으로 쓰려면: SDR로 바꾼 뒤에 쓸 수 있다고 적혀 있습니다(HDR 그대로 넣어도 되는지는 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 처음 그림과 참조 영상을 함께 쓰려면: 옴니 참조 입구에서 글로 「@Image1이 처음 그림이고 @Video1은 카메라와 움직임의 참조다」라고 시킵니다(공식 예시 글) | 참조→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | 고칠 영상과 참조 영상으로 5개를 다 채우면: 영상으로 만든 주체를 더 넣을 수 없습니다. 영상 몫 5개 · 30초를 함께 씁니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | 고치기인데 프롬프트에 참조라고 적으면: 「참조」라고만 적으면 고치기가 아니라 새로 만들기로 읽힐 수 있습니다. 「Edit @Video1」이라고 적기를 권합니다 | 영상 고치기 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 조건에 따라 달라지는 값 | 고칠 영상이 480p 드래프트이거나 30초를 넘으면: 바로 고칠 수 없습니다. 짧은 변 700px 이상, 3–30초여야 합니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 기능 소개 페이지의 묻고 답하기만 보면: 앞이나 뒤로 여러 번 이어 최대 2분까지 된다고 적혀 있습니다(사용 안내의 「곧 나온다」와 어긋납니다) | 영상 늘리기 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-ai-video-generation) |
| 함께 쓸 수 없는 것 | 키프레임 입구와 옴니 참조 입구는 한 작업에서 합칠 수 없습니다(키프레임 입구는 그림만 받습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 함께 쓸 수 없는 것 | 배경 음악이나 효과음 파일(올릴 수 있는 소리는 목소리뿐입니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 넣을 그림 파일 | 한 장 30MB 이하, 비율 2:5–5:2(파일 종류와 가장 작은 크기는 앱 글에 적혀 있지 않습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 넣을 영상 파일 | 하나에 300MB 이하, 3–30초, 비율 2:5–5:2(파일 종류와 크기 px은 앱 글에 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 넣을 소리 파일 | 목소리 만들기용 소리는 50MB 이하(파일 종류는 앱 글에 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 만들 수 있는 길이 | 3–30초(1초 단위). 비우면 10초 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 만들 수 있는 해상도 | 720p · 1080p · 4K | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 만들 수 있는 해상도 | 10비트 HDR은 1080p와 4K에서만 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/release-note/release-notes/Kling_4) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 옴니 참조 입구에서 글만으로 만들면: 옴니 참조 입구는 21:9 · 16:9 · 1:1 · 9:16 · 자동(비우면 자동) | 글→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 화면 비율 | 키프레임 입구에서 그림 없이 만들면: 키프레임 입구는 21:9 · 16:9 · 1:1 · 9:16이고 자동은 적혀 있지 않습니다 | 글→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 화면 비율 | 그림을 올리면 맨 앞 키프레임의 비율을 따릅니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 화면 비율 | 옴니 참조 입구는 21:9 · 16:9 · 1:1 · 9:16 · 자동(비우면 자동) | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 「@Image1을 처음 그림으로 쓴다」라고 적고, 그다음 벌어질 일을 적으라고 권합니다 | 처음 그림→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 글에서 참조를 부르는 법 | 「@Image1을 처음 그림, @Image2를 끝 그림으로 쓴다」라고 적고 가운데 과정을 적으라고 권합니다 | 처음과 끝 그림→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 글에서 참조를 부르는 법 | 올린 차례대로 @Image1 · @Image2 · @Video1 번호가 저절로 붙습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 공식이 권하는 값 | 한 문장으로 주인공 · 장소 · 움직임 · 감정을 또렷이 쓰고, 결과를 정말 바꾸는 것만 더합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 공식이 권하는 값 | 그림과 한 점까지 똑같아야 하면 키프레임 입구를 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 공식이 권하는 값 | 번호마다 무엇에 쓰는지 적습니다. 안 적으면 모델이 짐작해서 결과를 내다보기 어렵습니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 공식이 권하는 값 | 많이 넣을 때는 그림과 흐름을 가장 크게 바꾸는 것부터 남깁니다 | 참조→영상, 영상 고치기 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 공식이 권하는 값 | 있는 영상을 따라 만들 때: 흐름 · 구도 · 카메라 움직임이 바라는 것과 비슷한 영상을 참조로 고릅니다 | 참조→영상 | 권장 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |
| 지원 여부 | 아직 안 됩니다. 「곧 나온다」고 적혀 있습니다 | 영상 늘리기 | 공식 문서 | [클링](https://kling.ai/quickstart/kling-4-model-user-guide) |

</details>

## 읽은 공식 문서

- [Kling 4.0 Video User Manual](https://kling.ai/document-api/api/usage-guide/kling-4-0)
- [Kling 4.0 视频使用手册](https://klingai.com/document-api/api/usage-guide/kling-4-0)
- [Kling 4.0 Video Prompt Guide](https://kling.ai/document-api/api/usage-guide/kling-4-0-prompt-guide)
- [Kling 4.0 视频提示词案例](https://klingai.com/document-api/api/usage-guide/kling-4-0-prompt-guide)
- [Omni Video Generation - Create Task](https://kling.ai/document-api/api/video/4-0/video-omni)
- [全能参考生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0/video-omni)
- [Text to Video - Create Task](https://kling.ai/document-api/api/video/4-0/text-to-video)
- [文生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0/text-to-video)
- [Image to Video - Create Task](https://kling.ai/document-api/api/video/4-0/image-to-video)
- [图生视频 - 创建任务](https://klingai.com/document-api/api/video/4-0/image-to-video)
- [Element Management - Create Element](https://kling.ai/document-api/api/video/4-0/elements)
- [主体管理 - 创建主体](https://klingai.com/document-api/api/video/4-0/elements)
- [Video Capability Map](https://kling.ai/document-api/guides/capability-map/video)
- [视频能力地图](https://klingai.com/document-api/guides/capability-map/video)
- [Kling 4.0 User Guide(웹 앱 안내)](https://kling.ai/quickstart/kling-4-model-user-guide)
- [可灵 4.0 视频提示词优化(공식 프롬프트 다듬기 스킬)](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/SKILL.md)
- [可灵 4.0 公开能力与入口(공식 스킬의 능력 정리)](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-v4-video-prompt-optimizer/references/capabilities.md)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
