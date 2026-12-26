# MiniMax H3

각 회사와 관계없는 비공식 정리입니다.

글과 그림과 영상과 소리를 함께 받아 소리가 든 4–15초 영상을 만드는 모델로, 가중치가 공개돼 있고 빠른 모델(Highspeed)과 싼 모델(Lite)이 따로 있습니다.

미니맥스, 영상 모델, 2026년 7월 31일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/minimax-h3.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 7,000자까지이고, 중문과 영문을 가르지 않고 글자 수로 셉니다. H3 Max 모델만 영문 문서에 50,000자로 적혀 있습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 참조는 종류마다 번호로 부릅니다. 글쓰기 안내를 따를 때는 \<Video 1\> 같은 꼬리표를 정해 끝까지 같은 뜻으로 씁니다. 그림 한 장만 넣고 맡은 일을 안 적으면 처음 그림으로 봅니다. | 그림 9장, 영상 3개, 소리 3개까지인데 모두 합쳐 12개입니다. 그림 9장과 영상 3개를 넣으면 소리는 못 넣습니다. 영상과 소리는 저마다 합쳐 15초까지입니다. 처음 그림이나 끝 그림과는 함께 못 씁니다. | 자세한 설명은 영어 350–500낱말이 보통이라고 합니다. 큰 영상은 파일로 담지 말고 주소로 넣으라고 합니다. 몇 개를 넣는 것이 좋은지는 공식 글에 없습니다. |
| 글→영상 | 7,000자까지이고, 중문과 영문을 가르지 않고 글자 수로 셉니다. H3 Max 모델은 영문 문서가 50,000자, 중문 문서가 7,000자라고 서로 다르게 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 글쓰기 안내는 설명을 영어로 쓰고 대사와 화면 글자만 원래 말로 두라고 합니다. 짧게 쓸 때는 중요한 묘사 바로 뒤에 \[pan\]처럼 카메라 지시를 붙이라고 합니다. 글을 비우면 오류가 납니다. | 참조를 넣지 않는 방식입니다. 글만 넣을 때는 비율을 꼭 적어야 하고, 저절로 맞추기(adaptive)는 못 씁니다. 길이는 4초부터 15초까지입니다. | 글을 회사의 글 다듬기 도구(H3-Context-IR)로 다듬어 넣는 것을 강하게 권합니다. 다듬은 글은 화면과 대사, 배경 소리, 음악의 차례로 항목을 나눠 적습니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 그림의 화풍과 인물과 구도와 장소를 먼저 짚고 다음 행동을 적습니다. 글쓰기 안내를 따를 때는 첫 줄에 이 그림이 0.00초라는 정해진 문장을 꼭 적습니다. | 처음 그림 1장입니다. 이때 참조 그림과 영상과 소리는 모두 0이 됩니다. 비율은 넣은 그림을 따르고, 받는 값 가운데 다른 비율을 적어도 무시합니다. | 처음 그림을 짚고, 행동이 시작되고, 이어지고, 결과가 나오는 차례로 적으라고 합니다. 글은 회사의 글 다듬기 도구로 다듬어 넣으라고 강하게 권합니다. |
| 처음과 끝 그림→영상 | 「참조→영상」과 같습니다. | 두 그림을 다시 묘사하지 말고 사이의 움직임을 적습니다. 글쓰기 안내를 따를 때는 첫 줄에 두 그림이 저마다 몇 초인지를 정해진 문장으로 꼭 적습니다. | 처음 1장과 끝 1장을 함께 넣습니다. 끝 그림만 1장 넣어도 되는데, 중문 문서는 Max 모델이면 처음 그림과 꼭 짝지으라고 적습니다. 참조 그림과 영상과 소리는 하나도 못 넣습니다. | 한 컷으로 이어지게 쓰는 것을 권합니다. 그래야 처음 그림에서 끝 그림까지 움직임이 끊기지 않는다고 합니다. 여러 컷은 꼭 집어 바랄 때만 씁니다. |
| 영상 고치기 | 「참조→영상」과 같습니다. | API 문서에 고치기를 따로 다룬 자리가 없습니다. 원본을 참조 영상으로 넣고 글로 시키는 길입니다. 글쓰기 안내는 요약 항목에 원본을 고친 영상이라는 정해진 문장을 쓰라고 합니다. | 고치기를 콕 집은 한도는 없습니다. 영상을 받는 참조 방식의 한도로 보면 원본까지 세어 영상 3개에 합쳐 15초, 그림 9장, 소리 3개이고 모두 합쳐 12개까지입니다. 처음 그림이나 끝 그림과는 함께 못 씁니다. | 고치는 글의 길이는 원본이 얼마나 복잡한지에 맞추라고 합니다. 350–500낱말을 채우지 않아도 됩니다. 몇 개를 넣는 것이 좋은지는 공식 글에 없습니다. |
| 영상 늘리기 | 「참조→영상」과 같습니다. | 요약 항목에 이어 가기(video continuation)라고 적고 이어지는 내용을 묘사합니다. 앞부분까지 함께 나오는지, 새 부분만 나오는지는 공식 글에 없습니다. | API 문서에 늘리기라는 말은 없습니다. 원본을 참조 영상으로 넣고 이어지는 새 영상을 만드는 길이 회사의 글쓰기 안내에 있습니다. 참조 방식의 한도로 보면 원본은 15초 안이고, 한 번에 15초까지 만듭니다. | 이 방식만 두고 권하는 조건은 공식 글에 없습니다. 원본은 참조 영상의 한도인 15초 안이어야 하고, 큰 영상은 주소로 넣으라고 합니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 9장** 한 장이 30MB까지입니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) | **그림 9장, 영상 3개** 둘을 다 채우면 딱 12개라 그림은 줄지 않습니다. 영상은 합쳐 15초까지입니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) | **그림 6장, 영상 3개, 소리 3개** 모두 합쳐 12개까지입니다. 영상 3개와 소리 3개를 넣으면 그림이 9장에서 6장으로 줄어듭니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) | **처음 · 끝 그림 2장** 처음 그림이나 끝 그림을 넣으면 참조 그림과 영상과 소리를 하나도 못 넣습니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) | 참조를 몇 개 넣으라는 말은 공식 글에 없습니다. 자세한 설명은 영어 350–500낱말이 보통이라고 합니다. |

