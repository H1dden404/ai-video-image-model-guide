# MAGI-2 Preview

각 회사와 관계없는 비공식 정리입니다.

Sand AI가 2026년 8월 5일에 가중치를 공개한 1,140억 매개변수 연구용 모델입니다. 플랫폼의 마기 2 와는 다른 모델이며, 글이나 처음 그림 1장으로 10초짜리 소리 있는 영상만 만듭니다.

Sand AI, 영상 모델, 2026년 8월 5일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/magi-2-preview.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 안 됩니다. 공식 쓰는 법에는 글과 처음 그림 1장만 있고, 참조 그림이나 영상이나 소리를 넣는 항목이 없습니다. 참조가 필요하면 플랫폼의 마기 2를 써야 합니다. | | | |
| 글→영상 | 7,000토큰까지 읽습니다. 글자 수로는 적혀 있지 않습니다. 넘는 만큼은 잘려 나가고, 어느 쪽이 잘리는지는 코드에 적혀 있지 않아 7,000토큰 안에 맞추는 것이 안전합니다. | 설명은 쉬운 영문으로 적고, 중문으로 받은 글도 설명은 영문으로 옮기되 대사와 화면 글자만 중문으로 남기라고 합니다. 짧은 글로는 힘을 다 내지 못한다고 합니다. | 글만 넣는 방식이고 10초 영상만 나옵니다. 플랫폼의 마기 2와 다른 모델이며, 받아서 직접 돌리려면 엔비디아 호퍼 GPU 8장이 있어야 합니다. | 시간 구간이 1–2개면 영문 350–700낱말, 5–6개면 900–1,500낱말쯤으로 자세히 적으라고 합니다. 글 다듬기 틀은 사건이 6개를 넘거나 복잡한 사건이 여러 개면 중요한 것으로 6구간을 짭니다. |
| 처음 그림→영상 | 7,000토큰까지 읽고, 넘는 만큼은 잘려 나갑니다. 그림을 가리키는 이름표는 코드가 저절로 붙입니다. 글에서 이 이름표가 빠지면 넣은 그림이 쓰이지 않고, 오류도 뜨지 않습니다. | 그림에 있는 것은 그대로 두고 움직임, 시간, 카메라를 자세히 적으라고 합니다. 설명은 영문으로, 대사와 화면 글자는 원래 말로 적습니다. | 처음 그림 1장만 넣습니다. 참조 영상과 소리를 넣는 항목이 없고 10초 영상만 나옵니다. 코드에는 그림을 여러 장 넣는 길이 있지만 공식 쓰는 법에는 없고, 몇 장까지인지도 적혀 있지 않습니다. | 여러 장면을 뜻하는 글이 아니면 10초를 한 컷으로 잇는 것이 기본입니다. 그림은 자르지 않고 원래 비율을 지키며, 긴 변을 먼저 만드는 작은 화면의 긴 변에 맞춥니다. |
| 처음과 끝 그림→영상 | 안 됩니다. 끝 그림을 넣는 항목이 없습니다. 끝 그림이 필요하면 플랫폼의 마기 2를 Ark 호환 API로 써야 합니다. | | | |
| 영상 고치기 | 안 됩니다. 영상을 넣는 항목이 없습니다. 고치기가 필요하면 플랫폼의 마기 2에 고칠 영상을 참조 영상으로 넣어야 합니다. | | | |
| 영상 늘리기 | 안 됩니다. 영상을 넣는 항목이 없고 10초 영상 하나만 나옵니다. 더 긴 영상이 필요하면 30초까지 되는 플랫폼의 마기 2를 써야 합니다. | | | |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| 공개 가중치 | **처음 · 끝 그림 1장** 처음 그림 1장만 넣습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) | **안 됩니다.** 영상을 넣는 항목이 없습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) | **안 됩니다.** 영상과 소리를 넣는 항목이 없습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) | **처음 · 끝 그림 1장** 처음 그림 1장만 되고 끝 그림은 넣지 못합니다. 다른 참조도 함께 넣지 못합니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) | 공식 글에서 찾지 못했습니다. |

## 공식이 말하는 만드는 차례

1. 약 307 GB 짜리 가중치를 받아 두고 엔비디아 호퍼 GPU 8장을 갖춥니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md)
2. 짧은 글은 글 다듬기 단계를 거쳐 길고 틀이 잡힌 설명으로 바꿉니다. 하지 않으려면 키 항목을 비웁니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md)
3. 낮은 해상도로 먼저 만든 뒤 다듬기 단계가 1080p로 올립니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md)

