# HappyWan Prime

각 회사와 관계없는 비공식 정리입니다.

해피완의 빠른 모델입니다. 할 수 있는 일과 한도는 표준 모델과 같고, 4K와 HDR이 더해집니다. 프롬프트 쓰는 법도 표준 모델과 같은 가이드를 씁니다.

알리바바, 영상 모델, 2026년 12월 7일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

**한국어로 쓸 수 있나요?** 대사와 화면 글자로 쓸 수 있는 언어에 한국어가 있습니다. 프롬프트는 영문과 중문을 받는다고 적혀 있습니다. [알리바바 클라우드](https://www.alibabacloud.com/blog/from-brief-to-final-cut-happywan-is-now-available_603885) [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/happywan-prime.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 공식 문서에서 달라진 점

- HappyWan과 HappyWan Prime API에 25,000글자를 넘겨 보내면 작업이 실패합니다. 결과를 조회하면 output.code에 InvalidParameter가 나옵니다. [알리윈 중문](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) · [알리바바 영문](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) · [Qwen Cloud](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) (2027-01-01)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | 한자 한 자도 영문 글자 하나도 1글자로 셉니다. 25,000글자를 넘기면 API 작업이 실패하고 해피완 앱은 만들기를 막습니다. | 참조마다 무엇을 맡는지 글로 적습니다. 그림, 영상, 소리를 따로 1번부터 세어 중문은 @图1, 영문은 @Image1처럼 부릅니다. 화풍은 참조를 따라가므로, 바꾸고 싶으면 화풍 말을 글에 적습니다. | 그림 50장, 영상 10개, 소리 10개를 따로 세어 모두 70개까지 넣습니다. 영상을 넣어도 그림 수는 줄지 않습니다. 영상끼리 합쳐 45초, 소리끼리 합쳐 45초까지입니다. 처음 그림 항목이나 끝 그림 항목과는 함께 못 씁니다. | 권하는 장 수는 공식 글에 없습니다. 인물 그림은 얼굴이 크게 보이는 것으로 고릅니다. 소리를 배경 음악으로 쓰면 영상 길이를 그 소리 길이에 맞추라고 합니다. 영상을 넣으면 그 길이에도 돈이 듭니다. 4K와 HDR은 Prime에서만 됩니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 대사는 중문이면 「 」로, 영문이면 큰따옴표로 감쌉니다. 중문은 1초에 10글자, 영문은 1초에 5낱말 안으로 적으라고 권합니다. 네거티브 프롬프트 항목이 없어 빼고 싶은 것도 글 안에 적습니다. 영문으로 옮기면 글자 수가 크게 늘어납니다. | 참조를 하나도 넣지 않는 방식입니다. 그림이나 영상이나 소리를 넣으면 다른 방식으로 바뀝니다. 4K는 Prime에서만 되고, 표준 모델에 4K를 넣으면 오류가 납니다. HDR은 4K일 때만 고를 수 있습니다. | 먼저 720P의 짧은 길이로 시험한 뒤 본 규격으로 뽑으라고 권합니다. API로는 480P가 더 쌉니다. 구간마다 그 길이에 담을 만큼만 움직임과 대사를 넣습니다. 권하는 글 길이는 공식 글에 없습니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 글을 비워도 만들어집니다. 글을 적을 때는 「以@图1作为首帧」이나 「Use @Image1 as the first frame」처럼 첫 장면이라고 밝힙니다. 참조에 이미 또렷한 것은 되풀이하지 않아도 됩니다. | 처음 그림 1장만 넣습니다. 다른 참조 그림과 영상과 소리는 함께 못 넣고, 섞으면 오류가 납니다. 함께 쓰고 싶으면 처음 그림 항목 대신 참조 그림으로 넣고, 글에 첫 장면으로 쓴다고 적으면 됩니다. | 비율을 adaptive로 두면 넣은 그림의 비율을 따라갑니다. 그림은 한 변이 240–8000픽셀이고 한 장이 30MB 까지입니다. 바탕이 비치는 그림은 권하지 않습니다. 끝 그림만 넣는 것도 됩니다. 4K와 HDR은 Prime에서만 됩니다. |
| 처음과 끝 그림→영상 | 「참조→영상」과 같습니다. | 글을 비워도 만들어집니다. 글을 적을 때는 처음 그림을 @图1이나 @Image1로, 끝 그림을 @图2나 @Image2로 부릅니다. 화풍은 넣은 그림을 따라가므로, 바꾸고 싶으면 화풍 말을 글에 적습니다. | 처음 그림 1장과 끝 그림 1장을 더해 2장만 넣습니다. 다른 참조 그림과 영상과 소리는 함께 못 넣고, 섞으면 오류가 납니다. Prime에서 4K의 UHD나 DCI 비율이 되는지는 문서끼리 말이 다릅니다. | 비율을 adaptive로 두면 넣은 그림의 비율을 따라갑니다. 두 그림의 비율이 다르면 해피완 앱은 먼저 넣은 그림을 따릅니다. 길이는 2–45초에서 고르고, 안 고르면 모델이 정합니다. 4K와 HDR은 Prime에서만 됩니다. |
| 영상 고치기 | 「참조→영상」과 같습니다. | 바꿀 것과 그대로 둘 것을 함께 적습니다. 고칠 영상도 참조 영상으로 넣고 중문은 @视频1, 영문은 @Video1로 부릅니다. 빼고 싶은 것만 적지 말고 남길 것도 적으라고 합니다. | 고칠 영상이 적어도 1개 있어야 하고, 참고 영상과 합쳐 10개와 45초 안이어야 합니다. 그래서 고칠 영상이 길수록 다른 영상 자리가 줄어듭니다. 그림은 50장까지인데, 모델을 안 밝힌 사이트 고치기 항목에는 1–4장이라고 적혀 있습니다. | 길이와 비율을 고를 수 없습니다. 길이는 -1, 비율은 adaptive로만 둡니다. 넣은 영상보다 0.2초쯤 짧게 나올 수 있습니다. 넣은 영상과 나온 영상에 모두 돈이 드니 짧게 잘라 시험하는 편이 쌉니다. 4K와 HDR은 Prime에서만 됩니다. |
| 영상 늘리기 | 「참조→영상」과 같습니다. | 중문은 뒤로 늘리기가 向后, 앞을 채우기가 向前 입니다. 영문은 forward와 backward가 공식 글끼리 반대로 읽혀서 「after its end」처럼 풀어 적는 쪽이 헷갈리지 않습니다. | 영상만 10개, 합쳐 45초까지 넣습니다. API 참조는 그림과 소리를 못 섞는다고 하고, 프롬프트 가이드와 사이트 안내는 다른 참조와 함께 된다고 해서 서로 다릅니다. 더 새 글인 API 참조를 따릅니다. | 한쪽으로 늘리면 새 조각만 2–45초로 나와 직접 이어 붙여야 합니다. 앞뒤로 함께 늘리면 원래 영상까지 합쳐 45초 안입니다. 비율은 adaptive만 됩니다. 넣은 영상에도 돈이 듭니다. 4K와 HDR은 Prime에서만 됩니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 50장** 그림만 넣으면 50장까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | **그림 50장, 영상 10개** 영상을 넣어도 그림은 50장 그대로입니다. 영상은 10개, 합쳐 45초까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | **그림 50장, 영상 10개, 소리 10개** 모두 더해 70개까지입니다. 소리는 10개, 소리끼리 합쳐 45초까지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | **처음 · 끝 그림 2장** 처음 그림 1장과 끝 그림 1장만 넣습니다. 다른 참조와 섞으면 오류가 납니다. 섞고 싶으면 그 그림을 참조 그림으로 넣고 글에 첫 장면이라고 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | 권하는 장 수는 공식 글에 없습니다. 인물 그림은 얼굴이 크게 보이는 것으로 고르고, 배경 음악을 참조로 쓰면 영상 길이를 그 소리 길이에 맞추라고 합니다. |
| 웹 앱 | **그림 50장** 참조 방식에서 그림을 50장까지 올립니다. [해피완 앱](https://www.happywan.com/) | **그림 50장, 영상 10개** 참조 방식은 그림 50장에 영상 10개, 합쳐 45초까지입니다. 영상 고치기의 입력란에는 그림 1–4장을 참조로 받는다고 적혀 있고, 어느 모델인지는 적혀 있지 않습니다. [해피완 앱(중문)](https://www.happywan.cn/creation) | **그림 50장, 영상 10개, 소리 10개** 모두 더해 70개까지입니다. 소리는 10개, 소리끼리 합쳐 45초까지입니다. [해피완 앱](https://www.happywan.com/) | **처음 · 끝 그림 2장** 처음 그림과 끝 그림을 더해 2장만 넣습니다. 영상과 소리는 못 넣고, 비율은 넣은 그림을 따라가며 바꿀 수 없습니다. [해피완 앱](https://www.happywan.com/) | 한도를 넘으면 겹치거나 없어도 되는 참조부터 빼라고 합니다. 꼭 필요한 인물과 물건과 핵심 장면을 먼저 남깁니다. |

## 공식이 말하는 만드는 차례

1. 먼저 무엇을 만들지 적습니다. 누가 나오고, 어디에 있고, 무슨 일이 벌어지는지입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
2. 참조를 넣었으면 무엇을 그대로 쓰고, 무엇을 바꾸고, 무엇을 무시할지 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
3. 더 다듬고 싶을 때만 카메라, 화풍, 소리, 빼고 싶은 것을 더합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
4. 긴 영상은 컷을 쓰기 전에 이야기를 몇 박자로 나누고, 박자마다 빠르기와 컷 수와 길이를 정합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
5. 컷이 이어지는 자리마다 인물의 모습, 자리, 방향, 눈길, 든 물건, 빛이 맞는지 살핍니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
6. 총 길이와 화면 비율은 글이 아니라 설정에 적습니다. 글에는 장소, 인물, 벌어지는 일, 참조가 맡은 일부터 적습니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
7. 먼저 720P의 짧은 길이로 뽑아 글과 구도를 확인하고, 그다음 바라는 규격으로 뽑습니다. API로 부르면 480P로 더 싸게 시험합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/token-plan-playbook-happywan-45s)
8. 결과가 다르면 참조를 부른 글, 컷과 시간, 빼 달라는 말부터 점검하고 그다음 문제마다 고칩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)

## 프롬프트의 뼈대

```text
Overview + Reference mapping + Overall setup + Shots
```

프롬프트 = 한 문장 줄거리 + 참조마다 맡은 일 + 영상 전체에 걸리는 설정(장소, 인물, 빛과 색, 소리와 금지) + 컷마다의 내용(누가, 무엇을, 카메라, 소리). 짧게 쓸 때는 「주인공 + 장소 + 움직임이나 사건 + 참조(있으면)」만으로 됩니다. (알리윈(중문) 공식 틀을 줄여 옮김) [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)