## 공식이 말하는 만드는 차례

1. 먼저 방식을 고릅니다. 글만, 첫 그림, 처음과 끝 그림, 끝 그림, 참조 가운데 하나입니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md)
2. 글을 H3-Context-IR(맥락 풀이)로 다듬어 넣습니다. 회사가 강하게 권하는 차례입니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/README.md)
3. 768P로 만든 뒤 고른 것만 2K로 다시 만듭니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-regeneration.md)

## 프롬프트의 뼈대

```text
integrated_multimodal_description: [Shot 1] ...

overall_soundscape: ...

non_diegetic_music: ...
```

첫 부분에 화면과 행동과 컷과 대사를 시간 차례로 적고, 둘째 부분에 영상 전체의 배경 소리와 몸짓 소리를, 셋째 부분에 관객만 듣는 배경 음악을 적습니다. 참조를 넣을 때는 여섯 부분짜리 형식(참조 정하기, 요약, 지킬 것, 자세한 묘사, 배경 소리, 음악)을 씁니다. (깃허브 공식 틀을 줄여 옮김) [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)

## 영문으로 쓸 때

- 다듬은 글은 영어로 쓰고, 대사와 노랫말과 화면 글자만 원래 말로 둡니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md)
- 카메라는 움직임 이름과 크기와 빠르기를 묶어 문장으로 적습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 짧게 쓸 때는 중요한 묘사 바로 뒤에 \[pan\], \[zoom\], \[static\]처럼 카메라 지시를 대괄호로 붙입니다. [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md)
- 둘째 컷부터는 자르는 때를 \[Shot 2\] At 00:03.500 형식으로 적습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 참조로 새로 만들 때 자세한 묘사는 영어 350–500낱말이 보통입니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)

