# Muse Video 2

각 회사와 관계없는 비공식 정리입니다.

메타가 2026년 12월에 내놓은 영상 모델입니다. 글과 참조 그림, 영상, 소리를 받아 소리가 있는 4–30초 720p 영상을 만들고, 앞 영상을 이어 만들거나 고칠 수도 있습니다.

메타, 영상 모델, 2026년 12월 15일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/muse-video-2.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 32,000글자까지 받고, 넘기면 400 오류로 끝납니다. 참조는 넣은 차례대로 @Image1, @Video1, @Audio1이라고 부르며, 넣지 않은 번호를 부르면 오류가 납니다. | 참조마다 무엇에 쓰는지 적습니다. 처음 나올 때 이름과 번호를 함께 적고 그 뒤로는 이름으로 부르라고 합니다. 중문으로 쓰는 법은 공식 글에 없습니다. | 그림 20장, 영상 5개, 소리 5개까지입니다. 다만 길게 만들수록 넣을 수 있는 그림이 줄어듭니다. 몇 초에 몇 장인지는 공식 글에 없고, 넘으면 오류 글이 알려 준다고 합니다. 넣는 영상은 합쳐 30초까지입니다. | 작은 부분이 중요하면 참조 대상을 10개 안팎으로 줄이라고 합니다. 인물은 여러 각도를 모은 시트로, 목소리 샘플은 10초에서 12초로 넣는 것이 좋습니다. 길이는 10초쯤을 권합니다. |
| 글→영상 | 32,000글자까지 받습니다. 넘기면 잘리지 않고 400 오류로 끝납니다. 말마다 다른 한도는 적혀 있지 않고, 메타 앱의 글자 한도는 공개되지 않았습니다. | 싫은 것의 이름보다 바라는 것을 적으라고 합니다. 말소리나 음악이 없어야 하면 no speech, no music이라고 적습니다. 중문으로 쓰는 법은 공식 글에 없습니다. | 글만 넣는 방식이라 참조는 없습니다. 영상은 4초에서 30초까지 만들 수 있고 720p로만 나옵니다. 길이를 적지 않으면 10초로 만듭니다. | 10초쯤이 가장 좋다고 합니다. 20초를 넘기면 20초 이하로 나눠 이어 만들고, 한 클립에는 또렷한 움직임 하나나 짧은 사건 몇 개만 넣으라고 합니다. |
| 처음 그림→영상 | 32,000글자까지 받고, 넘기면 400 오류로 끝납니다. 처음 그림을 넣는 항목이 따로 없어서, 참조 그림으로 넣은 뒤 그 그림에서 바로 시작한다고 글에 적습니다. | 첫머리에 @Image1에서 바로 시작한다고 적고, 이어서 움직임과 카메라를 적으라고 합니다. 처음 그림과 인물 시트가 어긋나면 그림부터 맞추라고 합니다. | 처음 그림도 참조 그림 20장 안에 들어가고, 길게 만들수록 장 수가 줄어듭니다. 참조 영상 5개, 소리 5개와 함께 넣지 못한다는 말은 공식 글에 없습니다. | 처음 그림은 영상과 같은 비율로 만들라고 합니다. 16:9 영상이면 1280x720입니다. 길이는 10초쯤이 가장 좋다고 합니다. |
| 처음과 끝 그림→영상 | 32,000글자까지 받고, 넘기면 400 오류로 끝납니다. 끝 그림을 넣는 항목도 없어서, 어느 그림에서 시작해 어느 그림에서 끝나는지를 글로 적습니다. | 두 그림 사이에 무엇이 어떻게 바뀌는지 적습니다. 글로 정한 상태와 시각은 안내일 뿐이라, 끝에 뜻밖의 컷이 생기지 않았는지 확인하라고 합니다. | 처음 그림과 끝 그림, 인물 시트가 모두 그림 20장 안에 들어갑니다. 길게 만들수록 장 수가 줄어듭니다. 다른 참조와 함께 쓰지 못한다는 말은 없습니다. | 인물 시트를 쓸 때는 처음과 끝 그림도 같은 원본 그림에서 만들라고 합니다. 공식 예시는 20초 영상에 제품 사진, 시트, 처음 그림, 끝 그림까지 4장을 넣었습니다. |
| 영상 고치기 | 32,000글자까지 받고, 넘기면 400 오류로 끝납니다. 고칠 영상은 글에서 @Video1이라고 부르고, 무엇을 바꿀지 꾸미지 말고 그대로 적습니다. | 이어 만들기로 읽히지 않도록 고치기라고 밝혀 적습니다. 그대로 두라는 말을 겹치면 바뀌지 않은 영상이 나올 수 있습니다. 원래 소리를 남기려면 맨 끝줄에 따로 적습니다. | 고칠 영상이 적어도 하나 있어야 하고, 영상은 5개, 합쳐 30초까지입니다. 넣은 영상도 1초에 0.08달러를 받습니다. 길이와 비율은 원본이 아니라 설정을 따르고, 길게 만들수록 참조 그림이 줄어듭니다. | 영상을 넣기 전에 정확히 24 fps와 나오는 크기에 맞춰야 합니다. 고칠 것을 그대로 한 번 말하고, 소리는 WAV로 넣는 것이 좋다고 합니다. |
| 영상 늘리기 | 32,000글자까지 받고, 넘기면 400 오류로 끝납니다. 앞 영상은 the previous video라고 부릅니다. API 문서 한 곳은 다음 번호의 @Video로 부른다고 적어 서로 다릅니다. | 다음에 일어날 일만 적습니다. 이미 화면에 나온 인물이라도 시트 그림을 매번 다시 넣고, 이어지는 컷에는 앞 영상의 마지막 그림을 붙이지 말라고 합니다. | 앞 영상 하나에 참조 영상 5개, 그림 20장, 소리 5개까지 더할 수 있습니다. 넣은 영상은 모두 합쳐 30초까지이고, 길게 만들수록 그림이 줄어듭니다. 소리를 그대로 베끼는 기능은 함께 못 씁니다. | 적은 횟수로 길게 이으면 소리와 색이 덜 바뀐다고 합니다. 비율은 끝까지 같게 두고, 앞 영상은 한도 안이면 자르지 말고 통째로 넣으라고 합니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 20장** 가장 많아야 20장입니다. 길게 만들수록 줄어듭니다. [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) | **그림 20장, 영상 5개** 영상은 한 개에 4초 이상, 합쳐 30초까지입니다. 영상을 넣어 그림이 줄어든다는 말은 없지만, 길게 만들수록 그림은 줄어듭니다. [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) | **그림 20장, 영상 5개, 소리 5개** 셋을 함께 넣을 수 있습니다. 다만 합친 양이 너무 크면 작업이 실패하는데, 그 숫자는 공식 글에 없습니다. 길게 만들수록 그림은 줄어듭니다. [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) | **처음 · 끝 그림 2장, 그림 18장, 영상 5개, 소리 5개** 처음과 끝 그림도 그림 20장 안에 들어갑니다. 넣는 항목이 따로 없어 글로 정하며, 다른 참조와 함께 넣을 수 있습니다. 길게 만들수록 장 수가 줄어듭니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) | 작은 부분이 중요하면 참조 대상을 10개 안팎으로 줄이고 10초쯤으로 만들라고 합니다. 공식 예시는 20초에 그림 4장, 30초에 그림 2장을 썼습니다. |
| 메타 앱 | **공개된 수가 없습니다.** 그림을 참조로 줄 수 있지만 몇 장까지인지는 공개되지 않았습니다. [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) | **공개된 수가 없습니다.** 영상도 참조로 줄 수 있지만 함께 몇 개까지인지는 공개되지 않았습니다. [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) | **공개된 수가 없습니다.** 앱에서 소리를 참조로 넣는 법은 공식 글에 없습니다. | **공개된 수가 없습니다.** 앱에서 끝 그림을 정하는 법은 공식 글에 없습니다. | 공식 글에서 찾지 못했습니다. |

