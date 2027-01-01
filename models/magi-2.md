# MAGI-2

각 회사와 관계없는 비공식 정리입니다.

Sand AI가 2026년 11월 24일에 내놓은 4,800억 매개변수 영상 모델입니다. 가중치가 아직 공개되지 않아 플랫폼 API나 다른 회사 서비스로 씁니다. 글과 참조 20개까지를 받아 소리가 있는 4–30초 1080p 영상을 한 번에 만듭니다.

Sand AI, 영상 모델, 2026년 11월 24일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/magi-2.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 공식 문서에서 달라진 점

- MAGI-2 기본 형식과 Ark 호환 API의 글자 한도는 중문 문서에서 20,000글자로 늘었습니다. 영문 문서에는 여전히 15,000글자로 적혀 있습니다. 중문 기본 형식의 출력 길이는 4–30초이고 화면 비율은 여섯 가지입니다. 길이와 비율을 모델에 맡기는 선택지도 있습니다. [기본 형식 중문](https://platform.sandai.cn/docs/create-generation/) · [Ark 중문](https://platform.sandai.cn/docs/ark-generations/) · [오류 안내](https://platform.sandai.cn/docs/errors/) · [기본 형식 영문](https://platform.sand.ai/docs/create-generation/) · [Ark 영문](https://platform.sand.ai/docs/ark-generations/) · [프롬프트 가이드](https://sandai.cn/resource/magi-2-prompt-guide/) (2027-01-01)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 중문 API 문서와 프롬프트 가이드는 20,000글자, 영문 API 문서는 15,000글자까지로 안내합니다. | 참조마다 맡은 일과 살릴 것, 버릴 것을 적습니다. 그림 이름표가 영문은 @Image1, 중문은 @图1로 다르고, API에서도 이 이름이 이어지는지는 공식 글에 없습니다. | 그림 10장, 영상 5개, 소리 5개를 한 번에 다 넣어 20개까지 됩니다. 영상을 넣거나 길게 만들면 그림이 줄어든다는 말은 없습니다. 영상과 소리는 각각 합쳐 30초까지입니다. | 인물 그림은 또렷하고 각도와 옷이 서로 맞는 것을 쓰라고 합니다. 글과 참조가 자세하면 글 다듬기를 끈 것과 켠 것을 비교해 보라고 합니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 구간마다 시작과 끝 시각을 적습니다. 글 다듬기가 기본으로 켜져 있어 보낸 글이 바뀔 수 있습니다. 영문이나 중문으로 쓰더라도 대사와 화면 글자는 원래 말로 두라고 합니다. | 글만 넣는 방식이라 참조는 없습니다. 4초에서 30초까지 만들 수 있고 1080p로만 나옵니다. 글 속에 모델이 못 하는 길이나 비율을 적으면 작업이 실패할 수 있습니다. | 컷마다 시각을 적고 그 합을 고른 길이와 같게 하라고 합니다. 글을 그대로 지키는 것이 중요하면 글 다듬기를 끄거나 고쳐진 글을 살펴보라고 합니다. |
| 처음 그림→영상 | 중문 API 문서와 프롬프트 가이드는 20,000글자, 영문 API 문서는 15,000글자까지로 안내합니다. Ark 호환 API에 그림을 보내면 글은 생략할 수 있습니다. | 그림이 한 장뿐인데 역할을 적지 않으면 참조 그림이 아니라 처음 그림으로 읽힙니다. 처음 그림으로 시작할 때 글을 쓰는 법은 마기 2 공식 글에 따로 없습니다. | 처음 그림 1장만 넣습니다. 참조 그림, 영상, 소리는 하나도 함께 넣지 못합니다. 플랫폼의 기본 API로는 안 되고, 볼케이노 방식에 맞춘 Ark 호환 API로 보내야 합니다. | 처음 그림의 크기나 비율을 권하는 말은 공식 글에 없습니다. 그림은 한 변이 16픽셀에서 10,000픽셀 사이여야 하고, 시간표의 합은 고른 길이에 맞추라고 합니다. |
| 처음과 끝 그림→영상 | 「처음 그림→영상」과 같습니다. | 두 그림 사이에 무엇이 바뀌는지 적습니다. 그림마다 처음 그림인지 끝 그림인지 역할 항목에 적어야 하고, 넣는 차례는 상관없습니다. | 처음 그림 1장과 끝 그림 1장만 넣습니다. 다른 참조는 하나도 함께 넣지 못하고, 끝 그림만 넣는 것도 안 됩니다. 볼케이노 방식에 맞춘 Ark 호환 API로만 됩니다. | 권하는 그림 크기나 길이는 공식 글에 없습니다. 글과 참조가 자세하면 글 다듬기를 끈 것과 비교하고, 시간표의 합은 고른 길이에 맞추라고 합니다. |
| 영상 고치기 | 「참조→영상」과 같습니다. | 바꿀 것과 그대로 둘 것을 함께 적으라고 합니다. 고치기만을 위한 항목이 없어서, 고칠 영상을 참조 영상으로 넣고 고치는 일이라고 글로 밝힙니다. | 고칠 영상이 적어도 하나 있어야 하고, 영상은 5개까지, 각각 2초에서 30초, 합쳐 30초까지입니다. 그림 10장과 소리 5개를 함께 넣을 수 있고, 모두 합쳐 20개까지입니다. | 글과 참조가 자세하고 그대로 지키고 싶으면 글 다듬기를 끈 것과 비교하라고 합니다. 원본 길이를 그대로 따르게 하는 법은 공식 글에 없습니다. |
| 영상 늘리기 | 안 됩니다. 이어 만드는 항목이 공식 API 문서에 없습니다. 공식 스킬은 앞 영상의 마지막 자세와 빛과 소리를 글로 적고 거기서 새 일을 시작하라고만 합니다. 대신하려면 앞 영상을 참조 영상으로 넣고 새로 만드는 길이 있습니다. | | | |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 10장** 10장까지입니다. 영상을 길게 만들어도 그림이 줄어든다는 말은 없습니다. [Sand AI](https://platform.sand.ai/docs/create-generation/) | **그림 10장, 영상 5개** 영상을 넣어도 그림 10장은 그대로입니다. 영상은 각각 2초에서 30초, 합쳐 30초까지입니다. [Sand AI](https://platform.sand.ai/docs/create-generation/) | **그림 10장, 영상 5개, 소리 5개** 모두 합쳐 20개를 한 번에 채울 수 있습니다. 소리도 영상과 따로 합쳐 30초까지입니다. [Sand AI](https://platform.sand.ai/docs/faq/) | **처음 · 끝 그림 2장** 처음과 끝 그림을 쓰면 다른 참조를 하나도 함께 넣지 못합니다. Ark 호환 API에서만 되고, 끝 그림만 넣는 것도 안 됩니다. [Sand AI](https://platform.sand.ai/docs/ark-generations/) | 몇 장이 가장 좋은지는 공식 글에 없습니다. 인물 그림은 또렷하고 각도와 옷이 서로 맞는 것으로 고르고, 그림마다 맡은 일을 적으라고 합니다. |

## 공식이 말하는 만드는 차례

1. 참조가 있으면 올린 차례대로 무엇인지, 어느 특징을 쓰고 무엇은 바꿔도 되는지 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
2. 한두 문장으로 누가 어디에 있고, 무슨 일로 장면이 바뀌고, 어떻게 끝나는지 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
3. 구간마다 시작과 끝 시각을 적고, 누가 무엇을 하고 무엇이 바뀌는지, 어디서 자르는지 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
4. 대사, 소리, 화면 글자, 효과는 나올 시각에 둡니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
5. 빛과 색, 카메라 느낌, 인물 생김새, 배경 소리처럼 끝까지 이어지는 것은 따로 모아 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
6. 시간표의 합이 고른 길이와 같은지, 서로 어긋나는 말이 없는지 마지막에 확인합니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)

## 프롬프트의 뼈대

```text
Reference assets → Core concept → Action performance and priorities → Subjects and space → Camera plan → Shot progression → Sound and text → Global visuals → Key constraints
```

먼저 참조와 각각 맡은 일을 적습니다. 다음에 길이, 비율, 컷 수, 결말을 담아 전체를 한두 문장으로 말합니다. 이어서 가장 중요한 움직임, 인물과 공간, 카메라 계획을 적고, 시각을 붙인 컷을 차례로 적습니다. 끝으로 소리와 화면 글자, 전체의 빛과 색, 꼭 지킬 것을 적습니다. 쉬운 장면은 참조, 전체, 시간표, 전체 요구의 네 부분이면 되고 필요 없는 부분은 지웁니다. 이것은 API로 보내는 형식이 아니라 글을 정리하는 형식입니다. (깃허브 공식 틀을 줄여 옮김) [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/advanced-structure.md)

## 영문으로 쓸 때

- 글을 영문으로 쓰더라도 대사와 노랫말과 화면 글자는 원래 말 그대로 둡니다. 글이 영문이라고 대사까지 영문으로 옮기지 않습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/SKILL.md)
- 가이드의 @Image1은 붙여 넣는 것만으로 이어지지 않습니다. 플레이그라운드에서는 @ 를 쳐서 맞는 그림을 다시 고릅니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 꼭 영문으로 써야 하는 것은 아닙니다. 공식 스킬은 정해진 글 형식이나 영문만을 고집하지 말라고 합니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/advanced-structure.md)

