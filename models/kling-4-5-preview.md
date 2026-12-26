# Kling 4.5 Preview

각 회사와 관계없는 비공식 정리입니다.

한 번에 45초까지 소리와 함께 만들고, 값싼 480p 드래프트로 먼저 시험한 뒤 1080p 본편으로 바꿀 수 있는 클링의 가장 최신 영상 모델입니다. 정식판이 아니라 미리보기입니다.

클링 AI, 영상 모델, 2026년 12월 15일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/kling-4-5-preview.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 영문만 쓰면 52,000자, 영문이 아닌 글만 쓰면 22,000자까지이고 비워 둘 수 없습니다. 섞어 쓰면 두 한도에서 쓴 몫을 더해 1을 넘지 않아야 합니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. 웹 앱에서는 이 방식이 안 됩니다. | 그림마다 이름(id)을 붙이고 글에서 @id로 불러 무엇에 쓰는지 꼭 적어야 합니다. 넣는 차례도 부르는 차례와 맞춥니다. 결과의 첫머리에 참조 그림 격자가 잠깐 비칠 수 있습니다. | 그림만 9장까지입니다. 영상, 소리, 등록한 주체는 받지 않고, 처음 그림이나 끝 그림과도 함께 넣을 수 없습니다. 2026-12-25에 API에만 열렸고 웹 앱에서는 안 됩니다. | 480p 드래프트로 먼저 보고 1080p 본편으로 바꾸라고 권합니다. 첫머리에 격자가 비치면 공식 스킬로 잘라 낼 수 있습니다. 몇 장일 때 가장 좋은지는 공식 글에 없습니다. |
| 글→영상 | 영문만 쓰면 52,000자, 영문이 아닌 글만 쓰면 22,000자까지입니다. 섞어 쓰면 두 한도에서 쓴 몫을 더해 1을 넘지 않아야 합니다. 웹 앱은 16,000토큰까지라고 적습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 주인공과 장소, 꼭 보여야 할 움직임, 눈에 보이는 결과 차례로 적습니다. 대사는 따옴표로 묶고 영어는 1초에 2.5–3.5낱말, 중국어는 1초에 4–5자로 잡습니다. 한국어 빠르기는 공식 글에 없습니다. | 글만 넣는 방식이라 참조는 없습니다. 480p로 뽑으면 드래프트가 되고, 성공한 뒤 14일 안에 1080p 본편으로 바꿀 수 있습니다. 바꿀 때는 글과 길이와 비율을 하나도 고칠 수 없습니다. | 값싼 480p 드래프트로 먼저 보고 1080p 본편으로 바꾸라고 권합니다. 길이 항목을 비우고 글에도 길이가 없으면 30초로 나오니 꼭 채웁니다. 몇 자일 때 가장 좋은지는 공식 글에 없습니다. |
| 처음 그림→영상 | 「글→영상」과 같습니다. | 그림에 이미 보이는 옷, 장소, 빛은 되풀이하지 않고 그다음에 벌어질 움직임과 화면의 바뀜을 적습니다. 그림에 이름(id)을 붙였어도 글에서 꼭 부를 필요는 없습니다. | 처음 그림 1장만 받습니다. 참조 그림, 영상, 소리, 등록한 주체는 함께 넣을 수 없습니다. 비율은 처음 그림을 그대로 따르고, 비율 항목에 값을 넣어도 무시됩니다. | 비율을 그림이 정하니 바라는 비율의 그림을 넣습니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. 480p 드래프트로 먼저 보고 1080p 본편으로 바꾸라고 권합니다. |
| 처음과 끝 그림→영상 | 「글→영상」과 같습니다. | 그림은 처음 그림, 끝 그림 차례로 놓아야 합니다. 그림에 이름(id)을 붙였어도 글에서 꼭 부를 필요는 없습니다. 공식 프롬프트 스킬은 두 그림을 쓰는 방식을 다루지 않습니다. | 처음 그림과 끝 그림, 모두 2장까지입니다. 끝 그림만 넣을 수 없고 가운데 그림도 안 됩니다. 참조 그림, 영상, 소리, 등록한 주체는 함께 넣을 수 없습니다. 비율은 처음 그림을 따릅니다. | 480p 드래프트로 먼저 보고 1080p 본편으로 바꾸라고 권합니다. 그림은 한 장에 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2여야 합니다. 길이 항목을 비우면 30초로 나올 수 있으니 꼭 채웁니다. |
| 영상 고치기 | 안 됩니다. 클링의 능력 지도가 4.5 Preview의 영상 참조와 고치기를 「지원 안 함」으로 적습니다. 고치기는 4.0이나 4.0 Flash의 옴니 API에서 합니다. 4.5로 만든 영상을 4.0에서 고치려면 480p 드래프트가 아니라 1080p 본편이어야 하고, 30초를 넘으면 안 됩니다. | | | |
| 영상 늘리기 | 안 됩니다. 공식 스킬은 4.5 Preview가 글→영상, 그림→영상, 드래프트→본편만 지원한다고 적습니다. 이어 붙이려면 앞 영상의 마지막 그림을 뽑아 처음 그림으로 넣고 새로 만듭니다. 대신 한 번에 45초까지 만들 수 있습니다. | | | |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 9장** 글에서 @id로 불러 쓰임을 꼭 적어야 합니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) | **안 됩니다.** 4.5 Preview는 영상을 받지 않습니다. 그림과 영상을 섞으려면 4.0의 옴니 API를 씁니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) | **안 됩니다.** 소리나 목소리 파일도 받지 않습니다. 대사와 소리는 글로 적습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) | **처음 · 끝 그림 2장** 처음 그림과 끝 그림만 넣습니다. 참조 그림과 함께 넣을 수 없고, 끝 그림만 넣는 것도 가운데 그림도 안 됩니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) | 공식 글에서 찾지 못했습니다. |
| 웹 앱 | **안 됩니다.** 참조 그림 항목이 없습니다. 처음 그림과 끝 그림만 받습니다. [클링](https://kling.ai/feature/kling-4-5-preview) | **안 됩니다.** 옴니 참조가 없어 영상을 넣을 수 없습니다. [클링](https://kling.ai/feature/kling-4-5-preview) | **안 됩니다.** 소리도 넣을 수 없습니다. [클링](https://kling.ai/feature/kling-4-5-preview) | **처음 · 끝 그림 2장** 글만 쓰거나, 처음 그림 1장, 또는 처음 그림과 끝 그림 2장을 넣습니다. 가운데 그림은 안 됩니다. [클링](https://kling.ai/feature/kling-4-5-preview) | 공식 글에서 찾지 못했습니다. |

## 공식이 말하는 만드는 차례

1. 꼭 들어가야 할 그림이나 움직임이나 소리를 먼저 하나 정하고, 지켜야 할 조건(누가 몇 명인지, 차례, 결과, 컷 수, 정해진 글자와 소리, 나오면 안 되는 것)을 묶어 둡니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
2. 시작 그림이 없으면 글로 만들고, 시작으로 정한 그림이 한 장 있으면 그 그림에서 이어서 만듭니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
3. 웹 앱에서는 영상 만들기에서 4.5 Preview를 고르고 키프레임 방식을 씁니다. 글로만 만들 때는 그림 항목을 비웁니다. [클링](https://kling.ai/feature/kling-4-5-preview)
4. 여러 컷이면 컷을 차례대로 쓰고 어디서 끊는지 밝힙니다. 대사와 말하는 언어나 억양, 음악과 효과음도 적습니다. [클링](https://kling.ai/feature/kling-4-5-preview)
5. 480p 드래프트로 먼저 뽑아 소리를 켜고 움직임과 컷과 대사를 살핍니다. [클링](https://kling.ai/feature/kling-4-5-preview)
6. 마음에 들면 14일 안에 그 드래프트를 1080p 본편으로 바꿉니다. 이때는 글, 그림, 길이, 비율을 바꿀 수 없습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video)
7. 마음에 안 들면 어긋난 곳에 바로 닿는 말만 고치고, 좋은 곳은 그대로 둡니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)

## 프롬프트의 뼈대

```text
Creative brief → Shot-by-shot script → Character design (optional) → Music design (optional)
```

여러 컷일 때의 뼈대입니다. ① 앞머리에 가운데 사건과 남길 느낌을 한두 문장으로 쓰고, 영상 전체에 같은 빛과 색과 구도를 여기서 한 번만 말합니다. ② 컷마다 한 문단씩 움직임, 카메라, 대사, 소리를 일어나는 차례대로 씁니다. ③ 인물이 여럿이거나 되풀이해 나오면 인물 소개를, 음악이 중요하면 음악 흐름을 따로 더합니다. 한 컷으로 이어지는 영상이면 한 문단으로 씁니다. (깃허브 공식 틀을 줄여 옮김) [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)

## 영문으로 쓸 때

- 공식 스킬은 ASCII 글자(영문, 숫자, 빈칸, 반각 부호)를 영문 쪽으로, 나머지(한글, 한자 같은 글자)를 영문 아닌 쪽으로 어림해 셉니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/references/run.md)
- 영문만 쓰면 52,000자까지 쓸 수 있어, 영문이 아닌 글(22,000자)보다 훨씬 길게 쓸 수 있습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video)
- 영어 대사는 1초에 2.5–3.5낱말로 잡고 쉬는 틈을 더 둡니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 영어 억양은 말하지 않으면 미국식입니다. 영국식이나 인도식이 필요하면 적습니다. [클링](https://kling.ai/feature/kling-4-5-preview)

## 중문으로 쓸 때

- 중문으로만 쓰면 22,000자까지입니다. 영문을 섞으면 (영문 ÷ 52,000) + (중문 ÷ 22,000)이 1을 넘지 않게 합니다. [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/text-to-video)
- 웹 앱의 한도는 16,000토큰입니다. 중문 안내의 어림 계산은 영문 글자 수 × 0.3에 그 밖의 글자 수 × 0.7을 더하는 것이라 미리 세어 볼 수 있습니다. 어림이라 딱 맞지는 않습니다. [클링 글(중문, 공식인지 확인하지 못함)](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd)
- 중국어 대사는 1초에 4–5자로 잡고 쉬는 틈을 더 둡니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 중국어는 사투리와 억양을 골라 적을 수 있습니다. 광둥어, 쓰촨어, 충칭어, 민난어, 상하이어 같은 것입니다. [클링(중문)](https://klingai.com/release-note/release-notes/Kling_4_5_Preview)

## 참조를 넣고 부르는 법

- API에서는 그림→영상 API에 refer\_image로 1–9장을 넣습니다. 처음 그림이나 끝 그림과는 함께 넣을 수 없습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video)
- 그림마다 id를 붙이고, 글에서 @id로 부르며 그 그림이 맡은 일을 적습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video)
- 공식 예시 글은 앞에 \[Reference Images\]를 두고 「@image\_1은 주연 배우이고 짙은 회색 전술복을 입었다」처럼 한 장씩 소개한 뒤, \[Shots and Actions\]에서 시간대로 장면을 씁니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video)
- 결과의 첫머리에 참조 그림 격자가 잠깐 비칠 수 있으니 살피고, 비치면 잘라 냅니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video)
- 참조 그림을 따로 넣는 대신 한 장으로 붙여 처음 그림으로 넣는 공식 스킬도 있습니다. 이때는 번호가 아니라 「왼쪽 위 그림」처럼 자리로 부릅니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md)