## 공식이 말하는 만드는 차례

1. 인물마다 여러 각도를 담은 시트 그림부터 만들고, 장면을 만들 때마다 같은 시트를 넣습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
2. 넣은 그림과 영상과 소리를 번호로 부르고, 저마다 무엇에 쓰는지 글로 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
3. 한 컷을 찍듯이 누가, 어디서, 무슨 일을 하고, 카메라가 어떻게 움직이는지 적습니다. 대사는 말하는 사람과 함께 따옴표로 그대로 적습니다. [메타](https://dev.meta.ai/docs/muse-video.md)
4. 이 클립의 이야기에 맞는 길이를 고르고, 30초보다 길면 이어 만들기로 잇습니다. [메타](https://dev.meta.ai/docs/muse-video.md)
5. 나온 영상을 끝까지 봅니다. 뒤쪽이 무너졌으면 좋은 앞부분만 남겨 소리가 쉬는 곳에서 자르고, 나머지만 이어 만들기로 다시 만듭니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
6. 음악 하나로 잇고 싶으면 영상을 다 이어 붙인 뒤에 음악 트랙을 갈아 끼웁니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)

## 프롬프트의 뼈대

```text
Write it like a shot: who, where, what happens, and the camera. Put dialogue in quotes, word for word, with the speaker.
```

한 컷을 찍듯이 누가, 어디서, 무슨 일이 일어나는지, 카메라가 어떻게 하는지를 차례로 적습니다. 대사는 말하는 사람을 밝히고 한 마디도 바꾸지 않은 채 따옴표 안에 적습니다. 공식 가이드에 항목이 정해진 틀은 없고, 이 두 문장이 가장 가까운 뼈대입니다. (메타 공식 틀을 줄여 옮김) [메타](https://dev.meta.ai/docs/muse-video.md)

## 영문으로 쓸 때

- 소리를 그대로 쓰려면 공식이 준 여덟 문장 가운데 하나를 영문 그대로 글의 맨 끝줄에 따로 적습니다. 「Copy the audio from @Audio1 as is.」 같은 문장입니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 말소리가 없기를 바라면 no speech, 음악이 없기를 바라면 no music이라고 적습니다. 음악은 그래도 나올 때가 있으니, 꼭 조용해야 하면 나중에 소리를 갈아 끼웁니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 사람이 아닌 인물에 plush, toy, small이라는 낱말을 쓰면 장난감으로 읽힐 수 있습니다. 뜻한 것이 아니면 빼고, 키를 숫자로 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 배치를 보여 주는 거친 그림을 넣을 때 Blender, render, mannequin, placeholder라는 낱말을 쓰면 마네킹 같은 사람이 나옵니다. a layout이라고만 부릅니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 끊기지 않는 한 컷을 바라면 one continuous shot, no cuts라고 적고, 나온 영상을 확인합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 이어 만들 때 앞 영상은 the previous video라고 부릅니다. 그대로 이어지면 Continue seamlessly, 새 장면이면 Hard cut to로 글을 시작합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)

## 참조를 넣고 부르는 법

- 처음 나올 때 「Maya from @Image1」처럼 이름과 번호를 붙이고, 그 뒤로는 이름으로 부릅니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 인물 그림에는 앞모습과 옆모습과 뒷모습을 담고, 얼굴이 중요하면 얼굴 가까이를 더합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 물건 그림에는 앞, 옆, 뒤, 위를 담고, 무늬와 글자와 재질을 가까이에서 보여 줍니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 여러 각도를 한 장에 모은 시트는 한 장으로 셉니다. 그림 수가 모자랄 때 쓸모가 있습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 장소 그림은 그 장면이 벌어지는 곳이라고 적습니다. 그러지 않으면 포스터나 화면 속 그림으로 나올 수 있습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 참조 영상마다 맡은 컷과 할 일을 하나씩 줍니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 처음 그림과 사이 그림과 끝 그림마다 맡은 일을 적고, 그 사이의 움직임을 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 말하는 사람과 목소리 샘플과 대사를 한 문장에 묶습니다. 대사를 적지 않으면 목소리 샘플에 담긴 말을 따라 할 수 있습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 목소리 샘플을 넣었으면 굵다거나 맑다는 목소리 꾸밈말을 뺍니다. 모델이 본보다 꾸밈말을 따릅니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 목소리가 비슷한 두 사람은 한 클립에 한 사람씩 만들어 잇습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 거친 3D 영상으로 카메라와 자리를 정할 때는 그 영상을 10초 안쪽으로 만들고, 컷마다 3초쯤은 머물게 합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 어려운 고치기나 사람 바꾸기는 한 장면을 이미지 모델로 먼저 고친 뒤, 그 그림을 영상과 함께 넣습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)