## 영문으로 쓸 때

- 대사는 큰따옴표로 감싸고, 바로 앞에 누가 어떤 말투로 말하는지 적습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- 화면 자막도 큰따옴표로 감싸므로 대사와 헷갈립니다. 자막이면 화면 어디에 나오는지를 함께 적습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- 영문 대사는 1초에 5낱말을 넘기지 않습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- 프롬프트와 다른 말로 대사를 시키려면 어느 나라 말인지 밝히고, 대사를 그 나라 말로 적습니다. 한국어 대사도 이렇게 합니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- 영상을 늘릴 때 forward와 backward는 문서끼리 뜻이 뒤집혀 있습니다. API 참조의 예제처럼 「after its end」라고 적으면 헷갈리지 않습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference)
- 참조 이름은 올린 차례의 번호 그대로 쓰고 새 이름을 지어 부르지 않습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)

## 중문으로 쓸 때

- 대사는 「 」로 감싸고, 앞에 말하는 사람과 말투를 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 화면에 띄울 자막은 큰따옴표로 감싸고 자리를 적습니다. 대사 표시와 달라서 헷갈리지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 중문 대사는 1초에 10글자를 넘기지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 중국이 아닌 장면이면 대사가 어느 나라 말인지 밝히고, 대사를 그 나라 말로 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 사투리는 이름을 밝힙니다. 광둥말, 민난말, 상하이말은 사투리 글자로 적고, 쓰촨말과 둥베이말과 허난말은 표준 글자에 사투리 낱말을 섞습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 영상을 늘릴 때 向后延长 은 끝 뒤에 잇는 것이고 向前延长 은 앞에 채우는 것입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide)

## 참조를 넣고 부르는 법

- 참조마다 누구 것인지, 무엇만 볼지, 어느 컷에 쓸지를 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 참조가 여럿이거나 한 참조를 여러 일에 쓰면 목록을 따로 만들어 하나씩 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 번호는 종류마다 따로 셉니다. 그림, 영상, 그림, 소리의 차례로 넣었으면 @图1, @视频1, @图2, @音频1입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide)
- 참조에 이미 또렷이 보이는 것은 글로 되풀이하지 않아도 됩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 영상에서 카메라 움직임만 빌릴 때는 몇 초부터 몇 초까지인지 적고, 그 움직임을 글로 다시 적지 않습니다. 글과 영상이 부딪칠 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 처음 그림을 다른 참조와 함께 쓰고 싶으면 처음 그림 항목 대신 참조 그림으로 넣고 「이 그림을 첫 장면으로」라고 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 인물 참조 그림은 얼굴이 크게 보이는 것으로 고릅니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 가까운 컷에는 이목구비가 또렷한 얼굴 그림을 쓰고, 온몸이 움직이는 컷에는 머리부터 신발까지 다 나온 그림을 씁니다. 바탕은 단순하게, 빛은 고르고 부드럽게 합니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 돌아서거나 뒷모습이 나오는 컷이 있을 때만 옆과 뒤 그림을 더합니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 목소리 참조는 한 사람만 말하는 또렷한 녹음으로 넣습니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 여러 각도를 한 장에 모은 그림은 각도끼리 생김새가 어긋나지 않게 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 회색 모형 영상(白模)을 쓰면 어느 색 인형이 어느 참조 그림의 누구인지 이어 줍니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 칸을 나눈 컷 그림(宫格分镜)은 칸마다 그대로 맞추고, 스토리보드(故事板)는 줄거리와 구도만 느슨하게 따릅니다. 둘을 가려서 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 소리 참조는 목소리만 빌릴지, 대사까지 되살릴지, 소리를 그대로 쓸지를 나눠 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 소리를 배경 음악으로 쓰면 영상 길이를 그 소리 길이와 똑같이 맞추라고 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 칸을 나눈 그림은 왼쪽에서 오른쪽, 위에서 아래로 읽습니다. 차례가 다르면 글에 밝힙니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 스토리보드에 번호가 적혀 있으면 그 번호를 따르고, 번호가 없으면 칸을 나눈 그림과 같은 차례로 읽습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 이어지는 핵심 장면이 여럿이면 @图1-@图7이나 @Image1–@Image7처럼 묶어 부를 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 처음 그림과 끝 그림을 함께 넣으면 처음 그림이 @图1, 끝 그림이 @图2입니다. 영문은 @Image1, @Image2입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)

## 하지 말라는 것

- 같은 대사를 두 번 적지 않습니다. 대사는 한 번만 정확히 적고, 빠르기나 힘줄 곳은 따옴표 밖에 적습니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 참조가 한도를 넘으면 억지로 다 넣지 말고, 겹치거나 없어도 되는 것부터 뺍니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 「영화 같다」「아주 극적이다」 같은 말을 쌓지 않습니다. 눈에 보이는 장면으로 바꿔 적습니다. [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- 「사진 같은」「8K」「초사실」 같은 두루뭉술한 화질 말은 줄입니다. 참조를 쓴 영상에서 인공지능 티가 날 때 권하는 처방입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 한 시간 구간에 움직임과 대사를 너무 많이 넣지 않습니다. 움직임이 눌리거나 말이 빨라지거나 대사가 빠질 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 참조 그림에 없는 것이나 그림과 부딪치는 말을 적지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 처음 그림이나 끝 그림 항목을 참조 그림, 영상, 소리 항목과 한 번에 섞지 않습니다. 오류가 납니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- 줄을 서 있는 일(PENDING)을 실패로 보고 다시 보내지 않습니다. 같은 일을 두 번 돌리게 됩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide)
- 바탕이 비치는 PNG는 참조로 넣지 않습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- 명령줄 도구(bl)에 --prime을 붙일 때는 모델 이름을 꼭 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/cli/video)

## 가장 좋은 조건

- 보통 중문 주된 대사는 1초에 4.5글자쯤으로 잡습니다. 연기 지시가 없는 짧은 곁대사만 6글자쯤으로 잡습니다. 1초 10글자는 넘지 않기를 권하는 선입니다. [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md)
- 초 단위 시간은 꼭 맞아야 하는 자리에만 적습니다. 총 길이만 정했으면 컷의 차례와 사건으로 씁니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 간단한 한 컷은 주인공과 장소와 움직임만으로 짧게 쓰고, 인물이나 컷이나 참조가 여럿일 때만 네 부분으로 나눠 씁니다. [해피완 앱](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- 화풍 말은 서로 어울리는 것 1–3개만 골라 맨 앞에 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 간단한 클로즈업은 1초쯤으로 두어도 되고, 넓은 장면이나 여러 사람이 나오는 컷이나 대사가 있는 컷은 넉넉히 줍니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 시간은 0.1초 단위까지 적을 수 있습니다. 보통 움직임은 초 단위로, 꼭 맞아야 하는 자리만 0.1초로 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 카메라 낱말을 먼저 적고, 이어서 화면에 어떻게 보이는지 적습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 살결은 한두 곳만 「살짝」「옅게」로 적습니다. 많이 적으면 땀구멍과 주름과 번들거림이 도드라집니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 회색 모형은 앞뒤와 거리가 또렷한 단순한 도형으로 만듭니다. 팔다리까지 만들려면 움직임이 끝까지 이어져 있어야 합니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- 고칠 영상이 길면 먼저 고칠 부분만 잘라 내고, 낮은 해상도로 짧게 시험합니다. 넣은 영상도 돈을 받기 때문입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/token-plan-playbook-happywan-style-edit)
- 권하는 참조 장 수는 공식 글에 없습니다. 공식 예제를 세어 보니 대부분 그림 1–3장이고, 가장 많은 것이 광고 예제의 16장입니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide)
- 소리에 맞춰 움직이게 하거나 회색 모형을 쓸 때는 길이를 -1(알아서)로 두기를 권합니다. [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE)
- 참조를 넣었다면 글을 비워도 만들어집니다. 그래도 참조마다 맡은 일을 글로 적는 쪽을 권합니다. [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE)

## 다른 모델과 다른 점