## 중문으로 쓸 때

- 중문 예시 모음은 항목 이름 없이 보통 중문 문장으로 적습니다. 참조는 参考图1처럼 종류와 번호로 부릅니다. [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-prompt.md)
- 카메라를 더 꼼꼼히 정하고 싶으면 중요한 묘사 바로 뒤에 카메라 지시를 대괄호로 붙입니다. [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md)
- 글쓰기 안내를 따를 때는 설명하는 글만 영어로 쓰고, 중문 대사는 옮기지 않고 그대로 넣습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)

## 참조를 넣고 부르는 법

- 참조를 네 가지 꼬리표로 나눕니다. 주인공이나 물건은 Subject, 컷의 첫 그림이나 끝 그림은 Picture, 원본 영상은 Video, 소리는 Audio입니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)
- 참조마다 한 줄씩 무엇을 뜻하는지와 맡은 일을 적습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)
- 짧게 쓸 때는 reference video 1, reference images 1 and 2처럼 번호로 부릅니다. [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md)
- 참조 영상에 소리가 들었다고 저절로 소리 참조가 되지는 않습니다. 쓰려면 따로 적습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)

## 하지 말라는 것

- 줄거리만 요약하거나, 정하지 않은 꼬리표를 쓰거나, 만들 길이와 맞지 않는 시간을 적지 않습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md)
- 음악에 「슬픈」 같은 느낌 말을 쓰지 않고 악기와 빠르기를 적습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 처음 그림이나 끝 그림을 참조와 한 요청에 섞지 않습니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md)
- 글만 넣을 때 비율을 빠뜨리지 않습니다. 저절로 정하기(adaptive)가 안 됩니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md)

## 가장 좋은 조건

- 있는 영상을 고칠 때는 글 길이를 원본이 얼마나 복잡한지에 맞춥니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)
- 적은 시간의 합을 만들 길이와 맞춥니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md)
- 처음과 끝 그림을 넣을 때는 한 컷으로 이어지게 씁니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 자세한 묘사 항목은 되도록 자세하고 또렷하게 씁니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)

## 다른 모델과 다른 점