## 하지 말라는 것

- 싫은 것의 이름을 적지 않습니다. 적으면 도리어 나올 수 있으니 바라는 것을 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 「나중에 제목을 넣는다」 같은 제작 메모를 글에 적지 않습니다. 화면에 그대로 나옵니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 필요하지 않은 금지 말로 글을 채우지 않습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 남이 준 글을 크게 고쳐 쓰지 않습니다. 많이 고칠수록 결과가 나빠지는 편이라고 합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 고칠 때 「100% 그대로, 이것만」 같은 말을 겹치지 않습니다. 아무것도 바뀌지 않은 영상이 나올 수 있습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 배치용 그림 옆에 회색 배경 인물 시트를 함께 넣지 않습니다. 인물이 덜 닮게 나옵니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 빠르게 달리는 장면에 고정 카메라를 시키지 않습니다. 잘 되지 않는다고 합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 이어지는 컷에는 앞 영상의 마지막 그림을 참조로 붙이지 않습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 한 번 나온 결과만 보고 글이 좋다거나 나쁘다고 정하지 않습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)

## 가장 좋은 조건

- 길이는 10초쯤이 가장 좋다고 합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 20초쯤을 넘기는 이야기는 20초 이하로 나눠 이어 만듭니다. 한 장면에 사건이 많으면 10초쯤으로 나눕니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 작은 부분까지 살려야 하면 참조 대상을 10개 안팎 이하로 줄입니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 한 화면에 사람이 12명쯤을 넘으면 얼굴과 장신구가 바뀌기 쉽습니다. 15명쯤부터는 빠지거나 두 번 나온 사람이 있는지도 봅니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 목소리 샘플은 10–12초로 넣습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 소리는 누르지 않은 WAV로 넣고, 다 만든 뒤 원래 소리를 다시 얹습니다. 48 kHz에 16비트나 24비트를 예로 듭니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 화면 글자는 한 글자도 빠짐없이 따옴표로 적고, 어느 면에 있는지와 읽는 차례까지 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 손에 든 물건을 빠짐없이 적고, 바뀐 것을 컷마다 첫머리에 다시 적습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 어두운 장면은 글만으로는 밝아지기 쉽습니다. 바라는 느낌의 그림을 먼저 만들어 참조로 넣습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 춤처럼 동작을 옮길 때는 여러 번 뽑아 가장 좋은 것을 고릅니다. 나아지는 폭은 4번쯤까지에서 거의 다 나오고, 뽑을 때마다 값이 듭니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)

## 다른 모델과 다른 점

