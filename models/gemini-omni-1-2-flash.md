# Gemini Omni 1.2 Flash

각 회사와 관계없는 비공식 정리입니다.

글과 그림과 영상을 받아 소리까지 함께 든 3–15초 영상을 만들고, 말로 이어서 고치고 늘릴 수 있는 구글의 모델입니다.

구글, 영상 모델, 2026년 11월 5일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/gemini-omni-1-2-flash.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 글자 수가 아니라 토큰으로 셉니다. 넣는 것을 모두 합쳐 131,072토큰까지입니다. 글자 수로 적은 한도와, 넘으면 어떻게 되는지는 공식 글에 없습니다. | 꼬리표를 쓰지 않습니다. 첫째 그림의 여자처럼 넣은 차례나 모습으로 부르고, 참조마다 어떻게 쓸지 보통 말로 적습니다. 참조 영상에 든 소리는 쓰이지 않습니다. | 그림 6장과 영상 3개까지이고 영상은 한 개에 3초까지입니다. 만드는 길이가 11초부터는 영상이 1개로 줄고, 그림 6장은 그대로입니다. 소리 파일은 못 넣습니다. 구글 클라우드로 쓰면 그림이 10장까지입니다. | 참조 영상은 3초쯤으로 잘라 넣는 것이 알맞다고 합니다. 인물은 둘까지, 한 사람에 그림 3장까지 넣어 닮음을 지키라고 합니다. 초안은 360p나 720p로 뽑습니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 구글은 영어만 온전히 된다고 적습니다. 한국어나 중문은 재 보지 않아 결과가 들쭉날쭉할 수 있습니다. 적지 않으면 여러 컷으로 만드니, 한 컷을 바라면 그렇게 적습니다. | 참조를 넣지 않는 방식입니다. 길이는 3초부터 15초까지이고, 더 길게 적으면 오류가 납니다. 길이를 설정과 글에 함께 적으면 설정을 따릅니다. | 360p나 720p로 초안을 뽑고, 틀린 곳만 이어서 고친 뒤, 고른 것만 1080p나 4K로 키우라고 합니다. 영상이 4MB를 넘으면 주소로 받으라고 합니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 그림을 시작 그림으로 쓸지 참조로 쓸지는 글을 보고 모델이 정합니다. 시작 그림이라고 글에 적습니다. 그림을 먼저 넣고 움직임을 적은 글을 그다음에 붙입니다. | 그림 1장에서 시작하는 예시가 실려 있고, 1장이 한도라는 말은 없습니다. 길이는 15초까지입니다. 소리 파일은 못 넣습니다. 시작 그림과 참조 영상을 함께 넣는 길은 공식 글에 없습니다. | 해상도가 높은 그림을 넣고, 카메라와 인물이 어떻게 움직이는지와 주변이 어떻게 바뀌는지를 또렷하게 적으라고 합니다. 흐린 말로 시키면 결과가 약하다고 합니다. |
| 처음과 끝 그림→영상 | 「참조→영상」과 같습니다. | 처음 그림을 먼저, 끝 그림을 나중에 넣고, 둘 사이에 무엇이 바뀌는지를 글로 적습니다. 같은 그림을 두 번 넣으면 되풀이되는 영상이 됩니다. | 그림 2장입니다. 두 장을 넣으면 길이가 15초에서 10초로 줄고, 넘기면 오류가 납니다. 끝 그림만 따로 넣을 수는 없습니다. 소리 파일도 못 넣습니다. | 이 방식만 두고 권하는 조건은 공식 글에 없습니다. 길이는 3초부터 10초까지 1초 단위로 적고, 적지 않으면 10초로 나옵니다. |
| 영상 고치기 | 「참조→영상」과 같습니다. | 바꿀 것만 짧게 적고 「나머지는 모두 그대로」라는 말을 붙입니다. 글이 길면 바라지 않은 곳까지 바뀝니다. 소리를 모두 새로 만들고 싶으면 소리를 지운 영상을 올립니다. | 고칠 영상 1개에 참조 그림을 6장까지 더합니다. 원본은 안내 글이 15초까지, 구글 공식 스킬이 10초까지로 적습니다. 참조 영상과 소리는 못 넣습니다. 구글 클라우드로 쓰면 그림이 2장까지입니다. | 고칠 때는 짧고 단순한 글이 가장 좋다고 합니다. 큰 영상은 가로 1280×720, 세로 720×1280 안으로 줄여 올리라고 합니다. |
| 영상 늘리기 | 「참조→영상」과 같습니다. | 글에 적는 0초는 늘어난 부분의 시작입니다. 마지막 10초보다 앞에만 나온 인물은 글에 다시 적거나 참조 그림으로 넣으라고 합니다. | 영상 1개의 끝에 한 번에 3초부터 10초까지 붙여 모두 30초까지 늘립니다. 참조 그림은 6장까지이고 참조 영상과 소리는 못 넣습니다. 구글 클라우드로 쓰면 그림은 2장, 모두 40초까지입니다. | 올린 영상에서 누가 말하고 있으면 새 대사를 더해 늘릴 수 없습니다. 모델이 만든 영상을 차례로 이어 갈 때는 새 대사도 됩니다. 늘린 부분은 끝에만 붙고 앞이나 가운데에는 못 붙입니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 6장** 인물은 둘까지, 한 사람에 3장까지입니다. [구글](https://aistudio.google.com/docs/omni.md) | **그림 6장, 영상 3개** 영상은 한 개에 3초까지입니다. 만드는 길이를 11초부터 15초로 하면 영상이 1개로 줄고, 그림 6장은 그대로입니다. [구글](https://aistudio.google.com/docs/omni.md) | **안 됩니다.** 소리 파일은 넣지 못합니다. 참조 영상에 든 소리도 쓰이지 않습니다. [구글](https://aistudio.google.com/docs/omni.md) | **처음 · 끝 그림 2장** 두 장을 넣으면 길이가 10초까지로 줄어듭니다. 참조와 함께 넣는 길은 공식 글에 없습니다. [구글](https://aistudio.google.com/docs/omni.md) | 참조 영상은 3초쯤으로 잘라 넣고, 초안은 360p나 720p로 뽑으라고 합니다. |

## 공식이 말하는 만드는 차례

1. 먼저 글로 장면과 카메라와 빛과 분위기를 적어 만듭니다. [구글](https://aistudio.google.com/docs/omni.md)
2. 360p나 720p로 초안을 뽑고, 틀린 곳만 이어서 고친 뒤, 고른 것만 키웁니다. [구글 블로그](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/)
3. 이어서 고칠 때는 앞 결과를 기억한 채 말로 바꿀 것만 적습니다. [구글](https://aistudio.google.com/docs/omni.md)

## 프롬프트의 뼈대

```text
[0-5s] A person is walking down a quiet street
[5-10s] They stop and turn around toward a glowing doorway
[10-15s] They start running into the portal
```

시간 조각마다 한 줄씩, 그 시간에 무엇이 일어나는지 적습니다. 정해진 형식이 따로 없고 보통 말로 적어도 됩니다. (구글 공식 틀을 줄여 옮김) [구글](https://aistudio.google.com/docs/omni.md)

## 영문으로 쓸 때

- 영어는 온전히 지원합니다. 다른 말은 재 보지 않아 결과가 들쭉날쭉할 수 있습니다. [구글](https://aistudio.google.com/docs/omni.md)
- 대사는 따옴표 대신 쌍점으로 적습니다. 따옴표를 쓰면 화면에 글자로 찍힐 수 있습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md)

## 중문으로 쓸 때

- 중문으로 쓰는 것을 막지는 않지만 구글이 재 본 적이 없다고 적습니다. 중요한 글은 영어로 쓰는 편이 안전합니다. [구글](https://aistudio.google.com/docs/omni.md)

## 참조를 넣고 부르는 법

- 꼬리표를 쓰지 않습니다. 그림과 영상마다 어떻게 쓸지 보통 말로 적습니다. [구글](https://aistudio.google.com/docs/omni.md)
- 넣은 차례나 보이는 모습으로 부릅니다. 예를 들면 첫째 그림의 여자, 둘째 그림의 가죽 가방입니다. [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md)
- 그림과 영상을 섞을 때는 저마다 맡은 일을 바로 적습니다. [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md)
- 늘릴 때 마지막 10초보다 앞에만 나온 인물은 글에 다시 적거나 참조 그림으로 넣습니다. [구글](https://aistudio.google.com/docs/omni.md)

## 하지 말라는 것

- 고칠 때 글을 길게 쓰지 않습니다. 바라지 않은 곳까지 바뀝니다. [구글](https://aistudio.google.com/docs/omni.md)
- 「움직이게 해 줘」처럼 흐린 말로 시키지 않습니다. [구글](https://aistudio.google.com/docs/omni.md)
- task 항목을 먼저 적지 않습니다. 말로 해 보고 안 될 때만 씁니다. [구글](https://aistudio.google.com/docs/omni.md)
- 구글 클라우드 안내는 「no」나 「don't」로 시키지 말고, 보고 싶지 않은 것을 묘사해 적으라고 합니다. AI Studio 안내가 「No dialogue」처럼 적어도 된다고 하는 것과 다릅니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide.md)
- 짧은 영상 하나에 여러 사건을 이어 넣지 않습니다. [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md)

## 가장 좋은 조건

- 아무 말이 없으면 여러 컷으로 만듭니다. 한 컷을 바라면 그렇게 적습니다. [구글](https://aistudio.google.com/docs/omni.md)
- 소리를 모두 새로 만들고 싶으면 소리를 지운 영상을 올립니다. 소리가 남아 있으면 그 소리를 지키려고 합니다. [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md)
- 참조 영상은 3초쯤으로 잘라 넣습니다. [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md)
- 그림에서 시작할 때는 해상도가 높은 그림을 씁니다. [구글](https://aistudio.google.com/docs/omni.md)
- 화면에 자연스럽게 나올 글자가 있으면 무엇이라고 쓰여 있는지 정해 줍니다. [구글](https://aistudio.google.com/docs/omni.md)
- 제품이나 주인공 참조는 바탕이 단순하거나 오려 낸 그림이 좋습니다. [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en)

## 다른 모델과 다른 점

- 한도를 글자가 아니라 토큰으로 적습니다. 넣는 것을 모두 합쳐 131,072토큰입니다. [구글](https://aistudio.google.com/docs/models/gemini-omni-flash.md)
- 지금 API에서는 소리 파일을 참조로 넣을 수 없습니다. [구글](https://aistudio.google.com/docs/omni.md)
- 길이를 11초 넘게 하면 참조 영상이 3개에서 1개로 줄어듭니다. [구글](https://aistudio.google.com/docs/omni.md)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

첫 줄에 화풍과 한 컷으로 찍을지를 적고, 누가 어디에 있는지와 빛을 적습니다. 시간 조각마다 한 가지 일만 적고, 소리는 따로 된 문장으로 적습니다. 대사는 따옴표 없이 쌍점 뒤에 적습니다. 여러 컷을 바라면 둘째 문장을 지웁니다. 구글은 영어만 온전히 된다고 적으니, 중문 틀은 영문 틀을 옮긴 것으로 보고 중요한 글은 영어로 씁니다.

영문

```text
[Overall style in one sentence]. In a single continuous shot, no scene cuts. [Who, look and clothes] is in [place]. [Light and mood].
[0-3s] [first action]. [Camera movement].
[3-7s] [next action].
[7-10s] [how it ends].
Sound design: [ambient sound], [sound effect]. [Speaker] says in [language], [tone]: [exact words, no quotation marks]. No music.
```

중문

```text
[一句话写整体风格]。一镜到底，不切换场景。[人物，外貌与服装]在[地点]。[光线与氛围]。
[0-3秒] [第一个动作]。[镜头运动]。
[3-7秒] [下一个动作]。
[7-10秒] [如何结束]。
声音：[环境声]，[音效]。[说话人]用[语言]、[语气]说：[台词原文，不加引号]。不要音乐。
```

### 참조→영상

그림은 넣은 차례로 부르고, 그림마다 무엇을 가져올지 적습니다. 그림은 6장까지이고, 참조 영상은 만드는 길이가 11초부터 1개로 줄어듭니다. 참조 영상을 넣지 않으면 그 문장을 지웁니다. 참조 영상에 든 소리는 쓰이지 않으니 바라는 소리를 따로 적습니다. 중문 틀은 영문 틀을 옮긴 것입니다.

영문

```text
[Overall style in one sentence]. The [person] from the first image [does what] in the place shown in the second image, holding the [object] from the third image. Use the reference video only for [the movement or the look], not for its [people or background]. [Camera movement]. [Light and mood].
Sound design: [ambient sound], [sound effect]. [Speaker] says in [language], [tone]: [exact words, no quotation marks].
```

중문

```text
[一句话写整体风格]。第一张图里的[人物]在第二张图的场景中[做什么]，手里拿着第三张图里的[物品]。参考视频只用来参考[动作或外观]，不使用其中的[人物或背景]。[镜头运动]。[光线与氛围]。
声音：[环境声]，[音效]。[说话人]用[语言]、[语气]说：[台词原文，不加引号]。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Gemini API(AI Studio 영문 문서) (값 73개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 입력 131,072토큰까지(글자 수로 따로 적은 한도는 없습니다) |  | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-omni-flash.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 네거티브 프롬프트 항목이 따로 없습니다. 빼고 싶은 것은 본문에 「No dialogue」처럼 적으라고 합니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 그림 수 | 6장까지(인물 하나에 3장까지 · 인물은 둘까지) | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 그림 수 | 그림 1장으로 만드는 예시가 실려 있습니다(1장이 한도라는 말은 없습니다). 시작 그림으로 쓸지 참조로 쓸지는 글을 보고 모델이 정합니다 | 처음 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 그림 수 | 2장(처음 · 끝) | 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 그림 수 | 6장까지(고칠 영상과 함께) | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 참조 그림 수 | 6장까지(늘릴 영상과 함께 · task를 비워 둘 때) | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 참조 영상 수 | 만드는 길이가 3–10초일 때: 3개까지(3–10초짜리를 만들 때) | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 수 | 고칠 영상 1개(여러 영상을 엮는 것은 안 됩니다) | 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 수 | 늘릴 영상 1개(여러 영상을 엮는 것은 안 됩니다) | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 길이(한 개) | 한 개에 3초까지 | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 고칠 영상은 15초까지 | 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 길이(한 개) | 고칠 영상을 올릴 때는 10초까지(구글 공식 스킬의 값) | 영상 고치기, 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 참조 영상 길이(한 개) | 마지막 10초만 보고 이어 감. 15초짜리도 늘릴 수 있습니다 | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 소리 파일은 넣지 못합니다(지금 API) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 길이를 15초보다 길게 적으면: 오류가 납니다 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 길이를 설정과 글에 함께 적으면: 설정의 길이를 따르고 글에 적은 길이는 무시합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 나온 영상이 4MB를 넘으면: 주소로 받는 방식(delivery=uri)을 쓰라고 합니다 |  | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 구글이 맡아 두는 주소로 받으면: store=true여야 합니다(내 저장소 주소인 gcs\_uri로 받을 때는 아님) |  | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 만드는 길이를 11–15초로 하면: 참조 영상이 3개에서 1개로 줄어듭니다(그 하나도 3초까지). 참조 그림은 그대로 6장 | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면: 그 영상에 든 소리는 쓰이지 않습니다 | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | task 항목(방식 고르기)을 적으면: 넣을 수 있는 그림 수나 섞는 방법이 더 묶입니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 알아볼 수 있는 특정 인물이 든 그림이면: 올리거나 고칠 수 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 유럽 경제 지역 · 스위스 · 영국에서: 미성년자가 든 그림을 올리거나 고칠 수 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 글과 파일을 합친 요청이 100MB를 넘으면: 파일 API(Files API)로 먼저 올려서 넣어야 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/files.md) |
| 조건에 따라 달라지는 값 | 처음과 끝 그림을 함께 넣으면: 길이가 3–10초로 줄어듭니다. 10초를 넘기면 오류 | 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 유럽 경제 지역 · 스위스 · 영국에서: 올린 영상을 고치거나 늘리는 일이 안 됩니다(모델이 만든 영상은 됩니다) | 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | store=false로 만들면: 다음 차례에 앞 결과의 번호(previous\_interaction\_id)로 이어서 고칠 수 없습니다 | 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 소리를 모두 새로 만들고 싶으면: 소리 트랙을 지운 영상을 올려야 합니다. 소리가 남아 있으면 그 소리를 지키거나 조금 바꿈 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 조건에 따라 달라지는 값 | 여러 번 이어 늘리면: 한 번에 3–10초씩, 다 합쳐 30초까지 | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | 마지막 10초보다 앞에만 나온 인물이나 물건이면: 그 인물이나 물건을 글에 다시 적거나 참조 그림으로 넣으라고 합니다 | 영상 늘리기 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 조건에 따라 달라지는 값 | task를 extend로 적으면: 참조 그림을 함께 못 넣습니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 조건에 따라 달라지는 값 | 올린 영상에서 누가 말하고 있으면: 새 대사를 더해 늘릴 수 없습니다. 모델이 만든 영상은 앞 결과의 번호(previous\_interaction\_id)로 이어 갈 때 대사를 더할 수 있습니다 | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 시스템 지시 · temperature · top\_p · 멈춤 글 · 네거티브 프롬프트 항목은 못 씁니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 참조 영상은 새 영상을 만들 때만 씁니다. 있는 영상을 고치거나 늘릴 때는 못 씁니다. 참조 그림은 고치기와 글로 시키는 늘리기에서도 됩니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 여러 영상을 서로 엮어 생각하는 일은 안 됩니다. 시키면 결과가 나빠지거나 뜻밖의 것이 나올 수 있습니다 | 참조→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 유튜브 주소는 재료로 못 씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣을 수 없습니다. 처음 그림과 꼭 함께 넣습니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 함께 쓸 수 없는 것 | 목소리 고치기는 안 됩니다 | 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 함께 쓸 수 없는 것 | 앞에 붙이거나 가운데를 늘리는 것은 안 됩니다. 끝에만 붙습니다 | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 넣을 그림 파일 | 파일 하나 2GB까지 · 프로젝트마다 20GB · 48시간 보관(Files API). 받는 형식 목록은 옴니 안내에 없고 예제는 JPEG와 PNG | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/files.md) |
| 넣을 영상 파일 | 파일 하나 2GB까지 · 프로젝트마다 20GB · 48시간 보관(Files API). 받는 형식 목록은 옴니 안내에 없습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/files.md) |
| 만들 수 있는 길이 | 3–15초(1초 단위 · 정하지 않으면 10초) | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 만들 수 있는 길이 | 3–10초 | 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 만들 수 있는 길이 | 3–10초(1초 단위 · 적지 않으면 10초) | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 만들 수 있는 길이 | 15초까지 | 영상 고치기 | 공식 문서 | [구글 블로그](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/) |
| 만들 수 있는 길이 | 한 번에 3–10초(기본 10초) · 다 합쳐 30초까지 | 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 만들 수 있는 해상도 | 360p · 720p(기본) · 1080p(키운 것) · 4K(키운 것) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 만들 수 있는 해상도 | 360p · 720p · 1080p · 4K(고치기와 늘리기에서 무엇이 기본인지는 안 적힘) | 영상 고치기, 영상 늘리기 | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-omni-flash.md) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/models/gemini-omni-flash.md) |
| 화면 비율 | 16:9(기본) · 9:16 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 화면 비율 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 16:9 · 9:16 | 영상 고치기, 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 차례마다 새 영상 하나 | 영상 고치기 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 글에서 참조를 부르는 법 | 꼬리표(\<FIRST\_FRAME\> · \<IMAGE\_REF\_0\> 따위)는 없어질 것이라 쓰지 말라고 합니다. 그림과 영상마다 어떻게 쓸지 보통 말로 적습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 글에서 참조를 부르는 법 | 넣은 차례나 보이는 모습으로 부름(첫째 그림의 여자 · 둘째 그림의 가방) | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 글에서 참조를 부르는 법 | 그림을 먼저 넣고 그다음에 움직임을 적은 글을 붙입니다. 예시 글은 「이 그림을 시작 그림으로 쓰라」는 말로 시작합니다 | 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 글에서 참조를 부르는 법 | 처음 그림을 먼저, 끝 그림을 나중에 넣습니다. 같은 그림을 두 번 넣으면 되풀이되는 영상이 됩니다 | 처음과 끝 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 공식이 권하는 값 | 영어는 온전히 되고 다른 말은 재 보지 않아 결과가 들쭉날쭉할 수 있습니다 |  | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 한 장면만 바라면: 글에 그렇게 꼭 적어야 합니다(보기 「In a single continuous shot」 「No scene cuts」). 적지 않으면 여러 컷으로 만들려고 합니다 | 참조→영상, 글→영상 | 공식 문서 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 초안은 360p나 720p로 뽑고, 고른 것만 1080p나 4K로 키움 | 참조→영상, 글→영상, 처음 그림→영상 | 권장 | [구글 블로그](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/) |
| 공식이 권하는 값 | task 항목 없이 말로만 먼저 해 보고, 바라는 방식이 안 될 때만 task를 적습니다 | 참조→영상, 처음 그림→영상 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 참조 영상은 3초쯤이 알맞습니다(길면 3초로 잘라서 넣습니다) | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 공식이 권하는 값 | 참조 영상은 생김새를 닮게 하는 데 가장 잘 들음 | 참조→영상 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 해상도가 높은 그림을 넣고, 카메라와 인물의 움직임 · 주변의 변화를 또렷이 적습니다 | 처음 그림→영상 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 큰 영상은 가로 1280×720 · 세로 720×1280 안으로 줄여 올립니다(구글 공식 준비 도구의 값) | 영상 고치기, 영상 늘리기 | 권장 | [깃허브](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md) |
| 공식이 권하는 값 | 고칠 때는 짧은 글이 가장 좋음. 바꿀 것만 적고 「Keep everything else the same」을 붙입니다 | 영상 고치기 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |
| 공식이 권하는 값 | 시간을 적을 때 0초는 늘어난 부분의 시작입니다 | 영상 늘리기 | 권장 | [구글](https://aistudio.google.com/docs/omni.md) |

</details>

<details><summary>Google Cloud Gemini 플랫폼 API(영문 문서) (값 48개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 입력 131,072토큰까지(글자 수로 따로 적은 한도는 없습니다) |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 프롬프트 길이 한도 | 글을 파일(text/plain)로 넣을 때는 파일 하나 50MB까지(콘솔에서 바로 올리면 7MB) |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 빼고 싶은 것을 적을 때 「no」 「don't」 같은 시키는 말을 쓰지 말고, 보고 싶지 않은 것을 묘사해 적으라고 합니다(보기 「wall, frame」) |  | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide.md) |
| 참조 그림 수 | 한 글에 10장까지 | 참조→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 참조 그림 수 | 이미 있는 그림 하나를 첫 장면으로 씁니다(더 넣을 수 있는지는 안 적힘) | 처음 그림→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-an-image.md) |
| 참조 그림 수 | 2장(처음 · 끝) | 처음과 끝 그림→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames.md) |
| 참조 그림 수 | 2장까지(고칠 영상과 함께) | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 참조 그림 수 | 2장까지(늘릴 영상과 함께) | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 참조 영상 수 | 한 글에 3개까지 | 참조→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 수 | 고칠 영상 1개(더 넣을 수 있는지는 안 적힘) | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 참조 영상 수 | 늘릴 영상 1개(더 넣을 수 있는지는 안 적힘) | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 고칠 영상은 15초까지 | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 참조 영상 길이(한 개) | 늘릴 영상의 길이는 가리지 않습니다(마지막 10초까지만 봄) | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 소리는 넣지 못합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 주소로 받는 방식(delivery=uri)을 쓰면: 받을 곳(gcs\_uri)을 꼭 적어야 합니다. 빠지면 400 오류 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references.md) |
| 조건에 따라 달라지는 값 | 길이를 적을 때: 정수에 s를 붙여 적습니다("3s" 부터 "15s" 까지) | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [구글 클라우드 1](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-text.md) [구글 클라우드 2](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references.md) [구글 클라우드 3](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-an-image.md) |
| 조건에 따라 달라지는 값 | 해상도를 적지 않으면: 720p로 나옵니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 클라우드 1](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-text.md) [구글 클라우드 2](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references.md) [구글 클라우드 3](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-an-image.md) [구글 클라우드 4](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames.md) [구글 클라우드 5](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 조건에 따라 달라지는 값 | 비율을 적지 않으면: 글을 보고 비율을 정합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [구글 클라우드 1](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-text.md) [구글 클라우드 2](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references.md) [구글 클라우드 3](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-an-image.md) [구글 클라우드 4](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames.md) [구글 클라우드 5](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 조건에 따라 달라지는 값 | 처음과 끝 그림을 함께 넣으면: 길이가 3–10초로 줄어듭니다 | 처음과 끝 그림→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 조건에 따라 달라지는 값 | 길이를 적을 때: 정수에 s를 붙여 적습니다("3s" 부터 "10s" 까지) | 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [구글 클라우드 1](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames.md) [구글 클라우드 2](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 조건에 따라 달라지는 값 | 영상을 넣어 고치면: 참조 그림이 10장에서 2장으로 줄어듭니다 | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 조건에 따라 달라지는 값 | 영상을 넣어 고치면: 나오는 길이가 넣은 영상의 길이와 같아야 합니다 | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 조건에 따라 달라지는 값 | 바로 받는 방식(동기)에서 앞 결과의 번호로 여러 번 이어 고치려면: store를 true로 적어 남겨 두어야 합니다. 남겨 둔 것은 길어야 7일 보관 | 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) |
| 조건에 따라 달라지는 값 | 영상을 넣어 늘리면: 참조 그림이 10장에서 2장으로 줄어듭니다 | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 조건에 따라 달라지는 값 | 긴 영상을 늘리면: 원본의 마지막 30초에 이어 붙이므로 다 합쳐 40초까지 | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 함께 쓸 수 없는 것 | 시스템 지시는 못 씁니다 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 함께 쓸 수 없는 것 | 결과를 응답에 바로 담아 받을 때(inline)는 받을 곳(gcs\_uri)을 함께 보내지 못합니다 |  | 공식 문서 | [구글 클라우드 1](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-text.md) [구글 클라우드 2](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references.md) [구글 클라우드 3](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-an-image.md) [구글 클라우드 4](https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames.md) [구글 클라우드 5](https://docs.cloud.google.com/gemini/platform/models/video/edit-videos.md) [구글 클라우드 6](https://docs.cloud.google.com/gemini/platform/models/video/extend-videos.md) |
| 넣을 그림 파일 | PNG · JPEG · WebP · HEIC · HEIF · 하나 20MB까지(요청에 바로 담거나 콘솔) · 클라우드 저장소에서 부르면 30MB까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 넣을 그림 파일 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): PNG · JPEG · WebP · HEIC · HEIF · 하나 20MB까지(요청에 바로 담거나 콘솔) · 클라우드 저장소에서 부르면 30MB까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 넣을 영상 파일 | FLV · MOV · MPEG · MP4 · WebM · WMV · 3GPP(크기 한도는 안 적힘) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 만들 수 있는 길이 | 3–15초 | 참조→영상, 글→영상, 처음 그림→영상, 영상 고치기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 만들 수 있는 길이 | 3–10초 | 처음과 끝 그림→영상 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 만들 수 있는 길이 | 한 번에 3–10초를 더합니다 | 영상 늘리기 | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 만들 수 있는 해상도 | 360p · 720p · 1080p · 4K |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 16:9 · 9:16 |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 한 번에 만드는 개수 | 기본 1개(더 늘릴 수 있는지는 안 적힘) |  | 공식 문서 | [구글 클라우드](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 대사에 따옴표를 쓰지 말고 쌍점(:)으로 적습니다. 따옴표를 쓰면 화면에 글자로 나올 수 있습니다 |  | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md) |
| 공식이 권하는 값 | 짧은 영상에는 한 장면만 담음. 여러 사건은 저마다 따로 만듭니다 | 참조→영상, 글→영상 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md) |
| 공식이 권하는 값 | 인물을 여러 장면에 이어 쓸 때는 인물 묘사를 한 글자도 바꾸지 않고 옮겨 적고 seed도 같게 둡니다 | 참조→영상, 글→영상 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md) |
| 공식이 권하는 값 | 그림에 있는 인물 · 배경 · 빛을 다시 적지 말고 움직임만 적습니다 | 처음 그림→영상 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md) |
| 공식이 권하는 값 | 그림 속 인물은 the woman, the subject처럼 넓은 말로 부름 | 처음 그림→영상 | 권장 | [구글 클라우드](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md) |

</details>

<details><summary>구글 플로 웹 앱(Google Flow 도움말) (값 41개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 시작 그림 1장 · 끝 그림 1장(꼭 둘 다 넣어야 하는지는 안 적힘) | 처음과 끝 그림→영상 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 참조 그림 수 | 3장까지 | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 60초까지 올릴 수 있고, 30초를 넘으면 30초로 잘라야 합니다. 그 가운데 고칠 부분을 10초까지(구글 AI 구독이 있으면 15초까지) 고릅니다 | 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 한 사람 목소리를 참조로 더할 수 있습니다(미리 준비된 목소리나 만든 목소리에서 고릅니다 · 몇 개까지인지는 안 적힘) | 참조→영상 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 참조 소리 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 구글 AI 구독이 없으면: 3–10초로 짧아짐 | 참조→영상, 글→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 조건에 따라 달라지는 값 | 처음과 끝 그림(Frames)을 쓰려면: 지금은 구글 플로 웹에서만 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 조건에 따라 달라지는 값 | 올린 영상이 30초보다 길면: 30초로 잘라야 합니다 | 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 조건에 따라 달라지는 값 | 말로 이어서 고치면: 앞의 고침을 기억한 채 세 번까지 이어 고칠 수 있습니다 | 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 조건에 따라 달라지는 값 | 늘리려면: 구글 AI 구독이 있어야 합니다(플러스 · 프로 · 울트라) | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 조건에 따라 달라지는 값 | 늘리려면: 지금은 구글 플로 웹에서만 됩니다 | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 함께 쓸 수 없는 것 | 목소리 참조는 재료(Ingredients) 방식에서만 됩니다. 다른 방식에 넣으면 오류 | 참조→영상, 글→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 함께 쓸 수 없는 것 | 늘린 영상에는 넣기 · 지우기 · 카메라 고치기를 못 씁니다 | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 참조→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | MOV · MP4 · AVI · WMV · 60초 · 1GB까지 | 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16935718?hl=en) |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 구글 AI 구독(플러스 · 프로 · 울트라)이 있으면 3–15초 | 참조→영상, 글→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 만들 수 있는 길이 | 구글 AI 구독이 있으면: 한 번에 3–10초를 더합니다 | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 만들 수 있는 해상도 | 360p(값이 720p의 3분의 1) · 720p. 360p로 만든 것은 구글 AI 구독이 있으면 1080p 까지(울트라는 4K까지) 키움 | 참조→영상, 글→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 | 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 가로와 세로 둘 다 | 참조→영상, 글→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 화면 비율 | 처음과 끝 그림(Frames) 방식(지금 구글 플로 웹에서만)이면: 가로와 세로 둘 다 | 처음과 끝 그림→영상 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 화면 비율 | 구글 AI 구독(플러스 · 프로 · 울트라)이 있고 구글 플로 웹에서 늘리면: 가로와 세로 둘 다 | 영상 늘리기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16352836?hl=en) |
| 한 번에 만드는 개수 | 여러 개를 고를 수 있습니다(몇 개까지인지는 안 적힘) | 참조→영상, 글→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 이름으로 고를 때는 @ 다음에 재료나 인물의 이름을 적습니다. 끌어다 놓거나 단추로 더해도 됩니다 | 참조→영상 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 재료를 더할 때 이름으로 고르려면 @ 다음에 그 이름을 적습니다 | 영상 고치기 | 공식 문서 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 주인공(사람이나 물건)이나 제품 참조는 바탕이 단순하거나 오려 낸 그림으로 준비합니다. 장소와 화풍 참조에는, 일부러 넣은 것이 아니면 다른 주인공이 없게 합니다 | 참조→영상 | 권장 | [구글 도움말](https://support.google.com/flow/answer/16353334?hl=en) |

</details>

## 읽은 공식 문서

- [Generate and edit videos with Gemini Omni Flash(만들기 안내와 프롬프트 가이드)](https://aistudio.google.com/docs/omni.md)
- [Gemini Omni Flash(모델 페이지)](https://aistudio.google.com/docs/models/gemini-omni-flash.md)
- [Gemini Omni 1.2 Flash(구글 클라우드 모델 페이지)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash)
- [Best practices(구글 클라우드 영상 만들기 요령)](https://docs.cloud.google.com/gemini/platform/models/video/best-practice.md)
- [Video generation prompt guide(구글 클라우드 프롬프트 안내)](https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide.md)
- [Gemini Omni Flash Skill(구글 공식 스킬)](https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md)
- [Gemini Omni 1.2 Flash 소개 글](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/)
- [Create videos in Google Flow(플로 도움말)](https://support.google.com/flow/answer/16353334?hl=en)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