## 중문으로 쓸 때

- 글은 영문으로 쓰고 대사나 화면 글자만 중국어로 둘 수도 있습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/README.zh-CN.md)
- 중문 가이드는 그림을 @图1로 부릅니다. 플레이그라운드에서는 @ 를 쳐서 올린 그림을 고릅니다. [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/)
- 민첩하다거나 능숙하다는 말은 걸음, 무게 중심, 발이 바닥에 닿는 모습처럼 눈에 보이는 움직임으로 풀어 씁니다. [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/)
- 추상적인 감정이나 꾸밈말은 화면에서 볼 수 있는 동작으로 바꿔 씁니다. [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/)

## 참조를 넣고 부르는 법

- 참조마다 생김새, 옷, 몸 비율, 움직임, 장소, 화풍, 소리 가운데 무엇을 맡는지 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 생김새만 쓸 그림은 서 있는 자세와 배경과 배치를 빼라고 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 생김새 참조로 넣은 그림은 저절로 첫 장면이 되지 않습니다. 중문 가이드에만 있는 말입니다. [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/)
- 한 그림에 여럿이 있으면 자리나 생김새로 가르고, 여러 각도라도 이름은 하나로 씁니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 그림을 넣는 차례는 결과에 영향이 없다고 합니다. 정해진 자리에 쓸 그림이면 글에 적습니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 사람을 거칠게 세워 둔 3D 영상에는 카메라, 구도, 지나갈 길, 가려지는 때를 맡깁니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/creative-modes.md)
- 이미 있는 영상을 고치는 일인지, 참조로 새로 만드는 일인지부터 가릅니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/creative-modes.md)

## 하지 말라는 것

- 글에 길이나 비율을 적었다고 설정이 바뀌지 않습니다. 설정에서 따로 맞춥니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md)
- 모델이 못 하는 길이나 비율을 글에 적지 않습니다. 작업이 실패할 수 있습니다. [Sand AI](https://platform.sand.ai/docs/errors/)
- 넣지 않은 참조를 있는 것처럼 적지 않습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md)
- 참조마다 살릴 것과 버릴 것을 적고, 서로 어긋나는 지시를 남기지 않습니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 시각 줄에는 시각만 적고 컷 제목을 붙이지 않습니다. 공식 스킬의 말이며, 프롬프트 가이드의 예시는 제목을 붙여 서로 다릅니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md)

## 가장 좋은 조건

- 한 컷에는 가장 중요한 움직임 하나와 카메라 일 하나만 맡깁니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/SKILL.md)
- 컷마다 시각을 적고 그 합을 고른 길이와 같게 합니다. 다르면 고른 길이에 맞춰 내용이 눌려 담깁니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 글과 참조가 자세하고 컷 계획을 그대로 지키고 싶으면, 기본으로 켜져 있는 글 다듬기를 끈 것과 견줍니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 인물 그림은 또렷하고 각도와 옷이 서로 맞는 것으로 고릅니다. 여러 각도 모음이나 단색 배경이 꼭 필요하지는 않다고 합니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 건네기나 부딪히기처럼 중요한 순간은 한 컷 안에 담습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/SKILL.md)
- 화면 글자는 정확한 말을 따옴표로 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 누가 또는 무엇이 카메라를 움직이는지 적습니다. 손에 든 전화기인지, 드론인지, 안정 장치인지 밝힙니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 화풍은 참조 그림과 구체적인 말을 함께 줍니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)
- 느린 동작은 시작과 끝 시각을 적고, 언제 보통 속도로 돌아오는지 적습니다. [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/)

## 다른 모델과 다른 점