- 그림을 20장까지 받지만, 길게 만들수록 넣을 수 있는 그림이 줄어듭니다. 몇 초에 몇 장인지는 공식 글에 없고, 넘으면 오류 글이 알려 준다고 합니다. [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md)
- 처음 그림과 끝 그림을 넣는 항목이 따로 없어, 참조 그림으로 넣고 글로 정합니다. 그래서 공식 예시처럼 제품 사진과 시트와 처음 그림과 끝 그림을 한 번에 함께 넣을 수 있습니다. [메타](https://dev.meta.ai/docs/cookbook/single-image-product-ad.md)
- 다만 글로 정한 상태와 시각은 안내일 뿐, 정확히 지켜진다는 보장은 없습니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 넣는 영상이 정확히 24 fps이고 나오는 크기와 똑같아야 합니다. 모델이 알아서 맞춰 주지 않고 거절합니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 나오는 영상은 720p 하나뿐입니다. [메타](https://dev.meta.ai/docs/muse-video.md)
- 참조로 넣거나 이어 만들려고 넣은 영상도 1초마다 값을 받습니다. [메타](https://dev.meta.ai/docs/pricing-rate-limits.md)
- 같은 요청을 다시 보내면 다른 영상이 나옵니다. [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- 다 만든 영상은 30일 뒤 지워지므로 그 안에 내려받아야 합니다. [메타](https://dev.meta.ai/docs/muse-video.md)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

누가, 어디서, 무슨 일, 카메라, 대사, 들리는 소리 차례로 채웁니다. 대사는 말하는 사람과 함께 따옴표로 적습니다. 끝의 금지 말은 꼭 바랄 때만 남깁니다. 공식 중문 안내가 없어서 중문 틀은 영문 뼈대를 그대로 옮긴 것입니다.

영문

```text
[WHO: looks, clothes], [WHERE, time of day, light]. [WHAT HAPPENS: one clear action or a short sequence of beats]. [CAMERA: shot size and one move]. [SPEAKER] says: "[EXACT LINE]" We hear [SOUNDS]. [No music. / No speech. only if you want it]
```

중문

```text
[人物：外貌、服装]，[地点、时间、光线]。[发生什么：一个清楚的动作或几个短拍]。[镜头：景别和一个运动]。[说话人]说："[台词原句]" 能听到[声音]。[需要时才写：无音乐。/ 无人说话。]
```

### 참조→영상

참조를 처음 부를 때 이름과 번호를 함께 적고, 끝에 References로 저마다 무엇인지 한 번 더 적습니다. @Image1 같은 번호는 영문 그대로 대소문자까지 맞춥니다. 쓰지 않는 참조 줄은 지웁니다.

영문

```text
[NAME] from @Image1 [ACTION] in the place from @Image2. The whole scene takes place in @Image2. [CAMERA, or: Recreate the camera move of @Video1.] [NAME] speaks with the voice of @Audio1 and says, "[EXACT LINE]" [SOUNDS]. References: @Image1 is [NAME, several views]; @Image2 is the setting; @Video1 is the camera move only; @Audio1 is [NAME]'s voice.
```

중문

```text
@Image1 中的[名字]在 @Image2 的地点[动作]。整个场景发生在 @Image2。[镜头，或：重现 @Video1 的运镜。][名字]用 @Audio1 的声音说："[台词原句]" [声音]。参考：@Image1 是[名字，多角度]；@Image2 是场景；@Video1 只参考运镜；@Audio1 是[名字]的声音。
```

### 처음 그림→영상

첫 문장에서 그 그림으로 바로 시작한다고 말하고, 이어서 일어날 움직임과 카메라를 적습니다. 마지막에 들릴 소리를 적습니다.

영문

```text
The clip opens directly on @Image1. [ACTION that starts from that frame]. [CAMERA MOVE]. One continuous shot, no cuts. [SOUNDS].
```

중문

```text
画面直接从 @Image1 开始。[从这一帧开始的动作]。[镜头运动]。一个连续镜头，不切镜。[声音]。
```

### 처음과 끝 그림→영상

공식 예시의 형식입니다. 처음 그림과 사이 그림과 끝 그림에 저마다 상태와 시각을 붙입니다. 시각은 안내일 뿐이라 나온 영상을 꼭 확인해야 합니다. (메타 공식 틀을 줄여 옮김)

영문

```text
[10]-second continuous shot, [fixed camera]. Open on @Image1 with [STATE A]. [CHANGE], reaching [STATE B] in @Image2 around [5] seconds and ending on @Image3 with [STATE C]. Keep the [SUBJECT] and background consistent. No cuts.
```

중문

```text
[10] 秒连续镜头，[固定机位]。从 @Image1 开始，[状态 A]。[变化过程]，约第 [5] 秒到达 @Image2 的[状态 B]，最后停在 @Image3 的[状态 C]。[主体]和背景保持一致。不切镜。
```

### 영상 고치기

고칠 것을 한 번만 또렷이 적고, 그대로 둘 것은 겹쳐 적지 않습니다. 마지막 줄의 소리 문장은 공식이 정한 영문 그대로 두고, 소리도 바꿀 때는 지웁니다. 길이와 비율 설정은 원본에 맞춥니다.

영문

```text
Edit @Video1, do not continue it. [PLAIN EDIT: what changes, and how it should look]. Keep [THE CAMERA MOVE / THE ACTION]. Keep @Video1's original audio unchanged.
```

중문

```text
编辑 @Video1，不要续写。[直接说明要改什么、改成什么样]。保留[运镜 / 动作]。Keep @Video1's original audio unchanged.
```

### 영상 늘리기

다음에 일어날 일만 적습니다. 화면에 이미 나온 인물이라도 시트 그림을 다시 넣습니다. 앞 영상은 the previous video라고 부릅니다.

영문

```text
Continue seamlessly from the previous video. [NAME] from @Image1 [WHAT HAPPENS NEXT]. [CAMERA]. [NAME] says: "[EXACT LINE]" / for a new shot: Hard cut to [NEW PLACE OR ANGLE]. [WHAT HAPPENS].
```

중문

```text
从 the previous video 无缝继续。@Image1 中的[名字][接下来发生什么]。[镜头]。[名字]说："[台词原句]" / 换新镜头时：硬切到[新地点或新角度]。[发生什么]。
```

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>메타 모델 API(영문 문서 · dev.meta.ai) (값 85개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 1–32,000글자(언어마다 다른 값은 적혀 있지 않습니다 · 빈칸만 있는 글은 400 오류) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 길이 한도를 넘기면 | 오류(400 · 넘긴 항목 이름을 알려 줌) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 네거티브 프롬프트 | 따로 없습니다. 정해지지 않은 항목을 보내면 400 오류 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 그림 수 | 0–20장. 만드는 길이가 길면 이보다 적어짐 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 그림 수 | 처음 그림까지 합쳐 20장(처음 그림도 참조 그림으로 계산합니다). 만드는 길이가 길면 더 적어짐 | 처음 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 그림 수 | 처음 그림은 참조 그림 항목(reference\_images)에 넣습니다 | 처음 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 참조 그림 수 | 처음 · 사이 · 끝 그림까지 합쳐 20장. 만드는 길이가 길면 더 적어짐 | 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 그림 수 | 인물 시트와 처음 · 사이 · 끝 그림이 모두 그림 한도에 들어감 | 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 참조 영상 수 | 0–5개(안 넣어도 됩니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 참조 영상 수 | 고칠 영상을 넣어 1–5개 | 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 참조 영상 수 | 이어 만들 영상 1개(previous\_video) + 참조 영상 5개까지 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 영상 길이(한 개) | 한 개에 4초 이상 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 영상 길이(한 개) | 참조 영상 하나는 30초(720장)까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 영상 길이(한 개) | 이어 만들 영상은 4초 이상. 어느 모델에서나 65초 미만이어야 하고, 기본은 합친 길이 30초 안 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 영상 길이(모두 합쳐) | 이어 만들 영상까지 합쳐 30초 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 참조 소리 수 | 0–5개 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 참조 소리 길이 | 강제 한도는 적혀 있지 않습니다. 목소리 샘플은 10–12초를 권합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 참조를 모두 합친 수 | 종류마다의 수(그림 20 · 영상 5 · 소리 5)만 있고 합친 개수 한도는 적혀 있지 않습니다. 대신 참조 전부가 모델에 다 들어가지 않으면 작업이 실패합니다(이 문서에는 그 크기의 숫자가 없습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 길이를 auto로 보내면: 모델이 글을 보고 길이를 고릅니다. 다만 auto를 받지 않는 모델이면 400 오류이고, 뮤즈 비디오 2가 받는지는 적혀 있지 않습니다 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 비율을 auto로 보내면: 모델이 글을 보고 비율을 고릅니다. auto를 받지 않는 모델이면 400 오류입니다. 뮤즈 비디오 2가 auto를 받는지는 적혀 있지 않습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 가장 이름난 유명인 · 나라 정치인 · 큰 영화사의 이름난 인물이 글이나 참조 그림에 있으면: 막힘. 보낼 때 거절된 참조 그림은 400 오류로, 다 만든 뒤 막힌 영상은 failed로 끝납니다 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 조건에 따라 달라지는 값 | 만드는 길이를 길게 잡으면: 넣을 수 있는 그림 수가 기본 한도 20장보다 줄어듭니다. 이 문서에는 몇 초에 몇 장인지 숫자가 없고, 넘기면 오류 글이 그 요청에서 되는 가장 많은 장 수를 알려 줌 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 공식 광고 예시에서 된 짝(20초 영상): 그림 4장(제품 사진 · 제품 시트 · 처음 그림 · 끝 그림) | 참조→영상, 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/cookbook/single-image-product-ad.md) |
| 조건에 따라 달라지는 값 | 공식 예시에서 된 짝(30초 영상): 그림 2장(인물 시트 두 장) | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/cookbook/keep-characters-on-model.md) |
| 조건에 따라 달라지는 값 | 참조를 모두 합친 양이 너무 크면: 작업이 실패합니다. 픽셀 한도 안에 든 큰 그림은 줄여서 받지만, 참조를 모두 합친 양이 모델이 함께 읽을 수 있는 크기를 넘으면 안 됩니다(이 문서에는 그 크기의 숫자가 없습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 여러 각도를 한 장에 모은 시트나 단체 사진을 넣으면: 한 장으로 계산합니다(네 칸짜리 시트도 한 장) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 조건에 따라 달라지는 값 | 이어 만들 영상(previous\_video)을 참조 영상과 함께 넣으면: 참조 영상 5개 한도에는 안 들어가지만, 넣은 영상 합친 길이 30초에는 들어감 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 참조 영상이나 이어 만들 영상을 넣으면: 넣은 영상 1초마다 0.08달러를 더 냅니다(나온 영상 1초 0.08달러와 따로. 참조 그림과 소리 트랙은 값에 들어 있습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/pricing-rate-limits.md) |
| 조건에 따라 달라지는 값 | 넣은 소리를 그대로 베끼려면: 한 번에 하나만 고르고, 공식이 준 문장을 글의 맨 끝줄에 따로 적습니다. 영상의 소리를 베끼려면 그 영상에 소리가 있어야 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 조건에 따라 달라지는 값 | 참조 영상이 규칙에 어긋나면: 개수 · 넣는 길 · 형식 · 용량 오류는 만들기를 요청할 때 400으로 나옵니다. 주소로 보낸 영상의 초당 장 수 오류와 만든 영상 번호(video\_id)로 보낸 영상의 길이 오류도 그때 400입니다. 그때 형식을 읽어 내지 못한 영상과, 그 밖의 초당 장 수 · 크기 · 길이 · 프레임 수 · 소리 트랙 오류는 작업이 돌 때에야 드러나 failed로 끝날 수 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 넣지 않은 번호를 부르면(그림이 둘인데 @Image3): 400 오류 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 참조를 넣고 글에서 부르지 않으면: 그래도 넣은 차례대로 쓰임 | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 처음 그림과 인물 시트가 서로 어긋나면: 처음 그림이 시트를 이길 수 있으니 그림부터 맞추기 | 처음 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 조건에 따라 달라지는 값 | 글로 처음 · 사이 · 끝 그림과 시각을 정하면: 안내로 쓰일 뿐 정확히 지켜진다는 보장이 없으니, 끝에 뜻밖의 컷이 생기는지 확인하기 | 처음과 끝 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 조건에 따라 달라지는 값 | 고친 영상의 길이와 비율은: 넣은 영상이 아니라 duration과 ratio로 정해짐. 원본과 같게 하려면 영상에 맞춰 적어야 합니다(안 적으면 10초 · 16:9) | 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 조건에 따라 달라지는 값 | 영상 하나를 고치면서 해상도를 안 보내고, 비율도 안 보내거나 auto로 보내면: 어떤 모델은 그 영상의 크기를 그대로 지킴(뮤즈 비디오 2가 그러는지는 적혀 있지 않습니다) | 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 소리를 남기라고 적지 않으면: 소리를 새로 만듭니다. 남기려면 글 끝줄에 「Keep @Video1's original audio unchanged.」 같은 문장을 적습니다 | 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 조건에 따라 달라지는 값 | 고칠 영상과 참조 그림을 함께 넣으면: 이어 만들기로 읽힐 때가 있으니 「restyle @Video1, do not continue it」처럼 고치기라고 밝혀 적기 | 영상 고치기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 조건에 따라 달라지는 값 | 비율을 auto로 보내면: 모델이 글을 보고 비율을 고릅니다. auto를 받지 않는 모델이면 400 오류입니다. 다만 영상 하나를 고칠 때 해상도를 안 보내면, 어떤 모델은 그 영상의 크기를 그대로 지킴. 뮤즈 비디오 2가 auto를 받는지와 크기를 지키는지는 적혀 있지 않습니다 | 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 이어 만든 결과는: 새로 만든 부분만 나옵니다. 앞 영상과 잇는 일은 직접 해야 합니다 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 조건에 따라 달라지는 값 | 이어 만들면서 해상도를 안 보내고, 비율도 안 보내거나 auto로 보내면: 어떤 모델은 앞 영상의 크기를 그대로 지킴(뮤즈 비디오 2가 그러는지는 적혀 있지 않습니다) | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 이어 만들 앞 영상이 규칙에 어긋나면: 크기가 다르거나, 돌림 표시가 있거나, 모르는 · 덜 끝난 · 내 것이 아닌 영상 번호(video\_id)이거나, 길이 한도를 어긴 영상 번호이면 400 오류. 그 밖의 초당 장 수와 길이 오류는 작업이 실패하면서 드러날 수 있습니다 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 조건에 따라 달라지는 값 | 비율을 auto로 보내면: 모델이 글을 보고 비율을 고릅니다. auto를 받지 않는 모델이면 400 오류입니다. 다만 앞 영상을 이어 만들 때 해상도를 안 보내면, 어떤 모델은 앞 영상의 크기를 그대로 지킴. 뮤즈 비디오 2가 auto를 받는지와 크기를 지키는지는 적혀 있지 않습니다 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 함께 쓸 수 없는 것 | 소리를 그대로 베끼라는 줄 + 이어 만들 영상(previous\_video): 작업이 실패합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 함께 쓸 수 없는 것 | 참조 그림 한 항목에 주소와 파일 번호를 같이 적기: 둘 가운데 하나만 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 함께 쓸 수 없는 것 | 참조 영상 한 항목에 주소 · 파일 번호 · 만든 영상 번호를 같이 적기: 셋 가운데 하나만(영상 번호는 같은 프로젝트에서 다 만든 영상만) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 함께 쓸 수 없는 것 | 참조 소리 한 항목에 주소와 파일 번호를 같이 적기: 둘 가운데 하나만 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 넣을 그림 파일 | JPEG · PNG · GIF · WebP · ICO / 한 장 50,000,000바이트까지 / 한 변 16–16,384픽셀(가로세로 비율 한도는 적혀 있지 않습니다) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 넣을 영상 파일 | MP4 · MOV / 정확히 24장(24 fps) / 크기는 나오는 크기 여섯 가지(1280x720 · 720x1280 · 960x720 · 720x960 · 720x720 · 1680x720) 가운데 하나와 똑같이 / 돌림 표시 없이 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 넣을 영상 파일 | 주소로 보내면 하나 50 MiB · 올린 파일이면 하나 192 MiB · 모두 합쳐 640 MiB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 넣을 영상 파일 | 앞 영상도 MP4 · MOV, 정확히 24장(24 fps), 돌림 표시 없이. 크기는 고른 비율의 나오는 크기와 똑같아야 합니다 | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 넣을 소리 파일 | MP3 · WAV · OGG · FLAC · M4A / 모두 합쳐 128 MiB | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 만들 수 있는 길이 | 4–30초(1초 단위 · 안 적으면 10초) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 만들 수 있는 해상도 | 720p 하나뿐(16:9이면 1280x720) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 화면 비율 | 16:9(기본) · 9:16 · 4:3 · 3:4 · 1:1 · 21:9 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 한 번에 만드는 개수 | 1개 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 글에서 참조를 부르는 법 | 부르는 말: @Image1 · @Video1 · @Audio1(대소문자를 가림 · 종류마다 넣은 차례로 1부터) | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 글에서 참조를 부르는 법 | 글에 「Open on @Image1」처럼 적어 그 그림에서 바로 시작한다고 말하기 | 처음 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 글에서 참조를 부르는 법 | 공식 시연의 글: 「Image 1 is the exact first frame and Image 2 is the exact last frame of this shot」 | 처음과 끝 그림→영상 | 공식 문서 | [메타 연구](https://research.meta.ai/blog/muse-video2-and-image2) |
| 글에서 참조를 부르는 법 | 가이드 예시의 글: 「Open on @Image1 … ending on @Image3」 | 처음과 끝 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 글에서 참조를 부르는 법 | 앞 영상은 「the previous video」라고 부르라고 안내합니다. @Video는 참조 영상 항목(reference\_videos)에 넣은 것만 가리킴 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 글에서 참조를 부르는 법 | API 틀에는 앞 영상이 참조 영상 다음 번호의 @Video라고 적힘(참조 영상이 없으면 @Video1) | 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/api-reference/videos/schemas.md) |
| 공식이 권하는 값 | 약 10초가 품질과 지시 따르기에 가장 좋음 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 대사가 없으면 약 13–20초는 한 번에 만들기 | 글→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 약 20초를 넘기면 약 20초 이하로 나누고, 한 장면에 사건이 많으면 약 10초씩 나눠 이어 만들기 | 참조→영상, 글→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 한 클립에 또렷한 움직임 하나나 짧은 사건 몇 개만 | 글→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 대사가 없는 13–29초는 나누지 말고 한 번에 만들기(요리책이 공식 스킬의 말이라며 적은 것) | 참조→영상, 처음과 끝 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/cookbook/single-image-product-ad.md) |
| 공식이 권하는 값 | 작은 부분까지 살려야 하면 서로 다른 대상의 참조를 10개 안팎 이하로 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 인물과 물건은 사진 한 장보다 여러 각도를 담은 시트 그림으로 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 3명부터는 한 사람씩 확인. 12명쯤을 넘으면 얼굴과 장신구가 바뀌기 쉽고, 15명쯤부터는 빠지거나 두 번 나온 사람도 확인 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 배치용 그림 옆에 회색 배경 인물 시트를 함께 넣지 않기(닮음이 약해짐) | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 카메라와 자리를 정하는 거친 3D 영상은 약 10초 이하, 컷마다 약 3초 이상, 만드는 길이는 그 영상 길이를 1초 단위로 반올림해 맞추기 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 목소리 샘플은 10–12초가 가장 잘 맞습니다 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 목소리가 비슷한 두 사람은 한 클립에 한 사람씩 그 목소리 샘플만 넣어 만든 뒤 잇기 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 소리는 WAV가 가장 좋고, 이미 MP3이면 그대로 | 참조→영상, 영상 고치기 | 권장 | [메타](https://dev.meta.ai/docs/muse-video.md) |
| 공식이 권하는 값 | 춤 같은 동작을 옮길 때는 글을 짧게 쓰고 여러 번 뽑아 가장 좋은 것을 고르기(4번쯤까지에서 나아지는 폭이 거의 다 나옵니다) | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 컷마다 참조 하나씩 쓰는 빠른 이야기에서 한 컷이 1.5초쯤이면 한 번에 약 16컷 이하 | 참조→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 처음 그림은 영상과 같은 비율로 만들기(16:9이면 1280x720) | 처음 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/muse-image.md) |
| 공식이 권하는 값 | 인물 시트를 쓸 때는 처음 · 사이 · 끝 그림도 같은 원본 그림에서 만들기 | 처음과 끝 그림→영상 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 고칠 것을 그대로 말하기. 「100% 그대로, 이것만」 같은 말을 겹치면 고쳐지지 않은 영상이 나올 수 있습니다 | 영상 고치기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 인물 시트 그림을 이어 만들 때마다 다시 넣기 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 이어지는 컷이면 앞 영상의 마지막 그림을 참조로 붙이지 않기 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 이어 만들기를 거듭하면 소리가 먹먹해지고 색이 바뀔 수 있습니다. 덜 바뀌게 하려면 적게 길게, 다루기 쉽게 하려면 짧게 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |
| 공식이 권하는 값 | 이어 가는 동안 비율을 바꾸지 않고 앞 영상은 통째로 넣기. 한도보다 길 때만 끝부분을 남겨 자르기 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) |

</details>

<details><summary>Muse Code(메타 코딩 도구 · 영문 문서) (값 35개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 0–20장(안 넣어도 됩니다) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 그림 수 | 처음 그림까지 합쳐 1–20장 | 처음 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 영상 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 고치기와 이어 만들기를 설명하는 절의 값(이 방식을 콕 집은 말은 없음): 한 개에 4초 이상 | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 한 개에 4초 이상 | 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 영상 길이(모두 합쳐) | 고치기와 이어 만들기를 설명하는 절의 값(이 방식을 콕 집은 말은 없음): 한 번 부탁에 모두 30초까지 | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 한 번 부탁에 모두 30초까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 소리 수 | 0–5개 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 구독으로 쓰면: 영상마다 구독의 사용량에서 빠짐. API 키로 쓰면 뮤즈 비디오 2 값을 그대로 냅니다(고치거나 이어 만들 영상 값까지) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 조건에 따라 달라지는 값 | 설명하거나 가르치는 영상, 또는 화면에 글자 · 자료 · 도표 · 앱 화면이 나오는 영상을 만들어 달라고 하면: 뮤즈 비디오 2 대신 코드를 써서 영상을 그려 줌. 다른 길을 바라면 그렇게 말해야 합니다 | 참조→영상, 글→영상, 처음 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 조건에 따라 달라지는 값 | 고치기와 이어 만들기를 설명하는 절의 값(이 방식을 콕 집은 말은 없음) · 내 영상의 초당 장 수나 크기가 맞지 않거나 돌림 표시가 있으면: Muse Code가 ffmpeg로 먼저 바꿔서 넣습니다. ffmpeg는 미리 깔아 두라고 적힘 | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 조건에 따라 달라지는 값 | 내 영상의 초당 장 수나 크기가 맞지 않거나 돌림 표시가 있으면: Muse Code가 ffmpeg로 먼저 바꿔서 넣습니다. ffmpeg는 미리 깔아 두라고 적힘 | 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 조건에 따라 달라지는 값 | 이어 만들면: 음악이 이어 만들 때마다 다시 시작됩니다. 길게 만들 때는 음악 없이 만들고 나중에 넣기 | 영상 늘리기 | 권장 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | PNG · JPEG · GIF · WebP | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 넣을 영상 파일 | 고치기와 이어 만들기를 설명하는 절의 값(이 방식을 콕 집은 말은 없음) · 내 영상 파일을 직접 줄 때: MP4 · MOV / 하나 50 MiB 미만 | 참조→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 내 영상 파일을 직접 줄 때: MP4 · MOV / 하나 50 MiB 미만 | 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 넣을 소리 파일 | WAV만 적혀 있습니다(다른 형식이 되는지는 적혀 있지 않습니다) | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 만들 수 있는 길이 | 4–30초(안 적으면 10초) |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 16:9(기본) · 9:16 · 4:3 · 3:4 · 1:1 · 21:9 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 한 번에 만드는 개수 | 부탁 하나에 한 컷. 영화나 이야기를 부탁하면 여러 컷을 만들어 이어 붙입니다 |  | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 그 그림에서 정확히 시작해 달라고 말로 부탁합니다 | 처음 그림→영상 | 공식 문서 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 글→영상, 처음 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 한 순간을 정밀하게 고치기보다 시간대 · 날씨 · 옷처럼 클립 전체를 바꾸는 고치기가 잘 됩니다 | 영상 고치기 | 권장 | [메타](https://dev.meta.ai/docs/muse-code/video-generation.md) |

</details>

<details><summary>메타 앱(Muse · Meta AI · Vibes) (값 32개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 영상 수 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 더 긴 이야기를 부탁하면: 장면마다 클립을 만들어 이어 붙여 줄 수 있습니다 | 참조→영상, 글→영상 | 공식 문서 | [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 처음 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 올린 영상이 10초보다 길면: 10초로 잘라야 다음으로 넘어감 | 영상 고치기 | 공식 문서 | [메타](https://www.meta.com/help/artificial-intelligence/996454095987249/) |
| 조건에 따라 달라지는 값 | 클립을 늘리면: 움직임 · 빛 · 소리를 이어 새 부분을 만드는 기능이 있습니다 | 영상 늘리기 | 공식 문서 | [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 참조→영상, 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 만드는 클립 하나에 30초까지 | 참조→영상, 글→영상 | 공식 문서 | [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식을 콕 집은 말은 없음): 만드는 클립 하나에 30초까지 | 처음 그림→영상 | 공식 문서 | [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) |
| 만들 수 있는 길이 | 올린 영상을 고칠 때 10초까지(2026-11 중순쯤 고친 도움말 · 뮤즈 비디오 2 이름은 없습니다) | 영상 고치기 | 공식 문서 | [메타](https://www.meta.com/help/artificial-intelligence/996454095987249/) |
| 만들 수 있는 길이 | 공식 글에서 못 찾음 | 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 새 장면을 부탁할 때 그림이나 영상을 참조로 줄 수 있습니다(이 글에는 몇 개까지인지가 없습니다) | 참조→영상 | 공식 문서 | [메타](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 무엇이 있고 어떤 화풍인지 자세히 적기 | 글→영상 | 권장 | [메타](https://www.meta.com/help/artificial-intelligence/1337455336906126/) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 참조→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 「Animate」로 시작해 움직임을 자세히 적기 | 처음 그림→영상 | 권장 | [메타](https://www.meta.com/help/artificial-intelligence/517678174532704/) |
| 공식이 권하는 값 | 빠른 움직임이 적은 영상이 잘 됩니다 | 영상 고치기 | 권장 | [메타](https://www.meta.com/help/artificial-intelligence/996454095987249/) |

</details>

## 읽은 공식 문서

- [Video generation with Muse Video 2](https://dev.meta.ai/docs/muse-video.md)
- [Video Generation Prompting: Best Practices(공식 프롬프트 가이드)](https://dev.meta.ai/docs/skills/muse-video-2-guide.md)
- [Videos schemas(API 틀)](https://dev.meta.ai/docs/api-reference/videos/schemas.md)
- [Create a video](https://dev.meta.ai/docs/api-reference/videos/create-video.md)
- [Pricing and rate limits](https://dev.meta.ai/docs/pricing-rate-limits.md)
- [Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Start creating with Muse Image 2 and Muse Video 2](https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2)
- [Tell Your Story With New Muse Image and Video Features](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/)
- [Keep characters on-model across a multi-shot story](https://dev.meta.ai/docs/cookbook/keep-characters-on-model.md)
- [Make a fast product ad from a single image](https://dev.meta.ai/docs/cookbook/single-image-product-ad.md)
- [Animate an explainer stage by stage](https://dev.meta.ai/docs/cookbook/animate-an-explainer.md)
- [Create videos(Muse Code)](https://dev.meta.ai/docs/muse-code/video-generation.md)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
