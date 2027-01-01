# 영상 · 이미지 AI 모델 가이드

**각 회사와 관계없는 비공식 정리입니다.**

AI로 영상과 그림을 만들 때 그림 · 영상 · 소리를 몇 개까지 함께 넣을 수 있는지, 프롬프트는 몇 자까지 쓸 수 있는지를 모델마다 정리했습니다.
씨댄스, 클링, 해피완, 뮤즈, 나노바나나, GPT Image 등 모델 44개의 값을 공식 문서와 공식 앱에서 찾아, 값마다 출처 주소와 확인한 날을 붙였습니다. 페이지는 33쪽이고, 같은 계열 모델은 한 쪽에 묶었습니다.

**웹에서 보기: <https://h1dden404.github.io/ai-video-image-model-guide/>**

[![영상 · 이미지 AI 모델 가이드 첫 화면](assets/screenshot.webp)](https://h1dden404.github.io/ai-video-image-model-guide/)

## 공식 문서에서 달라진 점

- BytePlus에서 씨댄스에 얼굴이 나온 이미지를 다시 넣을 때는 같은 계정에서 30일 안에 만든 원본을 쓰세요. 글로 만든 이미지의 대상 목록에 시드림 5.5가 들어가고 5.0 Lite가 빠졌습니다. 5.0 Pro와 Flash는 그대로입니다. [공식 문서](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) (2027-01-01)
- 시드림 5.0 Pro와 Flash로 그림의 한 지점을 고칠 때는 좌표를 반올림한 뒤 x와 y가 각각 999를 넘지 않게 하세요. 오른쪽이나 아래쪽 가장자리에서 반올림한 값이 1,000이 될 수 있습니다. [공식 문서](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedream-5-0-pro-editing-guide.md) (2027-01-01)
- Qwen Cloud 이미지 편집 문서에 Qwen-Image 3.5가 추가됐습니다. 모델 ID는 qwen-image-3.5입니다. [공식 문서](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) (2027-01-01)
- Sand AI의 중국어 영상 생성 문서에 MAGI-2.5가 추가됐습니다. 모델 ID는 magi-2-5입니다. 기존 MAGI-2와 입력 한도가 다르므로 모델을 먼저 확인하세요. [공식 문서](https://platform.sandai.cn/docs/create-generation/) (2027-01-01)
- PixVerse V7은 CLI 1.5.7부터 create edit --extend로 3–30초짜리 영상을 늘릴 수 있습니다. --duration에는 이어 붙인 영상의 전체 길이를 4–60초 사이의 정수로 넣습니다. 원본 길이를 초 단위로 올림한 값보다 1초 이상 길어야 하며, 생략하면 60초입니다. [CLI 안내](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/README.md) · [CLI 설정표](https://raw.githubusercontent.com/PixVerseAI/cli/HEAD/capabilities.json) · [옛 명령 설명](https://raw.githubusercontent.com/PixVerseAI/skills/HEAD/skills/capabilities/edit-video.md) (2027-01-01)
- HappyWan과 HappyWan Prime API에 25,000글자를 넘겨 보내면 작업이 실패합니다. 결과를 조회하면 output.code에 InvalidParameter가 나옵니다. [알리윈 중문](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) · [알리바바 영문](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) · [Qwen Cloud](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) (2027-01-01)
- MAGI-2 기본 형식과 Ark 호환 API의 글자 한도는 중문 문서에서 20,000글자로 늘었습니다. 영문 문서에는 여전히 15,000글자로 적혀 있습니다. 중문 기본 형식의 출력 길이는 4–30초이고 화면 비율은 여섯 가지입니다. 길이와 비율을 모델에 맡기는 선택지도 있습니다. [기본 형식 중문](https://platform.sandai.cn/docs/create-generation/) · [Ark 중문](https://platform.sandai.cn/docs/ark-generations/) · [오류 안내](https://platform.sandai.cn/docs/errors/) · [기본 형식 영문](https://platform.sand.ai/docs/create-generation/) · [Ark 영문](https://platform.sand.ai/docs/ark-generations/) · [프롬프트 가이드](https://sandai.cn/resource/magi-2-prompt-guide/) (2027-01-01)
- Qwen-Image 편집 안내와 API 참조가 모두 참조 그림의 가로와 세로를 각각 384–2048픽셀로 권합니다. 입력 가능한 범위는 한 변에 1–8000픽셀입니다. [편집 안내 중문](https://help.aliyun.com/zh/model-studio/qwen-image-edit-guide) · [편집 안내 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-edit-guide) · [API 중문](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) · [API 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) (2027-01-01)
- Qwen Cloud에서 Qwen-Image 3.0·2.1로 그림을 고칠 때 크기를 적지 않으면 모델이 입력한 글을 보고 해상도를 정합니다. 여러 장 중 마지막 그림의 크기를 따르는 기본 설정은 2.0에 해당합니다. [공식 문서](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) (2027-01-01)
- Qwen-Image 3.0 Pro·3.0·2.1 Pro·2.1 Turbo의 그림 생성과 편집에서 URL로 받으면 한 번에 1–6장입니다. b64_json으로 받으려면 동기 호출을 쓰고 n을 1로 지정하세요. 비동기 호출은 URL만 지원합니다. [API 중문](https://help.aliyun.com/zh/model-studio/qwen-image-generation-and-editing-api-reference) · [API 영문](https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference) · [Qwen Cloud 생성](https://docs.qwencloud.com/api-reference/image-generation/qwen-text-to-image) · [Qwen Cloud 편집](https://docs.qwencloud.com/api-reference/image-generation/qwen-image-editing) (2027-01-01)

## 가장 많이 찾는 한도

2026년 12월 26일에 확인한 API 문서의 값입니다. API는 프로그램으로 모델을 부르는 길이고, 사이트나 앱 화면에서 바로 쓰는 웹 앱은 한도가 다를 수 있습니다.

### 영상 모델

참조로 함께 넣을 수 있는 가장 많은 수입니다.

| 모델 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 프롬프트 길이 |
|---|---|---|---|---|
| [Seedance 2.6 · 2.5](models/seedance-2-6.md) | 그림 30 | 그림 30, 영상 10 | 그림 30, 영상 10, 소리 10 | API에서 막는 한도는 못 찾음(중문 500자, 영문 1,000낱말까지 권장). 지몽 · 드리미나 앱은 15,000자에서 막음 |
| [Seedance 2.6-flash · 2.5-flash](models/seedance-2-6-flash.md) | 그림 10 | 그림 10, 영상 5 | 그림 10, 영상 5, 소리 5 | API에서 막는 한도는 못 찾음(중문 500자, 영문 1,000낱말까지 권장). 지몽 · 드리미나 앱은 15,000자에서 막음 |
| [Seedance 2.0 계열](models/seedance-2-0.md) | 그림 9 | 그림 9, 영상 3 | 그림 9, 영상 3, 소리 3 | API에서 막는 한도는 못 찾음(중문 500자, 영문 1,000낱말까지 권장). 지몽 · 드리미나 앱은 4,000자에서 막음 |
| [Kling 4.5 Preview](models/kling-4-5-preview.md) | 그림 9 | 안 됨 | 안 됨 | 영문만 쓰면 52,000자, 영문이 아닌 글만 쓰면 22,000자 |
| [Kling 4.0](models/kling-4-0.md) | 그림 10 | 그림 10, 영상 5 | 그림 10, 영상 2, 목소리 3 (모두 합쳐 15개) | 영문만 쓰면 26,000자, 영문이 아닌 글만 쓰면 11,000자 |
| [HappyWan](models/happywan.md) | 그림 50 | 그림 50, 영상 10 | 그림 50, 영상 10, 소리 10 | 25,000글자. 넘기면 API 작업 실패, 앱은 만들기를 막음 |
| [Muse Video 2](models/muse-video-2.md) | 그림 20 | 그림 20, 영상 5 | 그림 20, 영상 5, 소리 5 | 32,000글자. 넘으면 오류 |
| [MAGI-2](models/magi-2.md) | 그림 10 | 그림 10, 영상 5 | 그림 10, 영상 5, 소리 5 | 중문 API 문서와 프롬프트 가이드 20,000글자, 영문 API 문서 15,000글자 |
| [Gemini Omni 1.2 Flash](models/gemini-omni-1-2-flash.md) | 그림 6 (구글 클라우드 문서는 10) | 그림 6, 영상 3 | 안 됨 | 입력 131,072토큰. 글자 수로 적은 한도는 없음 |
| [MiniMax H3](models/minimax-h3.md) | 그림 9 | 그림 9, 영상 3 | 그림 6, 영상 3, 소리 3 (모두 합쳐 12개) | 7,000자 |
| [PixVerse V7](models/pixverse-v7.md) | 그림 30 | 그림 30, 영상 5 | 그림 30, 영상 5, 소리 5 | 공식 글에서 못 찾음. 너무 길면 오류 |
| [FLUX 3.1 Video](models/flux-3-1-video.md) | 그림 8 | 그림 7, 영상 1 (모두 합쳐 8개. 영상을 늘리면 그림이 그만큼 줄어듦) | 그림 6, 영상 1, 소리 1 (모두 합쳐 8개) | 공식 글에서 못 찾음 |

- 수보다 길이가 먼저 찰 수 있습니다. 넣는 영상은 모두 더해 해피완이 45초, 씨댄스 2.6과 2.5, 클링 4.0, 뮤즈 비디오 2, 마기 2, 픽스버스 V7이 30초, 씨댄스 2.0 계열과 미니맥스 H3이 15초까지입니다.
- 참조를 모두 합친 수의 한도가 따로 있는 모델이 있습니다. 클링 4.0은 15개, 미니맥스 H3은 12개, FLUX 3.1 Video는 8개까지입니다.
- 처음 그림이나 끝 그림을 정해 만들 때 씨댄스, 해피완, 클링 4.5 Preview, 마기 2, 미니맥스 H3, FLUX 3.1 Video(처음 그림만 됨)는 다른 참조를 함께 받지 않습니다.

### 이미지 모델

| 모델 | 참조 그림 | 프롬프트 길이 | 알아 둘 점 |
|---|---|---|---|
| [Gemini Nano Banana 3](models/gemini-nano-banana-3.md) | 14장 | 131,072토큰까지(글, 그림, 영상을 모두 합쳐) | 제미나이 앱은 파일 10개까지(때에 따라 달라짐) |
| [GPT Image 2.6](models/gpt-image-2-6.md) | 16장 | 32,000글자 | 앱의 한도는 못 찾음 |
| [Seedream 5.5](models/seedream-5-5.md) | 10장 | 중문 300자, 영문 600낱말 이하 권장 | 레이어 나누기를 켜면 1장 |
| [Kling Image 4.0](models/kling-image-4-0.md) | 등록한 주체와 합쳐 10개 | 영문 50,000자, 그 밖의 글 21,000자 | 참조가 8개부터는 10,000자와 4,200자 |
| [Qwen-Image-3.0-Pro](models/qwen-image-3-0-pro.md) | 3장 | 4,500토큰 안을 권장 | 이전 모델인 2.1 Pro는 10장 |
| [Wan2.7-Image-Pro](models/wan2-7-image-pro.md) | 9장 | 5,000글자. 넘은 뒷부분을 자름 | 그림을 넣으면 4K가 2K로 줄어듦 |
| [Muse Image 2](models/muse-image-2.md) | 10장 | 공식 글에서 못 찾음 | 같은 그림을 두 번 부르면 두 장으로 셈 |
| [FLUX 3.1 Image](models/flux-3-1-image.md) | 10장 | 공식 글에서 못 찾음 | 마스크를 넣으면 9장 |

## 쓰는 법

1. 웹 화면 맨 위의 찾기에 모델 이름을 넣습니다. 참조를 몇 개까지 넣는지, 프롬프트는 몇 자까지인지 바로 나옵니다.
2. 모델 이름을 눌러 참조를 부르는 법, 하지 말라는 것, 가장 좋은 조건을 읽습니다.
3. 프롬프트 틀을 복사해 대괄호 [ ]를 지우고 그 자리에 내용을 적습니다.
4. 숫자가 중요한 작업이라면 옆에 붙은 주소를 눌러 지금도 같은 값인지 확인합니다. 「앱에서 읽은 값」은 주소를 눌러도 숫자가 바로 보이지 않으니 앱 화면에서 확인해 주세요.

## 파일 안내

| 파일 | 내용 |
|---|---|
| [`index.html`](index.html) | 웹 화면입니다. <https://h1dden404.github.io/ai-video-image-model-guide/>에서 바로 볼 수 있습니다. 내려받아 보려면 이 페이지 위쪽의 초록색 Code 단추에서 Download ZIP을 고르고, 압축을 풀어 `index.html`을 더블클릭합니다. |
| [`models/`](models/) | 모델마다 한 쪽입니다. `.md`는 깃허브에서 바로 읽는 글이고, `.html`은 공식 문장까지 담은 웹 화면입니다. |
| [`data/limits.csv`](data/limits.csv) | 한도 표 14,316줄입니다. 엑셀이나 구글 시트로 열 수 있습니다. |
| [`data/limits.json`](data/limits.json) | 같은 표를 프로그램에서 읽기 좋게 담았습니다. |

표의 열은 `회사`, `모델`, `모델 ID`, `종류`, `방식`, `제공 경로`, `경로 종류`, `항목`, `값`, `숫자`, `단위`, `조건`, `등급`, `출처 종류`, `출처 주소`, `확인한 날`, `재확인`입니다. `방식`에 맞지 않는 항목(글만 넣는 방식의 참조 그림 수 같은 것)은 줄을 두지 않았습니다.

## 모델별 페이지

- 바이트댄스(영상): [Seedance 2.6](models/seedance-2-6.md), [Seedance 2.6-flash](models/seedance-2-6-flash.md), [Seedance 2.5](models/seedance-2-5.md), [Seedance 2.5-flash](models/seedance-2-5-flash.md), [Seedance 2.0](models/seedance-2-0.md), [Seedance 2.0-fast](models/seedance-2-0-fast.md), [Seedance 2.0-mini](models/seedance-2-0-mini.md)
- 클링 AI(영상): [Kling 4.5 Preview](models/kling-4-5-preview.md), [Kling 4.0](models/kling-4-0.md), [Kling 4.0 Flash](models/kling-4-0-flash.md), [Kling 3.0 Omni](models/kling-3-0-omni.md), [Kling O1](models/kling-o1.md)
- 알리바바(영상): [HappyWan](models/happywan.md), [HappyWan Prime](models/happywan-prime.md)
- 메타(영상): [Muse Video 2](models/muse-video-2.md)
- Sand AI(영상): [MAGI-2](models/magi-2.md), [MAGI-2 Preview](models/magi-2-preview.md)
- 구글(영상): [Gemini Omni 1.2 Flash](models/gemini-omni-1-2-flash.md)
- 미니맥스(영상): [MiniMax H3](models/minimax-h3.md)
- 픽스버스(영상): [PixVerse V7](models/pixverse-v7.md)
- 블랙 포레스트 랩스(영상): [FLUX 3.1 Video](models/flux-3-1-video.md)
- 바이트댄스(이미지): [Seedream 5.5](models/seedream-5-5.md), [Seedream 5.0 Pro](models/seedream-5-0-pro.md), [Seedream 5.0 Flash](models/seedream-5-0-flash.md)
- 구글(이미지): [Gemini Nano Banana 3](models/gemini-nano-banana-3.md)
- 오픈AI(이미지): [GPT Image 2.6](models/gpt-image-2-6.md)
- 클링 AI(이미지): [Kling Image 4.0](models/kling-image-4-0.md)
- 알리바바(이미지): [Qwen-Image-3.0-Pro](models/qwen-image-3-0-pro.md), [Qwen-Image-3.0](models/qwen-image-3-0.md), [Qwen-Image-2.1-Pro](models/qwen-image-2-1-pro.md), [Wan2.7-Image-Pro](models/wan2-7-image-pro.md)
- 메타(이미지): [Muse Image 2](models/muse-image-2.md)
- 블랙 포레스트 랩스(이미지): [FLUX 3.1 Image](models/flux-3-1-image.md)

## 한계와 틀린 곳 알리기

값마다 등급을 붙였습니다.

- **공식 문서**: 회사의 API 문서, 안내서, 공식 블로그와 도움말에 적힌 값입니다. 데이터 파일에는 문서와 블로그 · 도움말을 나눠 적었습니다.
- **공식 깃허브**: 회사가 공개한 깃허브 저장소의 안내 글과 코드에 적힌 값입니다.
- **앱에서 읽은 값**: 로그인하지 않고 열리는 앱 웹페이지와 그 코드 파일에 든 값입니다. 화면에 보이는 안내가 아니고, 회사가 한도라고 알린 값도 아닙니다. 예고 없이 바뀔 수 있고, 주소를 눌러도 숫자가 바로 보이지 않습니다.
- **권장**: 넘겨도 막히지 않지만, 공식이 그렇게 하라고 권하는 값입니다.
- **공식 문서인지 확인하지 못함**: 클링 이름으로 공개된 글에 있지만, 클링 공식 페이지에서 그 글로 가는 링크를 찾지 못한 값입니다. Kling 4.5 Preview에만 몇 개 있습니다.
- **공식 글에서 못 찾음**: 값이 없다는 뜻이 아니라, 열어 본 공식 문서에서 찾지 못했다는 뜻입니다.

값을 옮겨 적은 뒤, 공식 문서를 처음부터 다시 열어 한 번 더 맞춰 봤습니다. 값이 있는 12,497줄 가운데 11,890줄은 두 번 모두 맞았습니다.

69줄은 두 번째에 조건이나 등급을 바로잡았습니다. 한도 숫자는 바뀌지 않았습니다.

281줄은 조건을 읽는 방식이 갈렸습니다.

131줄은 두 번째에 페이지가 열리지 않았습니다.

126줄은 2027년 1월 1일에 공식 문서를 다시 보고 고쳤습니다. 이 수는 데이터 파일의 「재확인」 열을 센 것입니다.

이 자료를 만들면서 영상과 그림을 실제로 만들어 보지는 않았습니다.

틀린 값이나 바뀐 값을 찾으면 [이슈](https://github.com/H1dden404/ai-video-image-model-guide/issues)에 모델 이름, 항목, 공식 문서 주소를 적어 알려 주세요.

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

## 라이선스

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.

전문은 [LICENSE](LICENSE)에 있습니다.
