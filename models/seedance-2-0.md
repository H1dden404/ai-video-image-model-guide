# Seedance 2.0

각 회사와 관계없는 비공식 정리입니다.

그림 · 영상 · 소리를 함께 참조하는 길을 연 모델입니다. 15초까지 만들고, 초 단위 시간보다 컷 번호를 잘 따릅니다.

바이트댄스, 영상 모델, 2026년 2월 12일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/seedance-2-0.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | API는 중문 500자, 영문 1,000낱말까지를 권합니다. 넘으면 막히거나 잘린다는 말은 없고, 길면 자세한 것을 놓칠 수 있다고 합니다. 지몽과 드리미나 앱은 2.0에서 4,000자를 넘으면 만들기를 막습니다. | 영문은 Image 1, 중문은 图片1처럼 종류와 번호로 부릅니다. 주인공이 여럿이면 이름표를 하나씩 정해 끝까지 같은 이름으로 부릅니다. 한국어는 받는 말 목록에 없습니다. | API는 그림 9장, 영상 3개, 소리 3개로 모두 15개입니다. 지몽과 드리미나 앱은 모두 12개까지라, 영상 3개면 그림 9장이 그대로 되고 소리 3개까지 더하면 6장으로 줄어듭니다. 영상끼리, 소리끼리 저마다 더해 15초까지이고 소리만 넣을 수는 없습니다. | 한도까지 채우지 말고 모두 4–5개만 넣으라고 권합니다. 인물 그림 1–2장, 장소 그림 1장, 카메라 영상 1개, 소리 1개입니다. 인물은 4명까지가 좋고, 인물의 여러 각도 그림은 권하지 않습니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 초를 못 박지 말고 컷 번호로 나눠 적으라고 합니다. 음악은 ( ), 효과음은 \< \>, 대사는 { }로 묶고, 자막은 영문이 \[ \], 중문이 【 】입니다. 대사는 한 가지 말로 맞춥니다. 한국어는 받는 말 목록에 없습니다. | 참조를 넣지 않는 방식입니다. 길이는 4–15초에서, 비율은 여섯 가지에서 고릅니다. API에서 1080p와 4K는 2.0 기본 모델만 되고, fast와 mini는 720p 까지입니다. 파일은 mp4로만 나옵니다. | 컷 하나에 카메라 움직임은 하나만 두라고 합니다. 짧고 정확한 말로 적고, 결과가 바란 것과 다르면 흐린 말을 또렷한 말로 바꾸고 중요한 것을 앞에 둡니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 글은 비워도 됩니다. 그림을 글에서 부르지 않고, API는 역할 항목(role)에 first\_frame이라고 적거나 아예 적지 않습니다. 한국어는 받는 말 목록에 없습니다. | 처음 그림 1장만 넣습니다. 참조 그림과 영상과 소리는 함께 못 넣습니다. API는 비율을 고를 수 있지만 그림과 다르면 가운데를 기준으로 잘립니다. 지몽과 드리미나 앱은 비율을 고를 수 없고, 여섯 가지 가운데 그림에 맞춘 비율로 보냅니다. | 그림과 가까운 비율을 고르라고 합니다. 화면이 갑자기 늘거나 줄면, 그림을 나올 영상의 화소 크기로 미리 자르고 비율을 adaptive로 두라고 합니다. 또렷하고 좋은 그림을 넣습니다. |
| 처음과 끝 그림→영상 | 「참조→영상」과 같습니다. | 글은 비워도 됩니다. API는 역할 항목(role)에 first\_frame과 last\_frame을 꼭 적습니다. 처음과 끝에 같은 그림을 써도 됩니다. 한국어는 받는 말 목록에 없습니다. | 그림은 처음과 끝 2장뿐입니다. 참조 그림과 영상과 소리는 함께 못 넣습니다. 두 그림의 비율이 다르면 처음 그림이 기준이 되고 끝 그림이 잘립니다. 지몽과 드리미나 앱에서는 비율을 고를 수 없습니다. | 고르는 비율을 올린 그림과 되도록 가깝게 하라고 합니다. 화면이 갑자기 늘거나 줄면 그림을 나올 영상의 화소 크기로 미리 자릅니다. 길이는 4–15초에서 고릅니다. |
| 영상 고치기 | API는 중문 500자, 영문 1,000낱말까지를 권합니다. 지몽과 드리미나 앱에서 2.0 기본 모델에 영상을 넣고 글로 고칠 때는 4,000자까지입니다. 고치기 단추를 누르면 2.5 기본 모델로 넘어가 2,000자까지로 줄어듭니다. | 고칠 영상은 영문 Video 1, 중문 视频1이라고 바로 부릅니다. 앞에 reference나 参考를 붙이면 새로 만드는 일로 잘못 알아들을 수 있다고 합니다. 지울 것과 그대로 둘 것을 함께 적습니다. | API는 고칠 영상까지 세어 영상 3개에 모두 더해 15초, 그림 9장, 소리 3개까지입니다. 2.6이나 2.5와 달리 길이와 비율을 정할 수 있습니다. 지몽과 드리미나 앱에는 2.0의 고치기 항목이 없어, 단추를 누르면 2.5 기본 모델이 맡습니다. | 한도까지 채우지 말라고 권합니다. 고치기에 알맞은 영상 길이나 참조 그림 수는 2.0을 다룬 공식 글에 없습니다. 바꾸지 않을 것도 글에 힘주어 적으라고 합니다. |
| 영상 늘리기 | API는 중문 500자, 영문 1,000낱말까지를 권합니다. 지몽과 드리미나 앱에서 2.0 기본 모델에 영상을 넣고 글로 늘릴 때는 4,000자까지입니다. 늘리기 단추를 누르면 2.5 기본 모델로 넘어가 15,000자까지가 됩니다. | 늘릴 영상은 영문 Video 1, 중문 视频1이라고 바로 부르고, reference나 参考를 붙이지 않습니다. 적지 않으면 보통 원본의 끝부분만 들어가므로, 원본까지 담고 싶으면 글에 그렇게 적습니다. | API는 늘릴 영상까지 세어 영상 3개에 모두 더해 15초까지입니다. 영상 2–3개 사이를 메우면 이어지는 데 필요한 부분만 남고 저절로 잘립니다. 길이는 4–15초에서 고릅니다. 앱의 늘리기 단추는 2.5 기본 모델이 맡습니다. | 한도까지 채우지 말라고 권합니다. 이어 늘리기를 여러 번 겹치면 화질이 떨어질 수 있다고 합니다. 지몽 앱은 고르는 길이를 새로 더할 길이로 맞추라고 합니다. 5초를 늘리려면 길이도 5초로 고릅니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 9장** 그림만 넣으면 9장까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | **그림 9장, 영상 3개** 그림 수는 줄지 않습니다. 영상은 모두 더해 15초까지라, 3개를 다 채우면 하나에 평균 5초까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | **그림 9장, 영상 3개, 소리 3개** 모두 15개를 함께 채울 수 있습니다. 소리도 모두 더해 15초까지이고, 소리만 넣을 수는 없습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) | **처음 · 끝 그림 2장** 처음과 끝 그림을 쓰면 참조 그림, 영상, 소리를 함께 못 넣습니다. 함께 쓰려면 모두 참조로 넣고 글에 어느 그림이 첫 화면인지 적습니다. 비율은 고를 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | 모두 4–5개를 권합니다. 인물 그림 1–2장, 장소 그림 1장, 카메라 영상 1개, 소리 1개입니다. |
| 웹 앱(지몽 · 드리미나) | **그림 9장** 그림만 넣으면 9장까지입니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) | **그림 9장, 영상 3개** 모두 합쳐 12개까지입니다. 그림 9장과 영상 3개면 12개로 꽉 차고, 그림은 줄지 않습니다. 영상은 모두 더해 15초까지입니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) | **그림 6장, 영상 3개, 소리 3개** 12개에서 영상 3개와 소리 3개를 빼면 그림은 6장까지로 줄어듭니다. 영상 3개에 소리 1개면 그림 8장입니다. [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) | **처음 · 끝 그림 2장** 처음과 끝 그림 항목과 참조 항목(全能参考)이 갈려 있어 함께 못 씁니다. 그림, 영상, 소리를 섞으려면 참조 항목으로 들어가야 합니다. [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) | 지몽 2.0 설명서는 화면이나 리듬에 크게 영향을 주는 것부터 올리라고 권합니다. |