- 일이 더 빨리 끝나고, 4K와 HDR을 뽑을 수 있습니다. 나머지 능력은 표준 모델과 같다고 적혀 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- 줄어드는 것은 API 문서에 없습니다. 다만 해피완 앱의 화면 코드에서는 화면에 표시를 그려 고치는 고급 편집이 표준 모델에만 켜져 있습니다. [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js)
- 값 매기는 법이 다릅니다. 표준 모델은 넣은 영상과 나온 영상의 1초 값이 같고, Prime은 넣은 쪽이 싸고 나온 쪽이 비쌉니다. [알리바바 클라우드](https://www.alibabacloud.com/blog/from-brief-to-final-cut-happywan-is-now-available_603885)
- HDR과 UHD 비율과 DCI 비율은 4K로 뽑을 때만 고를 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- 4K를 MOV로 뽑으면 12비트 ProRes 4444로 나옵니다. 워터마크를 켜면 H.265로 다시 압축됩니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- 배포 범위가 미국인 버전(happywan-prime-us)이 따로 있습니다. 미국(버지니아) 지역에서만 쓸 수 있습니다. [알리윈(중문)](https://help.aliyun.com/zh/model-studio/video-generate-edit-model)

## 복사해 쓰는 틀

대괄호 [ ]를 지우고 그 자리에 내용을 적으면 됩니다. 그대로 두어야 하는 대괄호는 틀마다 적었습니다.

### 글→영상

첫 줄에 영상 종류, 누가 어디서 무엇을 하는지, 분위기를 한 문장으로 적습니다. 그다음 영상 전체에 걸리는 장소, 인물, 빛과 색, 소리와 금지를 적습니다. 끝으로 컷마다 시간, 카메라 자리, 움직임, 카메라가 멈추는 곳, 대사와 효과음을 적습니다. 총 길이와 비율은 글이 아니라 설정에 적습니다.

영문

```text
A [video type]: [who] [does what] in [place], [overall tone].
Overall setup
Scene: [location, time, weather, where things stand].
Subject: [age, look, wardrobe, props, voice].
Aesthetics: [1–3 style words first], [light source and direction], [main colors], [materials].
Global controls: [music style, or "no BGM"], [ambience throughout]; [one take / fixed camera / smooth tracking]; no subtitles, no extra people. Keep [face, clothes, props, layout] the same in every shot.
Shot 1 (0:00–0:[05]): [camera position and angle]. [Subject] [action, step by step]. [shot size + camera move + where it ends]. [Speaker] says [tone], "[exact line]" {[sound effect]}.
Shot 2 (0:[05]–0:[10]): [how it cuts from Shot 1]. [action]. [camera]. [sound].
```

중문

```text
一段[视频类型]，[地点]里，[谁][做什么]，整体[调性]。
整体设定
场景：[地点、时间、天气、空间关系]。
主体：[年龄、外貌、服装、道具、音色]。
美学：[一至三个风格词放最前]，[光源与方向]，[主色]，[材质]。
全局控制：[配乐风格，或“无BGM”]，[贯穿全片的环境声]；[一镜到底/固定机位/平稳跟拍]；无字幕，不出现额外人物；[外貌、服装、道具、布局]全片保持一致。
镜头1（0:00–0:[05]）：[拍摄位置与角度]。[主体][动作，按顺序写]。[景别+运镜+停在哪里]。[说话人][语气]说：「[台词原句]」{[音效]}
镜头2（0:[05]–0:[10]）：[与上一镜怎么衔接]。[动作]。[镜头]。[声音]。
```

### 참조→영상

한 문장 줄거리 다음에 참조 목록을 만듭니다. 참조마다 「누구의 무엇만 쓰고, 무엇은 안 쓴다」를 적습니다. 참조에 이미 보이는 것은 되풀이하지 않고, 참조에 없는 설정만 적습니다. 컷에서는 참조 이름을 불러 씁니다. (알리윈(중문) 공식 틀을 줄여 옮김)

영문

```text
A [video type]: [who] [does what] in [place], [overall tone].
Reference mapping
@Image1: [Character A]'s face and hairstyle only. Do not use its clothes or background.
@Image2: the scene layout and materials, for the whole video. Leave out the people in it.
@Video1: only the camera movement from [2] to [5] seconds, used in Shot [2]. Do not use its people, place, or sound.
@Audio1: [Character A]'s speaking voice only. Do not use its words or music.
Overall setup
[scene / subject / aesthetics / global controls that the references do not already show].
Shot 1 (0:00–0:[05]): [camera position]. [Character A] [action]. [camera move]. [dialogue in quotes] {[sound effect]}.
Shot 2 (0:[05]–0:[10]): Reference the camera movement of @Video1. [action]. [sound].
```

중문

```text
一段[视频类型]，[地点]里，[谁][做什么]，整体[调性]。
参考素材
@图1：[角色A]的外貌与发型；不参考原服装和背景。
@图2：场景布局与材质，适用于全片；不沿用图中的行人。
@视频1：只参考第[2]至[5]秒的运镜，用于镜头[2]；不参考人物、场景和原声。
@音频1：[角色A]的说话音色；不使用原台词和音乐。
整体设定
[参考素材没有呈现的场景、主体、美学、全局控制]。
镜头1（0:00–0:[05]）：[拍摄位置]。[角色A][动作]。[运镜]。[说话人][语气]说：「[台词]」{[音效]}
镜头2（0:[05]–0:[10]）：参考@视频1的运镜。[动作]。[声音]。
```

### 처음 그림→영상

그림에 이미 있는 것은 길게 적지 않고, 무엇이 먼저 움직이고 이어서 어떻게 바뀌는지를 차례로 적습니다. 카메라는 어디서 시작해 어디서 멈추는지 적습니다. 작업 종류는 auto, 비율은 adaptive로 둡니다. 다른 참조와 함께 쓰려면 이 방식 대신 참조→영상에서 「@Image1을 첫 장면으로」라고 적습니다.

영문

```text
[What starts to move first], then [what happens next, in order]. The camera [push in / pans / stays fixed] from [start framing] to [end framing]. [Change in light or weather]. {[sound tied to the action]}. Keep [subject, clothes, layout] unchanged. No subtitles.
```

중문

```text
[先动起来的是什么]，随后[按顺序写接下来的变化]。镜头从[起始画面][推/摇/固定]到[结束画面]。[光线或天气的变化]。{[与动作同步的音效]}。[主体、服装、布局]保持不变。无字幕。
```

### 영상 고치기

참조가 맡은 일, 바꿀 대상, 그대로 둘 것을 한 묶음으로 적습니다. 바꿀 대상은 옷이나 자리처럼 하나로 가려지는 말로 부릅니다. 언제 바꿀지는 시간, 컷 번호, 화면 속 사건 가운데 하나로 적습니다. 비율은 adaptive, 길이는 -1로 둡니다. (알리윈(중문) 공식 틀을 줄여 옮김)

영문

```text
Edit @Video1. From [0]s to [5]s, replace [the person in the green T-shirt on the left] with [the middle-aged man in a suit] from @Image1. Keep the camera movement, actions, cuts, dialogue, and everything else the same. Do not add text or watermarks.
```

중문

```text
编辑@视频1。[0–5秒]，将[左边穿绿色T恤的人]换成@图1中[穿西装的中年男人]。保持原片的运镜、动作、切点、台词和其他内容不变。不添加文字和水印。
```

### 영상 늘리기

어느 쪽으로 몇 초를 잇는지 먼저 적고, 이어서 벌어질 일을 원래 영상의 끝 장면에 맞게 적습니다. 한쪽으로 늘리면 새 조각만 나오니 이어 붙이기는 따로 합니다. 앞뒤로 함께 늘리면 이은 한 편이 나오고 길이 항목은 합친 길이를 뜻합니다.

영문

```text
Continue @Video1 after its end for [5] seconds. First [event], then [event]. Same people, same place, same camera speed; let the sound run on without a gap.
```

중문

```text
向后延长 @视频1 [5]秒。先[事件]，再[事件]。人还是那些人，地点和镜头速度不变，声音不断开。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 참조를 부르는 형식이 다릅니다. 중문 API 참조는 띄어쓰기 없이 图1, 영문 API 참조는 한 자리 띄운 Image 1로 적습니다. 사용 안내와 프롬프트 가이드는 두 말 모두 @ 를 붙여 @图1, @Image1로 붙여 씁니다. 두 형식은 같은 것을 가리킵니다. 공식 예제 안에는 〈视频1〉, {{@视频1}}, @参考图12 같은 형식도 섞여 있습니다. | 둘 다 2026-12-25에 고쳐 최신과 헌것이 없습니다. 글에는 사용 안내의 형식(@图1, @Image1)을 쓰면 두 말에서 통합니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 영상을 뒤로 잇는 말이 영문에서 뒤집혀 있습니다. 영문 안내서는 끝 뒤에 잇는 것을 backward라고 하고, 영문 프롬프트 가이드(「Extend @Video1 forward」)와 큐원클라우드 API 예제(「Extend Video 1 forward」)는 같은 것을 forward라고 합니다. 중문은 向后(끝 뒤)와 向前(앞)으로 한결같습니다. | 영문 안내서(2026-12-24)가 가장 최신 문서이지만 혼자 반대로 씁니다. 공식 스킬(2026-12-07)도 forward를 끝에서 이어 가는 것으로 씁니다. 헷갈리지 않게 API 참조(2026-12-25)의 예제처럼 「after its end」로 적습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 대사 표시가 다릅니다. 중문은 「 」, 영문은 큰따옴표입니다. 영문은 자막도 큰따옴표라서 자리를 함께 적어야 갈립니다. | 중문 2026-12-10, 영문 2026-12-11로 거의 같은 때의 글입니다. 말마다 정해 둔 형식을 따릅니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 글자 한도가 적힌 자리가 다릅니다. 영문 프롬프트 가이드에는 25,000글자와 세는 법이 적혀 있고, 중문 프롬프트 가이드에는 없어서 API 참조를 봐야 합니다. 값은 같습니다. | 중문과 영문 API 참조 모두 25,000글자를 넘기면 작업이 실패한다고 안내합니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 그림에서 시작하는 영상에 4K의 UHD나 DCI 비율을 쓸 수 있는지가 다릅니다. 중문과 영문 API 참조는 고른 비율로 나온다고 하고, 큐원클라우드 API 문서는 표 아래 글에서 못 한다고 적었습니다. 같은 페이지의 항목 설명에는 된다고 적혀 있어 두 설명이 서로 다릅니다. | 중문과 영문 API 참조는 2026-12-25에 고쳤고 큐원클라우드 문서는 고친 날이 없습니다. 날짜가 있는 쪽, 곧 된다는 쪽이 최신일 가능성이 크지만 실제로 만들어 봐야 압니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 한쪽으로 늘릴 때의 돈 설명이 다릅니다. 중문과 영문 사용 안내의 늘리기 대목은 나온 조각 값만 말해 넣은 영상 값이 빠진 것처럼 읽힙니다. 큐원클라우드 안내와 API 참조는 넣은 영상도 돈을 받는다고 또렷이 적습니다. | API 참조(2026-12-25)가 넣은 영상과 나온 조각을 모두 계산한다고 적었으니 그쪽을 따릅니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 늘리기에 다른 참조를 함께 넣을 수 있는지가 문서끼리 다릅니다. 프롬프트 가이드는 중문과 영문 모두 되는 일로 적고, API 참조는 중문과 영문 모두 영상만 받는다고 적습니다. | API 참조(2026-12-25)가 프롬프트 가이드(중문 2026-12-10, 영문 2026-12-11)보다 최신입니다. 늘리기 작업(extend)으로 두면 영상만 넣습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 대사 빠르기가 문서마다 다르게 적혀 있습니다. 프롬프트 가이드는 1초 10글자를 넘지 말라고만 하고, 공식 스킬은 주된 대사를 1초 4.5글자쯤으로 잡으라고 합니다. 10글자는 넘지 않기를 권하는 선이고 4.5글자가 보통 빠르기입니다. | 스킬은 2026-12-07, 프롬프트 가이드는 중문 2026-12-10, 영문 2026-12-11입니다. 부딪치는 값이 아니라 쓰임이 다릅니다. | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 총 길이와 비율을 글에 적는지가 다릅니다. 공식 스킬은 적지 말고 설정에 두라고 하고, 프롬프트 가이드의 예제는 첫 줄에 길이를 적습니다. | 프롬프트 가이드(중문 2026-12-10, 영문 2026-12-11)가 스킬(2026-12-07)보다 최신이지만, 규칙으로 또렷이 적은 것은 스킬입니다. 설정에 꼭 적고 글에는 안 적는 쪽을 따릅니다. | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 글 다듬기 도구(스킬)의 이름과 받는 곳이 다릅니다. 중문은 happywan.cn의 happywan-pe, 영문은 happywan.com의 happywan-pe-en입니다. | 프롬프트를 중문으로 쓰면 happywan-pe, 영문으로 쓰면 happywan-pe-en을 고르면 됩니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 같은 내용이라도 영문으로 옮기면 글자 수가 훨씬 많아집니다. 가장 긴 공식 예시는 중문판이 1만 4천 글자쯤인데 영문판은 4만 5천 글자쯤이라, 영문 그대로 넣으면 25,000글자 한도를 넘어 API 작업이 실패합니다. 글자 수는 직접 센 값입니다. | 영문판(2026-12-11)은 중문판(2026-12-10)을 옮긴 글이라고 첫머리에 적혀 있습니다. 긴 프롬프트는 중문으로 쓰는 쪽이 한도에 여유가 있습니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 모델 고르기 페이지의 표가 옛값입니다. 중문과 영문 모두 글에서는 Prime이 4K를 뽑는다고 하고, 같은 페이지 표에는 1080P 까지로 적었습니다. | API 참조(2026-12-25)가 4K를 받는다고 적었으니 그쪽을 따릅니다. | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/video-generate-edit-model) | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/video-generate-edit-model) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>알리윈 백련 API(중문 문서 · help.aliyun.com) (값 99개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 25,000글자까지. 한자 한 자도 영문 글자 하나도 1글자로 셉니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 길이 한도를 넘기면 | 25,000글자를 넘기면 작업이 실패합니다. 결과를 조회하면 output.code에 InvalidParameter가 나옵니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 네거티브 프롬프트 | 네거티브 프롬프트를 넣는 항목이 없습니다. 요청 항목은 작업 종류, 해상도, 밝기 범위, 비율, 길이, 소리, 끝 장면 받기, 파일 형식, 워터마크 아홉입니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 0–50장 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 처음 그림 1장(+ 끝 그림 1장 = 2장) | 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 끝 그림 1장 | 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 0–10개 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 1–10개(고칠 영상을 넣어 센 수) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 1–10개 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(한 개) | 하나에 2–45초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지(고칠 영상까지 넣어 계산) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 0–10개 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 길이 | 하나에 2–45초 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 길이 | 여러 개를 넣으면: 모두 합쳐 45초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 70개까지(그림 50장 + 영상 10개 + 소리 10개) | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 영상 10개까지 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 빼고 싶은 것이 있으면: 뺄 것과 남길 것을 프롬프트에 함께 적으라고 합니다 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 글만 넣을 때: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 글→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 해상도와 길이를 안 적으면(기본값): 1080P로 나오고, 길이는 모델이 2–45초 사이에서 알아서 정합니다 | 영상 고치기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | Prime으로 바꾸면: 능력은 표준 모델과 같다고 적혀 있고, 일을 더 빨리 끝냅니다. 4K가 더해지고, HDR은 4K일 때만 됩니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 4K일 때만 고를 수 있습니다. 안 고르면 SDR로 나옵니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 4K를 MOV로 뽑으면: 12비트 ProRes 4444로 나옵니다. 워터마크를 켜면 H.265로 다시 압축됩니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 배포 범위가 미국인 버전을 쓰려면: 모델 이름은 happywan-prime-us입니다. 능력은 표준 모델과 같다고 적혀 있습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-prime-us) |
| 조건에 따라 달라지는 값 | UHD(16:9)나 DCI(17:9) 비율을 쓰려면: 4K일 때만 고를 수 있습니다. 4K에서는 UHD를 고르나 16:9를 고르나 16:9 화면으로 나옵니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 글을 자동으로 다듬어 주기를 바라면: 자동으로 글을 다듬는 기능(prompt rewriting)이 없다고 적혀 있습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-prime) |
| 조건에 따라 달라지는 값 | 글만 넣는 방식이면: 글을 꼭 적어야 합니다. 글과 참조 가운데 적어도 하나는 있어야 하기 때문입니다 | 글→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: API 문서는 영문과 중문을 받는다고만 적었습니다. 공식 블로그는 대사와 화면 글자로 쓸 수 있는 언어에 한국어를 적어 두었습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: 소리 항목(audio)을 false로 둡니다. 안 적으면 소리가 함께 나옵니다. 값은 켜나 끄나 같습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 만들기에 실패하면: 돈을 받지 않습니다. 다만 무료로 주는 몫도 없습니다 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 개인 계정으로 여러 개를 한꺼번에 돌리면: 한 번에 1개가 기본입니다. 회사 계정은 지난달에 쓴 돈에 따라 5개, 7개, 10개입니다. 여기에 날마다 바뀌는 덤이 붙고, 자리가 넉넉하면 넘친 일도 함께 돕니다. 문서가 계획값이라고 밝혀 실제 값은 콘솔에서 봅니다 | 참조→영상, 글→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/rate-limit) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 함께 넣어도: 그림 수가 줄지 않습니다. 그림 50장 · 영상 10개 · 소리 10개를 종류마다 따로 세고 자유롭게 섞습니다 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 여러 개 넣으면: 영상끼리 합쳐 45초, 소리끼리 합쳐 45초로 따로 셉니다(영상 10개를 다 넣으면 하나에 평균 4.5초까지 · 계산) | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조 작업(reference)으로 두면: 나오는 길이와 비율에 따로 묶이는 것이 없습니다. 2–45초를 그대로 고릅니다 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 처음 그림과 다른 참조를 함께 쓰고 싶으면: 처음 그림 항목(first\_frame) 대신 그 그림을 참조 그림으로 넣고 글에 「첫 장면으로 쓴다」고 적습니다 | 참조→영상 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 배경 음악을 참조하거나 그대로 되살리면: 영상 길이가 그 소리 길이와 같아야 한다고 프롬프트 가이드에 적혀 있습니다 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 그림이나 영상을 넣고 화풍 말도 적으면: 화풍은 넣은 그림이나 영상을 따라갑니다. 글에 화풍 말을 적으면 섞이거나 덮어씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 작업 종류(reference\_task\_type)를 안 적으면: auto로 돌아갑니다. 모델이 넣은 것을 보고 참조인지 고치기인지 늘리기인지 알아서 정합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 영상을 하나라도 넣으면: 넣은 영상과 나온 영상에 각각 초 단위로 돈이 듭니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조로 그림과 소리만 넣고 영상은 안 넣으면: 돈이 더 들지 않습니다. 나온 영상 길이만 계산합니다. 만들기에 실패하면 돈을 받지 않습니다 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/model-pricing) |
| 조건에 따라 달라지는 값 | 글을 비우고 참조만 넣으면: 글 없이도 받습니다. 글과 참조 가운데 하나만 있으면 됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 비율을 adaptive로 두면 나오는 비율이 넣은 그림 비율을 따라갑니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 그림에서 시작하면서 4K의 UHD나 DCI 비율을 고르면: 넣은 그림의 비율을 따르지 않고 고른 비율로 나옵니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기 작업(edit)으로 두면: 비율은 adaptive, 길이는 -1로만 둘 수 있습니다. 길이와 비율을 고를 수 없습니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기로 나오는 길이: 넣은 영상과 거의 같은 길이로 나옵니다. 0.2초쯤 짧을 수 있고, 딱 떨어지는 초가 아닐 수도 있습니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기에 참조를 더하면: 고칠 영상이 적어도 하나 있어야 하고, 참조 그림과 소리를 더할 수 있습니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고칠 영상 말고 다른 영상도 넣으면: 고칠 영상과 참고 영상을 합쳐 10개 · 45초 안이어야 합니다. 40초짜리를 고치면 다른 참고 영상에는 5초만 남습니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 고칠 내용을 글로 적으라고 합니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 한쪽으로만 늘리면: 새로 늘어난 조각만 나옵니다. 고른 길이는 그 조각의 길이입니다(2–45초). 원래 영상과 이어 붙이는 일은 따로 해야 합니다(직접 계산: 45초 원본에 새 조각 45초까지) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 앞뒤로 함께 늘리면: 원래 영상까지 이은 한 편이 나옵니다. 고른 길이는 원래 영상과 늘어난 조각을 합친 길이라서, 합쳐 45초를 못 넘습니다(30초짜리를 넣으면 앞뒤로 15초까지 · 계산) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 늘리기 작업(extend)으로 두면: 비율은 adaptive로만 둡니다 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(프롬프트 가이드): 프롬프트 가이드에는 「늘리기 + 다른 참조」가 되는 일로 적혀 있습니다. 작업 표에 적힌 짝은 그림까지고 소리는 없습니다 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(API 참조): 영상만 받습니다. 그림과 소리는 못 섞습니다 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때: 뒤로 늘리기는 向后, 앞을 채우기는 向前 이라고 적습니다 | 영상 늘리기 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 늘릴 쪽을 글로 적으라고 합니다 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목. 섞으면 오류가 납니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 명령줄 도구의 고치기 명령(bl video edit)과 해피완. 그 명령은 다른 모델만 받습니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/cli/video) |
| 함께 쓸 수 없는 것 | 늘리기 작업과 참조 그림 · 참조 소리 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 영상 항목 | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소로 넣는 것을 먼저 권합니다. 글자로 바꾼 형식(Base64)도 받지만 큰 그림에는 쓰지 말라고 합니다 | 글→영상, 영상 늘리기 빼고 모두 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지. 움직이는 GIF는 첫 장만 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 넣을 영상 파일 | MP4 · MOV(영상은 H.264나 H.265, 영상에 든 소리는 AAC나 MP3, MOV는 PCM도 됩니다). 초당 24–60장(장 수가 바뀌는 영상은 평균으로 봅니다), 한 변 240–4096픽셀, 8대 1 안, 하나 200MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 넣을 영상 파일 | 글자로 바꾼 형식(Base64)은 안 받습니다. 영상 파일이 바로 열리는 주소로 넣습니다. 웹 페이지 주소, 문서 첨부 주소, 내 컴퓨터의 경로는 안 됩니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 넣을 소리 파일 | WAV · MP3, 하나 15MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 넣을 소리 파일 | 소리를 보내는 길: 주소로 넣거나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 만들 수 있는 길이 | 2–45초(정수). -1로 두면 모델이 알아서 정하고, 이것이 기본값입니다 | 영상 고치기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 길이 | 고를 수 없습니다(-1만). 넣은 영상 길이에 맞춰 나오고, 0.2초쯤 짧거나 딱 떨어지는 초가 아닐 수 있습니다. 넣는 영상이 45초까지라서 나오는 것도 그 안입니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 480P · 720P · 1080P(기본값) · 4K |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 만들 수 있는 해상도 | 16:9로 뽑으면: 480P는 854×480, 720P는 1280×720, 1080P는 1920×1080 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 4K로 뽑으면: UHD(16:9)는 3840×2160 픽셀, DCI(17:9)는 4096×2160 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 1080P를 다른 비율로 뽑으면: 4:3은 1664×1248, 1:1은 1440×1440, 3:4는 1248×1664, 9:16은 1080×1920, 21:9는 2206×946 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 화면 비율 | adaptive(기본값 · 넣은 것에 맞춰 알아서) · 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 4K일 때 UHD(16:9)와 DCI(17:9) | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 화면 비율 | adaptive로 두면: 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 화면 비율 | adaptive만 됩니다. 넣은 영상의 비율과 글의 뜻을 보고 모델이 알맞은 비율을 정합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 화면 비율 | 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 한 번에 만드는 개수 | 1개 |  | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 图1 · 视频1 · 音频1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @图1 · @视频1 · @音频1(사용 안내의 형식). 영문 @Image1 · @Video1 · @Audio1도 같은 것을 가리킵니다 | 참조→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @图1입니다. 「以@图1作为首帧」라고 적습니다(프롬프트 가이드의 형식) | 처음 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @图1, 끝 그림이 @图2입니다. 「以@图1作为首帧，@图2作为尾帧」라고 적습니다(프롬프트 가이드의 형식) | 처음과 끝 그림→영상 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 图1 · 视频1 · 音频1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @图1 · @视频1 · @音频1(사용 안내의 형식). 영문 @Image1 · @Video1 · @Audio1도 같은 것을 가리킵니다 | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 글에서 참조를 부르는 법 | 고치기 예문에는 @视频1, @图1로 적혀 있습니다(프롬프트 가이드) | 영상 고치기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 视频1로 적혀 있습니다(API 참조) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 @视频1로 적혀 있습니다(사용 안내) | 영상 늘리기 | 공식 문서 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-guide) |
| 공식이 권하는 값 | 대사는 중문 1초에 10글자 안, 영문 1초에 5낱말 안 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 공식이 권하는 값 | 시간 구간마다 그 길이에 담을 수 있는 만큼만 움직임과 대사를 넣습니다. 너무 많으면 움직임이 눌리거나 말이 빨라지거나 사건과 대사가 빠질 수 있습니다 |  | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |
| 공식이 권하는 값 | 인물 참조 그림은 얼굴이 크게 보이는 것으로 넣습니다. 권하는 장 수는 공식 글에 없습니다 | 참조→영상, 영상 고치기 | 권장 | [알리윈(중문)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide) |

</details>

<details><summary>알리바바 클라우드 API(영문 문서 · alibabacloud.com) (값 100개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 25,000글자까지. 한자 한 자도 영문 글자 하나도 1글자로 셉니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 프롬프트 길이 한도 | 한자 한 자 · 영문 글자 하나 · 기호 하나를 모두 1글자로 셉니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 길이 한도를 넘기면 | 25,000글자를 넘기면 작업이 실패합니다. 결과를 조회하면 output.code에 InvalidParameter가 나옵니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 네거티브 프롬프트 | 네거티브 프롬프트를 넣는 항목이 없습니다. 요청 항목은 작업 종류, 해상도, 밝기 범위, 비율, 길이, 소리, 끝 장면 받기, 파일 형식, 워터마크 아홉입니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 0–50장 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 처음 그림 1장(+ 끝 그림 1장 = 2장) | 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 끝 그림 1장 | 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 그림 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 0–10개 | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 1–10개(고칠 영상을 넣어 센 수) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 수 | 1–10개 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(한 개) | 하나에 2–45초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지(고칠 영상까지 넣어 계산) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 0–10개 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 길이 | 하나에 2–45초 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조 소리 길이 | 여러 개를 넣으면: 모두 합쳐 45초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 70개까지(그림 50장 + 영상 10개 + 소리 10개) | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 참조를 모두 합친 수 | 영상 10개까지 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 빼고 싶은 것이 있으면: 뺄 것과 남길 것을 프롬프트에 함께 적으라고 합니다 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 글만 넣을 때: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 글→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 해상도와 길이를 안 적으면(기본값): 1080P로 나오고, 길이는 모델이 2–45초 사이에서 알아서 정합니다 | 영상 고치기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | Prime으로 바꾸면: 능력은 표준 모델과 같다고 적혀 있고, 일을 더 빨리 끝냅니다. 4K가 더해지고, HDR은 4K일 때만 됩니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 4K일 때만 고를 수 있습니다. 안 고르면 SDR로 나옵니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 4K를 MOV로 뽑으면: 12비트 ProRes 4444로 나옵니다. 워터마크를 켜면 H.265로 다시 압축됩니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 배포 범위가 미국인 버전을 쓰려면: 모델 이름은 happywan-prime-us입니다. 능력은 표준 모델과 같다고 적혀 있습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-prime-us) |
| 조건에 따라 달라지는 값 | UHD(16:9)나 DCI(17:9) 비율을 쓰려면: 4K일 때만 고를 수 있습니다. 4K에서는 UHD를 고르나 16:9를 고르나 16:9 화면으로 나옵니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 글을 자동으로 다듬어 주기를 바라면: 자동으로 글을 다듬는 기능(prompt rewriting)이 없다고 적혀 있습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-prime) |
| 조건에 따라 달라지는 값 | 글만 넣는 방식이면: 글을 꼭 적어야 합니다. 글과 참조 가운데 적어도 하나는 있어야 하기 때문입니다 | 글→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: API 문서는 영문과 중문을 받는다고만 적었습니다. 공식 블로그는 대사와 화면 글자로 쓸 수 있는 언어에 한국어를 적어 두었습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: 소리 항목(audio)을 false로 둡니다. 안 적으면 소리가 함께 나옵니다. 값은 켜나 끄나 같습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 만들기에 실패하면: 돈을 받지 않습니다. 다만 무료로 주는 몫도 없습니다 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 함께 넣어도: 그림 수가 줄지 않습니다. 그림 50장 · 영상 10개 · 소리 10개를 종류마다 따로 세고 자유롭게 섞습니다 | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 여러 개 넣으면: 영상끼리 합쳐 45초, 소리끼리 합쳐 45초로 따로 셉니다(영상 10개를 다 넣으면 하나에 평균 4.5초까지 · 계산) | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조 작업(reference)으로 두면: 나오는 길이와 비율에 따로 묶이는 것이 없습니다. 2–45초를 그대로 고릅니다 | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 처음 그림과 다른 참조를 함께 쓰고 싶으면: 처음 그림 항목(first\_frame) 대신 그 그림을 참조 그림으로 넣고 글에 「첫 장면으로 쓴다」고 적습니다 | 참조→영상 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 배경 음악을 참조하거나 그대로 되살리면: 영상과 소리의 길이를 같게 맞추라고 합니다 | 참조→영상 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 그림이나 영상을 넣고 화풍 말도 적으면: 화풍은 넣은 그림이나 영상을 따라갑니다. 글에 화풍 말을 적으면 섞이거나 덮어씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 작업 종류(reference\_task\_type)를 안 적으면: auto로 돌아갑니다. 모델이 넣은 것을 보고 참조인지 고치기인지 늘리기인지 알아서 정합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 영상을 하나라도 넣으면: 넣은 영상과 나온 영상에 각각 초 단위로 돈이 듭니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조로 그림과 소리만 넣고 영상은 안 넣으면: 돈이 더 들지 않습니다. 나온 영상 길이만 계산합니다. 만들기에 실패하면 돈을 받지 않습니다 | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/model-pricing) |
| 조건에 따라 달라지는 값 | 글을 비우고 참조만 넣으면: 글 없이도 받습니다. 글과 참조 가운데 하나만 있으면 됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 비율을 adaptive로 두면 나오는 비율이 넣은 그림 비율을 따라갑니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 그림에서 시작하면서 4K의 UHD나 DCI 비율을 고르면: 넣은 그림의 비율을 따르지 않고 고른 비율로 나옵니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기 작업(edit)으로 두면: 비율은 adaptive, 길이는 -1로만 둘 수 있습니다. 길이와 비율을 고를 수 없습니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기로 나오는 길이: 넣은 영상과 거의 같은 길이로 나옵니다. 0.2초쯤 짧을 수 있고, 딱 떨어지는 초가 아닐 수도 있습니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고치기에 참조를 더하면: 고칠 영상이 적어도 하나 있어야 하고, 참조 그림과 소리를 더할 수 있습니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 고칠 영상 말고 다른 영상도 넣으면: 고칠 영상과 참고 영상을 합쳐 10개 · 45초 안이어야 합니다. 40초짜리를 고치면 다른 참고 영상에는 5초만 남습니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 고칠 내용을 글로 적으라고 합니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 한쪽으로만 늘리면: 새로 늘어난 조각만 나옵니다. 고른 길이는 그 조각의 길이입니다(2–45초). 원래 영상과 이어 붙이는 일은 따로 해야 합니다(직접 계산: 45초 원본에 새 조각 45초까지) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 앞뒤로 함께 늘리면: 원래 영상까지 이은 한 편이 나옵니다. 고른 길이는 원래 영상과 늘어난 조각을 합친 길이라서, 합쳐 45초를 못 넘습니다(30초짜리를 넣으면 앞뒤로 15초까지 · 계산) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 늘리기 작업(extend)으로 두면: 비율은 adaptive로만 둡니다 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(프롬프트 가이드): 프롬프트 가이드에는 「늘리기 + 다른 참조」가 되는 일로 적혀 있습니다. 작업 표에 적힌 짝은 그림까지고 소리는 없습니다 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(API 참조): 영상만 받습니다. 그림과 소리는 못 섞습니다 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때(사용 안내): 사용 안내는 끝 뒤에 잇는 것을 backward, 앞에 채우는 것을 forward라고 부릅니다 | 영상 늘리기 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때(프롬프트 가이드): 예문이 「Extend @Video1 forward」와 「Extend @Video1 backward」입니다. 어느 쪽이 끝 뒤인지는 풀어 적지 않았습니다 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 늘릴 쪽을 글로 적으라고 합니다 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목. 섞으면 오류가 납니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 명령줄 도구의 고치기 명령(bl video edit)과 해피완. 그 명령은 다른 모델만 받습니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/cli/video) |
| 함께 쓸 수 없는 것 | 늘리기 작업과 참조 그림 · 참조 소리 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 영상 항목 | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소로 넣는 것을 먼저 권합니다. 글자로 바꾼 형식(Base64)도 받지만 큰 그림에는 쓰지 말라고 합니다 | 글→영상, 영상 늘리기 빼고 모두 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지. 움직이는 GIF는 첫 장만 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 넣을 영상 파일 | MP4 · MOV(영상은 H.264나 H.265, 영상에 든 소리는 AAC나 MP3, MOV는 PCM도 됩니다). 초당 24–60장(장 수가 바뀌는 영상은 평균으로 봅니다), 한 변 240–4096픽셀, 8대 1 안, 하나 200MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 넣을 영상 파일 | 글자로 바꾼 형식(Base64)은 안 받습니다. 영상 파일이 바로 열리는 주소로 넣습니다. 웹 페이지 주소, 문서 첨부 주소, 내 컴퓨터의 경로는 안 됩니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 넣을 소리 파일 | WAV · MP3, 하나 15MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 넣을 소리 파일 | 소리를 보내는 길: 주소로 넣거나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 만들 수 있는 길이 | 2–45초(정수). -1로 두면 모델이 알아서 정하고, 이것이 기본값입니다 | 영상 고치기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 길이 | 고를 수 없습니다(-1만). 넣은 영상 길이에 맞춰 나오고, 0.2초쯤 짧거나 딱 떨어지는 초가 아닐 수 있습니다. 넣는 영상이 45초까지라서 나오는 것도 그 안입니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 480P · 720P · 1080P(기본값) · 4K |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 만들 수 있는 해상도 | 16:9로 뽑으면: 480P는 854×480, 720P는 1280×720, 1080P는 1920×1080 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 4K로 뽑으면: UHD(16:9)는 3840×2160 픽셀, DCI(17:9)는 4096×2160 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 만들 수 있는 해상도 | 1080P를 다른 비율로 뽑으면: 4:3은 1664×1248, 1:1은 1440×1440, 3:4는 1248×1664, 9:16은 1080×1920, 21:9는 2206×946 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 초당 프레임 수 | 24장(기본값이라고 적혀 있습니다) |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 화면 비율 | adaptive(기본값 · 넣은 것에 맞춰 알아서) · 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 4K일 때 UHD(16:9)와 DCI(17:9) | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 화면 비율 | adaptive로 두면: 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 화면 비율 | adaptive만 됩니다. 넣은 영상의 비율과 글의 뜻을 보고 모델이 알맞은 비율을 정합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 화면 비율 | 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 한 번에 만드는 개수 | 1개 |  | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | Image 1 · Video 1 · Audio 1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @Image1 · @Video1 · @Audio1(사용 안내의 형식). 중문 @图1 · @视频1 · @音频1도 같은 것을 가리킵니다 | 참조→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @Image1입니다. 「Use @Image1 as the first frame」라고 적습니다(프롬프트 가이드의 형식) | 처음 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @Image1, 끝 그림이 @Image2입니다. 「Use @Image1 as the first frame and @Image2 as the last frame」라고 적습니다(프롬프트 가이드의 형식) | 처음과 끝 그림→영상 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): Image 1 · Video 1 · Audio 1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @Image1 · @Video1 · @Audio1(사용 안내의 형식). 중문 @图1 · @视频1 · @音频1도 같은 것을 가리킵니다 | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 글에서 참조를 부르는 법 | 고치기 예문에는 @Video1로 적혀 있습니다(프롬프트 가이드) | 영상 고치기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 Video 1로 적혀 있습니다(API 참조) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 @Video1로 적혀 있습니다(사용 안내) | 영상 늘리기 | 공식 문서 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-guide) |
| 공식이 권하는 값 | 대사는 중문 1초에 10글자 안, 영문 1초에 5낱말 안 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 공식이 권하는 값 | 시간 구간마다 그 길이에 담을 수 있는 만큼만 움직임과 대사를 넣습니다. 너무 많으면 움직임이 눌리거나 말이 빨라지거나 사건과 대사가 빠질 수 있습니다 |  | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |
| 공식이 권하는 값 | 인물 참조 그림은 얼굴이 크게 보이는 것으로 넣습니다. 권하는 장 수는 공식 글에 없습니다 | 참조→영상, 영상 고치기 | 권장 | [알리바바 클라우드](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) |

</details>

<details><summary>큐원클라우드 API(영문 문서 · docs.qwencloud.com) (값 100개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 25,000글자까지 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 프롬프트 길이 한도 | 한자 한 자 · 영문 글자 하나 · 기호 하나를 모두 1글자로 셉니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 길이 한도를 넘기면 | 25,000글자를 넘기면 작업이 실패합니다. 결과를 조회하면 output.code에 InvalidParameter가 나옵니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 네거티브 프롬프트 | 네거티브 프롬프트를 넣는 항목이 없습니다. 요청 항목은 작업 종류, 해상도, 밝기 범위, 비율, 길이, 소리, 끝 장면 받기, 파일 형식, 워터마크 아홉입니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 그림 수 | 0–50장 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 그림 수 | 처음 그림 1장(+ 끝 그림 1장 = 2장) | 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 그림 수 | 끝 그림 1장 | 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 그림 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 수 | 0–10개 | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 수 | 1–10개(고칠 영상을 넣어 센 수) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 수 | 1–10개 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 길이(한 개) | 하나에 2–45초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지(고칠 영상까지 넣어 계산) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 소리 수 | 0–10개 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 소리 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 소리 수 | 못 넣습니다(늘리기 작업으로 두면 영상만 받습니다) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 소리 길이 | 하나에 2–45초 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조 소리 길이 | 여러 개를 넣으면: 모두 합쳐 45초까지 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조를 모두 합친 수 | 70개까지(그림 50장 + 영상 10개 + 소리 10개) | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조를 모두 합친 수 | 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 참조를 모두 합친 수 | 영상 10개까지 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 빼고 싶은 것이 있으면: 뺄 것과 남길 것을 프롬프트에 함께 적으라고 합니다 |  | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 글만 넣을 때: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 글→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 해상도와 길이를 안 적으면(기본값): 1080P로 나오고, 길이는 모델이 2–45초 사이에서 알아서 정합니다 | 영상 고치기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | Prime으로 바꾸면: 능력은 표준 모델과 같다고 적혀 있고, 일을 더 빨리 끝냅니다. 4K가 더해지고, HDR은 4K일 때만 됩니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/models/happywan-prime) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: HDR은 4K일 때만 고를 수 있습니다. 안 고르면 SDR로 나옵니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 4K를 MOV로 뽑으면: 12비트 ProRes 4444로 나옵니다. 워터마크를 켜면 H.265로 다시 압축됩니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 배포 범위가 미국인 버전을 쓰려면: 모델 이름은 happywan-prime-us입니다. 능력은 표준 모델과 같다고 적혀 있습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/models/happywan-prime-us) |
| 조건에 따라 달라지는 값 | UHD(16:9)나 DCI(17:9) 비율을 쓰려면: 4K일 때만 고를 수 있습니다. 4K에서는 UHD를 고르나 16:9를 고르나 16:9 화면으로 나옵니다 | 참조→영상, 글→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 글을 자동으로 다듬어 주기를 바라면: 자동으로 글을 다듬는 기능(prompt rewriting)이 없다고 적혀 있습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/models/happywan-prime) |
| 조건에 따라 달라지는 값 | 글만 넣는 방식이면: 글을 꼭 적어야 합니다. 글과 참조 가운데 적어도 하나는 있어야 하기 때문입니다 | 글→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 한국어로 프롬프트를 쓰면: API 문서는 영문과 중문을 받는다고만 적었습니다. 공식 블로그는 대사와 화면 글자로 쓸 수 있는 언어에 한국어를 적어 두었습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 소리 없는 영상을 바라면: 소리 항목(audio)을 false로 둡니다. 안 적으면 소리가 함께 나옵니다. 값은 켜나 끄나 같습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 만들기에 실패하면: 돈을 받지 않습니다. 다만 무료로 주는 몫도 없습니다 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 함께 넣어도: 그림 수가 줄지 않습니다. 그림 50장 · 영상 10개 · 소리 10개를 종류마다 따로 세고 자유롭게 섞습니다 | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 참조 영상이나 소리를 여러 개 넣으면: 영상끼리 합쳐 45초, 소리끼리 합쳐 45초로 따로 셉니다(영상 10개를 다 넣으면 하나에 평균 4.5초까지 · 계산) | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | 참조 작업(reference)으로 두면: 나오는 길이와 비율에 따로 묶이는 것이 없습니다. 2–45초를 그대로 고릅니다 | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 처음 그림과 다른 참조를 함께 쓰고 싶으면: 처음 그림 항목(first\_frame) 대신 그 그림을 참조 그림으로 넣고 글에 「첫 장면으로 쓴다」고 적습니다 | 참조→영상 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 배경 음악을 참조하거나 그대로 되살리면: 영상과 소리의 길이를 같게 맞추라고 합니다 | 참조→영상 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 그림이나 영상을 넣고 화풍 말도 적으면: 화풍은 넣은 그림이나 영상을 따라갑니다. 글에 화풍 말을 적으면 섞이거나 덮어씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 작업 종류(reference\_task\_type)를 안 적으면: auto로 돌아갑니다. 모델이 넣은 것을 보고 참조인지 고치기인지 늘리기인지 알아서 정합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 영상을 하나라도 넣으면: 넣은 영상과 나온 영상에 각각 초 단위로 돈이 듭니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | 글을 비우고 참조만 넣으면: 글 없이도 받습니다. 글과 참조 가운데 하나만 있으면 됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 비율을 adaptive로 두면 나오는 비율이 넣은 그림 비율을 따라갑니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | 처음 그림이나 끝 그림을 넣으면: 작업 종류(reference\_task\_type)를 auto로 둬야 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 그림에서 시작하면서 4K의 UHD나 DCI 비율을 고르면: 되는지 확실하지 않습니다. 비율 항목 설명은 고른 비율로 나온다고 하고, 같은 페이지 픽셀 표 아래 글은 그림→영상에서 UHD 4K와 DCI 4K를 못 뽑는다고 합니다. 돌려 봐야 압니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 고치기 작업(edit)으로 두면: 비율은 adaptive, 길이는 -1로만 둘 수 있습니다. 길이와 비율을 고를 수 없습니다 | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 고치기로 나오는 길이: 넣은 영상과 거의 같은 길이로 나옵니다. 0.2초쯤 짧을 수 있고, 딱 떨어지는 초가 아닐 수도 있습니다 | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 고치기에 참조를 더하면: 고칠 영상이 적어도 하나 있어야 하고, 참조 그림과 소리를 더할 수 있습니다 | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 고칠 영상 말고 다른 영상도 넣으면: 고칠 영상과 참고 영상을 합쳐 10개 · 45초 안이어야 합니다. 40초짜리를 고치면 다른 참고 영상에는 5초만 남습니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 고칠 내용을 글로 적으라고 합니다 | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 한쪽으로만 늘리면: 새로 늘어난 조각만 나옵니다. 고른 길이는 그 조각의 길이입니다(2–45초). 원래 영상과 이어 붙이는 일은 따로 해야 합니다(직접 계산: 45초 원본에 새 조각 45초까지) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 앞뒤로 함께 늘리면: 원래 영상까지 이은 한 편이 나옵니다. 고른 길이는 원래 영상과 늘어난 조각을 합친 길이라서, 합쳐 45초를 못 넘습니다(30초짜리를 넣으면 앞뒤로 15초까지 · 계산) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 늘리기 작업(extend)으로 두면: 비율은 adaptive로만 둡니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(프롬프트 가이드): 프롬프트 가이드에는 「늘리기 + 다른 참조」가 되는 일로 적혀 있습니다. 작업 표에 적힌 짝은 그림까지고 소리는 없습니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 늘리기에 그림이나 소리도 넣고 싶으면(API 참조): 영상만 받습니다. 그림과 소리는 못 섞습니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때(사용 안내): 사용 안내는 끝 뒤에 잇는 것을 backward, 앞에 채우는 것을 forward라고 부릅니다 | 영상 늘리기 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때(프롬프트 가이드): 예문이 「Extend @Video1 forward」와 「Extend @Video1 backward」입니다. 어느 쪽이 끝 뒤인지는 풀어 적지 않았습니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 조건에 따라 달라지는 값 | 어느 쪽으로 늘릴지 글로 적을 때(API 참조): 예문에 「Extend Video 1 forward」와 「Extend Video 1 after its end」가 모두 나옵니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 조건에 따라 달라지는 값 | 글을 비우면: 입력 규칙만 보면 글 없이도 받지만, 같은 문서가 늘릴 쪽을 글로 적으라고 합니다 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 그림 · 영상 · 소리 항목. 섞으면 오류가 납니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/query-result) |
| 함께 쓸 수 없는 것 | 늘리기 작업과 참조 그림 · 참조 소리 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 함께 쓸 수 없는 것 | 처음 그림 · 끝 그림 항목과 참조 영상 항목 | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 넣을 그림 파일 | 그림을 보내는 길: 누구나 열 수 있는 주소로 넣는 것을 먼저 권합니다. 글자로 바꾼 형식(Base64)도 받지만 큰 그림에는 쓰지 말라고 합니다 | 글→영상, 영상 늘리기 빼고 모두 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 넣을 그림 파일 | JPEG · JPG · PNG(투명한 그림은 권하지 않습니다) · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 긴 변과 짧은 변이 8대 1 안, 한 장 30MB까지. 움직이는 GIF는 첫 장만 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 넣을 영상 파일 | MP4 · MOV(영상은 H.264나 H.265, 영상에 든 소리는 AAC나 MP3, MOV는 PCM도 됩니다). 하나에 2–45초, 초당 24–60장(장 수가 바뀌는 영상은 평균으로 봅니다), 한 변 240–4096픽셀, 8대 1 안, 하나 200MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 넣을 영상 파일 | 글자로 바꾼 형식(Base64)은 안 받습니다. 영상 파일이 바로 열리는 주소로 넣습니다. 웹 페이지 주소, 문서 첨부 주소, 내 컴퓨터의 경로는 안 됩니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 넣을 소리 파일 | WAV · MP3, 하나 15MB까지 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 넣을 소리 파일 | 소리를 보내는 길: 주소로 넣거나 글자로 바꾼 형식(Base64)로 넣습니다 | 참조→영상, 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 만들 수 있는 길이 | 2–45초(정수). -1로 두면 모델이 알아서 정하고, 이것이 기본값입니다 | 영상 고치기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 만들 수 있는 길이 | 고를 수 없습니다(-1만). 넣은 영상 길이에 맞춰 나오고, 0.2초쯤 짧거나 딱 떨어지는 초가 아닐 수 있습니다. 넣는 영상이 45초까지라서 나오는 것도 그 안입니다(직접 계산한 값) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 만들 수 있는 해상도 | 480P · 720P · 1080P(기본값) · 4K |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 만들 수 있는 해상도 | 16:9로 뽑으면: 480P는 854×480, 720P는 1280×720, 1080P는 1920×1080 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 만들 수 있는 해상도 | 4K로 뽑으면: UHD(16:9)는 3840×2160 픽셀, DCI(17:9)는 4096×2160 픽셀입니다 | 참조→영상, 글→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 만들 수 있는 해상도 | 1080P를 다른 비율로 뽑으면: 4:3은 1664×1248, 1:1은 1440×1440, 3:4는 1248×1664, 9:16은 1080×1920, 21:9는 2206×946 픽셀입니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 초당 프레임 수 | 24장(기본값이라고 적혀 있습니다) |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/query-result) |
| 화면 비율 | adaptive(기본값 · 넣은 것에 맞춰 알아서) · 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 · 4K일 때 UHD(16:9)와 DCI(17:9) | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 화면 비율 | adaptive로 두면: 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/query-result) |
| 화면 비율 | adaptive만 됩니다. 넣은 영상의 비율과 글의 뜻을 보고 모델이 알맞은 비율을 정합니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 화면 비율 | 고르는 목록에 없는 비율(예 1259:540)로 나올 수도 있습니다 | 영상 고치기, 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/query-result) |
| 한 번에 만드는 개수 | 1개 |  | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/query-result) |
| 글에서 참조를 부르는 법 | Image 1 · Video 1 · Audio 1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 글에서 참조를 부르는 법 | 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @Image1 · @Video1 · @Audio1(사용 안내의 형식). 중문 @图1 · @视频1 · @音频1도 같은 것을 가리킵니다 | 참조→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @Image1입니다. 「Use @Image1 as the first frame」라고 적습니다(프롬프트 가이드의 형식) | 처음 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 글에서 참조를 부르는 법 | 처음 그림이 @Image1, 끝 그림이 @Image2입니다. 「Use @Image1 as the first frame and @Image2 as the last frame」라고 적습니다(프롬프트 가이드의 형식) | 처음과 끝 그림→영상 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): Image 1 · Video 1 · Audio 1처럼 넣은 차례대로 부릅니다(API 참조의 형식) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 그림, 영상, 소리마다 따로 1번부터, 넣은 차례대로 번호를 붙입니다. @Image1 · @Video1 · @Audio1(사용 안내의 형식). 중문 @图1 · @视频1 · @音频1도 같은 것을 가리킵니다 | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 글에서 참조를 부르는 법 | 고치기 예문에는 @Video1로 적혀 있습니다(프롬프트 가이드) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 글에서 참조를 부르는 법 | 고치기 예문에는 Video 1, Image 1로 적혀 있습니다(API 참조) | 영상 고치기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 Video 1로 적혀 있습니다(API 참조) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task) |
| 글에서 참조를 부르는 법 | 늘리기 예문에는 @Video1로 적혀 있습니다(사용 안내) | 영상 늘리기 | 공식 문서 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide) |
| 공식이 권하는 값 | 대사는 중문 1초에 10글자 안, 영문 1초에 5낱말 안 |  | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 공식이 권하는 값 | 시간 구간마다 그 길이에 담을 수 있는 만큼만 움직임과 대사를 넣습니다. 너무 많으면 움직임이 눌리거나 말이 빨라지거나 사건과 대사가 빠질 수 있습니다 |  | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |
| 공식이 권하는 값 | 인물 참조 그림은 얼굴이 크게 보이는 것으로 넣습니다. 권하는 장 수는 공식 글에 없습니다 | 참조→영상, 영상 고치기 | 권장 | [큐원클라우드](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide) |

</details>

<details><summary>해피완 앱(happywan.com) (값 89개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 25,000글자까지. 한자 · 영문 글자 · 기호를 모두 1글자로 셉니다 |  | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 프롬프트 길이 한도 | 화면 코드의 한도도 25,000글자입니다 | 영상 늘리기 빼고 모두 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 프롬프트 길이 한도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 화면 코드의 한도도 25,000글자입니다 | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 길이 한도를 넘기면 | 오류. 글자 수를 넘었으니 줄이고 다시 하라는 말이 뜹니다 | 영상 늘리기 빼고 모두 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 길이 한도를 넘기면 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 오류. 글자 수를 넘었으니 줄이고 다시 하라는 말이 뜹니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 네거티브 프롬프트 | 따로 된 항목은 안내서에 없습니다. 프롬프트 안에 뺄 것과 남길 것을 함께 적습니다 |  | 권장 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조 그림 수 | 50장까지 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조 그림 수 | 1장(처음 그림이나 끝 그림) | 처음 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 그림 수 | 2장(처음 그림 + 끝 그림) | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 그림 수 | 50장까지(화면 코드의 고치기 항목) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 그림 수 | 0–50장(늘리기를 다른 참조와 함께 쓸 수 있다고 안내서에 적혀 있습니다) | 영상 늘리기 | 권장 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조 영상 수 | 10개까지 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조 영상 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 영상 수 | 10개까지(화면 코드의 고치기 항목) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 영상 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 10개까지 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조 영상 길이(한 개) | 하나에 2–45초 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조 영상 길이(모두 합쳐) | 모두 합쳐 45.05초까지(화면 코드의 값) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 소리 수 | 10개까지 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조 소리 수 | 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 소리 수 | 10개까지(화면 코드의 고치기 항목) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조 소리 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 10개까지 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조 소리 길이 | 하나에 2–45초, 모두 합쳐 45초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조를 모두 합친 수 | 70개까지(그림 50장 + 영상 10개 + 소리 10개) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 참조를 모두 합친 수 | 참조를 모두 더해 70개까지 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 참조를 모두 합친 수 | 그림 1장 | 처음 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조를 모두 합친 수 | 그림 2장 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 참조를 모두 합친 수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 참조를 모두 더해 70개까지 | 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 1080P로 뽑으려면: 유료 회원이어야 1080P를 고를 수 있습니다 | 영상 늘리기 빼고 모두 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 한 번에 2–4개를 뽑으려면: 유료 회원이어야 고를 수 있습니다 | 영상 고치기, 영상 늘리기 빼고 모두 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 조건에 따라 달라지는 값 | Prime을 고르면: 회원만 쓸 수 있습니다 | 영상 늘리기 빼고 모두 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | HDR로 뽑으려면: 4K일 때만 됩니다 | 영상 늘리기 빼고 모두 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | DCI 비율(4096:2160)로 뽑으려면: 4K일 때만 고를 수 있습니다 | 참조→영상, 글→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 참조 영상을 함께 넣어도: 그림 수가 줄어든다는 말은 없습니다. 그림 50 · 영상 10 · 소리 10을 따로 셉니다 | 참조→영상 | 공식 문서 | [해피완 앱(중문)](https://www.happywan.cn/) |
| 조건에 따라 달라지는 값 | 소리에 맞춰 움직이게 하거나 회색 모형 영상(白模)을 참조로 쓰면: 길이를 -1(알아서)로 두기를 권합니다 | 참조→영상 | 권장 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 참조 영상을 넣으면: 넣은 영상 길이도 요금 계산에 더해집니다 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 참조 소리를 배경 음악으로 쓰거나 그대로 되살리면: 영상 길이를 그 소리 길이와 똑같이 맞춰야 합니다 | 참조→영상 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 처음 그림과 끝 그림의 비율이 다르면: 먼저 넣은 그림의 비율을 따릅니다 | 처음과 끝 그림→영상 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 영상 고치기로 두면: 길이가 원래 영상과 같게 묶이고 바꿀 수 없습니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 영상 고치기로 두면: 비율이 원래 영상을 따라가고 바꿀 수 없습니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 원래 영상이 45초보다 길면: 300초짜리까지 올린 뒤 그 안에서 2–45.05초를 골라 고칩니다 | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 조건에 따라 달라지는 값 | 참조 영상을 함께 넣어 합친 길이를 셀 때: 고칠 원래 영상의 길이까지 더해 셉니다 | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/3epumv4xrllaz.js) |
| 조건에 따라 달라지는 값 | 고치기에 참조를 더하면: 그림, 영상, 소리를 참조로 더할 수 있습니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 고치기 입력란(중문 사이트): 안내 글에 「그림 1–4장을 참조로 받는다」고 적혀 있습니다. 어느 모델의 항목인지는 적혀 있지 않습니다 | 영상 고치기 | 공식 문서 | [해피완 앱(중문)](https://www.happywan.cn/) |
| 조건에 따라 달라지는 값 | 고치기 입력란(영문 사이트): 안내 글에 「그림 1–4장을 참조로 받는다」고 적혀 있습니다. 어느 모델의 항목인지는 적혀 있지 않습니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | Prime으로 고치면: 화면에 네모나 붓으로 표시하며 고치는 고급 편집을 못 씁니다(표준 모델은 됩니다) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) 1080P로 뽑으려면: 유료 회원이어야 1080P를 고를 수 있습니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) 한 번에 2–4개를 뽑으려면: 유료 회원이어야 고를 수 있습니다 | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) Prime을 고르면: 회원만 쓸 수 있습니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) HDR로 뽑으려면: 4K일 때만 됩니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) DCI 비율(4096:2160)로 뽑으려면: 4K일 때만 고를 수 있습니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 조건에 따라 달라지는 값 | 한쪽으로만 늘리면: 새로 늘어난 조각만 나오고, 돈도 그 조각 길이로 계산한다고 적혀 있습니다(API 문서는 넣은 영상도 계산한다고 적습니다) | 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 앞뒤로 함께 늘리면: 이은 한 편이 모두 나오고, 그 길이만큼 돈을 계산합니다 | 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 영상을 늘리면: 비율을 알아서(adaptive)로 둬야 합니다 | 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 조건에 따라 달라지는 값 | 여러 영상 사이를 메우면: 영상 10개까지 사이를 메워 이은 한 편이 나옵니다 | 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 처음 그림 방식에는 참조 영상 · 참조 소리를 못 넣습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 넣을 그림 파일 | JPEG · JPG · PNG · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 8대 1 안, 한 장 30MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 넣을 그림 파일 | JPEG · JPG · PNG · BMP · WEBP · HEIC · HEIF · TIFF · GIF. 한 변 240–8000픽셀, 8대 1 안, 한 장 30MB까지. 움직이는 GIF는 첫 장만 씁니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 넣을 영상 파일 | MP4 · MOV. 초당 24–60장, 한 변 240–4096픽셀, 8대 1 안, 하나 200MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 넣을 소리 파일 | WAV · MP3, 하나 15MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 만들 수 있는 길이 | 화면에서는 3–45초 사이에서 고릅니다(기본 5초) | 영상 고치기, 영상 늘리기 빼고 모두 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 만들 수 있는 길이 | 사용 안내에는 2–45초(정수)와 -1(알아서)로 적혀 있습니다 | 영상 고치기 빼고 모두 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 만들 수 있는 길이 | 고를 수 없습니다. 원래 영상과 같습니다 | 영상 고치기 | 공식 문서 | [해피완 앱(중문)](https://www.happywan.cn/) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 화면에서는 3–45초 사이에서 고릅니다(기본 5초) | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 만들 수 있는 해상도 | 480P · 720P(기본값) · 1080P · 4K(SDR이 기본이고 HDR은 골라야 합니다). 모델 자체가 유료 회원 전용입니다 | 영상 늘리기 빼고 모두 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 만들 수 있는 해상도 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 480P · 720P(기본값) · 1080P · 4K(SDR이 기본이고 HDR은 골라야 합니다). 모델 자체가 유료 회원 전용입니다 | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 화면 비율 | 16:9(기본값) · 알아서(adaptive) · 21:9 · 4:3 · 1:1 · 3:4 · 9:16 · 4:5 · 5:4 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 화면 비율 | 4K로 뽑으면: 고르는 목록에서 16:9 자리에 UHD가 뜨고 DCI(4096:2160)가 더해집니다 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/3epumv4xrllaz.js) |
| 화면 비율 | 넣은 그림의 비율을 따라가고 바꿀 수 없습니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 화면 비율 | 원래 영상 비율을 따라갑니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 화면 비율 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 16:9(기본값) · 알아서(adaptive) · 21:9 · 4:3 · 1:1 · 3:4 · 9:16 · 4:5 · 5:4 | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 화면 비율 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음) 4K로 뽑으면: 고르는 목록에서 16:9 자리에 UHD가 뜨고 DCI(4096:2160)가 더해집니다 | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/3epumv4xrllaz.js) |
| 한 번에 만드는 개수 | 1–4개 가운데 고릅니다(모델 자체가 유료 회원 전용) | 영상 고치기, 영상 늘리기 빼고 모두 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 한 번에 만드는 개수 | 1개(화면 코드가 고치기에서는 1개로 묶습니다) | 영상 고치기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/3epumv4xrllaz.js) |
| 한 번에 만드는 개수 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 1–4개 가운데 고릅니다(모델 자체가 유료 회원 전용) | 영상 늘리기 | 앱에서 읽은 값 | [해피완 앱 코드 파일](https://g.alicdn.com/future-life-web/happyhorse-next/0.0.97/_next/static/chunks/0syd4_2jdutjt.js) |
| 글에서 참조를 부르는 법 | 부르는 말: @ 를 쳐서 부릅니다 | 참조→영상 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 글에서 참조를 부르는 법 | 중문 사용 안내는 @图1 · @视频1 · @音频1로 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 고치기 항목의 예문에는 @Image1로 적혀 있습니다. 어느 모델의 항목인지는 적혀 있지 않습니다 | 영상 고치기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 글에서 참조를 부르는 법 | 모델 전체의 값(이 방식만 따로 다룬 말은 없음): 부르는 말: @ 를 쳐서 부릅니다 | 영상 늘리기 | 공식 문서 | [해피완 앱](https://www.happywan.com/) |
| 공식이 권하는 값 | 구간마다 그 길이에 담을 수 있는 만큼만 움직임과 대사를 넣습니다 | 글→영상 | 권장 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 공식이 권하는 값 | 소리 내어 말하는 시간만 세어, 보통 중문 주된 대사는 1초에 4.5글자쯤, 연기 지시가 없는 짧은 곁대사는 6글자쯤으로 잡으라고 합니다. 중문 1초 10글자, 영문 1초 5낱말을 넘지 않기를 권합니다 |  | 권장 | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) |
| 공식이 권하는 값 | 총 길이와 화면 비율은 글에 적지 말고 설정에서 정합니다. 컷마다의 시간은 글에 적어도 됩니다 |  | 권장 | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) |
| 공식이 권하는 값 | 참조를 넣을 때는 각각 무엇을 맡는지 글로 적기를 권합니다 | 글→영상 빼고 모두 | 권장 | [해피완 설명서](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE) |
| 공식이 권하는 값 | 가까운 컷에는 이목구비가 또렷한 얼굴 그림을, 온몸이 움직이는 컷에는 머리부터 신발까지 다 나온 그림을 넣습니다. 바탕은 단순하게, 빛은 고르고 부드럽게 합니다 | 참조→영상, 영상 고치기 | 권장 | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) |
| 공식이 권하는 값 | 목소리 참조는 한 사람만 말하는 또렷한 녹음으로 넣습니다 | 참조→영상, 영상 고치기 | 권장 | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) |
| 공식이 권하는 값 | 참조가 한도를 넘으면: 겹치거나 없어도 되는 참조부터 뺍니다. 꼭 필요한 인물 · 물건 · 핵심 장면 · 맞춰야 할 소리를 먼저 남깁니다 | 참조→영상 | 권장 | [해피완 앱(중문)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md) |

</details>

## 읽은 공식 문서

- [HappyWan-视频生成(안내)](https://help.aliyun.com/zh/model-studio/happywan-guide)
- [HappyWan 视频生成Prompt指南(프롬프트 가이드)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-prompt-guide)
- [HappyWan-视频生成API参考(API 참조)](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference)
- [HappyWan - Video Generation(안내)](https://www.alibabacloud.com/help/en/model-studio/happywan-guide)
- [HappyWan Video Generation Prompt Guide(프롬프트 가이드)](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide)
- [HappyWan - Video Generation API Reference(API 참조)](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-api-reference)
- [HappyWan video generation(큐원클라우드 안내)](https://docs.qwencloud.com/developer-guides/video-generation/happywan-guide)
- [HappyWan Video Generation Prompt Guide(큐원클라우드 프롬프트 가이드)](https://docs.qwencloud.com/developer-guides/accuracy-tuning/happywan-prompt-guide)
- [HappyWan video generation(큐원클라우드 API 참조)](https://docs.qwencloud.com/api-reference/video-generation/happywan-video/create-task)
- [HappyWan模型使用指南(해피완 앱에 링크된 사용 안내)](https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE)
- [HappyWan: A Practical Guide(해피완 앱에 링크된 사용 안내)](https://alidocs.dingtalk.com/i/nodes/R1zknDm0WR6XzZ4LtdwoeGKlWBQEx5rG)
- [HappyWan PE · 视频提示词优化(공식 프롬프트 스킬 글)](https://www.happywan.cn/.well-known/agent-skills/happywan-pe/SKILL.md)
- [HappyWan PE — Video Prompt Engineering(공식 프롬프트 스킬 글)](https://www.happywan.com/.well-known/agent-skills/happywan-pe-en/SKILL.md)
- [HappyWan Clay Render(회색 모형 스킬 글)](https://www.happywan.com/.well-known/agent-skills/happywan-clay-render-en/SKILL.md)
- [From Brief to Final Cut: HappyWan Is Now Available](https://www.alibabacloud.com/blog/from-brief-to-final-cut-happywan-is-now-available_603885)
- [Blockout In, Film Out: A Previs Guide for HappyWan](https://www.alibabacloud.com/blog/blockout-in-film-out-a-previs-guide-for-happywan_603916)
- [AlibabaCloud-Official/HappyWan(안내 글만 있고 모델 파일은 없습니다)](https://github.com/AlibabaCloud-Official/HappyWan)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