- 항목 이름이 정해진 글을 권하는 모델입니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 글자 한도가 모델마다 다릅니다. 영문 문서로는 Max 모델만 50,000자이고 나머지는 7,000자입니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md)
- 대사를 따옴표가 아니라 \<d\>\[English\] …\</d\> 꼬리표 안에 넣습니다. [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- 모두 합쳐 12개까지라 그림 9장과 영상 3개를 다 넣으면 소리를 못 넣습니다. [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

영문 틀은 회사 글쓰기 안내의 세 부분을 그대로 따른 것입니다. 첫 부분에 컷과 행동과 대사를, 둘째 부분에 배경 소리를, 셋째 부분에 음악을 적습니다. 둘째 컷부터는 자르는 때를 적고, 음악이 없으면 N/A라고 적습니다. 중문 틀은 중문 예시 모음처럼 보통 문장으로 적은 것이고, 카메라 지시는 중요한 묘사 뒤에 대괄호로 붙입니다. 글만 넣을 때는 비율을 설정에 꼭 적습니다.

영문

```text
integrated_multimodal_description: [Shot 1] [Overall style], a [shot size] frames [who] in [place]. The camera [motion type] with [small or large] amplitude at [slow or fast] speed as [action in order]. The [person with a ... voice] (S1) says: <d>[English] [exact line]</d>
[Shot 2] At 00:[05.000], the camera cuts to [new view]. [Next action and visible result].

overall_soundscape: [ambient sound, footsteps and impacts, in one to four sentences].

non_diegetic_music: [instruments, speed and volume changes, or N/A].
```

중문

```text
制作一支 [时长] 秒、[画幅] 的[类型]视频。整体氛围：[场景、光线、质感]。核心故事：[谁在哪里做什么，按先后写]。[关键动作]，[推近]。[人物]用[语气]说：“[台词]”。声音：[环境声]，[音效]，[音乐或不要音乐]。
```

### 참조→영상

영문 틀은 회사 안내의 여섯 부분을 그대로 따른 것입니다. 참조마다 한 줄씩 무엇인지 정하고, 그대로 지킬지 느슨하게 따를지를 적은 뒤, 컷마다 자세히 묘사합니다. 모두 합쳐 12개까지라 그림 9장과 영상 3개를 넣으면 소리 줄을 지웁니다. 중문 틀은 중문 예시 모음처럼 번호로 부르는 보통 문장입니다.

영문

```text
subject_definitions:
<Subject 1> is the [person] in <Picture 1>, with [main features].
<Subject 2> is the [place] in <Picture 2>.
<Video 1> is the camera-movement and pacing reference.
<Audio 1> is the voice-timbre reference for <Subject 1> (S1).

summary: [reference generation] [One short paragraph: what happens, and what each reference does].

retention_analysis:
<Subject 1> (appears in [Shot 1], [Shot 2]): fully_preserved - [what stays the same].
<Subject 2> (appears in [Shot 1]): fully_preserved - [what stays the same].
<Video 1> (cut and pacing structure): weak_reference - [what is followed].
<Audio 1>: reference - [what is followed].

detailed_description: [Overall style].
[Shot 1] [Composition, what <Subject 1> does, camera, sound].
[Shot 2] At 00:[05.000], the shot cuts to [next view and action].

overall_soundscape: [ambient and physical sounds].

non_diegetic_music: [instruments and speed, or N/A].
```

중문

```text
制作一支[画幅]的[类型]视频。人物参考图1，场景参考图2，只参考视频1的[动作或运镜]，[人物]的音色参考音频1。核心故事：[谁在哪里做什么，按先后写]。[镜头运动]。[光线与质感]。保持[人物的脸、服装、物品]不变。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| Max 모델의 글자 한도가 다릅니다. 중문은 모두 7,000자, 영문은 Max만 50,000자입니다. | 문서에 날짜가 없습니다. 영문판에 모델이 일곱으로 더 많이 실려 있어(중문은 넷) 영문이 최신으로 보입니다. | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| H3의 해상도가 다릅니다. 중문은 768P와 2K만 적고, 영문은 파트너 서버에서 만드는 480P도 적습니다. | 위와 같은 까닭으로 영문이 최신으로 보입니다. | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 움직이는 그림(GIF)을 받는지가 다릅니다. 영문만 첫 장을 뽑아 쓴다고 적습니다. | 위와 같은 까닭으로 영문이 최신으로 보입니다. | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| Max 모델의 끝 그림이 다릅니다. 중문은 처음 그림과 꼭 짝지어 넣으라고 하고, 영문은 끝 그림만 넣어도 된다고 적습니다. | 어느 쪽이 최신인지 날짜로 가를 수 없습니다. Max 모델은 두 그림을 함께 넣는 편이 안전합니다. | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 소리만 참조로 넣는 것이 다릅니다. 중문 깃허브 설명서는 그림이나 영상과 함께 넣어야 한다고 하고, 영문 API 문서는 어떤 조합이든 된다고만 적고 소리만 넣는 경우는 따로 말하지 않습니다. | 중문 설명서는 공개된 가중치를, API 문서는 회사 서버를 두고 적은 글입니다. 어느 쪽이 최신인지는 알 수 없습니다. | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/README.zh-CN.md) | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>MiniMax H3, MiniMax API(영문 문서) (값 92개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 9장까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 3개까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 한 개에 2–15초 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 모두 합쳐 15초까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 3개까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 12개까지(그림 + 영상 + 소리) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 해상도를 480P로 하면: 파트너(RunningHub) 서버에서 만들고 값도 따로 매깁니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 파일을 여럿 넣으면: 크기 한도는 파일마다 따로 계산(합쳐서 세지 않습니다). 요청 본문은 모두 64MB 안이어야 합니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | H3 글쓰기 안내대로 끝 그림만 한 장 넣을 때: Picture 1이 마지막 컷의 끝 그림이 됩니다. 그 앞이 어땠는지를 지어 적고 끝 그림으로 다가가게 씁니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 해상도를 480P로 하면: 파트너(RunningHub) 서버에서 만들고 값도 따로 매깁니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음) · 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음) · 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음) · 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음) · 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 파일을 여럿 넣으면: 크기 한도는 파일마다 따로 계산(합쳐서 세지 않습니다). 요청 본문은 모두 64MB 안이어야 합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md) |
| 조건에 따라 달라지는 값 | 있는 영상을 고치려면: H3가 만들기 · 참조로 만들기 · 고치기를 한다고 적습니다 | 영상 고치기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md) |
| 조건에 따라 달라지는 값 | 있는 영상을 넣으려면: 영상 항목(video\_url)은 참조 방식에만 있다고 적습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | H3 글쓰기 안내대로 원본을 고칠 때: 요약(summary) 항목에서 작업 종류 표시(\[video editing\] 따위) 바로 뒤에 「The target video is an edited version of \<Video 1\>.」를 씁니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt) |
| 조건에 따라 달라지는 값 | H3 글쓰기 안내대로 있는 영상을 이어 갈 때: 요약(summary) 항목에 작업 종류를 \[video continuation\]으로 적고 이어지는 내용을 묘사합니다. 다른 종류도 걸리면 \[video continuation + keyframe completion\]처럼 + 로 이어 적습니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): WAV · MP3 · 하나 15MB까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 4–15초(1초 단위 · 꼭 적어야 합니다) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P · 2K | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 480P · 768P · 2K | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 24장 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/models-intro.md) |
| 초당 프레임 수 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 24장 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/models-intro.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 안내의 예시 글은 reference video 1 · reference images 1 and 2처럼 종류마다 번호로 부름 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md) |
| 글에서 참조를 부르는 법 | H3 글쓰기 안내를 따를 때: \<Subject N\> · \<Picture N\> · \<Video N\> · \<Audio N\> 네 가지 가운데 참조에 맞는 꼬리표를 붙이고, 한번 붙인 꼬리표는 여섯 부분에서 같은 뜻으로 씁니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt) |
| 글에서 참조를 부르는 법 | H3 글쓰기 안내를 따를 때는 첫 줄에 Picture 1이 0.00초의 그림이라는 정해진 문장을 꼭 적고 한 줄을 비움 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt) |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | H3 글쓰기 안내를 따를 때는 첫 줄에 어느 그림이 몇 초인지를 정해진 문장으로 꼭 적고 한 줄을 비움. 끝 그림의 때는 영상 길이를 소수점 두 자리까지 적습니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt) |
| 글에서 참조를 부르는 법 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | H3-Context-IR(맥락 풀이)을 만드는 차례에 넣거나, 글쓰기 안내(Prompting Guidance)를 따라 맥락을 푸는 장치를 스스로 만들어 쓰는 것을 강하게 권합니다 |  | 권장 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/README.md) |
| 공식이 권하는 값 | H3 글쓰기 안내대로 글을 다듬을 때: 다듬은 글은 영어로 쓰고, 대사 · 노랫말 · 화면 글자만 원래 말로 둡니다 |  | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md) |
| 공식이 권하는 값 | H3 글쓰기 안내대로 글을 다듬을 때: 세 부분을 이 차례로 씁니다. 화면과 대사(integrated\_multimodal\_description), 배경 소리(overall\_soundscape), 음악(non\_diegetic\_music) | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md) |
| 공식이 권하는 값 | 카메라를 더 꼼꼼히 정하고 싶으면 중요한 묘사 바로 뒤에 \[pan\] · \[zoom\] · \[static\] 형식으로 카메라 지시를 붙입니다 | 글→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/guides/video-generation.md) |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | H3 글쓰기 안내대로 참조 방식의 글을 다듬을 때: 여섯 부분을 이 차례로 씁니다. 참조 정하기(subject\_definitions), 요약(summary), 지킬 것(retention\_analysis), 자세한 묘사(detailed\_description), 배경 소리(overall\_soundscape), 음악(non\_diegetic\_music) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/SKILL.md) |
| 공식이 권하는 값 | 참조로 새 영상을 만들 때 자세한 설명 항목은 영어 350–500낱말이 보통. 대사가 많으면 대사를 먼저 다 담음 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 그림의 화풍 · 인물 · 구도 · 장소를 먼저 짚고 다음 행동을 적습니다 | 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt) |
| 공식이 권하는 값 | 한 컷으로 이어지게 쓰는 것을 권합니다. 여러 컷은 꼭 집어 바랄 때만 씁니다. 두 그림을 되풀이해 묘사하지 말고 사이의 움직임을 적습니다 | 처음과 끝 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt) |
| 공식이 권하는 값 | 참조 방식으로 요청할 때의 값(이 방식을 콕 집은 말은 없음): 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 영상 고치기, 영상 늘리기 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 고치는 글의 길이는 원본이 얼마나 복잡한지에 맞춤. 350–500낱말을 따르지 않아도 됩니다 | 영상 고치기 | 권장 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt) |

</details>

<details><summary>MiniMax H3 Highspeed, MiniMax API(영문 문서) (값 47개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 30초까지(H3 묶음 소개 글의 값) |  | 공식 문서 | [미니맥스](https://www.minimax.io/blog/minimax-h3-family) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/models-intro.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Lite, MiniMax API(영문 문서) (값 46개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: adaptive를 못 쓰니 비율을 하나 꼭 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/models-intro.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 하나를 꼭 적습니다(adaptive 안 됩니다) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Max, MiniMax API(영문 문서) (값 47개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 50,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | prompt\_expansion\_mode를 적지 않으면: 글을 저절로 늘려 쓰는 기능이 기본으로 켜져 있습니다(balanced). 끄려면 disabled |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 5–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P · 1080P(2K 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/guides/models-intro.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Max-Turbo, MiniMax API(영문 문서) (값 47개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | prompt\_expansion\_mode를 적지 않으면: 글을 저절로 늘려 쓰는 기능이 기본으로 켜져 있습니다(balanced). 끄려면 disabled |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 5–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P · 1080P(2K 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 MG, MiniMax API(영문 문서) (값 46개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 768P · 2K(480P 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 NC, MiniMax API(영문 문서) (값 46개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 중문과 영문을 가르지 않습니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지(그림 + 영상 + 소리) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. 파일을 Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다. 종류마다의 한도를 다 채우면 15개라 셋이 모자람(예 = 그림 9장과 영상 3개를 넣으면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: adaptive를 못 쓰니 비율을 하나 꼭 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조 그림 · 영상 · 소리 가운데 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄. 끝 그림이나 참조 그림으로 쓰려면 role을 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리만 참조로 넣으면: 그림 · 영상 · 소리 참조를 어떤 조합으로든 넣을 수 있다고만 적습니다. 소리만 넣어도 되는지는 따로 안 적힘 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 참조 영상 · 참조 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조(그림 · 영상 · 소리)와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조(그림 · 영상 · 소리)는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · GIF(첫 장만) · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5MB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나를 적습니다(adaptive는 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 하나를 꼭 적습니다(adaptive 안 됩니다) | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 영상은 공개 주소나 mm\_file:// 번호로 넣습니다 | 참조→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3, MiniMax API(중문 문서) (값 47개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 글 하나마다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 12개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다(예 = 그림 9장과 영상 3개면 소리는 0개) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md) |
| 조건에 따라 달라지는 값 | 파일 여럿을 넣으면: 크기 한도는 파일마다 따로 계산. 합친 크기의 한도는 없습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리를 참조로 넣으면: 그림이나 영상이 하나는 함께 있어야 합니다(회사 깃허브의 중문 설명서 · 공개된 가중치를 두고 적은 말) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/README.zh-CN.md) |
| 조건에 따라 달라지는 값 | 참조를 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 영상 · 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5(GIF는 안 적힘) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 768P · 2K |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나(adaptive 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 안내의 예시 글은 参考视频1 · 参考图1처럼 종류마다 번호로 부름 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 카메라를 더 꼼꼼히 정하고 싶으면 중요한 묘사 바로 뒤에 \[运镜\] 형식으로 카메라 지시를 붙입니다 | 글→영상 | 권장 | [미니맥스(중문)](https://platform.minimaxi.com/docs/guides/video-generation.md) |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Highspeed, MiniMax API(중문 문서) (값 43개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 글 하나마다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조를 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 영상 · 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5(GIF는 안 적힘) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나(adaptive 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Lite, MiniMax API(중문 문서) (값 43개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 글 하나마다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조를 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: adaptive를 못 쓰니 비율을 하나 꼭 적습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 영상 · 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으면: 끝 그림 1장만으로도 만들 수 있습니다(role을 last\_frame으로 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5(GIF는 안 적힘) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 4–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나(adaptive 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 하나를 꼭 적습니다(adaptive 안 됩니다) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3 Max, MiniMax API(중문 문서) (값 44개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(글자 수로 계산 · 글 하나마다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장(참조 그림은 0장) | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장(참조 그림은 0장) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 수 | 함께 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조 소리 길이 | 한 개에 2–15초 · 모두 합쳐 15초까지(영상과 따로 계산) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 참조를 모두 합친 수 | 그림 2장(처음 1장과 끝 1장을 함께 넣습니다) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글을 비우면: 매개변수 오류가 납니다. 모든 요청에 글이 꼭 있어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 해상도와 길이를 꼭 적어야 합니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: generate\_audio를 false로 적습니다. 적지 않으면 소리가 붙습니다 |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 글만 넣으면: 비율을 꼭 적어야 하고 adaptive는 못 씁니다 | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | prompt\_expansion\_mode를 적지 않으면: 글을 저절로 늘려 쓰는 기능이 기본으로 켜져 있습니다(balanced) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 그림 한 장만 넣고 맡은 일(role)을 안 적으면: 처음 그림으로 봄 | 참조→영상, 처음 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조를 하나라도 넣으면: 처음 그림과 끝 그림을 못 넣습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 참조로 만들 때: 비율을 안 적으면 넣은 것에 맞춰 저절로 정합니다(adaptive) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 어떤 요청이든: 요청 하나가 64MB를 넘으면 안 됩니다. Base64로 담으면 33%쯤 커짐 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 참조 그림 · 영상 · 소리가 모두 0이 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 참조와 처음 · 끝 그림은 함께 못 씁니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림과 참조는 함께 못 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣을 수 없습니다. 처음 그림과 짝지어 넣어야 합니다(Max 계열만) | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 그림 파일 | JPG · JPEG · PNG · WEBP · HEIC · HEIF · 하나 30MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5(GIF는 안 적힘) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 영상 파일 | MP4 · MOV(영상 H.264 · H.265, 소리 AAC · MP3) · 하나 50MB까지 · 가로세로 256–5760px · 가로÷세로 0.4–2.5 · 초당 23.976–60장. Base64로 담을 때는 mp4만 적혀 있습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 넣을 소리 파일 | WAV · MP3 · 하나 15MB까지 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 길이 | 5–15초(1초 단위 · 꼭 적어야 합니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 만들 수 있는 해상도 | 480P · 768P(2K 안 됩니다) |  | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 가운데 꼭 하나(adaptive 안 됩니다) | 글→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(기본) | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 화면 비율 | 넣은 그림의 비율을 따릅니다. 받는 값 가운데 다른 비율을 적어도 오류 없이 무시하고 adaptive로 봄 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청에서 그림 · 영상 · 소리에 맡은 일(role)을 reference\_image · reference\_video · reference\_audio로 적습니다 | 참조→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 요청의 두 그림에 맡은 일(role)을 first\_frame · last\_frame으로 적습니다 | 처음과 끝 그림→영상 | 공식 문서 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 큰 파일은 Base64로 담지 말고 공개 주소로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [미니맥스(중문)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md) |

</details>

<details><summary>MiniMax H3, 하이루오 웹 앱(hailuoai.video) (값 29개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000자까지(화면 설정값) |  | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 그림 수 | 1장이나 2장(처음만 · 처음과 끝. 화면 설정값으로는 끝 그림만 넣는 것도 막지 않습니다) | 처음과 끝 그림→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 한 개에 2초부터(참조 항목의 공통 안내) | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조 소리 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 한 개에 2초부터 · 모두 합쳐 15초까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조를 모두 합친 수 | 12개까지 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 그림 · 영상 · 소리를 섞으면: 모두 합쳐 12개를 넘지 못합니다(그림 9 + 영상 3이면 소리는 0) | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 조건에 따라 달라지는 값 | 소리를 참조로 넣으면: 그림이나 영상이 하나는 함께 있어야 합니다 | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 글→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 하나 30MB까지(화면 설정값) | 참조→영상, 처음과 끝 그림→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 넣을 영상 파일 | 하나 50MB까지(화면 설정값) | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 넣을 소리 파일 | 하나 15MB까지(화면 설정값) | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 만들 수 있는 길이 | 5–15초라고 소개합니다(화면 설정값에는 4초도 있습니다) |  | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 만들 수 있는 해상도 | 2K(1440p) · 768p. 768p는 설정 소개에는 있으나, 같은 페이지의 자주 묻는 말은 나중에 연다고 적습니다 |  | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 |  | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 부르는 말: @Image1 · @Video1 · @Audio1처럼 부를 수 있습니다(입력란의 안내 글) | 참조→영상 | 공식 문서 | [하이루오](https://hailuoai.video/tools/minimax-h3) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |

</details>

## 읽은 공식 문서

- [Video Generation(영상 만들기 안내)](https://platform.minimax.io/docs/guides/video-generation.md)
- [Create Video Generation Task(만들기 API)](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md)
- [H3 Feature Highlights(예시 모음)](https://platform.minimax.io/docs/guides/video-prompt.md)
- [创建视频生成任务(중문 만들기 API)](https://platform.minimaxi.com/docs/api-reference/video-generation-v2-create.md)
- [视频生成(중문 안내)](https://platform.minimaxi.com/docs/guides/video-generation.md)
- [MiniMax H3 README(깃허브)](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/README.md)
- [Video Prompt Writing Guide(글, 첫 그림, 끝 그림 방식의 프롬프트 안내)](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/base-en.txt)
- [Full-Reference Mode Rewrite Output Format Guide(참조 방식의 프롬프트 안내)](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-H3/main/skills/h3-prompt-writing/references/ref-en.txt)
- [H3 亮点功能示例(중문 예시 모음)](https://platform.minimaxi.com/docs/guides/video-prompt.md)
- [The H3 Family(묶음 소개 글)](https://www.minimax.io/blog/minimax-h3-family)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