## 공식이 말하는 만드는 차례

1. 참조로 만들기 · 고치기 · 늘리기 가운데 무엇인지 정하고 그에 맞는 문장 형식을 고릅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
2. 참조 안의 주인공을 또렷한 특징 두셋으로 정해 이름을 붙이고, 그 이름을 끝까지 씁니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
3. 영상을 「컷 1 · 컷 2 · 컷 3」으로 나눠 사건 차례대로 적습니다. 컷마다 길이를 못 박지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
4. 컷마다 카메라, 주인공의 동작과 표정, 자리, 소리의 차례로 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
5. 끝에 화질 · 화풍 · 제한하는 문구(자막 없음, 로고 없음)를 붙입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)

## 프롬프트의 뼈대

```text
Advanced prompt formula: precise subject + action details + scene/environment + lighting & color tone + camera movement + visual style + image quality + constraints
```

또렷한 주인공 + 자세한 동작 + 장소와 주변 + 빛과 색 + 카메라 움직임 + 화풍 + 화질 + 제한하는 문구. 먼저 누가 무엇을 하는지 못 박고, 그다음 어디인지와 분위기, 그다음 어떻게 찍는지, 끝으로 화풍과 화질과 제한하는 문구로 조입니다. (바이트플러스 공식 틀을 줄여 옮김) [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)

## 영문으로 쓸 때

- 영문은 1,000낱말까지만 씁니다. 길면 모델이 자세한 것을 놓치고 중요한 것만 볼 수 있다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- 한 영상의 대사는 한 가지 말로 맞춥니다. 이름 같은 것을 빼고는 중국어와 영어를 섞지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 대사가 중국어나 영어가 아니면 어느 말인지 꼭 적습니다. 예 = 「says in Japanese {こんにちは}」 [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 글을 쓸 수 있는 말에 한국어는 들어 있지 않습니다. 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어만 적혀 있습니다. 다만 2.0 프롬프트 가이드에는 한국어 대사 예제가 하나 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- 고치기와 늘리기에서는 「reference Video 1」이라고 쓰지 않고 「Video 1」이라고 바로 부릅니다. 참조로 만들기로 잘못 알아듣습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)

## 중문으로 쓸 때

- 중문은 500자까지만 씁니다. 길면 모델이 자세한 것을 놓칠 수 있다고 합니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh)
- 여러 소리로 읽히는 한자, 드문 한자, 닮은 한자는 잘못 읽기 쉽습니다. 소리가 같은 흔한 한자로 바꿔 적습니다(螭龙山 → 吃龙山). [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh)
- 한 영상의 대사는 한 가지 말로 맞추고, 중국어와 영어를 섞지 않습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh)
- 화면에 나올 글자는 흔한 글자를 쓰고, 드문 글자와 특수 기호를 피합니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh)
- 고치기와 늘리기에서는 「参考视频1」이라고 쓰지 않고 「视频1」이라고 바로 부릅니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh)
- @图片1 바로 뒤에 동사나 위치를 나타내는 말을 붙이지 않습니다. 「@图片1 中的女子」처럼 명사를 사이에 둡니다. [볼케이노 문서 파일(중문)](https://asset.ark-doc-resources.cn/files/video-generation/SKILL.md)

## 참조를 넣고 부르는 법

- 참조는 「종류 + 번호」로 부릅니다. 자산 ID로는 부를 수 없습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0)
- 인물은 머리만 나온 얼굴 사진 한 장과 온몸 사진 한 장이면 넉넉합니다. 여러 각도 그림은 권하지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 다만 물건은 여러 각도 그림을 여러 장 넣는 예가 같은 가이드에 있습니다(카메라 세 장). [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 정확해야 하는 참조일수록 글 앞쪽에 둡니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 인물 이름 뒤에 맞는 그림 번호를 늘 붙입니다. 예 = 「Zhang San (corresponding to image 1)」 [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 자리 관계는 긴 글보다 참조 그림으로 보여 줍니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 진짜 사람 얼굴이 든 그림이나 영상은 바로 올릴 수 없습니다. 같은 계정에서 30일 안에 씨댄스나 시드림으로 만든 원본, 준비된 디지털 인물, 본인 확인과 허락을 마친 인물 자산으로 넣습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide)

## 하지 말라는 것

- 초 단위 시간으로 못 박지 않습니다. 결과가 이상해질 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 한도까지 참조를 채우지 않습니다. 화풍이 부딪히고 주인공이 흐려집니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 참조 인물은 4명을 넘기지 않습니다. 사람 수가 틀리거나 겹칩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 컷 하나에 밀기 · 당기기 · 돌기 · 옮기기를 함께 시키지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 전력 질주나 큰 뜀뛰기 같은 센 동작을 피하고, 느리고 이어지는 작은 동작을 먼저 고릅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 대본 전체를 그대로 붙여 넣지 않습니다. 모델이 헷갈립니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 이어 늘리기를 여러 번 겹치지 않습니다. 화질이 떨어지고 얼굴에 얼룩이 생깁니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)

## 가장 좋은 조건

- 참조는 모두 4–5개가 좋다고 합니다. 인물 그림 1–2장, 장소 그림 1장, 카메라 움직임 영상 1개, 소리 1개입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 인물이 많으면 넷까지 묶어 그림을 먼저 만들고, 그 그림들로 영상을 만듭니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 가로 화면으로 만들면 자막이 덜 생깁니다. 세로가 필요하면 나중에 자릅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 처음 그림 방식에서는 그림을 나올 화소 크기에 맞춰 자르고 비율을 adaptive로 둡니다. 화면이 튀는 일을 막습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0)
- 이어 붙일 때는 앞 조각의 끝 6장과 뒤 조각의 첫 1장을 잘라 냅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 감정은 몸으로 드러나는 것으로 바꿔 적습니다. 「슬프다」보다 「고개를 숙이고 어깨가 떨린다」가 낫습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- 목소리를 참조할 때는 목소리의 느낌을 글로도 자세히 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)

## 다른 모델과 다른 점