- 그림 10장, 영상 5개, 소리 5개를 한 번에 모두 넣을 수 있습니다. 영상을 넣거나 길게 만들면 그림이 줄어든다는 말은 공식 글에 없습니다. [Sand AI](https://sand.ai/blog/magi-2)
- 처음 그림과 끝 그림은 Ark 호환 API로만 정할 수 있고, 그때는 다른 참조를 하나도 넣지 못합니다. [Sand AI](https://platform.sand.ai/docs/ark-generations/)
- 글 다듬기가 기본으로 켜져 있어 보낸 글이 바뀔 수 있습니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 한 번에 30초까지, 1080p에 25 fps로 소리 있는 영상을 만듭니다. [Sand AI](https://sand.ai/blog/magi-2)
- 시드값을 고정할 수 있어 비교하기에 좋습니다. 다만 그것만으로 다른 영상끼리 같은 인물이 이어지지는 않습니다. [Sand AI](https://platform.sand.ai/docs/faq/)
- 급하지 않으면 묶음 처리로 보내 1초에 0.05달러로 만들 수 있습니다. [Sand AI](https://platform.sand.ai/docs/faq/)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

첫 문단에는 전체를 한두 문장으로 적습니다. 가운데에는 시각을 붙인 구간마다 누가 무엇을 하고 무엇이 바뀌는지 적습니다. 끝 문단에는 처음부터 끝까지 이어질 빛과 색과 소리를 적습니다. 구간 시각의 합은 길이 설정과 같게 합니다.

영문

```text
Generate a [15]-second, [16:9] [STYLE / GENRE]. At [SETTING], [SUBJECT] [STARTING SITUATION] when [EVENT]. [ENDING].

0–[3] seconds
[WHO does WHAT. HOW the other responds. WHAT changes. Local sound.]

[3]–[8] seconds
At [3] seconds, hard cut to [SHOT SIZE AND ANGLE]. [ACTION AND RESULT]. [SPEAKER] says, "[EXACT LINE]"

[8]–[15] seconds
At [8] seconds, hard cut to [SHOT SIZE AND ANGLE]. [ACTION AND RESULT]. Hold on [ENDING IMAGE] for the final second.

Use [LIGHT, COLOR, TEXTURE]. Keep [CHARACTERS, PROPS, COUNTS] consistent. Keep [AMBIENCE] subtle. [No background music or subtitles.]
```

중문

```text
生成一段 [15] 秒、[16:9] 的[风格 / 类型]。[主体]在[环境][起始状态]时，[事件]。[结局]。

0–[3] 秒
[谁做了什么，对方如何反应，什么发生变化，局部声音。]

[3]–[8] 秒
第 [3] 秒硬切[景别与机位]。[动作与结果]。[说话人]说：“[台词原句]”

[8]–[15] 秒
第 [8] 秒硬切[景别与机位]。[动作与结果]。最后 1 秒停留在[结尾画面]。

[光线、色彩、材质]。[人物、道具、数量]始终一致。保留轻微[环境声]。[无背景音乐、无字幕。]
```

### 참조→영상

맨 위에 참조를 올린 차례대로 한 줄씩 적고, 살릴 것과 버릴 것을 밝힙니다. 그 아래는 글→영상과 같습니다. 플레이그라운드에서는 @ 를 쳐서 참조를 다시 고릅니다. 영상과 소리의 중문 이름표는 공식 예시를 따라 지은 것이라, 화면에 보이는 실제 이름표에 맞춰 바꿉니다.

영문

```text
@Image1: [NAME]. Keep the face, hairstyle, and clothes. Leave out the standing pose, background, and layout.
@Image2: [PLACE]. Use the layout of [LANDMARKS] as a reference.
@Video1: Use only the camera path and pacing.
@Audio1: Use as the voice of [NAME].

Generate a [15]-second, [16:9] [STYLE / GENRE]. [ONE OR TWO SENTENCES: SUBJECTS, SETTING, EVENT, ENDING.]

0–[3] seconds
[ACTION, CAMERA, SOUND]

[3]–[15] seconds
At [3] seconds, hard cut to [SHOT]. [ACTION AND RESULT]

Keep the same [NAME] throughout, through turns, fast movement, and cuts. [LIGHT, AMBIENCE, EXCLUSIONS]
```

중문

```text
@图1：[名字]。保持她的脸、发型和服装，不沿用站姿、背景或排版。
@图2：[地点]，参考[地标]的布局。
@视频1：只参考运镜路径和节奏。
@音频1：作为[名字]的声音。

生成一段 [15] 秒、[16:9] 的[风格 / 类型]。[一两句：主体、环境、事件、结局。]

0–[3] 秒
[动作、机位、声音]

[3]–[15] 秒
第 [3] 秒硬切[镜头]。[动作与结果]

全片始终是同一个[名字]，转身、快速运动和切镜后外观不变。[光线、环境声、排除项]
```

### 처음과 끝 그림→영상

Ark 호환 API에서만 됩니다. 그림은 역할 항목에 first\_frame과 last\_frame이라고 적어 넣고, 글에는 두 그림 사이에 무엇이 바뀌는지 적습니다. 처음 그림만 쓸 때는 끝 상태를 빼고 움직임을 적습니다. 다른 참조는 함께 넣지 못합니다.

영문

```text
[CAMERA] moves smoothly from [STATE IN THE FIRST FRAME] to [STATE IN THE LAST FRAME]. [WHAT CHANGES BETWEEN THEM, IN ORDER]. [SOUND].
```

중문

```text
镜头从[首帧状态]平滑过渡到[尾帧状态]。[中间依次发生的变化]。[声音]。
```

### 영상 고치기

고칠 것, 그대로 둘 것, 처음부터 끝까지 어떻게 보여야 하는지를 세 부분으로 적습니다. 공식 예시를 참고한 틀이고, 예시대로 지켜지는지는 공식도 확인하지 않았다고 밝혔습니다. 길이와 비율 설정은 원본에 맞춥니다.

영문

```text
Editing goal: Work from @Video1. Turn only [WHAT] into [NEW LOOK], keeping [ITS SHAPE, MATERIAL, DETAILS].

What stays: length, frame shape, shot order, framing, camera moves, cuts, timing and all sound. [FACE, OTHER CLOTHES, PROPS, BACKGROUND] stay too.

How the change behaves: from the first frame to the last, [HOW IT LOOKS IN LIGHT, FOLDS, TURNS AND CUTS]. [SIMILAR THINGS] keep their own look.
```

중문

```text
编辑目标：以@视频1为底片，只把[对象]改成[新样子]，保留它的[版型、材质、细节]。

不变的部分：时长、画幅、镜头顺序、景别、运镜、切点、节奏和全部声音。[人物的脸、其他衣服、道具、背景]也不变。

修改后的表现：从第一帧到最后一帧，[在光线、褶皱、转身、切镜时的样子]。[相似的物品]保持原样。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 넣은 참조 영상에 값을 받는지가 다르게 적혀 있습니다. 중문은 받지 않는다고 못 박았고, 영문은 나온 영상 1초마다의 값이라고만 적었습니다. | 두 문서 사이트가 같은 날(2026-12-25) 다시 올라와 어느 쪽이 최신인지 가를 수 없습니다. 중국판 서비스와 국제판 서비스의 값 받는 법이 다를 수도 있습니다. | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 값이 다릅니다. 중문판 서비스는 위안으로, 영문판 서비스는 달러로 받습니다. | 새 문서와 옛 문서의 차이가 아니라 서비스의 차이입니다. | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 눈에 보이는 워터마크를 켜는 항목이 중문 API 문서에는 있고 영문 API 문서에는 없습니다. | 두 문서 사이트가 같은 날(2026-12-25) 다시 올라왔으므로, 새 문서와 옛 문서가 아니라 서비스의 차이로 보입니다. | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 글에서 그림을 부르는 말이 다릅니다. 중문 가이드는 @图1, 영문 가이드는 @Image1, 공식 스킬의 중문 예시는 @图片1입니다. | 가이드에는 날짜가 없어 가를 수 없습니다. 플레이그라운드에서는 어느 말이든 @ 를 쳐서 다시 고르게 되어 있습니다. | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 시간표와 고른 길이가 다를 때의 설명이 다릅니다. 중문은 고른 길이가 더 짧을 때 눌려 담긴다고 하고, 영문은 둘이 다르면 눌려 담긴다고 합니다. | 가이드에는 날짜가 없어 가를 수 없습니다. | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 생김새 참조와 첫 장면의 설명이 다릅니다. 중문은 생김새 참조 그림이 저절로 첫 장면이 되지 않는다고 못 박았고, 영문은 첫 자세와 배경을 열어 둘 수 있다고만 합니다. | 가이드에는 날짜가 없어 가를 수 없습니다. | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Sand AI 플랫폼 API · 기본 형식 v2(영문 문서 · platform.sand.ai) (값 52개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 15,000글자(유니코드 코드 포인트로 계산합니다 · 빈칸만 있는 글은 안 됩니다 · 글 항목은 꼭 하나) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 프롬프트 길이 한도 | 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 글자 초과를 따로 다룬 말은 없습니다. 규칙에 어긋난 값은 400 오류(invalid\_parameter)이고, 응답의 details가 어느 항목인지 알려 줌 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 0–10장 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 영상 수 | 0–5개(안 넣어도 됩니다) | 참조→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 영상 수 | 고칠 영상이 적어도 하나 들어가야 함(고치는 일이라 필요한 것이고, 문서에 적힌 한도는 5개까지뿐): 1–5개 | 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 소리 수 | 0–5개 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 참조를 모두 합친 수 | 20개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 참조를 모두 합친 수 | 글 1개를 더해 항목 21개까지(그림 10 · 영상 5 · 소리 5를 다 채우면 꼭 참조 20개) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 비율 · 해상도 · 길이 · 넣는 방식을 고를 때: 넷의 짝이 모델이 되는 것이어야 합니다(이 문서에는 안 되는 짝의 표가 없습니다) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글 다듬기 항목(enhancePrompt)을 안 적으면: 모델의 기본 설정을 따릅니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글 다듬기의 기본 설정은: 켜짐. 그래서 끄지 않으면 보낸 글이 다듬어질 수 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 조건에 따라 달라지는 값 | 시드값(seed)을 정하면: 0–4,294,967,295 가운데 하나로 고정됩니다. 안 적거나 -1이면 무작위 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표와 길이 설정이 다르면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글 속에 모델이 못 하는 길이나 비율을 적으면: 작업이 실패합니다(user\_duration\_unsupported · user\_aspect\_ratio\_unsupported) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/errors/) |
| 조건에 따라 달라지는 값 | 묶음 처리(Batch) API로 보내면: 값이 1초 0.05달러로 내려가지만 끝나는 때가 정해져 있지 않습니다(기본 기한 72시간) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 조건에 따라 달라지는 값 | 같은 참조를 두 번 넣으면: 넣은 횟수만큼 개수와 길이에 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조 영상 안에 소리가 들어 있으면: 소리 합친 길이 30초에 계산하지 않습니다. 따로 넣은 소리 파일만 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 길이나 비율을 참조에서 이어받을 때: 어느 참조에서 이어받을지 정할 수 없거나, 이어받은 길이 · 비율을 모델이 못 하면 작업이 실패합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/errors/) |
| 조건에 따라 달라지는 값 | 소리를 끄고(generateAudio false) 만들어도: 참조 소리는 넣을 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 참조를 주소로 넣으면: 누구나 바로 내려받을 수 있는 HTTPS 주소(8,192글자까지 · 쿠키나 따로 붙이는 머리말 없이 열려야 하고 사용자 이름 · 비밀번호 · # 뒤 조각이 없어야 합니다)이거나, 같은 조직이 올린 파일의 asset://번호 주소여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 참조 개수 한도와 품질: 한도의 개수는 품질에 영향을 주지 않는다고 적힘 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 조건에 따라 달라지는 값 | 큰 참조 그림을 넣어도: 줄이거나 눌러 담지 않는다고 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림을 정하는 role 항목: 기본 형식 v2에서는 못 씁니다. Ark 호환 형식으로 보내야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 함께 쓸 수 없는 것 | 참조 한 항목에 assetId와 url을 같이 적기: 둘 가운데 하나만 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 넣을 그림 파일 | JPEG · PNG · WebP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30,000,000바이트 미만 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 그림 파일 | 한 변 16–10,000픽셀 · 모두 16,000,000픽셀까지 · 긴 변은 짧은 변의 100배까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200,000,000바이트까지 / 2–30초(초당 장 수와 픽셀 한도는 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 영상 파일 | 소리가 없는 영상도 됩니다. 소리가 있으면 MP4는 AAC · MP3, MOV는 PCM도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15,000,000바이트까지 / 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 만들 수 있는 길이 | 4–30초(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 만들 수 있는 길이 | 1 이상의 정수 초로 꼭 적어야 합니다. -1을 적으면 모델이 되는 범위 안에서 정수 초를 고릅니다. 이 문서에는 그 범위의 숫자가 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 4–30초(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 만들 수 있는 해상도 | 1080p 하나뿐(안 적어도 1080p) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 초당 프레임 수 | 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 화면 비율 | 꼭 적어야 합니다. 16:9처럼 가로:세로로 적거나(양쪽 다 1–5자리 양의 정수이고 맨 앞에 0을 붙이지 않습니다) adaptive로 적습니다(모델이 고릅니다) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |
| 화면 비율 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 한 번에 만드는 개수 | 성공하면 영상 주소 1개. 성공했어도 결과물을 쓸 수 없으면 주소가 비어(null) 있을 수 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/get-generation/) |
| 글에서 참조를 부르는 법 | 넣은 차례(parts 배열)대로 받습니다. 그림마다 맡은 일을 글에 적고, 특정한 자리에 특정한 그림을 쓰려면 글에 밝혀 적어야 합니다 | 참조→영상, 영상 고치기 | 권장 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 글에서 참조를 부르는 법 | 공식 스킬의 고치기 예시는 고칠 영상을 @Video1로 부름(예시가 가정한 이름표라 실제 이름표로 바꿔야 합니다) | 영상 고치기 | 공식 문서 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.en.md) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 | 참조→영상, 글→영상 | 권장 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 글 다듬기 기능이 있고 글을 그대로 지키는 것이 중요하면, 끌 수 있는 곳에서는 저절로 고쳐 쓰기를 끄거나 고쳐진 글을 살펴보기(끄는 항목이 있다고 미리 여기지 말 것) | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md) |
| 공식이 권하는 값 | 인물 참조는 또렷하고 각도와 옷이 서로 맞는 그림으로 고르고, 그림마다 맡은 일과 살릴 것 · 버릴 것을 적기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 공식이 권하는 값 | 글과 참조가 자세하고 컷 계획을 그대로 지키고 싶으면 글 다듬기를 끈 것과 비교하기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 지원 여부 | 기본 형식 v2에서는 처음 · 끝 그림을 정할 수 없습니다. Ark 호환 형식에서만 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/create-generation/) |

</details>

<details><summary>Sand AI 플랫폼 API · Ark 호환(영문 문서 · platform.sand.ai) (값 61개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 15,000글자(유니코드 코드 포인트로 계산합니다 · 글만 보낼 때는 빈칸이 아닌 글 하나가 꼭 있어야 합니다) | 글→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 프롬프트 길이 한도 | 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 프롬프트 길이 한도 | 15,000글자(유니코드 코드 포인트로 계산합니다 · 글 항목은 하나까지이고 참조가 있으면 없어도 됩니다) | 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 글자 초과를 따로 다룬 말은 없습니다. 규칙에 어긋난 항목은 400 오류이고, 어느 항목인지 알려 줄 수 있습니다 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 0–10장 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 그림 수 | 처음 그림 1장만 | 처음 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 그림 수 | 처음 1장 + 끝 1장 | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 영상 수 | 0–5개(안 넣어도 됩니다) | 참조→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 영상 수 | 고칠 영상이 적어도 하나 들어가야 함(고치는 일이라 필요한 것이고, 문서에 적힌 한도는 5개까지뿐): 1–5개 | 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 소리 수 | 0–5개 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 참조를 모두 합친 수 | 20개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 참조를 모두 합친 수 | 글까지 합쳐 항목 1–21개(그림 10 · 영상 5 · 소리 5를 다 채우면 꼭 참조 20개) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조를 모두 합친 수 | 처음 그림 1장(다른 참조 0개) | 처음 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 참조를 모두 합친 수 | 그림 2장(다른 참조 0개) | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 다듬기(PE)의 기본 설정은: 켜짐(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 비율 · 해상도 · 길이 · 넣는 방식을 고를 때: 넷의 짝이 모델이 되는 것이어야 합니다(이 문서에는 안 되는 짝의 표가 없습니다) |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 다듬기 항목(enhance\_prompt)은: true 면 켜고 false 면 끔. 안 적거나 null로 보내면 모델의 기본 설정을 따릅니다 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 시드값(seed)을 정하면: 0–4,294,967,295 가운데 하나로 고정됩니다. 안 적거나 -1이면 무작위 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 끝에 --rt 16:9 --dur 5 --rs 1080p를 적으면: 설정으로 읽히고 글에서는 빠짐. 설정에도 적으면 설정이 이깁니다 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 요청 하나의 크기: 모두 64,000,000바이트까지이고, 그 가운데 그림 · 영상 · 소리가 아닌 부분은 2 MiB까지 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표와 길이 설정이 다르면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 같은 참조를 두 번 넣으면: 넣은 횟수만큼 개수와 길이에 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조 영상 안에 소리가 들어 있으면: 소리 합친 길이 30초에 계산하지 않습니다. 따로 넣은 소리 파일만 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조를 주소로 넣으면: 로그인 없이 내려받을 수 있는 HTTPS 주소나 같은 조직이 올린 파일 번호(asset://)를 받습니다. 그림과 소리는 data: 주소(base64)도 받습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 파일을 올리지 않고 요청 안에 바로(base64) 넣으려면: 그림과 소리만 됩니다. 영상은 올린 파일 번호나 주소로 넣어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 참조를 어떻게 쓸지 고르는 항목(omni\_reference\_task\_type): auto 하나만 됩니다(고치기와 참조를 골라 주는 값은 없습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 참조 개수 한도와 품질: 한도의 개수는 품질에 영향을 주지 않는다고 적힘 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 조건에 따라 달라지는 값 | 큰 참조 그림을 넣어도: 줄이거나 눌러 담지 않는다고 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 조건에 따라 달라지는 값 | 그림이 꼭 한 장이고 다른 참조가 없는데 role을 안 적거나 null로 보내면: 참조 그림이 아니라 처음 그림으로 읽힘. 참조로 쓰려면 reference\_image를 꼭 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) · 글 다듬기(PE)의 기본 설정은: 켜짐(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) · 글에 적은 시간표와 길이 설정이 다르면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 처음 · 끝 그림을 주소로 넣으면: 로그인 없이 내려받을 수 있는 HTTPS 주소나 같은 조직이 올린 파일 번호(asset://)나 data: 주소(base64)를 받습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 파일을 올리지 않고 요청 안에 바로(base64) 넣으려면: 처음 · 끝 그림도 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으려 하면: 되는 짝에 없습니다. 처음 그림만, 또는 처음과 끝을 함께 | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 함께 쓸 수 없는 것 | frames · output\_format · camera\_fixed · return\_last\_frame · draft · service\_tier · callback\_url · execution\_expires\_after · priority · tools 항목: 안 적거나 null이면 괜찮고, 다른 값이면 400 오류 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림 + 다른 참조 그림 · 영상 · 소리: 한 요청에 함께 못 넣습니다 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 넣을 그림 파일 | JPEG · PNG · WebP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30,000,000바이트 미만 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 그림 파일 | 한 변 16–10,000픽셀 · 모두 16,000,000픽셀까지 · 긴 변은 짧은 변의 100배까지 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200,000,000바이트까지 / 2–30초(초당 장 수와 픽셀 한도는 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 영상 파일 | 소리가 없는 영상도 됩니다. 소리가 있으면 MP4는 AAC · MP3, MOV는 PCM도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15,000,000바이트까지 / 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/upload-asset/) |
| 만들 수 있는 길이 | 4–30초(1초 단위로 꼭 적어야 합니다 · -1이면 모델이 고릅니다) |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 만들 수 있는 해상도 | 1080p 하나뿐(안 적어도 1080p) |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 초당 프레임 수 | 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · adaptive(모델이 고릅니다). 꼭 적어야 합니다 |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 한 번에 만드는 개수 | 성공하면 영상 주소 하나가 나옵니다(개수를 고르는 항목은 없습니다) |  | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 항목마다 role에 reference\_image · reference\_video · reference\_audio를 적습니다. 영상과 소리는 꼭 적어야 하고, 참조 그림은 한 장뿐이라도 reference\_image를 밝혀 적어야 합니다. 이 문서에는 글에서 참조를 부르는 이름이 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 그림 항목의 role에 first\_frame을 적습니다. 그림이 꼭 한 장이고 다른 참조가 하나도 없을 때만, 안 적거나 null로 보내도 처음 그림으로 읽힘 | 처음 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 그림 항목의 role에 first\_frame과 last\_frame을 적습니다(넣는 차례는 상관없습니다) | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI](https://platform.sand.ai/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 공식 스킬의 고치기 예시는 고칠 영상을 @Video1로 부름(예시가 가정한 이름표라 실제 이름표로 바꿔야 합니다) | 영상 고치기 | 공식 문서 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.en.md) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 | 참조→영상, 글→영상 | 권장 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 글 다듬기 기능이 있고 글을 그대로 지키는 것이 중요하면, 끌 수 있는 곳에서는 저절로 고쳐 쓰기를 끄거나 고쳐진 글을 살펴보기(끄는 항목이 있다고 미리 여기지 말 것) | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md) |
| 공식이 권하는 값 | 인물 참조는 또렷하고 각도와 옷이 서로 맞는 그림으로 고르고, 그림마다 맡은 일과 살릴 것 · 버릴 것을 적기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 공식이 권하는 값 | 플랫폼 FAQ가 기본 형식의 항목(enhancePrompt)을 두고 적은 말(Ark 호환의 이 방식에도 해당하는지는 적혀 있지 않음): 글과 참조가 자세하고 컷 계획을 그대로 지키고 싶으면 글 다듬기를 끈 것과 비교하기 | 글→영상 빼고 모두 | 권장 | [Sand AI](https://platform.sand.ai/docs/faq/) |
| 공식이 권하는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 컷마다 시각을 적고 합이 고른 길이와 같게 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |

</details>

<details><summary>Sand AI 플랫폼 API · 기본 형식 v2(중문 문서 · platform.sandai.cn) (값 53개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 20,000글자(빈칸만 있는 글은 안 됩니다 · 글 항목은 꼭 하나) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 프롬프트 길이 한도 | 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 글자 초과를 따로 다룬 말은 없습니다. 규칙에 어긋난 값은 400 오류(invalid\_parameter)이고, 응답의 details가 어느 항목인지 알려 줌 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 0–10장 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 영상 수 | 0–5개(안 넣어도 됩니다) | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 영상 수 | 고칠 영상이 적어도 하나 들어가야 함(고치는 일이라 필요한 것이고, 문서에 적힌 한도는 5개까지뿐): 1–5개 | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 소리 수 | 0–5개 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 참조를 모두 합친 수 | 20개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 참조를 모두 합친 수 | 글 1개를 더해 항목 21개까지(그림 10 · 영상 5 · 소리 5를 다 채우면 꼭 참조 20개) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 비율 · 해상도 · 길이 · 넣는 방식을 고를 때: 넷의 짝이 모델이 되는 것이어야 합니다(이 문서에는 안 되는 짝의 표가 없습니다) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글 다듬기 항목(enhancePrompt)을 안 적으면: 모델의 기본 설정을 따릅니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글 다듬기의 기본 설정은: 켜짐. 그래서 끄지 않으면 보낸 글이 다듬어질 수 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 조건에 따라 달라지는 값 | 시드값(seed)을 정하면: 0–4,294,967,295 가운데 하나로 고정됩니다. 안 적거나 -1이면 무작위 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | watermark를 true로 보내면: 눈에 보이는 워터마크가 찍힘(기본은 꺼짐) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표보다 설정한 길이가 더 짧으면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글 속에 모델이 못 하는 길이나 비율을 적으면: 작업이 실패합니다(user\_duration\_unsupported · user\_aspect\_ratio\_unsupported) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/errors/) |
| 조건에 따라 달라지는 값 | 묶음 처리(Batch) API로 보내면: 값이 1초 0.3위안으로 내려가지만 끝나는 때가 정해져 있지 않습니다(기본 기한 72시간) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 조건에 따라 달라지는 값 | 같은 참조를 두 번 넣으면: 넣은 횟수만큼 개수와 길이에 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조 영상 안에 소리가 들어 있으면: 소리 합친 길이 30초에 계산하지 않습니다. 따로 넣은 소리 파일만 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 길이나 비율을 참조에서 이어받을 때: 어느 참조에서 이어받을지 정할 수 없거나, 이어받은 길이 · 비율을 모델이 못 하면 작업이 실패합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/errors/) |
| 조건에 따라 달라지는 값 | 소리를 끄고(generateAudio false) 만들어도: 참조 소리는 넣을 수 있습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 참조를 주소로 넣으면: 누구나 바로 내려받을 수 있는 HTTPS 주소(8,192글자까지 · 쿠키나 따로 붙이는 머리말 없이 열려야 하고 사용자 이름 · 비밀번호 · # 뒤 조각이 없어야 합니다)이거나, 같은 조직이 올린 파일의 asset://번호 주소여야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 조건에 따라 달라지는 값 | 참조 개수 한도와 품질: 한도의 개수는 품질에 영향을 주지 않는다고 적힘 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 조건에 따라 달라지는 값 | 큰 참조 그림을 넣어도: 줄이거나 눌러 담지 않는다고 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림을 정하는 role 항목: 기본 형식 v2에서는 못 씁니다. Ark 호환 형식으로 보내야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 함께 쓸 수 없는 것 | 참조 한 항목에 assetId와 url을 같이 적기: 둘 가운데 하나만 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 넣을 그림 파일 | JPEG · PNG · WebP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30,000,000바이트 미만 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 그림 파일 | 한 변 16–10,000픽셀 · 모두 16,000,000픽셀까지 · 긴 변은 짧은 변의 100배까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200,000,000바이트까지 / 2–30초(초당 장 수와 픽셀 한도는 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 영상 파일 | 소리가 없는 영상도 됩니다. 소리가 있으면 MP4는 AAC · MP3, MOV는 PCM도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15,000,000바이트까지 / 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 만들 수 있는 길이 | 4–30초(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 만들 수 있는 길이 | 4–30초 사이의 정수를 꼭 적어야 합니다. -1을 적으면 모델이 이 범위에서 정수 초를 고릅니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 4–30초(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 만들 수 있는 해상도 | 1080p 하나뿐(안 적어도 1080p) | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 초당 프레임 수 | 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 가운데 하나를 꼭 적습니다. adaptive를 적으면 모델이 고릅니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |
| 화면 비율 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 한 번에 만드는 개수 | 성공하면 영상 주소 1개. 성공했어도 결과물을 쓸 수 없으면 주소가 비어(null) 있을 수 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/get-generation/) |
| 글에서 참조를 부르는 법 | 넣은 차례(parts 배열)대로 받습니다. 그림마다 맡은 일을 글에 적을 수 있고, 특정한 자리에 특정한 그림을 쓰려면 글에 밝혀 적어야 합니다 | 참조→영상, 영상 고치기 | 권장 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 글에서 참조를 부르는 법 | 공식 스킬의 중문 고치기 예시는 고칠 영상을 @视频1로 부름(예시가 가정한 이름표라 실제 이름표로 바꿔야 합니다) | 영상 고치기 | 공식 문서 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.zh-CN.md) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 | 참조→영상, 글→영상 | 권장 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 글 다듬기 기능이 있고 글을 그대로 지키는 것이 중요하면, 끌 수 있는 곳에서는 저절로 고쳐 쓰기를 끄거나 고쳐진 글을 살펴보기(끄는 항목이 있다고 미리 여기지 말 것) | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md) |
| 공식이 권하는 값 | 인물 참조는 또렷하고 각도와 옷이 서로 맞는 그림으로 고르고, 그림마다 맡은 일과 살릴 것 · 버릴 것을 적기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 공식이 권하는 값 | 글과 참조가 자세하고 컷 계획을 그대로 지키고 싶으면 글 다듬기를 끈 것과 비교하기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 지원 여부 | 기본 형식 v2에서는 처음 · 끝 그림을 정할 수 없습니다. Ark 호환 형식에서만 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/create-generation/) |

</details>

<details><summary>Sand AI 플랫폼 API · Ark 호환(중문 문서 · platform.sandai.cn) (값 62개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 20,000글자(글만 보낼 때는 빈칸이 아닌 글 하나가 꼭 있어야 합니다) | 글→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 프롬프트 길이 한도 | 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 프롬프트 길이 한도 | 20,000글자(글 항목은 하나까지이고 참조가 있으면 없어도 됩니다) | 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 20,000글자까지(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 글자 초과를 따로 다룬 말은 없습니다. 규칙에 어긋난 항목은 400 오류이고, 어느 항목인지 알려 줄 수 있습니다 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 0–10장 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 그림 수 | 처음 그림 1장만 | 처음 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 그림 수 | 처음 1장 + 끝 1장 | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 영상 수 | 0–5개(안 넣어도 됩니다) | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 영상 수 | 고칠 영상이 적어도 하나 들어가야 함(고치는 일이라 필요한 것이고, 문서에 적힌 한도는 5개까지뿐): 1–5개 | 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 소리 수 | 0–5개 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 참조를 모두 합친 수 | 20개까지 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 참조를 모두 합친 수 | 글까지 합쳐 항목 1–21개(그림 10 · 영상 5 · 소리 5를 다 채우면 꼭 참조 20개) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조를 모두 합친 수 | 처음 그림 1장(다른 참조 0개) | 처음 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 참조를 모두 합친 수 | 그림 2장(다른 참조 0개) | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 다듬기(PE)의 기본 설정은: 켜짐(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 비율 · 해상도 · 길이 · 넣는 방식을 고를 때: 넷의 짝이 모델이 되는 것이어야 합니다(이 문서에는 안 되는 짝의 표가 없습니다) |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 다듬기 항목(enhance\_prompt)은: true 면 켜고 false 면 끔. 안 적거나 null로 보내면 모델의 기본 설정을 따릅니다 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 시드값(seed)을 정하면: 0–4,294,967,295 가운데 하나로 고정됩니다. 안 적거나 -1이면 무작위 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | watermark를 true로 보내면: 눈에 보이는 워터마크가 찍힘(기본은 꺼짐) |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글 끝에 --rt 16:9 --dur 5 --rs 1080p를 적으면: 설정으로 읽히고 글에서는 빠짐. 설정에도 적으면 설정이 이깁니다 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 요청 하나의 크기: 모두 64,000,000바이트까지이고, 그 가운데 그림 · 영상 · 소리가 아닌 부분은 2 MiB까지 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표보다 설정한 길이가 더 짧으면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 같은 참조를 두 번 넣으면: 넣은 횟수만큼 개수와 길이에 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조 영상 안에 소리가 들어 있으면: 소리 합친 길이 30초에 계산하지 않습니다. 따로 넣은 소리 파일만 계산합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 조건에 따라 달라지는 값 | 참조를 주소로 넣으면: 로그인 없이 내려받을 수 있는 HTTPS 주소나 같은 조직이 올린 파일 번호(asset://)를 받습니다. 그림과 소리는 data: 주소(base64)도 받습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 파일을 올리지 않고 요청 안에 바로(base64) 넣으려면: 그림과 소리만 됩니다. 영상은 올린 파일 번호나 주소로 넣어야 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 참조를 어떻게 쓸지 고르는 항목(omni\_reference\_task\_type): auto 하나만 됩니다(고치기와 참조를 골라 주는 값은 없습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 참조 개수 한도와 품질: 한도의 개수는 품질에 영향을 주지 않는다고 적힘 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 조건에 따라 달라지는 값 | 큰 참조 그림을 넣어도: 줄이거나 눌러 담지 않는다고 합니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 조건에 따라 달라지는 값 | 그림이 꼭 한 장이고 다른 참조가 없는데 role을 안 적거나 null로 보내면: 참조 그림이 아니라 처음 그림으로 읽힘. 참조로 쓰려면 reference\_image를 꼭 적어야 합니다 | 참조→영상, 처음 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) · 글 다듬기(PE)의 기본 설정은: 켜짐(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) · 글에 적은 시간표보다 설정한 길이가 더 짧으면: 고른 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다(프롬프트 가이드의 말 · API를 가르지 않습니다) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 처음 · 끝 그림을 주소로 넣으면: 로그인 없이 내려받을 수 있는 HTTPS 주소나 같은 조직이 올린 파일 번호(asset://)나 data: 주소(base64)를 받습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 파일을 올리지 않고 요청 안에 바로(base64) 넣으려면: 처음 · 끝 그림도 됩니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 조건에 따라 달라지는 값 | 끝 그림만 넣으려 하면: 되는 짝에 없습니다. 처음 그림만, 또는 처음과 끝을 함께 | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 함께 쓸 수 없는 것 | frames · output\_format · camera\_fixed · return\_last\_frame · draft · service\_tier · callback\_url · execution\_expires\_after · priority · tools 항목: 안 적거나 null이면 괜찮고, 다른 값이면 400 오류 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 함께 쓸 수 없는 것 | 처음 · 끝 그림 + 다른 참조 그림 · 영상 · 소리: 한 요청에 함께 못 넣습니다 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 넣을 그림 파일 | JPEG · PNG · WebP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30,000,000바이트 미만 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 그림 파일 | 한 변 16–10,000픽셀 · 모두 16,000,000픽셀까지 · 긴 변은 짧은 변의 100배까지 | 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200,000,000바이트까지 / 2–30초(초당 장 수와 픽셀 한도는 적혀 있지 않습니다) | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 영상 파일 | 소리가 없는 영상도 됩니다. 소리가 있으면 MP4는 AAC · MP3, MOV는 PCM도 됩니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15,000,000바이트까지 / 2–30초 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/upload-asset/) |
| 만들 수 있는 길이 | 4–30초(1초 단위로 꼭 적어야 합니다 · -1이면 모델이 고릅니다) |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 만들 수 있는 해상도 | 1080p 하나뿐(안 적어도 1080p) |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 초당 프레임 수 | 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 25장(프롬프트 가이드의 모델 표 · API를 가르지 않습니다) | 참조→영상, 글→영상 빼고 모두 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · adaptive(모델이 고릅니다). 꼭 적어야 합니다 |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 한 번에 만드는 개수 | 성공하면 영상 주소 하나가 나옵니다(개수를 고르는 항목은 없습니다) |  | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 항목마다 role에 reference\_image · reference\_video · reference\_audio를 적습니다. 영상과 소리는 꼭 적어야 하고, 참조 그림은 한 장뿐이라도 reference\_image를 밝혀 적어야 합니다. 이 문서에는 글에서 참조를 부르는 이름이 적혀 있지 않습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 그림 항목의 role에 first\_frame을 적습니다. 그림이 꼭 한 장이고 다른 참조가 하나도 없을 때만, 안 적거나 null로 보내도 처음 그림으로 읽힘 | 처음 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 그림 항목의 role에 first\_frame과 last\_frame을 적습니다(넣는 차례는 상관없습니다) | 처음과 끝 그림→영상 | 공식 문서 | [Sand AI(중문)](https://platform.sandai.cn/docs/ark-generations/) |
| 글에서 참조를 부르는 법 | 공식 스킬의 중문 고치기 예시는 고칠 영상을 @视频1로 부름(예시가 가정한 이름표라 실제 이름표로 바꿔야 합니다) | 영상 고치기 | 공식 문서 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.zh-CN.md) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 | 참조→영상, 글→영상 | 권장 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 글 다듬기 기능이 있고 글을 그대로 지키는 것이 중요하면, 끌 수 있는 곳에서는 저절로 고쳐 쓰기를 끄거나 고쳐진 글을 살펴보기(끄는 항목이 있다고 미리 여기지 말 것) | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md) |
| 공식이 권하는 값 | 인물 참조는 또렷하고 각도와 옷이 서로 맞는 그림으로 고르고, 그림마다 맡은 일과 살릴 것 · 버릴 것을 적기 | 참조→영상, 영상 고치기 | 권장 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 공식이 권하는 값 | 플랫폼 FAQ가 기본 형식의 항목(enhancePrompt)을 두고 적은 말(Ark 호환의 이 방식에도 해당하는지는 적혀 있지 않음): 글과 참조가 자세하고 컷 계획을 그대로 지키고 싶으면 글 다듬기를 끈 것과 비교하기 | 글→영상 빼고 모두 | 권장 | [Sand AI(중문)](https://platform.sandai.cn/docs/faq/) |
| 공식이 권하는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 컷마다 시각을 적고 합이 고른 길이와 같게 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |

</details>

<details><summary>Sand AI 플레이그라운드 · 프롬프트 가이드 표(영문 · sand.ai) (값 24개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 20,000글자 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조 영상 수 | 5개까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조 소리 수 | 5개까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 참조를 모두 합친 수 | 모든 종류를 섞어 넣는 방식(옴니 참조)에서 보통 참조 20개까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표와 길이 설정이 다르면: 설정한 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글 다듬기(PE)를 안 건드리면: 기본이 켜짐 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 여러 대상이 한 그림에 있으면: 자리나 생김새로 갈라 적기 | 참조→영상 | 권장 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | JPEG · PNG · WEBP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30 MB 미만(1 MB = 1,000,000바이트) | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200 MB까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15 MB까지 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 만들 수 있는 길이 | 4–30초 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 만들 수 있는 해상도 | 1080p |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 25장 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 |  | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 올린 차례대로 @Image1 · @Image2. 예시를 붙여 넣은 뒤에는 @ 를 쳐서 맞는 그림을 다시 고릅니다 | 참조→영상 | 공식 문서 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 |  | 권장 | [Sand AI](https://sand.ai/resource/magi-2-prompt-guide/) |

</details>

<details><summary>Sand AI 플레이그라운드 · 프롬프트 가이드 표(중문 · sandai.cn) (값 24개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 20,000글자 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 10장까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조 영상 수 | 5개까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조 영상 길이(한 개) | 각각 2–30초 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조 영상 길이(모두 합쳐) | 30초까지(소리와 따로 계산) | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조 소리 수 | 5개까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조 소리 길이 | 각각 2–30초 · 합쳐 30초까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 참조를 모두 합친 수 | 모든 종류를 섞어 넣는 방식(옴니 참조)에서 보통 참조 20개까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글에 적은 시간표보다 설정한 길이가 더 짧으면: 설정한 길이에 맞춰 내용이 같은 비율로 눌려 담깁니다 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 글 다듬기(PE)를 안 건드리면: 기본이 켜짐 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 조건에 따라 달라지는 값 | 여러 대상이 한 그림에 있으면: 자리나 생김새로 갈라 적기 | 참조→영상 | 권장 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | JPEG · PNG · WEBP · BMP · TIFF · GIF · HEIC · HEIF / 한 장 30 MB 미만(1 MB = 1,000,000바이트) | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 넣을 영상 파일 | MP4 · MOV(H.264 · H.265) / 하나 200 MB까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 넣을 소리 파일 | WAV · MP3 / 하나 15 MB까지 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 만들 수 있는 길이 | 4–30초 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 만들 수 있는 해상도 | 1080p |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 초당 프레임 수 | 25장 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 |  | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 플레이그라운드에서 @ 를 쳐서 고릅니다. 예시를 붙여 넣으면 @图1 · @图2가 올린 차례대로 이어짐 | 참조→영상 | 공식 문서 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |
| 공식이 권하는 값 | 컷마다 시각을 적고 합이 고른 길이와 같게 |  | 권장 | [Sand AI(중문)](https://sandai.cn/resource/magi-2-prompt-guide/) |

</details>

## 읽은 공식 문서

- [MAGI-2 prompt guide(공식 프롬프트 가이드)](https://sand.ai/resource/magi-2-prompt-guide/)
- [MAGI-2 提示词指南(공식 중문 프롬프트 가이드)](https://sandai.cn/resource/magi-2-prompt-guide/)
- [Create a generation](https://platform.sand.ai/docs/create-generation/)
- [创建生成任务](https://platform.sandai.cn/docs/create-generation/)
- [Ark compatibility](https://platform.sand.ai/docs/ark-generations/)
- [方舟兼容](https://platform.sandai.cn/docs/ark-generations/)
- [Upload an asset](https://platform.sand.ai/docs/upload-asset/)
- [上传素材](https://platform.sandai.cn/docs/upload-asset/)
- [FAQ](https://platform.sand.ai/docs/faq/)
- [FAQ(중문)](https://platform.sandai.cn/docs/faq/)
- [Errors](https://platform.sand.ai/docs/errors/)
- [错误](https://platform.sandai.cn/docs/errors/)
- [Model & Pricing](https://platform.sand.ai/docs/model-pricing/)
- [模型与价格](https://platform.sandai.cn/docs/model-pricing/)
- [Offline batch generation](https://platform.sand.ai/docs/batches/)
- [A 480B Frontier Video Generation Model](https://sand.ai/blog/magi-2)
- [MAGI-2 Prompt Guide 스킬](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/SKILL.md)
- [Advanced prompt structure](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/advanced-structure.md)
- [Choose methods for the creative goal](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/creative-modes.md)
- [Submission checks and result-based revisions](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/troubleshooting.md)
- [Complete examples(영문)](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.en.md)
- [完整示例(중문)](https://raw.githubusercontent.com/SandAI-org/magi-skills/main/skills/magi2-prompt-guide-skill/references/examples.zh-CN.md)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