## 프롬프트의 뼈대

```text
global_caption → reference_bank → shot_timeline → audio_event_timeline → visible_text → generation_requirements
```

그림에서 시작할 때 쓰는 글 다듬기 틀의 항목입니다. 첫 묶음에는 한 문장 요약, 영상의 형식, 이야기와 느낌, 보이는 것, 소리, 끝까지 이어져야 할 것을 적습니다. 그 아래에는 등장하는 것, 시각을 붙인 컷, 시각을 붙인 소리, 화면 글자, 꼭 지킬 것을 적습니다. 글만으로 만들 때의 틀은 변하지 않는 것과 시간마다 바뀌는 것의 두 묶음으로 되어 있습니다. (깃허브 공식 틀을 줄여 옮김) [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md)

## 영문으로 쓸 때

- 설명은 쉽고 또렷한 영문으로 적습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)
- 하지 않을 일이나 잘못된 모습을 적지 말고, 바라는 모습만 적습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)
- 틀이 권하는 길이는 시간 구간이 1–2개일 때 영문 350–700낱말쯤, 5–6개일 때 900–1,500낱말쯤입니다. 글만으로 만들 때의 이야기입니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)

## 중문으로 쓸 때

- 중문으로 받은 글은 설명을 영문으로 옮기고, 대사와 화면 글자만 중문으로 남깁니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)

## 참조를 넣고 부르는 법

- 처음 그림 1장을 넣습니다. 보통 글이면 그 그림이 첫 장면이라는 말을 코드가 글 끝에 저절로 붙입니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py)
- 코드가 이름표를 저절로 붙인 뒤에도 글에서 넣은 그림의 이름표를 찾지 못하면, 그 그림이 조건으로 쓰이지 않게 되는데도 오류로 알려 주지 않는다고 코드 설명에 적혀 있습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py)

## 하지 말라는 것

- 부탁받지 않은 화면 글자나 간판을 새로 만들지 않습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md)
- 10초보다 긴 영상을 기대하지 않습니다. 지금은 10초 하나만 됩니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md)

## 가장 좋은 조건

- 10초를 1–6개의 시간 구간으로 나누고, 구간마다 중요한 사건 하나만 둡니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)
- 읽어야 할 화면 글자는 1초 넘게 거의 멈춘 채 보이게 합니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)
- 그림에서 시작하면 컷을 나누지 않고 10초를 한 컷으로 잇는 것이 기본입니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md)
- 그림에 이미 있는 것은 지키고, 움직임과 물리와 카메라를 자세히 적습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md)

## 다른 모델과 다른 점

