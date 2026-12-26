# Kling O1

각 회사와 관계없는 비공식 정리입니다.

클링의 이전 모델입니다. 참조 영상을 넣으면 넣을 수 있는 그림과 주체가 7개에서 4개로 줄어들고, 참조 영상은 3–10초여야 합니다.

클링 AI, 영상 모델, 2025년 12월 15일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 공식 글에서 못 찾음. 

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/kling-o1.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 2,500자까지입니다. 영문과 중문을 가리지 않습니다. 바라지 않는 것도 이 안에 함께 적을 수 있습니다. 넘으면 어떻게 되는지는 공식 글에 없습니다. | 그림, 등록한 주체, 영상을 @이름으로 부릅니다. 새 소리는 만들지 못하고, 넣은 영상의 원래 소리를 살리거나 소리 없이 나옵니다. 처음 그림도 참조 영상도 없으면 비율 항목을 꼭 채워야 합니다. | 참조 영상이 없으면 그림과 등록한 주체를 합쳐 7개, 영상을 넣으면 4개로 줄어듭니다. 영상은 1개, 3–10초입니다. 처음 그림과 끝 그림을 함께 쓰면 참조 그림과 주체를 더 넣을 수 없습니다. | 몇 장일 때 가장 좋은지는 공식 글에 없습니다. 나오는 길이는 3–10초인데, 처음 그림을 쓰면서 참조 그림도 영상도 넣지 않으면 5초나 10초로만 나옵니다. 영상으로 만든 주체는 쓸 수 없습니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 7장** 그림으로 만든 주체까지 합친 수입니다. [클링](https://kling.ai/document-api/api/video/o1/video-omni) | **그림 4장, 영상 1개** 참조 영상을 넣으면 그림과 주체가 7개에서 4개로 줄어듭니다. 영상은 1개, 3–10초입니다. [클링](https://kling.ai/document-api/api/video/o1/video-omni) | **안 됩니다.** 소리나 목소리를 넣는 항목이 없습니다. 넣은 영상의 원래 소리를 살리거나 소리 없이 나옵니다. [클링](https://kling.ai/document-api/api/video/o1/video-omni) | **처음 · 끝 그림 2장** 처음 그림과 끝 그림을 함께 쓰면 참조 그림과 주체를 더 넣을 수 없습니다. 처음 그림을 쓰면서 참조 그림도 영상도 넣지 않으면 5초나 10초로만 나옵니다. [클링](https://kling.ai/document-api/api/video/o1/video-omni) | 공식 글에서 찾지 못했습니다. |

## 복사해 쓰는 틀

이 모델은 이전 모델이라 한도만 정리했고, 쓰는 법과 틀은 만들지 않았습니다. 새로 만들 때는 [Kling 4.0](kling-4-0.md)을 보세요.

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>클링 API(영문 문서 · kling.ai) (값 29개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 2,500자까지(영문과 중문을 가리지 않습니다) |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 참조 그림 수 | 참조 영상이 없으면 그림과 주체를 합쳐 7개까지, 참조 영상이 있으면 4개까지 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 참조 영상 수 | 1개까지 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 참조 영상 길이(한 개) | 3–10초(두 끝도 됩니다)여야 합니다. 영문 문서의 말은 should입니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 참조 소리 수 | 소리나 목소리를 넣는 항목이 없습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 참조를 모두 합친 수 | 참조 영상이 없으면 그림과 주체를 합쳐 7개까지, 있으면 영상 1개까지에 그림과 주체 4개까지 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상이 없으면: 그림과 주체를 합쳐 7개까지 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상이 있으면: 그림과 주체를 합쳐 4개까지로 줍니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림도 참조 영상도 없으면: 비율 항목을 꼭 채워야 합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림을 쓰면서 참조 그림도 참조 영상도 넣지 않으면: 5초나 10초로만 나옵니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림과 끝 그림을 함께 쓰면: 참조 그림을 더 넣을 수 없고 주체도 쓸 수 없습니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 따라 하기(feature\_video)로 넣으면: 처음 그림은 함께 쓸 수 있지만 끝 그림은 안 됩니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 소리를 바라면: 새 소리를 만들지 못합니다. 넣은 영상의 원래 소리를 살리거나 소리 없이 나옵니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣기(처음 그림이 있어야 합니다) |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 함께 쓸 수 없는 것 | 영상으로 만든 캐릭터 주체(그림으로 만든 주체만 됩니다) |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 50MB 이하 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 넣을 그림 파일 | 가로와 세로 모두 300px 이상, 비율 1:2.5–2.5:1이어야 합니다. 영문 문서의 말은 should입니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 넣을 영상 파일 | mp4 · mov, 200MB 이하, 초당 24–60장 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 넣을 영상 파일 | 가로와 세로 모두 700–2,160px(두 끝도 됩니다)이어야 합니다. 영문 문서의 말은 should입니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 만들 수 있는 길이 | 3–10초(1초 단위). 비우면 5초. 처음 그림을 쓰면서 참조 그림도 참조 영상도 넣지 않으면 5초나 10초만 됩니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 만들 수 있는 해상도 | 720p · 1080p. 비우면 720p |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 초당 프레임 수 | 초당 24장 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 화면 비율 | 16:9 · 9:16 · 1:1. 표의 기본값은 16:9이고, 처음 그림도 참조 영상도 없으면 꼭 골라야 합니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 글에서 그림 · 주체 · 영상을 가리킬 때는 @이름 형식을 씁니다(예 = @image\_1 · @Zhang · @video\_1) |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 글에서 참조를 부르는 법 | 그림과 영상은 id를 안 붙여도 되고, 주체는 id가 꼭 있어야 합니다. id는 한 요청 안에서 겹치면 안 됩니다 |  | 공식 문서 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |
| 공식이 권하는 값 | 한 주체의 이름이 다른 주체의 이름 안에 들어가는 것은 피하라고 합니다(예 = @Zhang과 @ZhangSan) |  | 권장 | [클링](https://kling.ai/document-api/api/video/o1/video-omni) |

</details>

<details><summary>클링 API(중문 문서 · klingai.com) (값 27개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 2,500자까지(영문과 중문을 가리지 않습니다) |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 따로 있는 항목은 없습니다. 바라지 않는 것은 프롬프트 글 안에 함께 적을 수 있습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 참조 그림 수 | 참조 영상이 없으면 그림과 주체를 합쳐 7개까지, 참조 영상이 있으면 4개까지 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 참조 영상 수 | 1개까지 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 참조 영상 길이(한 개) | 3–10초 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 참조 소리 수 | 소리나 목소리를 넣는 항목이 없습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 참조를 모두 합친 수 | 참조 영상이 없으면 그림과 주체를 합쳐 7개까지, 있으면 영상 1개까지에 그림과 주체 4개까지 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상이 없으면: 그림과 주체를 합쳐 7개까지 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상이 있으면: 그림과 주체를 합쳐 4개까지로 줍니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림도 참조 영상도 없으면: 비율 항목을 꼭 채워야 합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림을 쓰면서 참조 그림도 참조 영상도 넣지 않으면: 5초나 10초로만 나옵니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 처음 그림과 끝 그림을 함께 쓰면: 참조 그림을 더 넣을 수 없고 주체도 쓸 수 없습니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 참조 영상을 따라 하기(feature\_video)로 넣으면: 처음 그림은 함께 쓸 수 있지만 끝 그림은 안 됩니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 조건에 따라 달라지는 값 | 소리를 바라면: 새 소리를 만들지 못합니다. 넣은 영상의 원래 소리를 살리거나 소리 없이 나옵니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 함께 쓸 수 없는 것 | 끝 그림만 따로 넣기(처음 그림이 있어야 합니다) |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 함께 쓸 수 없는 것 | 영상으로 만든 캐릭터 주체(그림으로 만든 주체만 됩니다) |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 넣을 그림 파일 | jpg · jpeg · png, 한 장 50MB 이하, 300px 이상, 비율 1:2.5–2.5:1 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 넣을 영상 파일 | mp4 · mov, 200MB 이하, 가로와 세로 700–2,160px, 초당 24–60장 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 만들 수 있는 길이 | 3–10초(1초 단위). 비우면 5초. 처음 그림을 쓰면서 참조 그림도 참조 영상도 넣지 않으면 5초나 10초만 됩니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 만들 수 있는 해상도 | 720p · 1080p. 비우면 720p |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 초당 프레임 수 | 초당 24장 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 화면 비율 | 16:9 · 9:16 · 1:1. 표의 기본값은 16:9이고, 처음 그림도 참조 영상도 없으면 꼭 골라야 합니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 글에서 그림 · 주체 · 영상을 가리킬 때는 @이름 형식을 씁니다(예 = @image\_1 · @Zhang · @video\_1) |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 글에서 참조를 부르는 법 | 그림과 영상은 id를 안 붙여도 되고, 주체는 id가 꼭 있어야 합니다. id는 한 요청 안에서 겹치면 안 됩니다 |  | 공식 문서 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |
| 공식이 권하는 값 | 한 주체의 이름이 다른 주체의 이름 안에 들어가는 것은 피하라고 합니다(예 = @Zhang과 @ZhangSan) |  | 권장 | [클링(중문)](https://klingai.com/document-api/api/video/o1/video-omni) |

</details>

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