- 2.0 가운데 화질이 가장 좋습니다. 1080p와 4K는 기본 모델만 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0)
- 2.0은 초 단위 시간을 따르지 않고 컷 번호만 따릅니다. 2.5는 정수 초를 따릅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 2.0은 여러 각도 그림을 권하지 않습니다. 2.5는 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 2.0의 나오는 비율은 여섯 가지뿐입니다. 2.5는 넣는 그림이나 영상에 맞춰 0.4–2.5 사이의 아무 비율이나 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 참조 소리만 넣거나 글과 소리만 넣는 것은 2.0에서 안 됩니다. 2.5와 2.6은 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0)
- 2.0은 영상을 고칠 때도 비율과 길이를 정할 수 있습니다. 2.5와 2.6은 비율이 원본과 같고 길이도 거의 같게 나옵니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- 지몽과 드리미나 앱에서는 2.0의 참조가 모두 12개까지입니다. API는 15개까지입니다. 앱에서는 영상과 소리를 더해 3개까지는 그림 9장이 그대로이고, 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개와 소리 3개를 넣으면 그림은 6장입니다(직접 센 값). [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

첫 줄에는 주인공과 동작과 장소와 빛을 넣습니다. 그다음 컷마다 카메라 움직임 하나, 동작과 표정, 자리, 소리를 넣습니다. 끝줄에는 화풍과 화질과 제한하는 문구를 넣습니다. 초는 적지 않고 컷 번호로만 나눕니다. (바이트플러스 공식 틀을 줄여 옮김)

영문

```text
[Precise subject] [detailed action: body part, range, speed] in [scene and environment], [lighting and color tone].
Shot 1: [one camera movement], [action and expression], [position], [sound].
Shot 2: [one camera movement], [action and expression], [position], [sound].
[Visual style], [image quality]. [Constraints: keep it subtitle-free; do not generate a logo; faces stay stable].
```

중문

```text
[精准主体][动作细节：部位、幅度、速度]，[场景环境]，[光影色调]。
镜头1：[一种运镜]，[动作与表情]，[位置]，[声音]。
镜头2：[一种运镜]，[动作与表情]，[位置]，[声音]。
[视觉风格]，[画质]。[约束条件：保持无字幕、不要生成 Logo、人物面部稳定不变形]。
```

### 참조→영상

첫 줄에서 그림 속 인물을 또렷한 특징 두셋으로 정해 이름을 붙이고, 장소 그림과 카메라 영상이 맡은 일을 적습니다. 그다음 컷마다 카메라 하나와 동작과 소리를 적고, 끝줄에 화풍과 제한하는 문구를 적습니다. (바이트플러스 공식 틀을 줄여 옮김)

영문

```text
Define [2-3 stable features] in Image 1 as [Name A], use Image 2 as the scene reference, and refer to the camera movement in Video 1.
Shot 1: [one camera movement]; [Name A] [action and expression] at [position]; [sound].
Shot 2: [one camera movement]; [Name A] [action]; says {[line]}.
The entire video has [visual style], [lighting], [image quality]. The face remains stable without deformation. The ambient sound blends with Audio 1.
```

중문

```text
将图片1中[2–3个稳定特征]定义为[名字A]，图片2作为场景参考，参考视频1的运镜方式。
镜头1：[一种运镜]，[名字A]在[位置][动作与表情]，[声音]。
镜头2：[一种运镜]，[名字A][动作]，说{[台词]}。
全程[视觉风格]，[光影]，[画质]。人物面部稳定不变形，环境音效与音频1自然融合。
```

### 영상 고치기

바꿀 것 하나와 따라 할 그림을 적고, 움직임과 카메라는 그대로 두라고 적습니다.

영문

```text
Edit Video 1: change only [the thing to change] so that it looks like [the thing in Image 1]. Movement, camera and timing stay the same.
```

중문

```text
编辑视频1：只改[要改的东西]，改成[图片1里的样子]。动作、镜头和节奏都照旧。
```

### 영상 늘리기

원본 다음에 일어날 일을 적습니다. 앞을 만들 때는 before와 之前 을 씁니다. (바이트플러스 공식 틀을 줄여 옮김)

영문

```text
Generate the content after Video 1: [what happens next].
```

중문

```text
生成视频1之后的内容：[接下来发生的事]。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 초 단위 시간을 두고 공식 프롬프트 스킬(sd2-pe)의 두 버전이 반대로 말합니다. 중문판은 「0–3s」 같은 초를 쓰지 말라고 하고, 영문판은 「0–3s, 3–10s」로 나눠 쓰라고 합니다. | 프롬프트 가이드는 중문과 영문 모두 「초 단위는 흔들린다」고 적었으므로 중문판이 맞는 쪽으로 보입니다. 지금 나눠 주는 0.1.0 묶음에서도 영문(9.6KB)은 중문(21.9KB)보다 훨씬 짧아, 영문이 덜 고쳐진 글로 보입니다. | [볼케이노 문서 파일(중문)](https://asset.ark-doc-resources.cn/files/video-generation/SKILL.md) | [볼케이노 문서 그림](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/1a98a5a8685547568ed9ef257ceabe85~tplv-goo7wpa0wc-image.image) |
| 자막을 표시하는 괄호가 다릅니다. 중문은 【】, 영문은 \[\]입니다. | 2.6과 2.5를 다룬 새 영문 안내는 【】 로 적었습니다. 【】 가 최신으로 보입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 카메라 움직임을 다룬 긴 대목(밀기 · 당기기 · 돌기와 컷 나누기 예)이 중문에만 있습니다. 영문은 1.0 버전 가이드의 카메라 대목을 보라고만 합니다. | 중문이 더 새롭고 자세합니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 참조 그림 수의 아래쪽 값이 문서마다 다릅니다. 영문 API 문서는 0–9장, 영문 일반 안내는 1–9장, 중문 일반 안내는 9장입니다. | 그림 없이 영상만 넣는 길이 있으므로 0–9장이 맞는 쪽으로 보입니다. 위쪽 값 9장은 모두 같습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 영상 늘리기의 방향은 2.0 가이드에서는 제대로 맞습니다. 중문 向后延长(원본 다음)을 영문은 Extend forward로 적었습니다. 2.6과 2.5의 영문 안내와는 반대입니다. | 2.0 영문 가이드와 2.5 프롬프트 스킬의 말이 서로 맞습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 인터넷 찾기 도구(web\_search) 항목이 중문 API 문서에만 있습니다. 영문 문서의 항목 목록에는 없습니다. | 두 문서 모두 2.6을 다루는 현재 버전입니다. 중국판 서비스에만 있는 기능으로 보이나, 영문판에서 안 된다는 말도 없습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |  |
| 얼굴이 나온 그림 가운데 받아 주는 것의 범위가 다릅니다. 중문은 Seedream 5.5까지 넣었고, 영문은 5.0 계열만 적었습니다. | 중문이 최신으로 보입니다. Seedream 5.5는 2026년 10월에 나왔습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BytePlus ModelArk API(영문 문서) (값 97개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 중문 500자까지 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 프롬프트 길이 한도 | 영문 1,000낱말까지 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 프롬프트 길이 한도 | 강제 한도 · 섞어 쓸 때 세는 법: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 글이 너무 길면: 글이 길면 모델이 자세한 것을 놓치고 요점만 따라가, 시킨 것이 영상에서 빠질 수 있습니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 길이 한도를 넘기면 | 오류나 잘림: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 글로 쓸 때: 글 끝에 「자막 넣지 않기」 같은 제한하는 문구를 쓰라고 권합니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 네거티브 프롬프트 | 소리를 모두 빼려면: 소리 켜기(generate\_audio)를 false로 두면 소리 없는 영상이 나옵니다. 기본값은 켜짐이고, 켜면 소리는 늘 두 채널 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 0–9장(0장이면 참조 영상이 적어도 1개 있어야 합니다) | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음 그림과 끝 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음과 끝에 같은 그림을 쓰려면: 됩니다. 다만 두 항목에 저마다 넣습니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 0–9장 | 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 0–3개(0개면 참조 그림이 적어도 1장 있어야 합니다) | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 3개까지. 고칠 영상이 꼭 있어야 하니 실제로는 1–3개입니다(하나부터라는 말은 공식 숫자가 아니라 계산한 값입니다) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 3개까지. 늘릴 영상이 꼭 있어야 하니 실제로는 1–3개입니다(하나부터라는 말은 공식 숫자가 아니라 계산한 값입니다) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지(고칠 영상도 더합니다) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지(늘릴 영상도 더합니다) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 소리 수 | 0–3개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 소리 길이 | 한 개에 2–15초, 모두 더해 15초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조를 모두 합친 수 | 15개까지(그림 9 + 영상 3 + 소리 3) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 참조를 모두 합친 수 | 가장 적게: 그림이나 영상이 적어도 하나 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글을 쓰는 말: 한국어는 받는 말 목록에 없습니다. 목록에는 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어가 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 글 끝에 -- 로 붙여 적으면: 틀린 값이 그냥 무시되거나 오류가 날 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 적는 길: 요청 항목에 바로 넣기를 권합니다. 이때는 틀린 값을 오류로 알려 줌 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 10비트 색과 H.265로 나와서, 열리지 않는 재생기가 있을 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 나오는 파일 형식: mp4로만 나옵니다(mov는 넣는 영상으로만 됩니다) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 만들기 요청은 1분에 15번까지, 한꺼번에 돌아가는 일은 1개까지 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-list) |
| 조건에 따라 달라지는 값 | 길이를 -1로 두면: 모델이 4–15초 안에서 정수 초로 알아서 정합니다. 영상 길이는 요금에 영향을 준다고 적혀 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 종류마다 한도가 따로라서 그림 9장 · 영상 3개 · 소리 3개를 함께 채울 수 있습니다(모두 15개) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 한 개에 2–15초이면서 모두 더해 15초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면(참조 수나 길이가 줄어드는지): 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 안 됩니다. 그림이나 영상이 적어도 하나 있어야 합니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글과 참조 소리만 넣으면: 글과 소리만 넣는 것도 안 됩니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 조건에 따라 달라지는 값 | 참조 그림이나 영상에 진짜 사람 얼굴이 있으면: 바로 올릴 수 없습니다. 셋 가운데 하나로 넣음: 정해진 모델로 같은 계정에서 30일 안에 만든 원본 결과물 · 미리 준비된 디지털 인물 · 사용 허락을 받은 실제 인물 자산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 자기 결과물을 다시 넣으면: 같은 계정에서 30일 안에 만든 원본만 받습니다. 씨댄스 2.6 · 2.5 · 2.0 계열의 영상과 그 끝 그림, 그리고 시드림 5.0-lite · 5.0-pro · 5.0-flash가 글로 만든 그림이 해당됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 결과물을 편집하거나 다른 곳에서 가져오면: 받지 않습니다. 다른 곳에서 만든 것이나 다시 편집한 것은 안 되고, 압축하거나 전달한 파일도 막힐 수 있습니다. 얼굴이 없는 결과물에는 이 제한이 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 허락받은 실제 인물을 쓰려면: 본인 확인과 본인의 허락을 거친 뒤 그림 · 영상 · 소리를 올리고, 하나마다 받은 자산 ID로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 넣은 그림에 진짜 사람이 있으면: 막힐 수 있습니다. 넣은 그림에 진짜 사람이 들어 있는 것으로 보이면 나는 오류가 따로 있고, 그림을 바꿔 다시 하라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/error-codes) |
| 조건에 따라 달라지는 값 | 고른 비율이 그림과 다르면: 비율을 고를 수 있으나, 그림과 다르면 그림 가운데를 기준으로 잘립니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면: 처음 그림이 기준이 되고 끝 그림이 알아서 잘립니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 영상 하나를 앞이나 뒤로 늘리면: 보통 원본의 끝부분만 들어감. 원본까지 담고 싶으면 글로 시킬 수 있습니다 | 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 조건에 따라 달라지는 값 | 여러 영상을 이어 한 편으로 만들면: 영상 조각은 3개까지 이을 수 있습니다 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 조건에 따라 달라지는 값 | 영상 2–3개 사이를 메우면: 원본 내용과 새로 만든 내용이 함께 나옵니다 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 조건에 따라 달라지는 값 | 영상 사이를 메울 때 원본이 얼마나 남는지: 앞 조각과 뒤 조각은 이어지는 데 필요한 부분만 남기고 저절로 잘립니다 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 함께 쓸 수 없는 것 | 처음 그림 방식 · 처음과 끝 그림 방식 · 전능 참조(그림 · 영상 · 소리)는 셋 가운데 하나만 쓸 수 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 함께 쓸 수 없는 것 | 참조와 첫 화면을 둘 다 쓰고 싶을 때: 대신하는 길: 전능 참조로 넣고 글에 「이미지 1이 첫 화면」이라고 적으면 비슷하게 됩니다. 똑같이 맞추려면 처음과 끝 그림 방식을 씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 한 장 30MB 아래 / 가로세로 300–6000화소 / 가로 나누기 세로 0.4–2.5 / 요청 전체 64MB까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 그림 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | mp4 · mov / 480p · 720p · 1080p · 4K / 하나 200MB까지 / 초당 24–60장 / 화소 수 407,696–8,295,044 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 영상 하나의 크기: 가로세로 한 개에 300–6000화소 / 가로 나누기 세로 0.4–2.5. 화소 수 한도와 함께 지켜야 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 영상 안의 형식: 화면은 H.264나 H.265, 소리는 mp4 면 AAC · MP3, mov 면 AAC · MP3 · PCM | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 넣는 길: 누구나 열 수 있는 주소(URL)나 자산 ID(asset://…)로만 넣습니다. 그림과 소리와 달리 Base64로는 못 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 소리 파일 | wav · mp3 / 하나 15MB까지 / 요청 전체 64MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 소리 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 디지털 인물 소리의 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 길이 | 4–15초 사이의 정수 초 또는 -1(알아서) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K(기본값 720p) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 해상도 | 480p의 실제 크기: 16:9는 864×496화소, 9:16은 496×864화소 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-list) |
| 초당 프레임 수 | 길이와의 관계: 실제 길이 = 전체 장 수 나누기 24. 알려 주는 길이는 소수점 아래를 버린 값이라 실제와 다를 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 초당 프레임 수 | 장 수로 길이를 정하려면: 이 버전에서는 안 됩니다. 장 수를 적는 항목(frames)을 받는 모델로 1.0-pro와 1.0-pro-fast만 적혀 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(글을 보고 여섯 가운데 고릅니다) · 기본값 adaptive | 참조→영상, 글→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(처음 그림을 보고 고릅니다) · 기본값 adaptive | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(고칠 영상을 보고 고릅니다) · 기본값 adaptive | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(늘릴 영상을 보고 고릅니다) · 기본값 adaptive | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 글→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 소리와 자막을 적을 때: 소리와 글자 표시: 음악 ( ) · 효과음 \< \> · 대사 { } · 자막 \[ \] |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 글에서 참조를 부르는 법 | 대사가 중국어나 영어가 아니면: 어느 말인지 반드시 적습니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 글에서 참조를 부르는 법 | Image 1 · Video 1 · Audio 1처럼 「종류 + 번호」로 부름. 번호는 같은 종류 안에서 넣은 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 글에서 참조를 부르는 법 | 자산 ID로 넣었을 때: 자산 ID(asset-…)로는 글에서 부를 수 없습니다. 이때도 「종류 + 번호」로 부르고, 번호는 같은 종류 안의 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |
| 글에서 참조를 부르는 법 | API 요청에 넣을 때: role 항목에 그림은 reference\_image, 영상은 reference\_video, 소리는 reference\_audio를 반드시 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 글에서 부를 대상(인물 · 소품 · 장면)이 여럿이면: 부를 대상마다 서로 다른 이름표를 하나씩 정하고, 뒤에서도 같은 이름표로 부르라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame으로 정합니다. 이 문서는 role을 적지 않아도 된다고 합니다 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame과 last\_frame으로 정합니다(반드시 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 고칠 영상을 글에서 짚을 때: 「Video 1」처럼 바로 부름. 「reference Video 1」이라고 쓰면 새로 만드는 일로 잘못 알아들을 수 있습니다 | 영상 고치기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 글에서 참조를 부르는 법 | 늘릴 영상을 글에서 짚을 때: 「Video 1」처럼 바로 부름. 「reference Video 1」이라고 쓰면 새로 만드는 일로 잘못 알아들을 수 있습니다 | 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 중문 500자까지 · 영문 1,000낱말까지. 길면 자세한 것을 놓칠 수 있습니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 공식이 권하는 값 | 짧고 정확한 보통 말로 씁니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 결과가 바란 것과 다를 때: 흐린 말을 또렷한 말로 바꾸고, 덜 중요한 것은 지우고, 중요한 것을 앞에 둡니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 초를 못 박지 않고 컷 번호로 나눔(초 단위는 흔들린다고 적힘) | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 컷 하나에 카메라 움직임은 하나만 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 모두 4–5개: 인물 그림 1–2장(얼굴 가까이 · 온몸) + 장소 그림 1장 + 카메라 영상 1개 + 소리 1개 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 한도까지 채우지 말 것 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 참조 인물은 4명까지(넘으면 흔들림) | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 참조 인물이 네 명을 넘으면: 네 명까지 묶어 그림을 먼저 만들고, 그 그림들을 함께 참조로 넣습니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 인물은 얼굴 사진과 온몸 사진이면 넉넉합니다. 여러 각도 그림은 권하지 않습니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide) |
| 공식이 권하는 값 | 또렷하고 좋은 그림을 올립니다(결과에 크게 영향을 줌) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 고르는 비율을 올린 그림의 비율과 되도록 가깝게 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 화면이 갑자기 늘거나 줄면: 그림을 나올 영상의 화소 크기에 맞춰 미리 자르고 비율은 adaptive로 둡니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0) |

</details>

<details><summary>볼케이노 엔진 API(중문 문서) (값 96개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 중문 500자까지 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 프롬프트 길이 한도 | 영문 1,000낱말까지 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 프롬프트 길이 한도 | 강제 한도 · 섞어 쓸 때 세는 법: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 글이 너무 길면: 글이 길면 모델이 자세한 것을 놓치고 요점만 따라가, 시킨 것이 영상에서 빠질 수 있습니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 길이 한도를 넘기면 | 오류나 잘림: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 글로 쓸 때: 글 끝에 「자막 넣지 않기」 같은 제한하는 문구를 쓰라고 권합니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 네거티브 프롬프트 | 소리를 모두 빼려면: 소리 켜기(generate\_audio)를 false로 두면 소리 없는 영상이 나옵니다. 기본값은 켜짐이고, 켜면 소리는 늘 두 채널 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 0–9장(0장이면 참조 영상이 적어도 1개 있어야 합니다) | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음 그림과 끝 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음과 끝에 같은 그림을 쓰려면: 됩니다. 다만 두 항목에 저마다 넣습니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 0–9장 | 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 0–3개(0개면 참조 그림이 적어도 1장 있어야 합니다) | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 3개까지. 고칠 영상이 꼭 있어야 하니 실제로는 1–3개입니다(하나부터라는 말은 공식 숫자가 아니라 계산한 값입니다) | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 3개까지. 늘릴 영상이 꼭 있어야 하니 실제로는 1–3개입니다(하나부터라는 말은 공식 숫자가 아니라 계산한 값입니다) | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(한 개) | 한 개에 2–15초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지(고칠 영상도 더합니다) | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15초까지(늘릴 영상도 더합니다) | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 소리 수 | 0–3개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 소리 길이 | 한 개에 2–15초, 모두 더해 15초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조를 모두 합친 수 | 15개까지(그림 9 + 영상 3 + 소리 3) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 참조를 모두 합친 수 | 가장 적게: 그림이나 영상이 적어도 하나 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 쓰는 말: 한국어는 받는 말 목록에 없습니다. 목록에는 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어가 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 글 끝에 -- 로 붙여 적으면: 틀린 값이 그냥 무시되거나 오류가 날 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 적는 길: 요청 항목에 바로 넣기를 권합니다. 이때는 틀린 값을 오류로 알려 줌 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 10비트 색과 H.265로 나와서, 열리지 않는 재생기가 있을 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 나오는 파일 형식: mp4로만 나옵니다(mov는 넣는 영상으로만 됩니다) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 만들기 요청은 1분에 15번까지, 한꺼번에 돌아가는 일은 1개까지 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/model-list?lang=zh) |
| 조건에 따라 달라지는 값 | 길이를 -1로 두면: 모델이 4–15초 안에서 정수 초로 알아서 정합니다. 영상 길이는 요금에 영향을 준다고 적혀 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 종류마다 한도가 따로라서 그림 9장 · 영상 3개 · 소리 3개를 함께 채울 수 있습니다(모두 15개) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 한 개에 2–15초이면서 모두 더해 15초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면(참조 수나 길이가 줄어드는지): 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 안 됩니다. 그림이나 영상이 적어도 하나 있어야 합니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글과 참조 소리만 넣으면: 글과 소리만 넣는 것도 안 됩니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 그림이나 영상에 진짜 사람 얼굴이 있으면: 바로 올릴 수 없습니다. 셋 가운데 하나로 넣음: 정해진 모델로 같은 계정에서 30일 안에 만든 원본 결과물 · 미리 준비된 디지털 인물 · 사용 허락을 받은 실제 인물 자산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 자기 결과물을 다시 넣으면: 같은 계정에서 30일 안에 만든 원본만 받습니다. 씨댄스 2.6 · 2.5 · 2.0 계열의 영상과 그 끝 그림, 그리고 시드림 5.5 · 5.0-pro · 5.0-flash가 글로 만든 그림이 해당됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 결과물을 편집하거나 다른 곳에서 가져오면: 받지 않습니다. 다른 곳에서 만든 것이나 다시 편집한 것은 안 되고, 압축하거나 전달한 파일도 막힐 수 있습니다. 얼굴이 없는 결과물에는 이 제한이 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 허락받은 실제 인물을 쓰려면: 본인 확인과 본인의 허락을 거친 뒤 그림 · 영상 · 소리를 올리고, 하나마다 받은 자산 ID로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 넣은 그림에 진짜 사람이 있으면: 막힐 수 있습니다. 넣은 그림에 진짜 사람이 들어 있는 것으로 보이면 나는 오류가 따로 있고, 그림을 바꿔 다시 하라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/error-codes?lang=zh) |
| 조건에 따라 달라지는 값 | 고른 비율이 그림과 다르면: 비율을 고를 수 있으나, 그림과 다르면 그림 가운데를 기준으로 잘립니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면: 처음 그림이 기준이 되고 끝 그림이 알아서 잘립니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 영상 하나를 앞이나 뒤로 늘리면: 보통 원본의 끝부분만 들어감. 원본까지 담고 싶으면 글로 시킬 수 있습니다 | 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 조건에 따라 달라지는 값 | 여러 영상을 이어 한 편으로 만들면: 영상 조각은 3개까지 이을 수 있습니다 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 조건에 따라 달라지는 값 | 영상 2–3개 사이를 메우면: 원본 내용과 새로 만든 내용이 함께 나옵니다 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 조건에 따라 달라지는 값 | 영상 사이를 메울 때 원본이 얼마나 남는지: 앞 조각과 뒤 조각은 이어지는 데 필요한 부분만 남기고 저절로 잘립니다 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 함께 쓸 수 없는 것 | 처음 그림 방식 · 처음과 끝 그림 방식 · 전능 참조(그림 · 영상 · 소리)는 셋 가운데 하나만 쓸 수 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 함께 쓸 수 없는 것 | 참조와 첫 화면을 둘 다 쓰고 싶을 때: 대신하는 길: 전능 참조로 넣고 글에 「이미지 1이 첫 화면」이라고 적으면 비슷하게 됩니다. 똑같이 맞추려면 처음과 끝 그림 방식을 씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 한 장 30MB 아래 / 가로세로 300–6000화소 / 가로 나누기 세로 0.4–2.5 / 요청 전체 64MB까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 그림 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | mp4 · mov / 480p · 720p · 1080p · 4K / 하나 200MB까지 / 초당 24–60장 / 화소 수 407,696–8,295,044 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 영상 하나의 크기: 가로세로 한 개에 300–6000화소 / 가로 나누기 세로 0.4–2.5. 화소 수 한도와 함께 지켜야 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 영상 안의 형식: 화면은 H.264나 H.265, 소리는 mp4 면 AAC · MP3, mov 면 AAC · MP3 · PCM | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 넣는 길: 누구나 열 수 있는 주소(URL)나 자산 ID(asset://…)로만 넣습니다. 그림과 소리와 달리 Base64로는 못 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 소리 파일 | wav · mp3 / 하나 15MB까지 / 요청 전체 64MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 소리 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 디지털 인물 소리의 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 길이 | 4–15초 사이의 정수 초 또는 -1(알아서) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K(기본값 720p) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 해상도 | 480p의 실제 크기: 16:9는 864×496화소, 9:16은 496×864화소 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 초당 프레임 수 | 길이와의 관계: 실제 길이 = 전체 장 수 나누기 24. 알려 주는 길이는 소수점 아래를 버린 값이라 실제와 다를 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(글을 보고 여섯 가운데 고릅니다) · 기본값 adaptive | 참조→영상, 글→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(처음 그림을 보고 고릅니다) · 기본값 adaptive | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(고칠 영상을 보고 고릅니다) · 기본값 adaptive | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16에서 고르거나 adaptive(늘릴 영상을 보고 고릅니다) · 기본값 adaptive | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 글→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 소리와 자막을 적을 때: 소리와 글자 표시: 음악 （ ） · 효과음 \< \> · 대사 { } · 자막 【 】 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 대사가 중국어나 영어가 아니면: 어느 말인지 반드시 적습니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 图片1 · 视频1 · 音频1처럼 「종류 + 번호」로 부름. 번호는 같은 종류 안에서 넣은 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 글에서 참조를 부르는 법 | 자산 ID로 넣었을 때: 자산 ID(asset-…)로는 글에서 부를 수 없습니다. 이때도 「종류 + 번호」로 부르고, 번호는 같은 종류 안의 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |
| 글에서 참조를 부르는 법 | API 요청에 넣을 때: role 항목에 그림은 reference\_image, 영상은 reference\_video, 소리는 reference\_audio를 반드시 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 글에서 부를 대상(인물 · 소품 · 장면)이 여럿이면: 부를 대상마다 서로 다른 이름표를 하나씩 정하고, 뒤에서도 같은 이름표로 부르라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame으로 정합니다. 이 문서는 role을 적지 않아도 된다고 합니다 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame과 last\_frame으로 정합니다(반드시 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 고칠 영상을 글에서 짚을 때: 「视频1」처럼 바로 부름. 「参考视频1」이라고 쓰면 새로 만드는 일로 잘못 알아들을 수 있습니다 | 영상 고치기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 늘릴 영상을 글에서 짚을 때: 「视频1」처럼 바로 부름. 「参考视频1」이라고 쓰면 새로 만드는 일로 잘못 알아들을 수 있습니다 | 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 중문 500자까지 · 영문 1,000낱말까지. 길면 자세한 것을 놓칠 수 있습니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 공식이 권하는 값 | 짧고 정확한 보통 말로 씁니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 결과가 바란 것과 다를 때: 흐린 말을 또렷한 말로 바꾸고, 덜 중요한 것은 지우고, 중요한 것을 앞에 둡니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 초를 못 박지 않고 컷 번호로 나눔(초 단위는 흔들린다고 적힘) | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 컷 하나에 카메라 움직임은 하나만 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 모두 4–5개: 인물 그림 1–2장(얼굴 가까이 · 온몸) + 장소 그림 1장 + 카메라 영상 1개 + 소리 1개 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 한도까지 채우지 말 것 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 참조 인물은 4명까지(넘으면 흔들림) | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 참조 인물이 네 명을 넘으면: 네 명까지 묶어 그림을 먼저 만들고, 그 그림들을 함께 참조로 넣습니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 인물은 얼굴 사진과 온몸 사진이면 넉넉합니다. 여러 각도 그림은 권하지 않습니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 또렷하고 좋은 그림을 올립니다(결과에 크게 영향을 줌) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 고르는 비율을 올린 그림의 비율과 되도록 가깝게 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 화면이 갑자기 늘거나 줄면: 그림을 나올 영상의 화소 크기에 맞춰 미리 자르고 비율은 adaptive로 둡니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh) |

</details>

<details><summary>지몽(即梦) 웹 앱 (값 89개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 프롬프트 길이 한도 | 세는 법: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면: 글 속의 @참조 하나를 4자로 계산 | 참조→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 프롬프트 길이 한도 | 전능 참조에 영상을 넣고 글로 고칠 때: 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 프롬프트 길이 한도 | 세는 법 · 전능 참조에 영상을 넣고 글로 고칠 때: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면 · 전능 참조에 영상을 넣고 글로 고칠 때: 글 속의 @참조 하나를 4자로 계산 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 프롬프트 길이 한도 | 전능 참조에 영상을 넣고 글로 늘릴 때: 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 프롬프트 길이 한도 | 세는 법 · 전능 참조에 영상을 넣고 글로 늘릴 때: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면 · 전능 참조에 영상을 넣고 글로 늘릴 때: 글 속의 @참조 하나를 4자로 계산 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 길이 한도를 넘기면 | 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 길이 한도를 넘기면 | 전능 참조에 영상을 넣고 글로 고칠 때: 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 길이 한도를 넘기면 | 전능 참조에 영상을 넣고 글로 늘릴 때: 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 그림 수 | 처음 항목에 1장(끝 항목은 비움) | 처음 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 참조 그림 수 | 처음 항목과 끝 항목에 한 장씩, 모두 2장까지 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 참조 그림 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 9장까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 그림 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 9장까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 3개까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 3개까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 한 개에 2–15.4초 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 지몽 2.5 설명서의 「2.0 계열」 항목: 한 개에 2–15초, 모두 더해 15초까지라고 적고, 실제로는 1.8–15.2초(합 15.2초)까지 받는다고 덧붙입니다 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 참조 영상 길이(한 개) | 전능 참조에 영상을 넣고 글로 고칠 때: 한 개에 2–15.4초 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 전능 참조에 영상을 넣고 글로 늘릴 때: 한 개에 2–15.4초 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15.4초까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(모두 합쳐) | 전능 참조에 영상을 넣고 글로 고칠 때: 모두 더해 15.4초까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(모두 합쳐) | 전능 참조에 영상을 넣고 글로 늘릴 때: 모두 더해 15.4초까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 3개까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 3개까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 길이 | 한 개에 2–15초, 모두 더해 15초까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 길이 | 전능 참조에 영상을 넣고 글로 고칠 때: 한 개에 2–15초, 모두 더해 15초까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 길이 | 전능 참조에 영상을 넣고 글로 늘릴 때: 한 개에 2–15초, 모두 더해 15초까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조를 모두 합친 수 | 12개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조를 모두 합친 수 | 지몽 2.0 설명서의 말: 섞어 넣는 파일은 모두 12개까지 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 참조를 모두 합친 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 12개까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조를 모두 합친 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 12개까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 글에 인터넷 주소(http …)를 적으면: 막힘. 주소를 빼고 다시 넣으라는 알림이 뜸 |  | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 여러 종류를 섞으면: 섞어 넣는 파일은 모두 12개까지 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 안 됩니다. 그림이나 영상이 적어도 하나 있어야 합니다 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 사진 같은 진짜 사람 얼굴이 들어 있으면: 올려도 막혀서 영상이 만들어지지 않습니다(그림과 영상 모두) | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조에 영상을 넣고 글로 고칠 때: 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 고치기 단추를 쓰면: 이 버전이 아니라 Seedance 2.5 기본 모델이 맡음. 2.5 기본 모델의 편집 설정은 고칠 영상 4–30초, 글 2,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 전능 참조에 영상을 넣고 글로 고칠 때: 됩니다. 있는 영상을 넣고 인물 바꾸기 · 지우기 · 보태기를 글로 시킴 | 영상 고치기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조에 영상을 넣고 글로 늘릴 때: 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 늘리기 단추를 쓰면: 이 버전이 아니라 Seedance 2.5 기본 모델이 맡음. 앱 설정에는 늘리기에만 따로 적힌 글 한도와 길이가 없고, 2.5 기본 모델의 보통 설정은 4–30초(96–720장, 초당 24장), 글 15,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산). 지몽 2.5 설명서에는 30초 안의 원본만 늘릴 수 있고 한 번에 4–30초를 더한다고 따로 적혀 있습니다 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 글로 시켜 늘릴 때(전능 참조에서 한다고 콕 집은 말은 없음): 됩니다. 있는 영상을 넣고 글로 시켜 몇 초를 늘리거나 매끄럽게 이을 수 있다고 적힘 | 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 조건에 따라 달라지는 값 | 전능 참조에 영상을 넣고 글로 늘릴 때: 「将@视频1延长 5s」처럼 늘릴 시간을 적고, 고르는 길이는 새로 더할 부분의 길이로 맞춤(5초 늘리려면 5초). 참고로만 보라고 적힌 쓰는 법입니다 | 영상 늘리기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 함께 쓸 수 없는 것 | 처음과 끝 그림 항목 · 전능 참조 항목 가운데 한 번에 하나만 고릅니다. 처음 그림만 넣는 것도 처음과 끝 그림 항목에서 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 함께 쓸 수 없는 것 | 지몽 2.0 설명서의 말: 그림 · 영상 · 소리를 섞으려면 처음과 끝 그림 항목이 아니라 전능 참조로 들어가야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 함께 쓸 수 없는 것 | 전능 참조에 영상을 넣고 글로 고칠 때: 전능 참조 항목을 쓰므로 처음과 끝 그림 항목과는 함께 못 씁니다. 앱은 두 항목 가운데 하나만 고르게 합니다 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 함께 쓸 수 없는 것 | 전능 참조에 영상을 넣고 글로 늘릴 때: 전능 참조 항목을 쓰므로 처음과 끝 그림 항목과는 함께 못 씁니다. 앱은 두 항목 가운데 하나만 고르게 합니다 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 넣을 그림 파일 | 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 그림 파일 | 지몽 2.0 설명서의 말: jpeg · png · webp · bmp · tiff · gif / 한 장 30MB 아래 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 넣을 그림 파일 | 지몽 2.5 설명서의 「2.0 계열」 항목(나중에 나온 글): jpeg · png · webp · bmp · tiff · gif · heic · heif / 한 장 30MB 아래 / 가로세로 한 개에 300화소보다 크고 6000화소보다 작게 / 가로 나누기 세로 0.4보다 크고 2.5보다 작게 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 그림 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 영상 파일 | 하나 크기 50까지(설정에 단위는 안 적힘) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 영상 파일 | 지몽 2.0 설명서의 말(먼저 나온 글): mp4 · mov / 하나 50MB 아래 / 화소 수 409,600–927,408 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 넣을 영상 파일 | 지몽 2.5 설명서의 「2.0 계열」 항목(나중에 나온 글): mp4 · mov / 하나 200MB까지 / 화소 수 409,600–8,295,044 / 초당 24–60장 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 넣을 영상 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 하나 크기 50까지(설정에 단위는 안 적힘) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 영상 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 하나 크기 50까지(설정에 단위는 안 적힘) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 소리 파일 | 지몽 2.5 설명서의 「2.0 계열」 항목(나중에 나온 글): wav · mp3 / 하나 15MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 넣을 소리 파일 | 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 소리 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 소리 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 4–15초(설정은 96–360장, 초당 24장) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 전능 참조에 영상을 넣고 글로 고칠 때: 4–15초(설정은 96–360장, 초당 24장) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 전능 참조에 영상을 넣고 글로 늘릴 때: 4–15초(설정은 96–360장, 초당 24장) | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 해상도 | 전능 참조에 영상을 넣고 글로 고칠 때: 480p · 720p · 1080p · 4K | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 해상도 | 전능 참조에 영상을 넣고 글로 늘릴 때: 480p · 720p · 1080p · 4K | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 초당 프레임 수 | 24장 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 초당 프레임 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 24장 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 초당 프레임 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 24장 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 비율 설정이 adaptive가 아니면(이 버전에는 그런 설정이 없음): 고를 수 없습니다. 앱이 비율 항목을 잠그고, 이 버전이 받는 비율 가운데 넣은 그림에 맞춘 것으로 보냅니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 화면 비율 | 이 버전이 받는 비율: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 전능 참조에 영상을 넣고 글로 고칠 때: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 전능 참조에 영상을 넣고 글로 늘릴 때: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 한 번에 만드는 개수 | 4개까지 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 한 번에 만드는 개수 | 전능 참조에 영상을 넣고 글로 고칠 때: 4개까지 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 한 번에 만드는 개수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 4개까지 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 글에서 참조를 부르는 법 | 부르는 말: @图片1 · @视频1 · @音频1처럼 「@소재 이름」으로 부르고 맡은 일을 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 화면이나 리듬에 가장 크게 영향을 주는 것부터 올립니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-0) |

</details>

<details><summary>드리미나(Dreamina) 웹 앱 (값 80개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 프롬프트 길이 한도 | 세는 법: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면: 글 속의 @참조 하나를 4자로 계산 | 참조→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 프롬프트 길이 한도 | 전능 참조에 영상을 넣고 글로 고칠 때: 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 프롬프트 길이 한도 | 세는 법 · 전능 참조에 영상을 넣고 글로 고칠 때: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면 · 전능 참조에 영상을 넣고 글로 고칠 때: 글 속의 @참조 하나를 4자로 계산 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 프롬프트 길이 한도 | 전능 참조에 영상을 넣고 글로 늘릴 때: 4,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 프롬프트 길이 한도 | 세는 법 · 전능 참조에 영상을 넣고 글로 늘릴 때: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면 · 전능 참조에 영상을 넣고 글로 늘릴 때: 글 속의 @참조 하나를 4자로 계산 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 길이 한도를 넘기면 | 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 길이 한도를 넘기면 | 전능 참조에 영상을 넣고 글로 고칠 때: 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 길이 한도를 넘기면 | 전능 참조에 영상을 넣고 글로 늘릴 때: 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 9장까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 그림 수 | 처음 항목에 1장(끝 항목은 비움) | 처음 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 참조 그림 수 | 처음 항목과 끝 항목에 한 장씩, 모두 2장까지 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 참조 그림 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 9장까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 그림 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 9장까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 수 | 3개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 3개까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 3개까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 한 개에 2–15.4초 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 전능 참조에 영상을 넣고 글로 고칠 때: 한 개에 2–15.4초 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 전능 참조에 영상을 넣고 글로 늘릴 때: 한 개에 2–15.4초 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 15.4초까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(모두 합쳐) | 전능 참조에 영상을 넣고 글로 고칠 때: 모두 더해 15.4초까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(모두 합쳐) | 전능 참조에 영상을 넣고 글로 늘릴 때: 모두 더해 15.4초까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 수 | 3개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 3개까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 3개까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 길이 | 한 개에 2–15초, 모두 더해 15초까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 길이 | 전능 참조에 영상을 넣고 글로 고칠 때: 한 개에 2–15초, 모두 더해 15초까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 길이 | 전능 참조에 영상을 넣고 글로 늘릴 때: 한 개에 2–15초, 모두 더해 15초까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조를 모두 합친 수 | 12개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조를 모두 합친 수 | 드리미나 소개 페이지의 말: 12개까지(그림 9 · 영상 3 · 소리 3 안에서) | 참조→영상 | 공식 문서 | [드리미나](https://dreamina.capcut.com/tools/seedance-2-0) |
| 참조를 모두 합친 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 12개까지 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조를 모두 합친 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 12개까지 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 글→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 여러 종류를 섞으면: 종류별 수를 더해서 12개를 넘길 수 있다고 여기지 말라고 적습니다 | 참조→영상 | 공식 문서 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |
| 조건에 따라 달라지는 값 | 모델의 한도와 드리미나의 한도가 다른 것을 두고: 모델로는 15개까지(그림 9 · 영상 3 · 소리 3)이고, 드리미나 제품 페이지에는 모두 12개까지로 적혀 있습니다. 고른 방식에 뜨는 한도를 따르라고 합니다 | 참조→영상 | 공식 문서 | [드리미나](https://dreamina.capcut.com/seedance/seedance-2-5-vs-seedance-2-0) |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 안 됩니다. 그림이나 영상이 적어도 하나 있어야 합니다 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 처음이나 끝 화면이 중요하면: 고른 모델에 처음 그림 방식이나 처음과 끝 그림 방식이 있으면 그 방식을 직접 고르라고 합니다. 참조로 올린 그림 두 장이 저절로 처음과 끝 화면이 된다고 여기지 말라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조에 영상을 넣고 글로 고칠 때: 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 고치기 단추를 쓰면: 이 버전이 아니라 Seedance 2.5 기본 모델이 맡음. 2.5 기본 모델의 편집 설정은 고칠 영상 4–30초, 글 2,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 글로 시켜 고칠 때(전능 참조에서 한다고 콕 집은 말은 없음): 됩니다. 고른 장면 · 인물 · 동작 · 이야기를 글로 고친다고 적힘 | 영상 고치기 | 공식 문서 | [드리미나](https://dreamina.capcut.com/seedance/seedance-2-5-vs-seedance-2-0) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조에 영상을 넣고 글로 늘릴 때: 영상과 소리를 더해 3개까지는 그림 9장이 그대로입니다. 그보다 많으면 하나에 한 장씩 줄어듭니다. 영상 3개면 9장 그대로, 영상 3개에 소리 1개면 8장, 영상 3개에 소리 3개면 6장(직접 계산: 12 빼기 영상 수 빼기 소리 수, 가장 많아도 9장) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 늘리기 단추를 쓰면: 이 버전이 아니라 Seedance 2.5 기본 모델이 맡음. 늘리기에만 따로 적힌 글 한도와 길이는 없고, 2.5 기본 모델의 보통 설정은 4–30초(96–720장, 초당 24장), 글 15,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 전능 참조에 영상을 넣고 글로 늘릴 때: 됩니다. 공식 2.0 페이지의 예제 글이 「Extend the video.」로 시작합니다 | 영상 늘리기 | 공식 문서 | [드리미나](https://dreamina.capcut.com/tools/seedance-2-0) |
| 함께 쓸 수 없는 것 | 처음과 끝 그림 항목 · 전능 참조 항목 가운데 한 번에 하나만 고릅니다. 처음 그림만 넣는 것도 처음과 끝 그림 항목에서 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 함께 쓸 수 없는 것 | 전능 참조에 영상을 넣고 글로 고칠 때: 전능 참조 항목을 쓰므로 처음과 끝 그림 항목과는 함께 못 씁니다. 앱은 두 항목 가운데 하나만 고르게 합니다 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 함께 쓸 수 없는 것 | 전능 참조에 영상을 넣고 글로 늘릴 때: 전능 참조 항목을 쓰므로 처음과 끝 그림 항목과는 함께 못 씁니다. 앱은 두 항목 가운데 하나만 고르게 합니다 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 넣을 그림 파일 | 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 그림 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 가로 나누기 세로 0.4–2.5(파일 종류와 크기는 설정에 없습니다) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 영상 파일 | 하나 크기 50까지(설정에 단위는 안 적힘) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 영상 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 하나 크기 50까지(설정에 단위는 안 적힘) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 영상 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 하나 크기 50까지(설정에 단위는 안 적힘) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 소리 파일 | 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 소리 파일 | 전능 참조에 영상을 넣고 글로 고칠 때: 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 소리 파일 | 전능 참조에 영상을 넣고 글로 늘릴 때: 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 4–15초(설정은 96–360장, 초당 24장) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 전능 참조에 영상을 넣고 글로 고칠 때: 4–15초(설정은 96–360장, 초당 24장) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 전능 참조에 영상을 넣고 글로 늘릴 때: 4–15초(설정은 96–360장, 초당 24장) | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 해상도 | 전능 참조에 영상을 넣고 글로 고칠 때: 480p · 720p · 1080p · 4K | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 해상도 | 전능 참조에 영상을 넣고 글로 늘릴 때: 480p · 720p · 1080p · 4K | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 초당 프레임 수 | 24장 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 초당 프레임 수 | 전능 참조에 영상을 넣고 글로 고칠 때: 24장 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 초당 프레임 수 | 전능 참조에 영상을 넣고 글로 늘릴 때: 24장 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 비율 설정이 adaptive가 아니면(이 버전에는 그런 설정이 없음): 고를 수 없습니다. 앱이 비율 항목을 잠그고, 이 버전이 받는 비율 가운데 넣은 그림에 맞춘 것으로 보냅니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 화면 비율 | 이 버전이 받는 비율: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 전능 참조에 영상을 넣고 글로 고칠 때: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 전능 참조에 영상을 넣고 글로 늘릴 때: 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 드리미나의 참조 안내(모델과 방식을 콕 집은 말은 없음): 화면에서 참조를 붙이거나 고른 다음, 거기 뜬 이름표(예: Image 1 · Video 1)로 부르고 저마다 맡은 일을 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 한도는 담을 수 있는 수이지 다 채우라는 권장이 아니라고 적습니다 | 참조→영상 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |

</details>

<details><summary>캡컷(CapCut) 앱 (값 22개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 영상 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 2026년 4월 10일 발표 글의 말(앞으로 이렇게 된다는 말): 15초까지 된다고 알림 |  | 공식 문서 | [캡컷](https://www.capcut.com/newsroom/dreamina-seedance-2) |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 2026년 4월 10일 발표 글의 말(앞으로 이렇게 된다는 말): 여섯 가지가 된다고 알림(무엇인지는 안 적힘) |  | 공식 문서 | [캡컷](https://www.capcut.com/newsroom/dreamina-seedance-2) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |

</details>

## 읽은 공식 문서

- [Dreamina-Seedance-2.0 series prompt guide](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide)
- [Doubao-Seedance-2.0 系列提示词指南](https://docs.volcengine.com/docs/ark/seedance-2-0-prompt-guide?lang=zh)
- [Dreamina-Seedance-2.0 series tutorial](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0)
- [Doubao-Seedance-2.0 系列教程](https://docs.volcengine.com/docs/ark/seedance-2-0?lang=zh)
- [Create a video generation task](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- [创建视频生成任务](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh)
- [sd2-pe SKILL.md(공식 프롬프트 스킬의 본문)](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/1a98a5a8685547568ed9ef257ceabe85~tplv-goo7wpa0wc-image.image)
- [sd2-pe SKILL.md](https://asset.ark-doc-resources.cn/files/video-generation/SKILL.md)
- [即梦 Seedance 2.0 使用手册](https://jimeng.jianying.com/tutorials/seedance-2-0)
- [Official Launch of Seedance 2.0(Seed 블로그)](https://seed.bytedance.com/en/blog/official-launch-of-seedance-2-0)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