- 플랫폼의 마기 2와 다른 모델입니다. 크기는 4분의 1쯤이고 참조 영상과 소리를 받지 않습니다. [Sand AI](https://sand.ai/blog/magi-2)
- 글이 7,000토큰을 넘으면 넘는 만큼을 잘라 냅니다. 어느 쪽을 자르는지는 코드에 적혀 있지 않습니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/model/qwen35.py)
- 바라지 않는 것을 적는 항목이 있습니다. 비워 두면 자막과 음악까지 막는 긴 기본 문장이 들어갑니다. [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py)
- 마기 2의 가중치는 아직 공개되지 않았고, 앞으로 공개하겠다고 했습니다. [Sand AI](https://sand.ai/blog/magi-2)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

첫 줄에는 누가 어디에 있는지, 빛과 카메라가 어떤지처럼 변하지 않는 것을 적습니다. 그 아래에는 10초를 빈틈없이 채우는 구간을 적고, 구간마다 움직임 하나와 눈에 보이는 결과 하나를 둡니다. 구간이 셋이면 3.3초씩이 틀의 기본입니다. 공식 틀이 설명을 영문으로 옮기라고 하므로, 중문 틀도 설명은 영문으로 두고 대사와 화면 글자만 중문으로 적습니다.

영문

```text
A 10-second [ONE / THREE]-segment sequence: [SUBJECT with two to four fixed visual traits] in [SETTING], [OVERALL ARC], [LIGHT AND COLOR], [CAMERA STYLE].

00:00.0-00:03.3 [STARTING STATE and ONE ACTION]. [VISIBLE RESULT]. [CAMERA]. [SOUND].
00:03.3-00:06.6 [ONE ACTION]. [VISIBLE RESULT]. [CAMERA]. [SOUND].
00:06.6-00:10.0 [ONE ACTION]. [SETTLED ENDING HELD FOR ABOUT ONE SECOND].
```

중문

```text
A 10-second [ONE / THREE]-segment sequence: … [人物] says: "[中文台词原句]" … The sign reads "[中文文字]".
```

### 처음 그림→영상

그림에 있는 모습은 그대로 둔다고 한 번만 말합니다. 이어서 처음 상태, 바뀌는 과정, 끝 상태를 움직임으로 적습니다. 카메라는 그림의 구도에서 시작해 한 가지로만 움직입니다. 중문 틀도 설명은 영문으로 두고 대사와 화면 글자만 중문으로 적습니다.

영문

```text
[ONE SENTENCE: the state in the image plus the requested motion]. Keep the exact subjects, light, color and setting of the image.

0.0-10.0 [START STATE as in the image]. [PROCESS: which parts move, how weight shifts, what the air, cloth or water does]. [END STATE]. The camera starts from the exact framing of the image and [ONE MOVE].

Sound: [TIMED SOUNDS].
```

중문

```text
[ONE SENTENCE: the state in the image plus the requested motion]. … [人物] says: "[中文台词原句]" … The sign reads "[中文文字]".
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>Sand AI 공개 가중치(허깅페이스 · 깃허브에서 받아 직접 돌림) (값 29개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 7,000토큰(코드의 기본값이라 코드를 고치면 바뀝니다 · 글 다듬기를 마친 글에 적용됩니다 · 글자 수로는 적혀 있지 않습니다) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/model/qwen35.py) |
| 길이 한도를 넘기면 | 잘립니다. 7,000토큰을 넘는 만큼을 토크나이저가 잘라 냅니다(어느 쪽을 자르는지는 이 코드에 적혀 있지 않습니다) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/model/qwen35.py) |
| 네거티브 프롬프트 | 있습니다(환경 변수 NEGATIVE\_PROMPT). 안 적으면 자막 · 음악 · 흐림 따위를 막는 긴 기본 문장이 들어감 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py) |
| 네거티브 프롬프트 | 공개 설정 파일은 네거티브 프롬프트를 켜 둡니다. 끄면 네거티브 프롬프트가 쓰이지 않습니다 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/configs/magi2_preview.json) |
| 참조 그림 수 | 처음 그림 1장(README의 쓰는 법) | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 참조를 모두 합친 수 | README의 쓰는 법으로는 그림 1장 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 조건에 따라 달라지는 값 | 글 다듬기 키(API\_KEY)를 비워 두면: 글을 고치지 않고 그대로 씁니다. 학습 글이 길고 틀이 잡혀 있어 짧은 글로는 힘을 다 못 낸다고 합니다 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 조건에 따라 달라지는 값 | 1080p로 만들면: 1080이 아니라 1088로 만들어짐(16의 배수만 되기 때문). 꼭 맞추려면 나오는 크기를 따로 적습니다 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 조건에 따라 달라지는 값 | 글 다듬기를 쓰는데 사건이 6개를 넘거나 복잡한 사건이 여러 개면: 글 다듬기 틀 안의 규칙에 따라, 주된 대상 · 인과 차례 · 절정 · 바란 결말 · 정확한 대사와 화면 글자 · 가장 두드러진 사건으로 6구간을 짬 | 글→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md) |
| 조건에 따라 달라지는 값 | 그림을 여러 장 넣으려 하면: 코드에는 이름표(\<Figure N\>)마다 그림 경로를 적은 JSON 글을 받아, 글에 적은 이름표와 짝짓는 길이 있습니다. 장 수 한도는 이 코드에 적혀 있지 않습니다 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py) |
| 조건에 따라 달라지는 값 | 코드가 \<Figure 1\> 을 저절로 붙인 뒤에도, 넣은 그림의 이름표(\<Figure N\>)를 글에서 찾지 못하면: 그 그림의 이름표 자리에 0으로 채운 값이 들어가고, 그 그림이 조건으로 쓰이지 않게 되는데 오류로 알려 주지 않는다고 코드 설명에 적힘 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py) |
| 조건에 따라 달라지는 값 | 그림 비율이 만들 화면과 달라도: 공개 설정(original)에서는 그림 비율을 지키며, 그림의 긴 변을 먼저 만드는 단계(preview) 화면의 긴 변에 맞춤(자르지 않습니다) | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py) |
| 함께 쓸 수 없는 것 | 명령줄 옵션 --prompt와 --prompt-file, --samples와 --prompt · --image: 도움말에 함께 쓰지 못한다고 적힘. 코드는 오류를 내지 않고, --samples가 있으면 --prompt · --prompt-file · --image를 모두 무시하고, --prompt-file이 있으면 --prompt를 무시합니다 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/entry.py) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 10초 하나뿐 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 만들 수 있는 해상도 | 1080p(기본 · 실제로는 1920x1088) · 540p(896x512) · 272p(448x256) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/entry.py) |
| 만들 수 있는 해상도 | README에는 먼저 512x896으로 만들고 다듬기 단계가 1088x1920(세로)으로 키운다고 적힘 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 초당 프레임 수 | 기본 12.5장(272p · 540p · 설정 파일의 기본값) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/configs/magi2_preview.json) |
| 초당 프레임 수 | 1080p는 기본 25장(다듬기 단계가 있으면 설정값의 두 배로 저장하므로, 기본 설정 12.5장일 때의 값) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/pipeline.py) |
| 화면 비율 | 비율을 고르는 항목이 없습니다. --output-width와 --output-height를 둘 다 적으면 다 만든 영상의 크기를 다시 맞춤 | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/pipeline.py) |
| 한 번에 만드는 개수 | 항목 하나에 1개(묶음 파일로 여러 개를 이어 만듭니다) | 글→영상, 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 글에서 참조를 부르는 법 | 글이 JSON 객체({ } 형식)이면 reference\_layer 항목을 글 하나가 든 배열 \["The first frame refers to \<Figure 1\>"\]로 덮어쓰고, 그 밖의 글이면 끝에 「reference\_layer:The first frame refers to \<Figure 1\>」을 붙입니다 | 처음 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/inference_engine.py) |
| 공식이 권하는 값 | 설명은 쉬운 영문으로 적고, 대사와 화면 글자는 원래 말 그대로 둡니다 | 글→영상, 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md) |
| 공식이 권하는 값 | 글 다듬기 틀이 권하는 글의 길이: 시간 구간 1–2개면 영문 약 350–700낱말, 3–4개면 약 600–1,100낱말, 5–6개면 약 900–1,500낱말 | 글→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md) |
| 공식이 권하는 값 | 그림에 있는 것은 그대로 두고 움직임 · 시간 · 물리 · 카메라를 자세히 | 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md) |
| 공식이 권하는 값 | 여러 장면을 뜻하는 글이 아니면 10초를 한 컷으로 잇기 | 처음 그림→영상 | 권장 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md) |
| 지원 여부 | 끝 그림을 넣는 항목이 없습니다. README가 말하는 넣는 길은 글, 또는 글과 그림 한 장뿐입니다 | 처음과 끝 그림→영상 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 지원 여부 | 영상을 넣는 항목이 없습니다. README가 말하는 넣는 길은 글, 또는 글과 그림 한 장뿐입니다 | 영상 고치기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |
| 지원 여부 | 영상을 넣는 항목이 없고 10초 하나만 나옵니다. README가 말하는 넣는 길은 글, 또는 글과 그림 한 장뿐입니다 | 영상 늘리기 | 공식 깃허브 | [깃허브](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md) |

</details>

## 읽은 공식 문서

- [MAGI-2 Preview README(깃허브)](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/README.md)
- [MAGI-2 Preview README(허깅페이스)](https://huggingface.co/sand-ai/MAGI-2-preview/raw/main/README.md)
- [MAGI-2 Preview: Scaling Video Generation Models Efficiently](https://sand.ai/blog/magi-2-preview/)
- [글 다듬기 틀 t2v.md](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/t2v.md)
- [글 다듬기 틀 i2v.md](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/prompt_enhancement/prompts/i2v.md)
- [글 읽는 코드 qwen35.py](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/model/qwen35.py)
- [돌리는 코드 entry.py](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/inference/pipeline/entry.py)
- [설정 파일 magi2\_preview.json](https://raw.githubusercontent.com/SandAI-org/MAGI-2-preview/main/configs/magi2_preview.json)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