## 하지 말라는 것

- 「A가 됐다」처럼 결과만 쓰지 않습니다. 어떻게 그렇게 되는지를 써야 그 움직임이 보입니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 처음 그림에 이미 있는 옷, 장소, 빛, 구도를 되풀이하지 않습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 쓸데없는 「하지 말 것」 목록을 뒤에 붙이지 않습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 움직임 하나하나를 저마다 다른 컷으로 쪼개지 않습니다. 보는 자리나 때나 곳이 바뀔 때만 컷을 나눕니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 렌즈 길이, 초당 장 수, 렌더링 값을 한꺼번에 늘어놓지 않습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 해상도를 글로만 적으면 듣지 않습니다. 설정에서 고릅니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video)

## 가장 좋은 조건

- 값싼 480p 드래프트로 먼저 시험하고 마음에 든 것만 1080p 본편으로 바꿉니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video)
- 길이 항목을 꼭 숫자로 채웁니다. 비우면 30초로 나올 수 있습니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video)
- 컷 번호만으로 차례를 알릴 수 있고, 흐름을 맞추려면 「Shot 1 (0–3 seconds)」처럼 시간을 붙입니다. 마지막 시간은 전체 길이와 맞춥니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 느낌을 먼저 말하고, 그것을 보여 주는 모습 하나를 붙입니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 입 모양이 보여야 하는 대사는 말하는 사람 얼굴이 또렷한 한 컷 안에 온전히 넣습니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 상표, 값, 규정 문구는 편집에서 원본을 얹는 편을 권합니다. 화면 글자가 똑같이 나온다고 믿을 수 없기 때문입니다. [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- 할 일이 복잡할수록 또렷하고 자세한 글이 낫습니다. 다만 이 말은 기업용 정밀 방식을 두고 한 말입니다. [클링](https://kling.ai/dev/model-release/kling-4-5-preview)

## 다른 모델과 다른 점

- 4.0은 30초까지, 4.5는 45초까지입니다. [클링](https://kling.ai/document-api/guides/capability-map/video)
- 4.5는 참조 영상, 주체, 목소리를 받지 않습니다. 이런 것이 필요하면 4.0 옴니를 씁니다. [클링](https://kling.ai/document-api/guides/capability-map/video)
- 4.5는 가운데 그림을 못 씁니다. 4.0은 가운데 그림까지 10장을 씁니다. [클링](https://kling.ai/document-api/guides/capability-map/video)
- 4.5는 480p와 1080p 뿐이고 HDR이 없습니다. 4K와 HDR은 4.0에만 있습니다. [클링](https://kling.ai/document-api/guides/capability-map/video)
- 길이 항목을 비우고 글에도 길이가 없으면 4.5는 30초, 4.0은 10초로 나옵니다. [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video/query-text-to-video-single)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

앞머리 부분에는 사건과 느낌, 영상 전체에 같은 빛과 색을 한 번만 넣습니다. 인물 부분과 음악 부분은 필요할 때만 씁니다. 컷마다 보는 자리, 움직임 차례, 카메라 하나, 소리, 따옴표 대사를 넣습니다. 시간은 앞 컷이 끝난 데서 이어 마지막을 전체 길이에 맞춥니다. 중문 틀은 공식 영문 뼈대를 옮긴 것입니다.

영문

```text
[One or two sentences: the central event and the impression it should leave. Shared light, color and composition. "No subtitles." / "No music" if wanted.]

Characters: [label A: clothes, build, voice, language and accent]. [label B: …]

Music progression: [how the music starts, changes and stops, tied to events]

Shot 1 (0–[a] seconds): [viewpoint and framing]. [who does what, in order]. [one camera move]. [sound from the scene]. [Speaker] says to [listener]: "[exact line]"

Shot 2 ([a]–[total] seconds): Cut to [new viewpoint]. [action → visible result]. [where the shot ends].
```

중문

```text
[一两句：核心事件和希望留下的感受；全片共用的光线、色彩与构图；需要时写“全程无字幕”“无背景音乐”。]

人物：[称呼A：服装、体貌、声音、语言与口音]。[称呼B：……]

音乐走向：[开头、变化与停止，分别对应哪个事件]

镜头1（0–[a]秒）：[视角与景别]。[谁按什么顺序做什么]。[一个运镜]。[现场声音]。[说话人]对[对象]说：“[原文台词]”

镜头2（[a]–[总时长]秒）：切到[新视角]。[动作→可见结果]。[镜头落点]。
```

### 처음 그림→영상

그림에 있는 옷, 장소, 빛은 다시 적지 않습니다. 다음 움직임, 화면의 바뀜, 끝나는 자리, 소리만 적습니다. 중문 틀은 공식 영문 뼈대를 옮긴 것입니다.

영문

```text
[Next action from the exact pose in the first frame]. [How the frame changes: camera or subject]. [Where the shot ends]. [Sounds from the scene; "No background music" if wanted].
```

중문

```text
[从首帧姿态开始的下一个动作]。[画面如何变化：镜头或主体]。[镜头在哪里结束]。[现场声音；需要时写“无背景音乐”]。
```

### 처음과 끝 그림→영상

두 그림 사이에 벌어지는 일과 카메라 길을 시간대로 적습니다. 첫 부분에 한 컷인지 여러 컷인지 밝힙니다. 공식 API 예시 글(거리 추격)의 형식입니다.

영문

```text
[One line: overall style and whether it is a single continuous shot or cuts]. 0–[a]s: [what happens right after the first frame]. [a]–[b]s: [the action and camera path in between]. [b]–[total]s: [how it arrives at the last frame]. [What must stay the same]. [What must not appear].
```

중문

```text
[一句：整体风格，一镜到底还是切镜]。0–[a]秒：[首帧之后立即发生什么]。[a]–[b]秒：[中间的动作与镜头路径]。[b]–[总时长]秒：[如何到达尾帧画面]。[保持不变的内容]。[不要出现的内容]。
```

### 참조→영상

참조 그림은 9장까지입니다. 앞에서 그림마다 id로 부르며 맡은 일을 적고, 뒤에서 시간대로 장면을 씁니다. 영문과 중문 모두 공식 API 예시 글의 형식입니다.

영문

```text
[Overall look in one sentence]. [Reference Images] @image_1 is [who/what], [what to keep]. @image_2 is [who/what], [what to keep]. @image_3 shows [place or props]. [Shots and Actions] 0-[a]s: [action and camera]. [a]-[b]s: [action and camera]. [b]-[total]s: [closing action]. Maintain consistent [identities, outfits, products] throughout the sequence.
```

중문

```text
[一句整体风格]。【参考素材】@image_1 是[人物/物品]，[需保持的特征]。@image_2 是[人物/物品]，[需保持的特征]。@image_3 是[场景或道具]。【镜头与动作】0-[a]秒：[动作与镜头]。[a]-[b]秒：[动作与镜头]。[b]-[总时长]秒：[收尾动作]。保持[人物身份、服装、产品外观]的一致性。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 드래프트를 여러 번 본편으로 바꿀 때마다 따로 낸다는 말을 중문이 더 또렷하게 적습니다. 만료 때의 예시(11월 10일 → 11월 24일)도 중문에만 있습니다. | 뜻은 같습니다. 날짜가 없어 앞뒤를 가릴 수 없습니다. | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 값의 돈 단위가 다릅니다. 480p 1초가 중국판 서비스는 0.4위안, 국제판 서비스는 0.066달러입니다. | 서비스가 달라 값이 다릅니다. | [클링(중문)](https://klingai.com/document-api/pricing/base/video) | [클링](https://kling.ai/document-api/pricing/base/video) |
| 여러 그림 참조의 비율 보기에 두 글 모두 「3:2」를 들지만, 고를 수 있는 비율 목록에는 3:2가 없습니다. | 두 글의 숫자가 같습니다. 어느 쪽이 최신인지 가릴 날짜는 적혀 있지 않습니다. | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>클링 API(영문 문서 · kling.ai) (값 68개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 52,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 22,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 52,000) + (영문 아닌 글자 수 ÷ 22,000)이 1을 넘지 않아야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 클링의 기능 소개 페이지는 16,000토큰까지라고 적습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 프롬프트 길이 한도 | 공식 그림 합치기 스킬을 쓰면: 머리말과 자리 설명과 본문을 모두 합쳐 16,000토큰 안으로 쓰고, 위의 글자 수 계산도 함께 지킵니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장, 모두 2장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 1–9장 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조 영상 수 | 영상은 넣을 수 없습니다. 받는 것은 프롬프트 · 처음 그림 · 끝 그림 · 참조 그림뿐입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조 소리 수 | 소리나 목소리는 넣을 수 없습니다. 받는 것은 프롬프트 · 처음 그림 · 끝 그림 · 참조 그림뿐입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 1장(끝 그림을 더하면 2장) | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 2장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 그림만 9장까지(영상 · 소리 · 주체는 받지 않습니다) | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 소리를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 없이 뽑으려면: 공식 프롬프트 스킬은 소리를 모두 없애라는 말로 「Mute the entire video」를 예로 듭니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 해상도를 프롬프트 글로만 적으면: 글로는 해상도가 바뀌지 않습니다. 해상도 항목에서 골라야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 내 계정에서 성공한 480p 드래프트이고 기한이 남아 있어야 합니다. 그 밖의 값을 넣으면 오류가 납니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 작업 번호가 아니라 조회 결과에 나온 영상 번호(data\[\].outputs\[\].id)를 드래프트 번호로 넣습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트의 마감을 볼 때: 정확한 마감은 조회 결과의 expires\_at을 따릅니다. 드래프트 영상 파일은 30일 동안 남아 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 프롬프트 방식 항목을 비우면: director(감독) 방식으로 돌아갑니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 해상도를 480p로 두면: 드래프트로 잡힙니다. 성공한 뒤 14일 안에 1080p 본편으로 바꿀 수 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 프롬프트 · 그림 · 길이 · 비율을 하나도 바꿀 수 없습니다. 1080p로만 나옵니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꾸면: 돈을 두 번 냅니다. 드래프트는 480p 값, 본편은 1080p 값이고, 같은 드래프트를 여러 번 바꾸면 그때마다 냅니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 30초로 나옵니다(그만큼 돈이 듭니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 프롬프트 방식 항목을 precision(정밀)으로 두면: 미리 허가받은 계정만 됩니다(기업 고객이 영업 담당자에게 신청합니다). 허가 없이 쓰면 오류가 납니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율을 따르고, 알아보지 못하면 16:9로 나옵니다 | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) |
| 조건에 따라 달라지는 값 | 처음 그림과 끝 그림을 함께 넣으면: 그림 목록을 처음 그림, 끝 그림 차례로 놓아야 합니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 참조 그림으로 만들면: 첫머리에 참조 그림 격자가 잠깐 비칠 수 있습니다. 비치면 공식 스킬로 찾아 잘라 낼 수 있습니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 비율 항목을 자동으로 두고 글로 비율을 시키면: 고를 수 있는 목록에는 없는 3:2를 글로 시키는 예시가 실려 있습니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬을 쓰면: 원본 그림을 저마다 보내지 않고, 한 장으로 붙여 처음 그림으로만 넣는 다른 길이입니다(참조 그림 항목에 바로 넣는 길과 가려 씁니다) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬을 쓰면: 길이를 꼭 적어야 하고, 비율은 합친 그림의 가로세로로 정합니다(비율 항목은 받지 않습니다) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬로 뽑은 드래프트의 기한: 계정에 따로 정한 자료 보관 설정이 있으면 14일이라는 기한이 달라질 수 있고, API가 돌려준 expires\_at이 먼저입니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 프롬프트를 비울 수 없고, 그림마다 id를 불러 무엇에 쓰는지 적어야 합니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 그래도 클링에서 영상을 고치려면: 영상 속 물건을 짚어서 바꾸거나 더하거나 지우는 기능이 모델 버전과 상관없는 다른 API로 따로 있습니다. 4.5 모델이 고치는 것은 아닙니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 함께 쓸 수 없는 것 | 본편으로 바꾸는 요청과 프롬프트 · 그림(드래프트 번호에 1080p 설정이나 워터마크 같은 선택 항목만 더할 수 있습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 함께 쓸 수 없는 것 | 참조 그림과 처음 그림 · 끝 그림(두 방식은 섞을 수 없습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣기(처음 그림이 반드시 있어야 합니다) | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 함께 쓸 수 없는 것 | 가운데 그림(여러 자리 그림)은 4.5에서 쓸 수 없습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 함께 쓸 수 없는 것 | 주체(Element) · 목소리 · 참조 영상은 4.5에서 쓸 수 없습니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 넣을 그림 파일 | 가로세로 비율은 2:5–5:2여야 합니다. 영문 문서의 말은 should입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 넣을 그림 파일 | 공식 그림 합치기 스킬을 쓰면: 버전은 움직이지 않는 png나 jpg 한 장, 가로와 세로 한 개에 300–4,096px, 비율 0.4–2.5 안에서 바라는 영상 비율과 같게, 30MB 이하. 칸마다 짧은 변 256px 이상을 권합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 만들 수 있는 길이 | 3–45초(1초 단위) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 만들 수 있는 해상도 | 480p(드래프트) 또는 1080p. 비우면 1080p | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링 1](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) [클링 2](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR만 됩니다(HDR · 4K · 720p는 없습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 자동. 비우면 자동 | 글→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/text-to-video) |
| 화면 비율 | 처음 그림의 비율을 그대로 따릅니다. 비율 항목에 값을 넣어도 무시됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 자동(비우면 자동). 정하는 차례 = 비율 항목 → 프롬프트에 적은 비율 → 16:9 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 그림 합치기 스킬을 쓰면: 한 번에 1편씩만 내게 합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 글에서 참조를 부르는 법 | 처음 그림에는 id를 붙이지 않아도 되고, 붙였어도 글에서 꼭 부를 필요는 없습니다(id와 @id는 참조 그림 방식에서만 꼭 있어야 합니다) | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 글에서 참조를 부르는 법 | 처음과 끝 그림에는 id를 붙이지 않아도 되고, 붙였어도 글에서 꼭 부를 필요는 없습니다(id와 @id는 참조 그림 방식에서만 꼭 있어야 합니다) | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 글에서 참조를 부르는 법 | 공식 그림 합치기 스킬을 쓰면: 번호나 @id 대신 합친 그림 안의 자리로 부릅니다(예 = 왼쪽 위 그림). 넣은 차례와 합친 그림 속 차례가 같다고 여기지 않습니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 글에서 참조를 부르는 법 | 그림마다 붙인 id를 글에서 @id로 부르고 맡은 일을 적습니다(예 = @image\_1). 넣는 차례도 부르는 차례와 맞춥니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/document-api/api/video/4-5-preview/image-to-video) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 값이 싼 480p 드래프트로 먼저 확인하고, 마음에 들면 1080p 본편으로 바꿉니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video) |
| 공식이 권하는 값 | 일상 대사는 중국어면 1초에 4–5자, 영어면 1초에 2.5–3.5낱말로 어림하고 쉬는 틈을 더 둡니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md) |
| 공식이 권하는 값 | 한국어 대사를 넣을 때: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 그림 합치기 스킬을 쓰면: 합친 그림의 가로와 세로는 짝수로, 전체 화소는 8,388,608 이하로 잡을 수 있습니다 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 공식이 권하는 값 | 공식 그림 합치기 스킬을 쓰면: 길이를 정하지 못했으면 줄거리에 맞춰 보통 5–15초로 잡으라고 합니다 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 지원 여부 | 능력 지도의 영상 참조(따라 하기와 영상 고치기) 항목에서 4.5 Preview는 「지원 안 함」입니다. 같은 항목에서 4.0과 4.0 Flash는 지원합니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/document-api/guides/capability-map/video) |
| 지원 여부 | 클링 공식 스킬의 코드가 「4.5 Preview는 글→영상, 그림→영상, 드래프트→본편만 지원한다」며 그 밖의 일을 막습니다. 늘리기는 이 셋에 없습니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/scripts/preview45.py) |

</details>

<details><summary>클링 API(중문 문서 · klingai.com) (값 70개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 영문만 쓸 때: 영문만 쓰면 52,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 영문이 아닌 글만 쓸 때: 영문이 아닌 글(중문 · 한국어 등)만 쓰면 22,000자까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 영문과 다른 글을 섞을 때: 섞어 쓰면 (영문 글자 수 ÷ 52,000) + (영문 아닌 글자 수 ÷ 22,000)이 1을 넘지 않아야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 클링의 기능 소개 페이지는 16,000토큰까지라고 적습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 프롬프트 길이 한도 | 공식 스킬(kling-4-5-video, 베이징 리전용)을 쓰면: ASCII 글자는 영문 쪽, 나머지 글자는 영문 아닌 쪽으로 어림해 미리 셉니다. 마지막 판정은 서버가 합니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/references/run.md) |
| 프롬프트 길이 한도 | 공식 그림 합치기 스킬을 쓰면: 머리말과 자리 설명과 본문을 모두 합쳐 16,000토큰 안으로 쓰고, 위의 글자 수 계산도 함께 지킵니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 처음 그림 1장과 끝 그림 1장, 모두 2장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조 그림 수 | 1–9장 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조 영상 수 | 영상은 넣을 수 없습니다. 받는 것은 프롬프트 · 처음 그림 · 끝 그림 · 참조 그림뿐입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조 소리 수 | 소리나 목소리는 넣을 수 없습니다. 받는 것은 프롬프트 · 처음 그림 · 끝 그림 · 참조 그림뿐입니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 1장(끝 그림을 더하면 2장) | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 2장까지 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 참조를 모두 합친 수 | 그림만 9장까지(영상 · 소리 · 주체는 받지 않습니다) | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 소리를 끄는 항목을 찾으면: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 소리 없이 뽑으려면: 공식 프롬프트 스킬은 소리를 모두 없애라는 말로 「Mute the entire video」를 예로 듭니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 컷 수나 컷마다의 글자 한도: 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 길이를 항목과 글에 다르게 적으면: 길이 항목의 값이 프롬프트에 적은 길이보다 먼저입니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 해상도를 프롬프트 글로만 적으면: 글로는 해상도가 바뀌지 않습니다. 해상도 항목에서 골라야 합니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 내 계정에서 성공한 480p 드래프트이고 기한이 남아 있어야 합니다. 그 밖의 값을 넣으면 오류가 납니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 작업 번호가 아니라 조회 결과에 나온 영상 번호(data\[\].outputs\[\].id)를 드래프트 번호로 넣습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트의 마감을 볼 때: 정확한 마감은 조회 결과의 expires\_at을 따릅니다. 드래프트 영상 파일은 30일 동안 남아 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 프롬프트 방식 항목을 비우면: director(감독) 방식으로 돌아갑니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 해상도를 480p로 두면: 드래프트로 잡힙니다. 성공한 뒤 14일 안에 1080p 본편으로 바꿀 수 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 프롬프트 · 그림 · 길이 · 비율을 하나도 바꿀 수 없습니다. 1080p로만 나옵니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꾸면: 돈을 두 번 냅니다. 드래프트는 480p 값, 본편은 1080p 값이고, 같은 드래프트를 여러 번 바꾸면 그때마다 냅니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 조건에 따라 달라지는 값 | 길이 항목을 비우면: 모델이 프롬프트에서 알아본 길이를 따르고, 알아보지 못하면 30초로 나옵니다(그만큼 돈이 듭니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 프롬프트 방식 항목을 precision(정밀)으로 두면: 미리 허가받은 계정만 됩니다(기업 고객이 영업 담당자에게 신청합니다). 허가 없이 쓰면 오류가 납니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 비율 항목을 비우거나 자동(adaptive)으로 두면: 모델이 프롬프트에서 알아본 비율을 따르고, 알아보지 못하면 16:9로 나옵니다 | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) |
| 조건에 따라 달라지는 값 | 처음 그림과 끝 그림을 함께 넣으면: 그림 목록을 처음 그림, 끝 그림 차례로 놓아야 합니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 공식 스킬(kling-4-5-video, 베이징 리전용)의 안내를 보면: 처음 그림과 끝 그림 가운데 적어도 1장, 한 개에 1장까지라고 적혀 있습니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/references/run.md) |
| 조건에 따라 달라지는 값 | 참조 그림으로 만들면: 첫머리에 참조 그림 격자가 잠깐 비칠 수 있습니다. 비치면 공식 스킬로 찾아 잘라 낼 수 있습니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 비율 항목을 자동으로 두고 글로 비율을 시키면: 고를 수 있는 목록에는 없는 3:2를 글로 시키는 예시가 실려 있습니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 참조를 넣으면 나오는 길이나 해상도가 줄어드는지: 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬을 쓰면: 원본 그림을 저마다 보내지 않고, 한 장으로 붙여 처음 그림으로만 넣는 다른 길이입니다(참조 그림 항목에 바로 넣는 길과 가려 씁니다) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬을 쓰면: 길이를 꼭 적어야 하고, 비율은 합친 그림의 가로세로로 정합니다(비율 항목은 받지 않습니다) | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 공식 그림 합치기 스킬로 뽑은 드래프트의 기한: 계정에 따로 정한 자료 보관 설정이 있으면 14일이라는 기한이 달라질 수 있고, API가 돌려준 expires\_at이 먼저입니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 참조 그림을 넣으면: 프롬프트를 비울 수 없고, 그림마다 id를 불러 무엇에 쓰는지 적어야 합니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 조건에 따라 달라지는 값 | 그래도 클링에서 영상을 고치려면: 영상 속 물건을 짚어서 바꾸거나 더하거나 지우는 기능이 모델 버전과 상관없는 다른 API로 따로 있습니다. 4.5 모델이 고치는 것은 아닙니다 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 함께 쓸 수 없는 것 | 본편으로 바꾸는 요청과 프롬프트 · 그림(드래프트 번호에 1080p 설정이나 워터마크 같은 선택 항목만 더할 수 있습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 함께 쓸 수 없는 것 | 참조 그림과 처음 그림 · 끝 그림(두 방식은 섞을 수 없습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣기(처음 그림이 반드시 있어야 합니다) | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 함께 쓸 수 없는 것 | 가운데 그림(여러 자리 그림)은 4.5에서 쓸 수 없습니다 | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 함께 쓸 수 없는 것 | 주체(Element) · 목소리 · 참조 영상은 4.5에서 쓸 수 없습니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 30MB 이하, 가로와 세로 모두 300px 이상, 가로세로 비율 2:5–5:2 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 넣을 그림 파일 | 공식 스킬(kling-4-5-video, 베이징 리전용)로 처음 그림이나 끝 그림을 넣으면: 내 컴퓨터의 PNG나 JPEG는 30MB 이하, 가로와 세로 300px 이상, 비율 2:5–5:2인지 미리 살핍니다. 주소로 넣은 그림은 서버가 읽습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/references/run.md) |
| 넣을 그림 파일 | 공식 그림 합치기 스킬을 쓰면: 버전은 움직이지 않는 png나 jpg 한 장, 가로와 세로 한 개에 300–4,096px, 비율 0.4–2.5 안에서 바라는 영상 비율과 같게, 30MB 이하. 칸마다 짧은 변 256px 이상을 권합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 만들 수 있는 길이 | 3–45초(1초 단위) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 만들 수 있는 해상도 | 480p(드래프트) 또는 1080p. 비우면 1080p | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문) 1](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) [클링(중문) 2](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 만들 수 있는 해상도 | 밝기 범위는 SDR만 됩니다(HDR · 4K · 720p는 없습니다) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 자동. 비우면 자동 | 글→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/text-to-video) |
| 화면 비율 | 처음 그림의 비율을 그대로 따릅니다. 비율 항목에 값을 넣어도 무시됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 자동(비우면 자동). 정하는 차례 = 비율 항목 → 프롬프트에 적은 비율 → 16:9 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 그림 합치기 스킬을 쓰면: 한 번에 1편씩만 내게 합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 글에서 참조를 부르는 법 | 처음 그림에는 id를 붙이지 않아도 되고, 붙였어도 글에서 꼭 부를 필요는 없습니다(id와 @id는 참조 그림 방식에서만 꼭 있어야 합니다) | 처음 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 글에서 참조를 부르는 법 | 처음과 끝 그림에는 id를 붙이지 않아도 되고, 붙였어도 글에서 꼭 부를 필요는 없습니다(id와 @id는 참조 그림 방식에서만 꼭 있어야 합니다) | 처음과 끝 그림→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 글에서 참조를 부르는 법 | 공식 그림 합치기 스킬을 쓰면: 번호나 @id 대신 합친 그림 안의 자리로 부릅니다(예 = 왼쪽 위 그림). 넣은 차례와 합친 그림 속 차례가 같다고 여기지 않습니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 글에서 참조를 부르는 법 | 그림마다 붙인 id를 글에서 @id로 부르고 맡은 일을 적습니다(예 = @image\_1). 넣는 차례도 부르는 차례와 맞춥니다 | 참조→영상 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/image-to-video) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 값이 싼 480p 드래프트로 먼저 확인하고, 마음에 들면 1080p 본편으로 바꿉니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링(중문)](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video) |
| 공식이 권하는 값 | 일상 대사는 중국어면 1초에 4–5자, 영어면 1초에 2.5–3.5낱말로 어림하고 쉬는 틈을 더 둡니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md) |
| 공식이 권하는 값 | 한국어 대사를 넣을 때: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 그림 합치기 스킬을 쓰면: 합친 그림의 가로와 세로는 짝수로, 전체 화소는 8,388,608 이하로 잡을 수 있습니다 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 공식이 권하는 값 | 공식 그림 합치기 스킬을 쓰면: 길이를 정하지 못했으면 줄거리에 맞춰 보통 5–15초로 잡으라고 합니다 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 지원 여부 | 능력 지도의 영상 참조(따라 하기와 영상 고치기) 항목에서 4.5 Preview는 「지원 안 함」입니다. 같은 항목에서 4.0과 4.0 Flash는 지원합니다 | 영상 고치기 | 공식 문서 | [클링(중문)](https://klingai.com/document-api/guides/capability-map/video) |
| 지원 여부 | 클링 공식 스킬의 코드가 「4.5 Preview는 글→영상, 그림→영상, 드래프트→본편만 지원한다」며 그 밖의 일을 막습니다. 늘리기는 이 셋에 없습니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-skills/main/skills/kling-4-5-video/scripts/preview45.py) |

</details>

<details><summary>클링 웹 앱(kling.ai · CLI와 MCP 포함) (값 38개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 어림 토큰 수 = 영문 글자 수 × 0.3 + 영문 아닌 글자 수 × 0.7 + LoRA 번호 수 × 4세는 법 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서인지 확인하지 못함 | [클링 글(중문, 공식인지 확인하지 못함)](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd) |
| 프롬프트 길이 한도 | 16,000토큰까지 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 참조 그림 수 | 처음 그림과 끝 그림, 모두 2장 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 참조 영상 수 | 넣을 수 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 참조 소리 수 | 넣을 수 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 참조를 모두 합친 수 | 1장(끝 그림을 더하면 2장) | 처음 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 참조를 모두 합친 수 | 2장 | 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 조건에 따라 달라지는 값 | 유료 회원이 아니면: 1080p, 30초, 31–45초가 막힐 수 있고 드래프트를 본편으로 바꾸지 못합니다. 내 계정에서 되는 것은 CLI의 who\_am\_i로 확인합니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | CLI나 MCP에서 길이와 해상도를 정하지 않으면: 회원은 1080p에 30초, 회원이 아니면 480p에 10초가 문서의 기본값입니다. 실제로는 내 계정의 who\_am\_i가 돌려주는 값을 따릅니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 웹 화면에서 길이를 고르지 않으면: 웹 화면의 기본값은 10초입니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서인지 확인하지 못함 | [클링 글(중문, 공식인지 확인하지 못함)](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd) |
| 조건에 따라 달라지는 값 | 소리나 컷 나누기를 끄려면: 소리와 화면 맞추기, 여러 컷 나누기가 기본으로 켜져 있고 끄는 단추가 없습니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서인지 확인하지 못함 | [클링 글(중문, 공식인지 확인하지 못함)](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd) |
| 조건에 따라 달라지는 값 | 드래프트를 본편으로 바꿀 때: 글 · 그림 · 길이 · 비율을 바꿀 수 없습니다(드래프트의 프롬프트와 그림을 그대로 씁니다) | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 웹 작업 화면에서 4.5 Preview를 고르면: 키프레임 방식에서만 돌아갑니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 조건에 따라 달라지는 값 | 그림을 넣었을 때 비율이 어떻게 정해지는지: 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 끝 그림을 넣으려면: 끝 그림만은 안 되고 처음 그림이 꼭 있어야 합니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 그래도 여러 그림을 참조하려면: 참조 그림 여러 장을 한 장으로 붙여 처음 그림으로 넣는 공식 스킬이 있습니다. API 키가 있어야 하고, 첫머리에 합친 그림이 비치면 잘라 내야 합니다 | 참조→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md) |
| 조건에 따라 달라지는 값 | CLI나 MCP로 쓸 때: who\_am\_i가 여러 그림 참조용 작업 흐름의 번호를 알려 주면, 그 번호로 skill\_catalog를 불러 그 차례를 따르게 합니다 | 참조→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/SKILL.md) |
| 조건에 따라 달라지는 값 | CLI나 MCP로 고치려면: who\_am\_i가 따로 작업 흐름을 알려 주지 않으면 영상 고치기는 4.0으로 보냅니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/SKILL.md) |
| 조건에 따라 달라지는 값 | 4.5로 만든 영상을 4.0으로 고치려면: 480p 드래프트는 바로 고칠 수 없습니다(1080p 본편으로 바꾼 뒤에). 1080p 라도 30초까지만 고칠 수 있고, 30초를 넘으면 안 됩니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 옴니 참조와 가운데 그림 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 함께 쓸 수 없는 것 | 끝 그림만 넣기 · 참조 소리 · 참조 영상 · 주체 · 가운데 그림 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 넣을 그림 파일 | 한 장 30MB 이하, 비율 2:5–5:2(파일 종류와 가장 작은 크기는 앱 글에 적혀 있지 않습니다) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 만들 수 있는 길이 | 3–45초(1초 단위) | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 만들 수 있는 해상도 | 480p 드래프트 또는 1080p | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/release-note/release-notes/Kling_4_5_Preview) |
| 초당 프레임 수 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 자동 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 한 번에 만드는 개수 | 1–4편. 비우면 1편이고, 여러 편은 회원만 됩니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/klingai-tech/skills/main/api-examples.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 480p 드래프트로 장면을 먼저 시험하고 소리를 켜서 움직임 · 컷 · 대사를 확인한 뒤, 계정이 1080p를 지원하면 1080p로 뽑습니다 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 일상 대사는 중국어면 1초에 4–5자, 영어면 1초에 2.5–3.5낱말로 어림하고 쉬는 틈을 더 둡니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md) |
| 공식이 권하는 값 | 한국어 대사를 넣을 때: 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 지원 여부 | 웹 작업 화면에서는 안 됩니다. 옴니 참조가 없고, 그림은 처음 그림과 끝 그림으로만 넣습니다 | 참조→영상 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |
| 지원 여부 | 웹 작업 화면에서 4.5 Preview는 키프레임 방식에서만 돌아가고 옴니 참조를 쓸 수 없습니다 | 영상 고치기 | 공식 문서 | [클링](https://kling.ai/feature/kling-4-5-preview) |

</details>

## 읽은 공식 문서

- [Kling Skills(4.5 프롬프트, 여러 그림 참조, 첫머리 자르기 스킬 소개)](https://kling.ai/document-api/api/get-started/kling-skills)
- [Kling Skills](https://klingai.com/document-api/api/get-started/kling-skills)
- [kling-v45-preview video prompt assistant(공식 프롬프트 스킬)](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-prompt/main/SKILL.md)
- [Kling 4.5 Preview video generation with multiple reference images(공식 여러 그림 참조 스킬)](https://raw.githubusercontent.com/klingai-dev/kling-v45-preview-multi-image-ref-video/main/SKILL.md)
- [Text to Video - Create Task](https://kling.ai/document-api/api/video/4-5-preview/text-to-video)
- [文生视频 - 创建任务](https://klingai.com/document-api/api/video/4-5-preview/text-to-video)
- [Image to Video - Create Task](https://kling.ai/document-api/api/video/4-5-preview/image-to-video)
- [图生视频 - 创建任务](https://klingai.com/document-api/api/video/4-5-preview/image-to-video)
- [Draft to Video - Create Task](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video)
- [样片生正片 - 创建任务](https://klingai.com/document-api/api/video/4-5-preview/draft-to-video)
- [API Updates](https://kling.ai/document-api/updates/api)
- [API 更新公告](https://klingai.com/document-api/updates/api)
- [Kling 4.5 Preview is Now Live!(출시 글)](https://kling.ai/release-note/release-notes/Kling_4_5_Preview)
- [Kling 4.5 Preview 开放体验！(출시 글)](https://klingai.com/release-note/release-notes/Kling_4_5_Preview)
- [Kling 4.5 Preview(기능 소개)](https://kling.ai/feature/kling-4-5-preview)
- [Kling 4.5 Preview is Now Live! Subscribers Get Early Access(블로그)](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access)
- [Kling 4.5 Preview is Now Live!(기업 고객용 출시 글)](https://kling.ai/dev/model-release/kling-4-5-preview)
- [Kling 4.5 Preview 卖点抢先看(중문 안내. 클링 공식 페이지에는 이 문서로 가는 링크가 보이지 않습니다)](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
