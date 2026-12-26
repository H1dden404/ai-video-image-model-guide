# Seedance 2.5

각 회사와 관계없는 비공식 정리입니다.

한 번에 30초까지 만들고 참조를 50개까지 받는 모델입니다. 공식 프롬프트 가이드가 가장 자세하고, 480p 드래프트로 먼저 볼 수 있는 하나뿐인 모델입니다.

바이트댄스, 영상 모델, 2026년 7월 31일 공개. 공식 문서를 확인한 날은 2026년 12월 26일입니다.

[웹에서 보기](https://h1dden404.github.io/ai-video-image-model-guide/models/seedance-2-5.html) (공식 문장과 복사 단추가 있습니다) / [전체 표로 돌아가기](../README.md)

## 방식마다 한도와 주의할 점

| 방식 | 프롬프트 길이 | 쓸 때 주의할 점 | 참조를 섞는 한도 | 가장 좋은 조건 |
|---|---|---|---|---|
| 참조→영상 | API는 중문 500자, 영문 1,000낱말까지를 권합니다. 넘으면 막히거나 잘린다는 말은 없고, 길면 자세한 것을 놓칠 수 있다고 합니다. 지몽과 드리미나 앱은 15,000자를 넘으면 만들기를 막습니다. | 참조마다 맡은 일을 적습니다. 영문은 @Image 1, 중문은 @图片1처럼 종류와 번호로 부르고, 번호는 같은 종류 안에서 넣은 차례입니다. 가져오지 않을 것도 함께 적으라고 합니다. 글은 비워도 됩니다. | 그림 30장, 영상 10개, 소리 10개를 함께 채워 모두 50개까지 넣습니다. 영상을 넣어도 그림 수는 줄지 않습니다. 영상끼리 더해 30초, 소리끼리 더해 30초까지입니다. 처음과 끝 그림 방식과 함께 못 쓰고, 진짜 사람 얼굴은 바로 못 올립니다. | 그림으로 넣는 대상은 1–8개, 영상이나 소리로 넣는 대상은 1–5개를 권합니다. 그 영상과 소리는 5–10초가 좋고, 대상이 5개까지면 여러 각도 그림도 됩니다. 이 값은 2.5 가이드의 것이고, 2.6에서 잰 값이라는 말은 없습니다. |
| 글→영상 | 「참조→영상」과 같습니다. | 주인공, 움직임, 장소, 화풍, 카메라, 소리 차례로 적으라고 합니다. 음악은 ( ), 효과음은 \< \>, 대사는 { }, 자막은 【 】로 묶습니다. 중국어가 아닌 대사는 앞에 어느 말인지 적습니다. 한국어로도 쓸 수 있습니다. | 참조를 넣지 않는 방식입니다. 길이는 4–30초에서, 비율은 여섯 가지에서 고릅니다. 480p로 뽑는 것과 미리 보기(드래프트)는 2.5에만 있고, 2.6은 720p부터 4K까지 나옵니다. 그림이나 영상을 넣으면 다른 방식으로 바뀝니다. | 짧고 정확한 말로 적고, 결과가 바란 것과 다르면 중요한 것을 앞에 두라고 합니다. 2.5 가이드는 시간을 1초 단위로 나눠 적으라고 권합니다. 비율과 길이는 글이 아니라 설정에서 정합니다. |
| 처음 그림→영상 | 「참조→영상」과 같습니다. | 글은 비워도 됩니다. 그림을 글에서 부르지 않고, API는 역할 항목(role)에 first\_frame이라고 적습니다. 중국어가 아닌 대사는 앞에 어느 말인지 적습니다. | 처음 그림 1장만 넣습니다. 참조 그림과 영상과 소리는 함께 못 넣습니다. 함께 쓰려면 참조→영상 방식으로 넣고, 글에 어느 그림이 첫 화면인지 적습니다. 비율은 고를 수 없고 처음 그림의 비율로 나옵니다. | 또렷하고 좋은 그림을 넣으라고 합니다. 한 장에 30MB 아래이고, 가로와 세로가 한 개에 300–6000화소여야 합니다. 2.5 가이드는 넣는 그림에 맞춰 0.4–2.5 사이의 아무 비율이나 된다고 적었습니다. |
| 처음과 끝 그림→영상 | 「참조→영상」과 같습니다. | 글은 비워도 됩니다. API는 역할 항목(role)에 first\_frame과 last\_frame을 꼭 적습니다. 처음과 끝에 같은 그림을 써도 됩니다. 중국어가 아닌 대사는 앞에 어느 말인지 적습니다. | 그림은 처음과 끝 2장뿐입니다. 참조 그림과 영상과 소리는 함께 못 넣습니다. 비율은 고를 수 없고 처음 그림을 따라갑니다. 두 그림의 비율이 다르면 API 문서는 끝 그림이 잘린다고, 2.5 가이드는 늘어난다고 적었습니다. | 처음 그림과 끝 그림의 비율을 똑같이 맞추라고 권합니다. 또렷하고 좋은 그림을 넣습니다. 길이는 4–30초에서 고르거나, -1로 두어 모델에 맡길 수 있습니다. |
| 영상 고치기 | API는 중문 500자, 영문 1,000낱말까지를 권하고, 막히는 한도는 적지 않았습니다. 지몽과 드리미나 앱의 편집 항목은 2,000자를 넘으면 만들기를 막습니다. 앱의 다른 항목은 15,000자까지라, 고치기에서만 크게 줄어듭니다. | 글에 고치기를 뜻하는 말을 꼭 넣으라고 합니다. 영문은 add, remove, replace 같은 말이고, 중문은 增加, 删除, 替换 같은 말입니다. 2.5 가이드는 한 번에 한 가지만 고치라고 합니다. | 고칠 영상이 꼭 있어야 하고 4–30초여야 합니다. 고칠 영상까지 세어 영상 10개에 모두 더해 30초, 그림 30장, 소리 10개까지입니다. 길이와 비율은 못 정합니다. 원본과 같은 비율, 거의 같은 길이로 나오며 0.4초쯤 짧을 수 있습니다. | 고칠 영상은 20초까지, 함께 넣는 참조 그림은 1–5장을 권합니다. 2.5로 만든 영상을 고치면 길이가 원본과 같다고 합니다. 둘 다 2.5 가이드의 말입니다. 넣는 영상과 나오는 영상은 모두 mov로 하라고 합니다. |
| 영상 늘리기 | 「참조→영상」과 같습니다. | 글에 늘리기를 뜻하는 말을 꼭 넣으라고 합니다. 중문은 向前延长이나 向后延长, 영문은 extend forward나 extend backward입니다. 영문의 방향 말은 공식 글끼리 어긋나니, 원본의 앞인지 뒤인지 풀어서 함께 적습니다. | 늘릴 영상이 꼭 있어야 합니다. 늘릴 영상까지 세어 영상 10개에 모두 더해 30초, 그림 30장, 소리 10개까지입니다. 길이는 4–30초에서 고르지만, 비율은 고를 수 없고 원본의 비율로 나옵니다. | 넣는 영상과 나오는 영상을 모두 mov로 하라고 권합니다. 지몽 앱의 2.5는 30초 안의 영상만 늘려 주고, 되풀이해 늘려도 모두 60초까지라고 적었습니다. |

## 참조를 섞어 넣을 때

| 쓰는 곳 | 그림만 | 그림과 영상 | 그림과 영상과 소리 | 처음과 끝 그림 | 공식이 권하는 조합 |
|---|---|---|---|---|---|
| API | **그림 30장** 그림만 넣으면 30장까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | **그림 30장, 영상 10개** 그림 수는 줄지 않습니다. 영상은 모두 더해 30초까지라, 10개를 다 채우면 하나에 평균 3초까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | **그림 30장, 영상 10개, 소리 10개** 모두 50개를 함께 채울 수 있습니다. 소리도 모두 더해 30초까지입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) | **처음 · 끝 그림 2장** 처음과 끝 그림을 쓰면 참조 그림, 영상, 소리를 함께 못 넣습니다. 함께 쓰려면 모두 참조로 넣고 글에 어느 그림이 첫 화면인지 적습니다. 비율은 처음 그림을 따라갑니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) | 2.5 가이드는 그림으로 넣는 대상은 1–8개, 영상이나 소리로 넣는 대상은 1–5개를 권합니다. 그 영상과 소리는 5–10초가 좋다고 합니다. |

## 공식이 말하는 만드는 차례

1. 먼저 만들 것을 한 문장으로 적습니다. 주인공, 장소, 사건, 화풍, 특별한 카메라 움직임을 넣습니다. [바이트플러스](https://ai.byteplus.com/resources/how-to-write-better-seedance-2-5-prompts)
2. 참조마다 맡은 일을 적고, 주인공과 짝을 짓고, 종류끼리 묶은 다음, 장면마다 쓸 것을 부릅니다. [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
3. 사건이 여럿이면 단계로 나누고, 단계마다 큰 변화 하나와 끝 모습을 적습니다. [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
4. 480p 드래프트로 먼저 만들어 구도와 움직임과 타이밍을 보고, 마음에 들면 그 번호로 1080p나 4K 완성본을 뽑습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6)
5. 일이 복잡하면 참조로 만들기와 고치기로 나눠 여러 번에 걸쳐 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
6. 정확해야 하는 자막 · 로고 · 끝 화면은 편집기에서 얹습니다. [바이트플러스](https://ai.byteplus.com/resources/seedance-image-to-video-tutorial)

## 프롬프트의 뼈대

```text
Asset Referencing → One-Sentence Summary → Detailed Plot Description → Additional Notes
```

① 참조마다 번호와 쓰임을 적습니다. ② 주인공 · 장소 · 사건 · 화풍 · 카메라를 한 문장으로 적습니다. ③ 시간이나 「컷 1, 컷 2」로 나눠 화면 · 카메라 · 동작 · 대사 · 효과음을 적습니다. ④ 끝까지 바뀌지 않을 것(카메라 자리 · 주변 · 소리 · 분위기)을 덧붙입니다. (바이트플러스 공식 틀을 줄여 옮김) [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)

## 영문으로 쓸 때

- 영문은 1,000낱말까지만 씁니다. 길면 모델이 자세한 것을 놓치고 중요한 것만 볼 수 있다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- 영어 대사가 중국어로 나올 것 같으면 적어도 「Use English.」라고 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- 대사는 언어, 지역 억양, 말투, 말하는 사람, {대사} 차례로 적습니다. 억양을 시키지 않았으면 미국식 · 영국식을 보태지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- 화면에 나올 영문은 철자가 틀릴 수 있습니다. 글자를 하나씩 떼어 차례로 나오게 시키거나, 글자를 그림으로 만들어 참조로 넣습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 고치기를 시키려면 edit the video · add · delete · remove · modify · replace · change 가운데 하나를 글에 꼭 넣습니다. (2.6과 2.5를 함께 다룬 안내의 말) [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6)
- 늘리기를 시키려면 extend나 continue 같은 말을 글에 꼭 넣습니다. (2.6과 2.5를 함께 다룬 안내의 말) [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6)
- 한국어로도 글을 쓸 수 있다고 적혀 있습니다. 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어 · 말레이어 · 태국어 · 아랍어 · 베트남어 · 한국어를 지원합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)

## 중문으로 쓸 때

- 중문은 500자까지만 씁니다. 길면 모델이 자세한 것을 놓칠 수 있다고 합니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh)
- 화면에 나올 한자는 비슷한 글자로 틀릴 수 있습니다(稳健 → 稳键). 정확한 글자를 그림으로 만들어 참조로 넣습니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh)
- 표정은 사자성어를 줄이고 풀어서 적습니다. 「津津有味地吃饭」보다 「만족한 웃음을 띠고 크게 떠먹는다」가 낫다고 합니다. [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh)
- 대사가 중국어가 아니면 앞에 어느 말인지 적습니다. 예 = 「女孩用日语轻声说：{…}」 [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
- 고치기를 시키려면 编辑视频 · 增加 · 加上 · 删除 · 去掉 · 修改 · 替换 · 改成 가운데 하나를 글에 꼭 넣습니다. (2.6과 2.5를 함께 다룬 안내의 말) [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh)
- 늘리기를 시키려면 向前延长 · 向后延长 · 延续 · 续写 가운데 하나를 글에 꼭 넣습니다. (2.6과 2.5를 함께 다룬 안내의 말) [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh)
- 음악은 (), 효과음은 \<\>, 대사는 {}, 자막은 【】 로 묶어 가릅니다. (2.6과 2.5를 함께 다룬 안내의 말) [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh)

## 참조를 넣고 부르는 법

- 올린 차례대로 번호를 붙이고, 참조마다 글로 묶습니다. 그림 안에 이름을 써 두고 글에서 이름만 부르면 인물이 섞입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 사람이 처음 나오는 차례대로 참조를 올립니다. 차례가 어긋나면 다른 인물로 바뀔 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 참조에서 쓰지 않을 것(배경 · 옷 · 인물)을 함께 적습니다. [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
- 참조 영상이 이미 또렷하면 무엇을 이어받는지만 적고, 동작을 하나하나 다시 적지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 대상이 5개까지면 여러 각도 그림도 됩니다. 5개를 넘으면 한 각도가 더 안정되고, 여러 각도가 필요하면 각도마다 한 장씩 나눕니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 같은 물건의 여러 각도를 넣을 때는 「네 장이 같은 등 하나를 뜻하고, 영상에는 늘 하나뿐」이라고 적습니다. [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
- 전능 참조에서 첫 화면을 정할 때는 「Use @Image1 as the first frame.」을 따로 한 문장으로 적습니다. 다른 말로 흐리지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- 콘티를 그대로 지키려면 한 장에 모으지 말고 컷마다 한 장씩 넣고, 첫 문장에 「그림 1부터 7까지 차례로 키프레임으로 쓴다」고 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 원본과 다른 비율이나 길이로 다시 만들 때는 고치기가 아니라 참조로 만들기로 하고, 글에 「이것은 영상 고치기가 아닙니다」라고 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)

## 하지 말라는 것

- 비율 · 길이 · 해상도 · 초당 장 수 · 소리 켜기를 글에 적지 않습니다. 설정에서 정합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- 시간 사이에 빈틈을 두지 않습니다(「0-3초 … 5-6초」). [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 한 번에 너무 많은 일을 넣지 않습니다. 컷이 지나치게 늘거나 이야기가 빠질 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 「1초에 세 번 고개를 젓는다」처럼 횟수를 시간으로 묶지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 0.5초처럼 잘게 맞춰 준다고 믿지 않습니다. 시간은 사건에 나눠 주는 몫이지 자르는 점이 아닙니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- 콘티 한 장에 칸을 너무 많이 넣거나 글씨를 많이 쓰지 않습니다. 열여덟 칸쯤이면 멈추거나 차례가 섞입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 「광기」 「몹시 놀람」 같은 센 감정 표현을 쓰지 않습니다. 눈이 빛나는 일이 생깁니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 대사 뒤에 낱말을 다시 쓰고 말투나 몸짓을 붙이지 않습니다. 자막이 생기기 쉽습니다. 「인물의 대사(감정): 내용」으로 적습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 자막이 든 참조 영상을 넣지 않습니다. 자막을 빼라는 말이 듣지 않습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 물 · 물결 · 메아리를 적으면 물방울 같은 잡소리가 날 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 고칠 때 두 가지 일을 한 문장에 넣지 않습니다. 한 번에 하나씩 나눕니다. [바이트플러스](https://ai.byteplus.com/resources/ai-video-editing-prompts-6-mistakes-and-fixes)

## 가장 좋은 조건

- 그림으로 넣는 대상(인물 · 동물 · 물건 · 장소)은 1–8개가 좋다고 합니다. 9–12개도 되지만 흔들릴 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 영상이나 소리로 넣는 대상은 1–5개가 좋다고 합니다. 6–10개도 되지만 흔들릴 수 있습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 대상을 보여 주는 영상과 소리의 길이는 5–10초가 좋다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 콘티 한 장은 15칸까지, 막대 인간이나 선으로 그린 그림이 좋다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 고칠 영상은 20초까지가 좋다고 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 고치기에 쓰는 참조 그림은 1–5장이 좋다고 합니다. 6–8장도 되지만 흔들립니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 해상도가 높은 AI 그림을 참조로 넣어 풀이나 잎에 지문 같은 무늬가 생기면, 그림을 나올 영상의 해상도보다 크지 않게 줄입니다. 720p보다 1080p에서 덜 생깁니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 참조 그림 한 장은 4K 안쪽으로 넣습니다. [바이트댄스 문서](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
- 늘릴 때는 넣는 영상과 나오는 영상을 모두 mov로 합니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 고친 영상의 길이를 원본과 똑같이 맞추려면 원본의 장 수를 8의 배수 더하기 1로 맞춥니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 글 길이에 못 박은 한도는 두지 않는다고 합니다. 길면 참조의 짝, 맡은 일, 사건, 끝 모습을 먼저 남기고 되풀이한 화풍 표현을 줄입니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)

## 다른 모델과 다른 점

- 2.0은 초 단위 시간을 따르지 않고 컷 번호만 따릅니다. 2.5는 정수 초를 따릅니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 2.0은 여러 각도 그림을 권하지 않습니다. 2.5는 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 2.0의 나오는 비율은 여섯 가지뿐입니다. 2.5는 넣는 그림이나 영상에 맞춰 0.4–2.5 사이의 아무 비율이나 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 2.5는 mov로 뽑을 수 있어 늘리기와 고치기에서 색과 밝기가 덜 바뀝니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- 드래프트(480p 미리 보기)는 2.5 기본 모델만 됩니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6)
- 화풍이 2.0과 꽤 다릅니다. 2.0의 느낌을 지키려면 2.0으로 만든 영상을 늘리기에 넣습니다. [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)

## 복사해 쓰는 틀

대괄호 [ ] 안을 채워 넣으면 됩니다.

### 글→영상

네 줄입니다. 보이는 일, 화면의 느낌, 카메라, 소리 차례로 채웁니다. 대사는 { }, 효과음은 \< \>, 음악은 ( )로 묶습니다. 비율과 길이와 해상도는 글이 아니라 설정에서 정합니다.

영문

```text
What we see: [who] is [doing what] at [place, time of day].
Look: [style], lit from [direction], mainly [colors].
Camera: [framing], [one move, or locked off].
Sound: {[spoken line, with its language]} <[sound effect]> ([music]).
```

중문

```text
画面：[谁]在[地点、时段][做什么]。
风格：[风格]，光从[方向]来，主色是[颜色]。
镜头：[景别]，[一种运动，或固定不动]。
声音：{[台词，注明语种]} <[音效]> ([音乐])。
```

### 참조→영상

첫 줄에 무엇을 만들지, 다음 네 줄에 참조마다 가져올 것과 버릴 것을 적습니다. 이어서 시간 차례의 사건, 마지막 모습, 끝까지 바뀌면 안 되는 것을 적습니다. 시간은 정수 초로 빈틈없이 잇습니다.

영문

```text
Goal: a [N]-second [kind of video] in which [main event].
@Image1: take only [the face and clothes of A], ignore the background.
@Image2: take only [the place and its light], ignore the people.
@Video1: take only [the movement or camera path].
@Audio1: take only [whose voice, or the music].
0-[N] s: [event + camera]
[N]-[M] s: [event + camera]
Last picture: [what is visible].
Never change: [face, clothes, number of people, who holds what].
```

중문

```text
目标：一段[N]秒的[视频类型]，讲[主要事件]。
@图片1：只取[A的脸和衣服]，背景不要。
@图片2：只取[地点和光线]，人物不要。
@视频1：只取[动作或镜头路线]。
@音频1：只取[谁的声音，或音乐]。
0-[N]秒：[事件＋镜头]
[N]-[M]秒：[事件＋镜头]
最后一幅画面：[能看到什么]。
全程不变：[脸、衣服、人数、道具在谁手里]。
```

### 영상 고치기

첫 줄에 바꿀 것 하나와 참조 그림의 쓰임을, 둘째 줄에 그대로 둘 것을 적습니다. edit the video나 replace 같은 말(중문은 编辑视频, 替换)이 글에 있어야 고치기로 알아듣습니다.

영문

```text
Edit the video @Video1: replace [what is there now] with [what you want]. Use @Image1 only for [its look].
Leave the rest alone: [people, place, camera path, order of events, sound].
```

중문

```text
编辑视频 @视频1：把[现在的东西]替换成[想要的东西]，@图片1 只用来看[外观]。
其余都不动：[人物、地点、镜头路线、事情的先后、声音]。
```

### 영상 늘리기

원본의 마지막 장면 뒤로 몇 초를 잇는지, 이어서 벌어질 일, 끝 장면, 이어져야 할 것을 차례로 적습니다. 영문은 방향을 나타내는 낱말이 문서마다 달라서 after its final frame처럼 풀어 씁니다.

영문

```text
Extend @Video1 for [N] more seconds, picking up right after its final frame.
Next: [what happens, in order].
It ends on: [last picture].
Carry over: [faces, clothes, light, camera speed, background sound].
```

중문

```text
向后延长 @视频1，从最后一帧接着演[N]秒。
接下来：[按顺序写发生的事]。
停在：[最后的画面]。
接着用：[脸、衣服、光线、镜头速度、环境声]。
```

## 중문 문서와 영문 문서가 다른 곳

| 다른 점 | 권하는 쪽 | 중문 | 영문 |
|---|---|---|---|
| 같은 문제가 2.5 프롬프트 가이드에도 있습니다. 중문은 向后延长, 영문은 backward라고 적었습니다. | 공식 프롬프트 스킬 sd25-pe 0.1.1의 뜻풀이(forward = 원본 다음)를 따르는 것이 맞아 보입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 영상 늘리기의 방향 말이 뒤집혀 있습니다. 중문의 向后(뒤로)는 원본이 끝난 다음을 잇는다는 뜻인데, 영문 안내는 이것을 backward로 옮겼습니다. 그런데 공식 영문 프롬프트 스킬과 영문 블로그는 forward를 원본 다음, backward를 원본 앞이라고 적습니다. | 뜻을 또렷이 정한 쪽은 공식 프롬프트 스킬 sd25-pe 0.1.1 입니다(「Forward Extension (After the Original Video)」). 영문으로 쓸 때는 방향 낱말만 믿지 말고 「after the final frame of Video 1」처럼 풀어 적는 편이 안전합니다. 이 권고는 공식 문서의 말이 아니라, 두 글을 비교해 이 자료에서 덧붙인 것입니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 더 자세한 뼈대 모음(라크 문서)의 주소가 중문 가이드에만 있습니다. 영문 가이드에는 그 주소가 없습니다. | 라크 문서에는 「Last updated: Sep 21」이라고 적혀 있습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 점토 모형 영상을 참조로 쓸 때의 주의가 중문에만 있습니다. 팔다리나 날개처럼 섬세하게 움직이는 부분은 빼고 몸통만 남기라고 합니다. | 중문판이 더 자세합니다. 영문 가이드는 영문에서 따로 쓴 글이라고 파일 안에 적혀 있습니다(「Source ownership: English-original」). | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 2.5 영문 가이드는 중문을 옮긴 글이 아니라 영문으로 따로 쓴 글입니다. 그래서 예제의 말(예 = 억양 바꾸기 예제)이 서로 다릅니다. | 둘 다 현재 버전이고, 숫자(8명 · 5명 · 15칸 · 20초)는 같습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 참조를 부르는 말이 다릅니다. 영문은 @Image 1, 중문은 @图片1이고, 중문 예제 안에서는 @image1과 @图片1을 섞어 씁니다. | 둘 다 현재 버전입니다. 글의 말에 맞는 쪽을 쓰면 됩니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 인터넷 찾기 도구(web\_search) 항목이 중문 API 문서에만 있습니다. 영문 문서의 항목 목록에는 없습니다. | 두 문서 모두 2.6을 다루는 현재 버전입니다. 중국판 서비스에만 있는 기능으로 보이나, 영문판에서 안 된다는 말도 없습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |  |
| 영문 API 문서에는 시드값(seed) 항목이 있고, 중문 API 문서의 항목 목록에는 없습니다. 중문 안내의 드래프트 설명에는 시드값을 이어 쓴다는 말이 남아 있습니다. | 어느 쪽이 최신인지 날짜로 가를 수 없습니다. 영문 문서는 1.0 버전의 항목(frames · camera\_fixed)까지 남겨 두었고, 중문 문서는 1.0을 모두 뺐습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 얼굴이 나온 그림 가운데 받아 주는 것의 범위가 다릅니다. 중문은 Seedream 5.5까지 넣었고, 영문은 5.0 계열만 적었습니다. | 중문이 최신으로 보입니다. Seedream 5.5는 2026년 10월에 나왔습니다. | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |

## 한도 값

등급의 뜻은 [README](../README.md#한계와-틀린-곳-알리기)에 있습니다. 방식을 적지 않은 값은 모든 방식에 똑같이 적용됩니다.

<details><summary>BytePlus ModelArk API(영문 문서) (값 125개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 중문 500자까지 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 프롬프트 길이 한도 | 영문 1,000낱말까지 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 프롬프트 길이 한도 | 강제 한도 · 섞어 쓸 때 세는 법: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 글이 너무 길면: 글이 길면 모델이 자세한 것을 놓치고 요점만 따라가, 시킨 것이 영상에서 빠질 수 있습니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 길이 한도를 넘기면 | 오류나 잘림: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 글로 쓸 때: 글 안에서 자막과 소리(배경 음악 · 효과음 · 대사)를 넣지 말라고 쓰는 것은 된다고 적혀 있습니다 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 네거티브 프롬프트 | 소리를 모두 빼려면: 소리 켜기(generate\_audio)를 false로 두면 소리 없는 영상이 나옵니다. 기본값은 켜짐이고, 켜면 소리는 늘 두 채널 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 네거티브 프롬프트 | 참조 영상을 넣고 자막을 빼려면: 참조 영상에 자막이 들어 있으면 자막을 빼라는 말이 듣지 않을 수 있습니다. 자막 없는 영상을 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 참조 그림 수 | 0–30장 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음 그림과 끝 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 그림 수 | 처음과 끝에 같은 그림을 쓰려면: 됩니다. 다만 두 항목에 저마다 넣습니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 0–10개 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 1–10개(고칠 영상이 적어도 하나) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 수 | 1–10개(늘릴 영상이 적어도 하나) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(한 개) | 한 개에 2–30초 | 참조→영상, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(한 개) | 모델이 「고칠 영상」으로 본 영상: 고칠 영상은 4–30초 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(한 개) | 함께 넣는 다른 참조 영상: 한 개에 2–30초. 다만 고칠 영상까지 모두 더해 30초를 넘지 않아야 합니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지(고칠 영상도 더합니다) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지(늘릴 영상도 더합니다) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 소리 수 | 0–10개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조 소리 길이 | 한 개에 2–30초, 모두 더해 30초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 참조를 모두 합친 수 | 50개까지(그림 30 + 영상 10 + 소리 10) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 참조를 모두 합친 수 | 가장 적게: 그림 · 영상 · 소리 가운데 적어도 하나 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 글을 쓰는 말: 한국어로도 쓸 수 있습니다. 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어 · 말레이어 · 태국어 · 아랍어 · 베트남어 · 한국어를 받습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 글 끝에 -- 로 붙여 적으면: 틀린 값이 그냥 무시되거나 오류가 날 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 적는 길: 요청 항목에 바로 넣기를 권합니다. 이때는 틀린 값을 오류로 알려 줌 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 1080p나 4K로 뽑으면(mp4): 10비트 색과 H.265로 나와서, 열리지 않는 재생기가 있을 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 나오는 파일을 mov로 정하면: H.264 · 4:4:4 색 · PCM 소리로 나와서, 열리지 않는 재생기가 있을 수 있습니다. 정하지 않으면 mp4 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 만들기 요청은 1분에 15번까지, 한꺼번에 돌아가는 일은 1개까지 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-list) |
| 조건에 따라 달라지는 값 | 길이를 -1로 두면: 모델이 4–30초 안에서 정수 초로 알아서 정합니다. 영상 길이는 요금에 영향을 준다고 적혀 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 드래프트(미리 보기)로 만들면: 480p로만 나옵니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 드래프트에서 완성본을 뽑으면: 1080p나 4K로만 뽑을 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 드래프트에서 완성본을 뽑으려면: 드래프트를 만든 모델과 같은 모델이어야 하고, 해상도는 꼭 적어야 합니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 드래프트 번호를 쓸 수 있는 동안: 만든 때부터 14일 동안만 쓸 수 있습니다. 2026년 10월 28일 10시(UTC+8)보다 앞서 만든 것은 7일. 지나면 완성본을 뽑을 수 없습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 완성본을 뽑을 때 다른 설정을 적지 않으면: 드래프트에서 정한 값이 아니라 기본값을 씁니다(끝 그림 돌려받기 · 파일 형식 · 워터마크) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 종류마다 한도가 따로라서 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 한 개에 2–30초이면서 모두 더해 30초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면(참조 수나 길이가 줄어드는지): 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | flash 모델로 바꾸면: 그림 10장 · 영상 5개 · 소리 5개, 모두 20개로 줄어듭니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 됩니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 그림이나 영상에 진짜 사람 얼굴이 있으면: 바로 올릴 수 없습니다. 셋 가운데 하나로 넣음: 정해진 모델로 같은 계정에서 30일 안에 만든 원본 결과물 · 미리 준비된 디지털 인물 · 사용 허락을 받은 실제 인물 자산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 자기 결과물을 다시 넣으면: 같은 계정에서 30일 안에 만든 원본만 받습니다. 씨댄스 2.6 · 2.5 · 2.0 계열의 영상과 그 끝 그림, 그리고 시드림 5.0-lite · 5.0-pro · 5.0-flash가 글로 만든 그림이 해당됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 결과물을 편집하거나 다른 곳에서 가져오면: 받지 않습니다. 다른 곳에서 만든 것이나 다시 편집한 것은 안 되고, 압축하거나 전달한 파일도 막힐 수 있습니다. 얼굴이 없는 결과물에는 이 제한이 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 허락받은 실제 인물을 쓰려면: 본인 확인과 본인의 허락을 거친 뒤 그림 · 영상 · 소리를 올리고, 하나마다 받은 자산 ID로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 조건에 따라 달라지는 값 | 작업 종류를 auto로 두면(기본값): 모델이 넣은 것과 글을 보고 새로 만들기 · 고치기 · 늘리기 가운데 하나로 정한 뒤 값을 검사합니다. 맞지 않으면 일을 맡긴 뒤에 오류가 납니다(고치기로 보면 길이는 -1, 비율은 adaptive여야 합니다) | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 그림을 글로 첫 화면이나 끝 화면이라고 정하면: 비율이 묶이지 않고, 그 그림과 비슷하지만 똑같지 않을 수 있습니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 조건에 따라 달라지는 값 | 작업 종류를 reference · edit · extend로 정하면: 맡길 때 그 종류의 조건을 먼저 검사해 어긋나면 바로 오류가 납니다. 통과해도 글의 뜻이 다른 종류로 보이면 나중에 오류가 납니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 참조→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 넣은 그림에 진짜 사람이 있으면: 막힐 수 있습니다. 넣은 그림에 진짜 사람이 들어 있는 것으로 보이면 나는 오류가 따로 있고, 그림을 바꿔 다시 하라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/error-codes) |
| 조건에 따라 달라지는 값 | 처음 그림을 넣으면: 비율을 고를 수 없습니다(adaptive만). 결과가 처음 그림의 비율을 따라감 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면: 처음 그림이 기준이 되고 끝 그림이 알아서 잘립니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면 · 2.5 프롬프트 가이드의 말: 끝 그림이 늘어난다고 적힘 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 고칠 영상은 4–30초, 함께 넣는 다른 영상은 한 개에 2–30초이고, 모두 더해 30초까지 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 소리나 그림만 넣으면: 안 됩니다. 고칠 참조 영상이 적어도 하나 있어야 합니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면(어느 것이 바탕인지): 모델이 글을 보고 고칠 영상 하나를 고릅니다. 비율은 그 영상과 같고, 길이는 거의 같게 나옵니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 영상 고치기로 하면: 비율은 adaptive, 길이는 -1로만 되고, 고칠 영상은 4–30초여야 합니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 고친 결과의 비율과 길이: 비율은 고칠 영상과 같고 길이는 거의 같습니다. 0.4초쯤 짧거나 정수 초가 아닐 수 있습니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 2.5로 만든 영상을 고치면: 길이가 원본과 같습니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 조건에 따라 달라지는 값 | 고치기로 시키려면: 글에 고치기를 뜻하는 낱말이 하나는 있어야 합니다(add · remove · replace 같은 말) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 조건에 따라 달라지는 값 | 참조 소리나 그림만 넣으면: 안 됩니다. 늘릴 참조 영상이 적어도 하나 있어야 합니다 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면(어느 것이 바탕인지): 모델이 글을 보고 늘릴 영상 하나를 고릅니다. 비율이 그 영상에 맞춰짐 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 영상 늘리기로 하면: 비율은 adaptive로만 됩니다(결과가 원본 비율을 따라감). 길이는 정할 수 있습니다 | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 조건에 따라 달라지는 값 | 늘리기로 시키려면: 글에 늘리기를 뜻하는 낱말이 하나는 있어야 합니다(extend forward · extend backward · continue 같은 말) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 함께 쓸 수 없는 것 | 드래프트에서 완성본을 뽑을 때: 글 · 참조 · 길이 · 비율 · 시드값 · 소리 켜기 · 작업 종류를 다시 넣으면 값이 같아도 오류가 납니다. 드래프트의 것을 그대로 이어 씁니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 함께 쓸 수 없는 것 | 처음 그림 방식 · 처음과 끝 그림 방식 · 전능 참조(그림 · 영상 · 소리)는 셋 가운데 하나만 쓸 수 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 함께 쓸 수 없는 것 | 참조와 첫 화면을 둘 다 쓰고 싶을 때: 대신하는 길: 전능 참조로 넣고 글에 「이미지 1이 첫 화면」이라고 적으면 비슷하게 됩니다. 똑같이 맞추려면 처음과 끝 그림 방식을 씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 함께 쓸 수 없는 것 | 이 방식과 비율 고르기는 함께 못 씁니다(adaptive만 됩니다) | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 함께 쓸 수 없는 것 | 영상 고치기와 길이 정하기는 함께 못 씁니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 한 장 30MB 아래 / 가로세로 300–6000화소 / 가로 나누기 세로 0.4–2.5 / 요청 전체 64MB까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 그림 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 그림 파일 | JPG가 오류를 내면: 흔하지 않은 방식으로 색을 줄인 JPG는 읽지 못할 수 있습니다. 보통 JPG(4:2:0 · 4:2:2 · 4:4:4)나 PNG로 바꿔 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 넣을 영상 파일 | mp4 · mov / 480p · 720p · 1080p · 4K / 하나 200MB까지 / 초당 24–60장 / 화소 수 407,696–8,847,360 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 영상 하나의 크기: 가로세로 한 개에 300–6000화소 / 가로 나누기 세로 0.4–2.5. 화소 수 한도와 함께 지켜야 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 영상 안의 형식: 화면은 H.264나 H.265, 소리는 mp4 면 AAC · MP3, mov 면 AAC · MP3 · PCM | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 영상 파일 | 넣는 길: 누구나 열 수 있는 주소(URL)나 자산 ID(asset://…)로만 넣습니다. 그림과 소리와 달리 Base64로는 못 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 소리 파일 | wav · mp3 / 하나 15MB까지 / 요청 전체 64MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 넣을 소리 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 디지털 인물 소리의 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 길이 | 4–30초 사이의 정수 초 또는 -1(알아서) · 기본값 -1초 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 길이 | 정할 수 없습니다(-1만 됩니다). 고칠 영상(4–30초)과 거의 같은 길이로 나오고, 0.4초쯤 짧거나 정수 초가 아닐 수 있습니다 | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K(기본값 720p) |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 만들 수 있는 해상도 | 480p의 실제 크기: 16:9는 854×480화소, 9:16은 480×854화소 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-list) |
| 초당 프레임 수 | 길이와의 관계: 실제 길이 = 전체 장 수 나누기 24. 알려 주는 길이는 소수점 아래를 버린 값이라 실제와 다를 수 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 초당 프레임 수 | 장 수로 길이를 정하려면: 이 버전에서는 안 됩니다. 장 수를 적는 항목(frames)을 받는 모델로 1.0-pro와 1.0-pro-fast만 적혀 있습니다 |  | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(글을 보고 여섯 가운데 고릅니다) · 기본값 adaptive | 참조→영상, 글→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 고를 수 없습니다. 처음 그림의 비율을 따라감(adaptive) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 비율이 넣은 것에 묶이는 방식에서: 넣은 그림이나 영상에 맞춰 0.4–2.5 사이의 아무 비율이나 됩니다(2.0은 여섯 가지뿐) | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 화면 비율 | 고를 수 없습니다. 고칠 영상의 비율을 따라감(adaptive) | 영상 고치기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 화면 비율 | 고를 수 없습니다. 늘릴 영상의 비율을 따라감(adaptive) | 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 글→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 한 번에 만드는 개수 | 1개 | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 소리와 자막을 적을 때: 소리와 글자 표시: 음악 ( ) · 효과음 \< \> · 대사 { } · 자막 【 】 |  | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 글에서 참조를 부르는 법 | 부르는 말: @Image 1 · @Video 1 · @Audio 1처럼 부르고, 저마다 무엇을 가져오고 무엇은 가져오지 않을지 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 글에서 참조를 부르는 법 | 번호를 매기는 법: 같은 종류 안에서 요청에 넣은 차례. 그림, 영상, 소리를 저마다 따로 계산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 글에서 참조를 부르는 법 | 자산 ID로 넣었을 때: 자산 ID(asset-…)로는 글에서 부를 수 없습니다. 이때도 「종류 + 번호」로 부르고, 번호는 같은 종류 안의 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-portrait-asset-guide) |
| 글에서 참조를 부르는 법 | API 요청에 넣을 때: role 항목에 그림은 reference\_image, 영상은 reference\_video, 소리는 reference\_audio를 반드시 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 그림 여러 장을 차례대로 지키게 하려면: 컷마다 그림을 한 장씩 차례로 넣고, 첫 문장에 「Use Images 1 to 7 in order as keyframes.」처럼 적습니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 글에서 참조를 부르는 법 | 주인공이 여럿이면: 화면에 처음 나오는 차례대로 올리고, 글 속 번호도 그 차례에 맞춤 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame으로 정합니다. 이 문서는 role을 적지 않아도 된다고 합니다 | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 글에서 참조를 부르는 법 | 2.6과 2.5 안내의 말: first\_frame을 반드시 적으라고 합니다(적지 않아도 된다는 만들기 API 문서와 다름) | 처음 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame과 last\_frame으로 정합니다(반드시 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 공식이 권하는 값 | 중문 500자까지 · 영문 1,000낱말까지. 길면 자세한 것을 놓칠 수 있습니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api) |
| 공식이 권하는 값 | 짧고 정확한 보통 말로 씁니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 결과가 바란 것과 다를 때: 흐린 말을 또렷한 말로 바꾸고, 덜 중요한 것은 지우고, 중요한 것을 앞에 둡니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 시간을 1초 단위로 나눠 적습니다 | 글→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 작업 종류를 정하지 않을 때는 비율 adaptive · 길이 -1, 참조 영상은 한 개에 4–30초 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 공식이 권하는 값 | 그림으로 넣는 대상(인물 · 동물 · 물건 · 장소)은 1–8개. 9–12개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 영상이나 소리로 넣는 대상은 1–5개. 6–10개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 대상을 보여 주는 영상과 소리는 5–10초 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 대상이 5개까지면 한 각도든 여러 각도든 됩니다. 그보다 많으면 한 각도가 더 안정되고, 여러 각도가 필요하면 각도마다 한 장씩 나눔 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 한 장에 담는 콘티는 15칸까지 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 해상도가 높은 AI 그림을 넣어 풀이나 잎에 지문 같은 무늬가 생기면: 참조 그림을 나올 영상의 해상도보다 크지 않게 줄입니다 | 참조→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 또렷하고 좋은 그림을 올립니다(결과에 크게 영향을 줌) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial) |
| 공식이 권하는 값 | 처음 그림과 끝 그림의 비율을 같게 | 처음과 끝 그림→영상 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 고칠 영상은 20초까지. 더 길면 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 고치기에 쓰는 참조 그림은 1–5장. 6–8장도 되지만 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |
| 공식이 권하는 값 | 넣는 영상과 나오는 영상 모두 mov | 영상 고치기, 영상 늘리기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6) |
| 공식이 권하는 값 | 길이를 원본과 똑같이 맞추려면 넣는 영상의 장 수를 8의 배수 더하기 1로 맞춤(예: 161장) | 영상 고치기 | 권장 | [바이트플러스](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide) |

</details>

<details><summary>볼케이노 엔진 API(중문 문서) (값 124개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 중문 500자까지 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 프롬프트 길이 한도 | 영문 1,000낱말까지 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 프롬프트 길이 한도 | 강제 한도 · 섞어 쓸 때 세는 법: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 글이 너무 길면: 글이 길면 모델이 자세한 것을 놓치고 요점만 따라가, 시킨 것이 영상에서 빠질 수 있습니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 길이 한도를 넘기면 | 오류나 잘림: 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 글로 쓸 때: 글 안에서 자막과 소리(배경 음악 · 효과음 · 대사)를 넣지 말라고 쓰는 것은 된다고 적혀 있습니다 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 네거티브 프롬프트 | 소리를 모두 빼려면: 소리 켜기(generate\_audio)를 false로 두면 소리 없는 영상이 나옵니다. 기본값은 켜짐이고, 켜면 소리는 늘 두 채널 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 네거티브 프롬프트 | 참조 영상을 넣고 자막을 빼려면: 참조 영상에 자막이 들어 있으면 자막을 빼라는 말이 듣지 않을 수 있습니다. 자막 없는 영상을 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 참조 그림 수 | 0–30장 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음 그림 1장 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음 그림과 끝 그림 2장 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 그림 수 | 처음과 끝에 같은 그림을 쓰려면: 됩니다. 다만 두 항목에 저마다 넣습니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 0–10개 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 1–10개(고칠 영상이 적어도 하나) | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 수 | 1–10개(늘릴 영상이 적어도 하나) | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(한 개) | 한 개에 2–30초 | 참조→영상, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(한 개) | 모델이 「고칠 영상」으로 본 영상: 고칠 영상은 4–30초 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(한 개) | 함께 넣는 다른 참조 영상: 한 개에 2–30초. 다만 고칠 영상까지 모두 더해 30초를 넘지 않아야 합니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지(고칠 영상도 더합니다) | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30초까지(늘릴 영상도 더합니다) | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 소리 수 | 0–10개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조 소리 길이 | 한 개에 2–30초, 모두 더해 30초까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 참조를 모두 합친 수 | 50개까지(그림 30 + 영상 10 + 소리 10) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 참조를 모두 합친 수 | 가장 적게: 그림 · 영상 · 소리 가운데 적어도 하나 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 쓰는 말: 한국어로도 쓸 수 있습니다. 중국어 · 영어 · 스페인어 · 인도네시아어 · 포르투갈어 · 일본어 · 말레이어 · 태국어 · 아랍어 · 베트남어 · 한국어를 받습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 글 끝에 -- 로 붙여 적으면: 틀린 값이 그냥 무시되거나 오류가 날 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 해상도 · 비율 · 길이를 적는 길: 요청 항목에 바로 넣기를 권합니다. 이때는 틀린 값을 오류로 알려 줌 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 1080p나 4K로 뽑으면(mp4): 10비트 색과 H.265로 나와서, 열리지 않는 재생기가 있을 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 나오는 파일을 mov로 정하면: H.264 · 4:4:4 색 · PCM 소리로 나와서, 열리지 않는 재생기가 있을 수 있습니다. 정하지 않으면 mp4 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면: 만들기 요청은 1분에 15번까지, 한꺼번에 돌아가는 일은 1개까지 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/model-list?lang=zh) |
| 조건에 따라 달라지는 값 | 길이를 -1로 두면: 모델이 4–30초 안에서 정수 초로 알아서 정합니다. 영상 길이는 요금에 영향을 준다고 적혀 있습니다 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 드래프트(미리 보기)로 만들면: 480p로만 나옵니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 드래프트에서 완성본을 뽑으면: 1080p나 4K로만 뽑을 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 드래프트에서 완성본을 뽑으려면: 드래프트를 만든 모델과 같은 모델이어야 하고, 해상도는 꼭 적어야 합니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 드래프트 번호를 쓸 수 있는 동안: 만든 때부터 14일 동안만 쓸 수 있습니다. 2026년 10월 28일 10시(UTC+8)보다 앞서 만든 것은 7일. 지나면 완성본을 뽑을 수 없습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 완성본을 뽑을 때 다른 설정을 적지 않으면: 드래프트에서 정한 값이 아니라 기본값을 씁니다(끝 그림 돌려받기 · 파일 형식 · 워터마크) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 종류마다 한도가 따로라서 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개) | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 한 개에 2–30초이면서 모두 더해 30초까지 | 참조→영상, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 4K로 뽑으면(참조 수나 길이가 줄어드는지): 공식 글에서 못 찾음 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | flash 모델로 바꾸면: 그림 10장 · 영상 5개 · 소리 5개, 모두 20개로 줄어듭니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 됩니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 그림이나 영상에 진짜 사람 얼굴이 있으면: 바로 올릴 수 없습니다. 셋 가운데 하나로 넣음: 정해진 모델로 같은 계정에서 30일 안에 만든 원본 결과물 · 미리 준비된 디지털 인물 · 사용 허락을 받은 실제 인물 자산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 자기 결과물을 다시 넣으면: 같은 계정에서 30일 안에 만든 원본만 받습니다. 씨댄스 2.6 · 2.5 · 2.0 계열의 영상과 그 끝 그림, 그리고 시드림 5.5 · 5.0-pro · 5.0-flash가 글로 만든 그림이 해당됩니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 얼굴이 나온 결과물을 편집하거나 다른 곳에서 가져오면: 받지 않습니다. 다른 곳에서 만든 것이나 다시 편집한 것은 안 되고, 압축하거나 전달한 파일도 막힐 수 있습니다. 얼굴이 없는 결과물에는 이 제한이 없습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 허락받은 실제 인물을 쓰려면: 본인 확인과 본인의 허락을 거친 뒤 그림 · 영상 · 소리를 올리고, 하나마다 받은 자산 ID로 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 작업 종류를 auto로 두면(기본값): 모델이 넣은 것과 글을 보고 새로 만들기 · 고치기 · 늘리기 가운데 하나로 정한 뒤 값을 검사합니다. 맞지 않으면 일을 맡긴 뒤에 오류가 납니다(고치기로 보면 길이는 -1, 비율은 adaptive여야 합니다) | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 그림을 글로 첫 화면이나 끝 화면이라고 정하면: 비율이 묶이지 않고, 그 그림과 비슷하지만 똑같이 맞지는 않습니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 작업 종류를 reference · edit · extend로 정하면: 맡길 때 그 종류의 조건을 먼저 검사해 어긋나면 바로 오류가 납니다. 통과해도 글의 뜻이 다른 종류로 보이면 나중에 오류가 납니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 참조→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 넣은 그림에 진짜 사람이 있으면: 막힐 수 있습니다. 넣은 그림에 진짜 사람이 들어 있는 것으로 보이면 나는 오류가 따로 있고, 그림을 바꿔 다시 하라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/error-codes?lang=zh) |
| 조건에 따라 달라지는 값 | 처음 그림을 넣으면: 비율을 고를 수 없습니다(adaptive만). 결과가 처음 그림의 비율을 따라감 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면: 처음 그림이 기준이 되고 끝 그림이 알아서 잘립니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 두 그림의 비율이 다르면 · 2.5 프롬프트 가이드의 말: 끝 그림이 늘어난다고 적힘 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 글을 비우면: 됩니다. 글은 꼭 넣지 않아도 됩니다 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면: 고칠 영상은 4–30초, 함께 넣는 다른 영상은 한 개에 2–30초이고, 모두 더해 30초까지 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 소리나 그림만 넣으면: 안 됩니다. 고칠 참조 영상이 적어도 하나 있어야 합니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면(어느 것이 바탕인지): 모델이 글을 보고 고칠 영상 하나를 고릅니다. 비율은 그 영상과 같고, 길이는 거의 같게 나옵니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 영상 고치기로 하면: 비율은 adaptive, 길이는 -1로만 되고, 고칠 영상은 4–30초여야 합니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 고친 결과의 비율과 길이: 비율은 고칠 영상과 같고 길이는 거의 같습니다. 0.4초쯤 짧거나 정수 초가 아닐 수 있습니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 2.5로 만든 영상을 고치면: 길이가 원본과 같습니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 조건에 따라 달라지는 값 | 고치기로 시키려면: 권하는 설정 방법에 编辑视频 · 增加 · 加上 · 删除 · 去掉 · 修改 · 替换 · 改成 가운데 하나는 글에 넣으라고 적힘 | 영상 고치기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 소리나 그림만 넣으면: 안 됩니다. 늘릴 참조 영상이 적어도 하나 있어야 합니다 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 참조 영상을 여러 개 넣으면(어느 것이 바탕인지): 모델이 글을 보고 늘릴 영상 하나를 고릅니다. 비율이 그 영상에 맞춰짐 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 영상 늘리기로 하면: 비율은 adaptive로만 됩니다(결과가 원본 비율을 따라감). 길이는 정할 수 있습니다 | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 조건에 따라 달라지는 값 | 늘리기로 시키려면: 권하는 설정 방법에 向前延长 · 向后延长 · 延续 · 续写 가운데 하나는 글에 넣으라고 적힘. 다만 같은 글 뒤쪽의 사용 예제는 방향 말 없이 延长 만 씁니다 | 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 함께 쓸 수 없는 것 | 드래프트에서 완성본을 뽑을 때: 글 · 참조 · 길이 · 비율 · 소리 켜기 · 작업 종류를 다시 넣으면 값이 같아도 오류가 납니다. 드래프트의 것을 그대로 이어 씁니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 함께 쓸 수 없는 것 | 처음 그림 방식 · 처음과 끝 그림 방식 · 전능 참조(그림 · 영상 · 소리)는 셋 가운데 하나만 쓸 수 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 함께 쓸 수 없는 것 | 참조와 첫 화면을 둘 다 쓰고 싶을 때: 대신하는 길: 전능 참조로 넣고 글에 「이미지 1이 첫 화면」이라고 적으면 비슷하게 됩니다. 똑같이 맞추려면 처음과 끝 그림 방식을 씁니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 함께 쓸 수 없는 것 | 이 방식과 비율 고르기는 함께 못 씁니다(adaptive만 됩니다) | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 함께 쓸 수 없는 것 | 영상 고치기와 길이 정하기는 함께 못 씁니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 한 장 30MB 아래 / 가로세로 300–6000화소 / 가로 나누기 세로 0.4–2.5 / 요청 전체 64MB까지 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 그림 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 그림 파일 | JPG가 오류를 내면: 흔하지 않은 방식으로 색을 줄인 JPG는 읽지 못할 수 있습니다. 보통 JPG(4:2:0 · 4:2:2 · 4:4:4)나 PNG로 바꿔 넣습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 넣을 영상 파일 | mp4 · mov / 480p · 720p · 1080p · 4K / 하나 200MB까지 / 초당 24–60장 / 화소 수 407,696–8,847,360 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 영상 하나의 크기: 가로세로 한 개에 300–6000화소 / 가로 나누기 세로 0.4–2.5. 화소 수 한도와 함께 지켜야 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 영상 안의 형식: 화면은 H.264나 H.265, 소리는 mp4 면 AAC · MP3, mov 면 AAC · MP3 · PCM | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 영상 파일 | 넣는 길: 누구나 열 수 있는 주소(URL)나 자산 ID(asset://…)로만 넣습니다. 그림과 소리와 달리 Base64로는 못 넣습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 소리 파일 | wav · mp3 / 하나 15MB까지 / 요청 전체 64MB까지 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 넣을 소리 파일 | 넣는 길: 누구나 열 수 있는 주소(URL) · Base64 · 디지털 인물 소리의 자산 ID(asset://…). 큰 파일은 Base64로 넣지 말라고 합니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 길이 | 4–30초 사이의 정수 초 또는 -1(알아서) · 기본값 -1초 | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 길이 | 정할 수 없습니다(-1만 됩니다). 고칠 영상(4–30초)과 거의 같은 길이로 나오고, 0.4초쯤 짧거나 정수 초가 아닐 수 있습니다 | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K(기본값 720p) |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 만들 수 있는 해상도 | 480p의 실제 크기: 16:9는 854×480화소, 9:16은 480×854화소 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 초당 프레임 수 | 24장 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 초당 프레임 수 | 길이와의 관계: 실제 길이 = 전체 장 수 나누기 24. 알려 주는 길이는 소수점 아래를 버린 값이라 실제와 다를 수 있습니다 |  | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 또는 adaptive(글을 보고 여섯 가운데 고릅니다) · 기본값 adaptive | 참조→영상, 글→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 고를 수 없습니다. 처음 그림의 비율을 따라감(adaptive) | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 비율이 넣은 것에 묶이는 방식에서: 넣은 그림이나 영상에 맞춰 0.4–2.5 사이의 아무 비율이나 됩니다(2.0은 여섯 가지뿐) | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 화면 비율 | 고를 수 없습니다. 고칠 영상의 비율을 따라감(adaptive) | 영상 고치기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 화면 비율 | 고를 수 없습니다. 늘릴 영상의 비율을 따라감(adaptive) | 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 글→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 한 번에 만드는 개수 | 1개 | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 소리와 자막을 적을 때: 소리와 글자 표시: 음악 ( ) · 효과음 \< \> · 대사 { } · 자막 【 】 |  | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 글에서 참조를 부르는 법 | 부르는 말: @图片1 · @视频1 · @音频1처럼 부르고, 저마다 무엇을 가져오고 무엇은 가져오지 않을지 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 글에서 참조를 부르는 법 | 번호를 매기는 법: 같은 종류 안에서 요청에 넣은 차례. 그림, 영상, 소리를 저마다 따로 계산 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 자산 ID로 넣었을 때: 자산 ID(asset-…)로는 글에서 부를 수 없습니다. 이때도 「종류 + 번호」로 부르고, 번호는 같은 종류 안의 차례 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-portrait-asset-guide?lang=zh) |
| 글에서 참조를 부르는 법 | API 요청에 넣을 때: role 항목에 그림은 reference\_image, 영상은 reference\_video, 소리는 reference\_audio를 반드시 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 그림 여러 장을 차례대로 지키게 하려면: 컷마다 그림을 한 장씩 차례로 넣고, 첫 문장에 「以图片1至图片7的顺序作为关键帧」처럼 적습니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 주인공이 여럿이면: 화면에 처음 나오는 차례대로 올리고, 글 속 번호도 그 차례에 맞춤 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame으로 정합니다. 이 문서는 role을 적지 않아도 된다고 합니다 | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 글에서 참조를 부르는 법 | 2.6과 2.5 안내의 말: first\_frame을 반드시 적으라고 합니다(적지 않아도 된다는 만들기 API 문서와 다름) | 처음 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 글에서 참조를 부르는 법 | 글에서 부르지 않고 role 항목에 first\_frame과 last\_frame으로 정합니다(반드시 적습니다) | 처음과 끝 그림→영상 | 공식 문서 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 공식이 권하는 값 | 중문 500자까지 · 영문 1,000낱말까지. 길면 자세한 것을 놓칠 수 있습니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 공식이 권하는 값 | 짧고 정확한 보통 말로 씁니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 결과가 바란 것과 다를 때: 흐린 말을 또렷한 말로 바꾸고, 덜 중요한 것은 지우고, 중요한 것을 앞에 둡니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 시간을 1초 단위로 나눠 적습니다 | 글→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 작업 종류를 정하지 않을 때는 비율 adaptive · 길이 -1, 참조 영상은 한 개에 4–30초 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 공식이 권하는 값 | 그림으로 넣는 대상(인물 · 동물 · 물건 · 장소)은 1–8개. 9–12개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 영상이나 소리로 넣는 대상은 1–5개. 6–10개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 대상을 보여 주는 영상과 소리는 5–10초 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 대상이 5개까지면 한 각도든 여러 각도든 됩니다. 그보다 많으면 한 각도가 더 안정되고, 여러 각도가 필요하면 각도마다 한 장씩 나눔 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 한 장에 담는 콘티는 15칸까지 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 해상도가 높은 AI 그림을 넣어 풀이나 잎에 지문 같은 무늬가 생기면: 참조 그림을 나올 영상의 해상도보다 크지 않게 줄입니다 | 참조→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 또렷하고 좋은 그림을 올립니다(결과에 크게 영향을 줌) | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/video-generation-tutorial?lang=zh) |
| 공식이 권하는 값 | 처음 그림과 끝 그림의 비율을 같게 | 처음과 끝 그림→영상 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 고칠 영상은 20초까지. 더 길면 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 고치기에 쓰는 참조 그림은 1–5장. 6–8장도 되지만 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |
| 공식이 권하는 값 | 넣는 영상과 나오는 영상 모두 mov | 영상 고치기, 영상 늘리기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) |
| 공식이 권하는 값 | 길이를 원본과 똑같이 맞추려면 넣는 영상의 장 수를 8의 배수 더하기 1로 맞춤(예: 161장) | 영상 고치기 | 권장 | [볼케이노(중문)](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh) |

</details>

<details><summary>지몽(即梦) 웹 앱 (값 71개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 15,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 프롬프트 길이 한도 | 세는 법: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 |  | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면: 글 속의 @참조 하나를 4자로 계산 | 참조→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 프롬프트 길이 한도 | 영상 고치기(편집) 항목에서: 2,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 길이 한도를 넘기면 | 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 |  | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 30장까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 그림 수 | 처음 항목에 1장(끝 항목은 비움) | 처음 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 참조 그림 수 | 처음 항목과 끝 항목에 한 장씩, 모두 2장까지 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 참조 그림 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 30장까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 수 | 10개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 10개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 한 개에 1.8–30.2초 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 지몽 2.5 설명서의 말: 한 개에 2–30초, 모두 더해 30초까지라고 적고, 실제로는 1.8–30.2초(합 30.2초)까지 받는다고 덧붙입니다 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 참조 영상 길이(한 개) | 고칠 영상: 고칠 영상은 4–30초 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 전능 참조 항목의 설정값(편집 설정에는 고칠 영상의 길이만 따로 적혀 있음): 한 개에 1.8–30.2초 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(한 개) | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 한 개에 1.8–30.2초 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 영상 길이(모두 합쳐) | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 모두 더해 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 수 | 10개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 10개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 길이 | 한 개에 1.8–30.2초, 모두 더해 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조 소리 길이 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 한 개에 1.8–30.2초, 모두 더해 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조를 모두 합친 수 | 50개까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 참조를 모두 합친 수 | 지몽 2.5 설명서의 말: 그림 30장 + 영상 10개(합쳐 30초까지) + 소리 10개(합쳐 30초까지). 같은 설명서의 자세한 표는 실제로는 영상도 소리도 합쳐 30.2초까지 받는다고 적습니다 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 참조를 모두 합친 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 50개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 글에 인터넷 주소(http …)를 적으면: 막힘. 주소를 빼고 다시 넣으라는 알림이 뜸 |  | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/u5.a224c51537.js) |
| 조건에 따라 달라지는 값 | 「긴 영상(超长视频 · Long Video)」 방식으로 바꾸면: 30–180초까지 뽑을 수 있습니다(1초 단위). 이 방식이 아니라 따로 고르는 방식입니다 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개). 다만 영상과 소리는 저마다 합쳐 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 참조 소리만 넣으면: 됩니다 | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 조건에 따라 달라지는 값 | 처음 그림을 넣으면: 비율이 adaptive(알아서 맞춤)로 묶입니다 | 처음 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 처음과 끝 그림을 함께 넣으면: 비율이 adaptive(알아서 맞춤)로 묶입니다 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 영상 고치기(편집) 항목을 쓰면: 글 한도가 15,000자에서 2,000자로 줄어듭니다(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 줄지 않습니다. 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개). 다만 영상과 소리는 저마다 합쳐 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 편집 항목에서 만들기를 누르면(앱 코드): 고칠 영상까지 넣어 전능 참조의 한도(합계 규칙과 종류별 한도)로 검사합니다. 고칠 영상의 길이만 편집 설정의 값으로 보고, 편집 설정에 없으면 전능 참조의 값을 씁니다 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 조건에 따라 달라지는 값 | 영상 고치기(편집) 항목을 쓰면(비율과 길이): 비율과 길이가 adaptive(알아서 맞춤)로 묶입니다 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 늘리기 단추를 누르면: 늘릴 영상까지 넣어 전능 참조 항목의 한도로 검사한 뒤 전능 참조 항목으로 옮깁니다 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 조건에 따라 달라지는 값 | 영상 늘리기를 쓰면(비율): 비율이 adaptive(알아서 맞춤)로 묶입니다 | 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 조건에 따라 달라지는 값 | 늘릴 영상의 해상도를 이 버전이 받지 않으면(앱 코드): 쓸 해상도를 끝내 정하지 못하면 「영상 늘리기는 지금 해상도를 받지 않는다」는 알림이 뜨고 막힘. 어떤 영상은 그 전에 이 버전의 기본 해상도나 첫 해상도로 바꿔 이어 감 | 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 조건에 따라 달라지는 값 | 늘릴 원본의 길이: 30초 안의 영상만 늘릴 수 있고, 한 번에 4–30초를 더합니다. 되풀이해 늘려도 모두 60초까지 | 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 함께 쓸 수 없는 것 | 처음과 끝 그림 항목 · 전능 참조 항목 · 편집 항목 · 긴 영상 항목(긴 영상 설정이 있는 버전에만 있습니다) 가운데 한 번에 하나만 고릅니다. 처음 그림만 넣는 것도 처음과 끝 그림 항목에서 합니다. 늘리기는 전능 참조 항목에서 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 함께 쓸 수 없는 것 | 지몽 2.5 설명서의 말: 방식이 전능 참조 · 편집(智能编辑) · 긴 영상 · 처음과 끝 그림의 넷으로 갈려 있습니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 가로 나누기 세로 0.4–2.5 / 한 장 크기 30까지(설정에 단위는 안 적힘) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 그림 파일 | 지몽 2.5 설명서의 말: 4K 해상도까지의 그림(4K 포함) | 참조→영상 | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): jpeg · png · webp · bmp · tiff · gif · heic · heif / 가로 나누기 세로 0.4–2.5 / 한 장 크기 30까지(설정에 단위는 안 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 영상 파일 | mp4 · mov / 초당 24–60장 / 가로 나누기 세로 0.4–2.5 / 하나 크기 200까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 200MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 영상 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): mp4 · mov / 초당 24–60장 / 가로 나누기 세로 0.4–2.5 / 하나 크기 200까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 200MB로 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 소리 파일 | wav · mp3 / 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 넣을 소리 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): wav · mp3 / 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 4–30초(설정은 96–720장, 초당 24장) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 따로 고르지 않습니다. 설정은 adaptive(알아서 맞춤)이고 고칠 영상은 4–30초 | 영상 고치기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 길이 | 길이 설정이 adaptive이고 고칠 영상의 길이를 알 때(앱이 계산하는 법): 고칠 영상의 길이를 나올 길이로 계산 | 영상 고치기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 만들 수 있는 해상도 | 지몽 2.5 설명서의 말: 480p · 720p라고 적힘(앱 설정값에는 1080p와 4K도 있습니다) |  | 공식 문서 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 초당 프레임 수 | 24장 |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | adaptive(알아서 맞춤)로 정해져 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 화면 비율 | 비율 설정이 adaptive 이면(이 버전의 설정이 그러함): 고를 수 없습니다. 앱이 비율 항목을 잠그고 adaptive로 보냅니다. 넣은 그림의 크기를 알면 화면에는 그 그림에 맞춘 비율이 뜸 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 화면 비율 | 비율 설정이 adaptive 이면(이 버전의 설정이 그러함): 고를 수 없습니다. 앱이 비율 항목을 잠그고 adaptive로 보냅니다 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [지몽 앱 코드 파일](https://lf3-lv-buz.vlabstatic.com/obj/image-lvweb-buz/ies/dreamina/web/jimeng/static/js/async/ax.1489a24c30.js) |
| 한 번에 만드는 개수 | 4개까지 |  | 앱에서 읽은 값 | [지몽(중문)](https://jimeng.jianying.com/ai-tool/home) |
| 글에서 참조를 부르는 법 | 지몽 2.5 설명서의 「30초 긴 영상」 글 공식에서(기본 글 예제는 @图片1 · @图片2로 부름): 부르는 말: @图1 · @图2처럼 부름. 글 여러 곳에서 되풀이해 불러도 되고, 그러면 더 정확해진다고 적습니다 | 참조→영상 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 글에서 참조를 부르는 법 | 설명서의 고치기 예제가 @视频1 · @图片1처럼 부름 | 영상 고치기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 글에서 참조를 부르는 법 | 설명서의 늘리기 예제가 @视频1 · @图1처럼 부름 | 영상 늘리기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 그림으로 넣는 대상(인물 · 동물 · 물건 · 장소)은 1–8개. 9–12개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 영상이나 소리로 넣는 대상은 1–5개. 6–10개도 되지만 흔들릴 수 있습니다 | 참조→영상 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 대상을 보여 주는 영상과 소리는 5–10초 | 참조→영상 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 대상이 5개까지면 한 각도든 여러 각도든 됩니다. 그보다 많으면 한 각도가 더 안정되고, 여러 각도가 필요하면 각도마다 한 장씩 나눔 | 참조→영상 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 고칠 영상은 20초까지. 더 길면 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |
| 공식이 권하는 값 | 고치기에 쓰는 참조 그림은 1–5장. 6–8장도 되지만 흔들릴 수 있습니다 | 영상 고치기 | 권장 | [지몽(중문)](https://jimeng.jianying.com/tutorials/seedance-2-5) |

</details>

<details><summary>드리미나(Dreamina) 웹 앱 (값 59개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 15,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 프롬프트 길이 한도 | 세는 법: 완성된 한글 · 한자 · 영문 · 빈칸을 저마다 한 자로 계산 |  | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 프롬프트 길이 한도 | 전능 참조에서 @참조를 부르면: 글 속의 @참조 하나를 4자로 계산 | 참조→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 프롬프트 길이 한도 | 영상 고치기(편집) 항목에서: 2,000자까지(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 길이 한도를 넘기면 | 오류. 「글이 N자를 넘었습니다」라는 알림이 뜨고 만들기로 넘어가지 않습니다 |  | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/iln.554d9d6a29.js) |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 30장까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 그림 수 | 처음 항목에 1장(끝 항목은 비움) | 처음 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 참조 그림 수 | 처음 항목과 끝 항목에 한 장씩, 모두 2장까지 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 참조 그림 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 30장까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 수 | 10개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 10개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 한 개에 1.8–30.2초 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 고칠 영상: 고칠 영상은 4–30초 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 전능 참조 항목의 설정값(편집 설정에는 고칠 영상의 길이만 따로 적혀 있음): 한 개에 1.8–30.2초 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(한 개) | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 한 개에 1.8–30.2초 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(모두 합쳐) | 모두 더해 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 영상 길이(모두 합쳐) | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 모두 더해 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 수 | 10개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 10개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 길이 | 한 개에 1.8–30.2초, 모두 더해 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조 소리 길이 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 한 개에 1.8–30.2초, 모두 더해 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조를 모두 합친 수 | 50개까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 참조를 모두 합친 수 | 드리미나 소개 페이지의 말: 50개까지(그림 30 · 영상 10 · 소리 10) | 참조→영상 | 공식 문서 | [드리미나](https://dreamina.capcut.com/seedance/seedance-2-5) |
| 참조를 모두 합친 수 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 50개까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 「긴 영상(超长视频 · Long Video)」 방식으로 바꾸면: 30–180초까지 뽑을 수 있습니다(1초 단위). 이 방식이 아니라 따로 고르는 방식입니다 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지): 줄지 않습니다. 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개). 다만 영상과 소리는 저마다 합쳐 30.2초까지 | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 처음이나 끝 화면이 중요하면: 고른 모델에 처음 그림 방식이나 처음과 끝 그림 방식이 있으면 그 방식을 직접 고르라고 합니다. 참조로 올린 그림 두 장이 저절로 처음과 끝 화면이 된다고 여기지 말라고 합니다 | 처음 그림→영상, 처음과 끝 그림→영상 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |
| 조건에 따라 달라지는 값 | 처음 그림을 넣으면: 비율이 adaptive(알아서 맞춤)로 묶입니다 | 처음 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 처음과 끝 그림을 함께 넣으면: 비율이 adaptive(알아서 맞춤)로 묶입니다 | 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 영상 고치기(편집) 항목을 쓰면: 글 한도가 15,000자에서 2,000자로 줄어듭니다(설정에는 숫자만 있고, 앱 코드가 글자 수로 계산) | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 그림에 참조 영상이나 소리를 함께 넣으면(그림 수가 줄어드는지) · 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): 줄지 않습니다. 그림 30장 · 영상 10개 · 소리 10개를 함께 채울 수 있습니다(모두 50개). 다만 영상과 소리는 저마다 합쳐 30.2초까지 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 편집 항목에서 만들기를 누르면(앱 코드): 고칠 영상까지 넣어 전능 참조의 한도(합계 규칙과 종류별 한도)로 검사합니다. 고칠 영상의 길이만 편집 설정의 값으로 보고, 편집 설정에 없으면 전능 참조의 값을 씁니다 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 조건에 따라 달라지는 값 | 영상 고치기(편집) 항목을 쓰면(비율과 길이): 비율과 길이가 adaptive(알아서 맞춤)로 묶입니다 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 늘리기 단추를 누르면: 늘릴 영상까지 넣어 전능 참조 항목의 한도로 검사한 뒤 전능 참조 항목으로 옮깁니다 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 조건에 따라 달라지는 값 | 영상 늘리기를 쓰면(비율): 비율이 adaptive(알아서 맞춤)로 묶입니다 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 조건에 따라 달라지는 값 | 늘릴 영상의 해상도를 이 버전이 받지 않으면(앱 코드): 쓸 해상도를 끝내 정하지 못하면 「영상 늘리기는 지금 해상도를 받지 않는다」는 알림이 뜨고 막힘. 어떤 영상은 그 전에 이 버전의 기본 해상도나 첫 해상도로 바꿔 이어 감 | 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 함께 쓸 수 없는 것 | 처음과 끝 그림 항목 · 전능 참조 항목 · 편집 항목 · 긴 영상 항목(긴 영상 설정이 있는 버전에만 있습니다) 가운데 한 번에 하나만 고릅니다. 처음 그림만 넣는 것도 처음과 끝 그림 항목에서 합니다. 늘리기는 전능 참조 항목에서 합니다 | 참조→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 넣을 그림 파일 | jpeg · png · webp · bmp · tiff · gif · heic · heif / 가로 나누기 세로 0.4–2.5 / 한 장 크기 30까지(설정에 단위는 안 적힘) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 그림 파일 | 공식 글에서 못 찾음 | 처음 그림→영상, 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): jpeg · png · webp · bmp · tiff · gif · heic · heif / 가로 나누기 세로 0.4–2.5 / 한 장 크기 30까지(설정에 단위는 안 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 영상 파일 | mp4 · mov / 초당 24–60장 / 가로 나누기 세로 0.4–2.5 / 하나 크기 200까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 200MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 영상 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): mp4 · mov / 초당 24–60장 / 가로 나누기 세로 0.4–2.5 / 하나 크기 200까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 200MB로 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 소리 파일 | wav · mp3 / 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 참조→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 넣을 소리 파일 | 전능 참조 항목의 설정값(고치기와 늘리기에 따로 적힌 값은 설정에 없음): wav · mp3 / 하나 크기 15까지(설정에 단위는 안 적힘. 같은 앱의 에이전트 설정에는 15MB로 적힘) | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 4–30초(설정은 96–720장, 초당 24장) | 참조→영상, 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 따로 고르지 않습니다. 설정은 adaptive(알아서 맞춤)이고 고칠 영상은 4–30초 | 영상 고치기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 길이 | 길이 설정이 adaptive이고 고칠 영상의 길이를 알 때(앱이 계산하는 법): 고칠 영상의 길이를 나올 길이로 계산 | 영상 고치기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 만들 수 있는 해상도 | 480p · 720p · 1080p · 4K |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 만들 수 있는 해상도 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 드리미나 2.6 소개 페이지의 비교표: 4K는 해상도 올리기를 거쳐야 할 수 있다고 적힘 |  | 공식 문서 | [드리미나](https://dreamina.capcut.com/seedance/seedance-2-6) |
| 초당 프레임 수 | 24장 |  | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 21:9 · 16:9 · 4:3 · 1:1 · 3:4 · 9:16 | 참조→영상, 글→영상 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | adaptive(알아서 맞춤)로 정해져 있습니다 | 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나](https://dreamina.capcut.com/ai-tool/home?type=video) |
| 화면 비율 | 비율 설정이 adaptive 이면(이 버전의 설정이 그러함): 고를 수 없습니다. 앱이 비율 항목을 잠그고 adaptive로 보냅니다. 넣은 그림의 크기를 알면 화면에는 그 그림에 맞춘 비율이 뜸 | 처음 그림→영상, 처음과 끝 그림→영상 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 화면 비율 | 비율 설정이 adaptive 이면(이 버전의 설정이 그러함): 고를 수 없습니다. 앱이 비율 항목을 잠그고 adaptive로 보냅니다 | 영상 고치기, 영상 늘리기 | 앱에서 읽은 값 | [드리미나 앱 코드 파일](https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/ies/ccweb/dreamina/static/js/async/yzt.0878cea1c1.js) |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 드리미나의 참조 안내(모델과 방식을 콕 집은 말은 없음): 화면에서 참조를 붙이거나 고른 다음, 거기 뜬 이름표(예: Image 1 · Video 1)로 부르고 저마다 맡은 일을 적습니다 | 참조→영상, 영상 고치기, 영상 늘리기 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |
| 공식이 권하는 값 | 공식 글에서 못 찾음 | 글→영상, 처음 그림→영상, 처음과 끝 그림→영상, 영상 고치기, 영상 늘리기 | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 한도는 담을 수 있는 수이지 다 채우라는 권장이 아니라고 적습니다 | 참조→영상 | 권장 | [드리미나](https://dreamina.capcut.com/ai-video/ai-video-reference-inputs-faq) |

</details>

<details><summary>캡컷(CapCut) 앱 (값 28개)</summary>

| 항목 | 값 | 방식 | 등급 | 출처 |
|---|---|---|---|---|
| 프롬프트 길이 한도 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 길이 한도를 넘기면 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 네거티브 프롬프트 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 공식 글에서 못 찾음 | 참조→영상 | 공식 글에서 못 찾음 |  |
| 참조 그림 수 | 두 장이 처음과 끝 그림이라고 콕 집은 말은 없음: 그림에서 영상을 만들 때 2장까지 | 처음과 끝 그림→영상 | 공식 문서 | [캡컷](https://www.capcut.com/tools/seedance-2-5) |
| 참조 영상 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(한 개) | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 영상 길이(모두 합쳐) | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 소리 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조 소리 길이 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 참조를 모두 합친 수 | 50개까지(종류마다 몇 개인지는 안 적힘) | 참조→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 참조를 모두 합친 수 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 조건에 따라 달라지는 값 | 긴 영상 방식으로 바꾸면: 180초까지(시험 버전 · 여러 번 나눠 만듭니다) | 참조→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 조건에 따라 달라지는 값 | 4K로 뽑거나 180초 긴 영상을 쓰려면: 캡컷 프로(유료)에서 열린다고 적힘 | 참조→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 조건에 따라 달라지는 값 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 함께 쓸 수 없는 것 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 그림 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 영상 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 넣을 소리 파일 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 만들 수 있는 길이 | 보통 방식(standard mode)에서: 30초까지 | 참조→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 만들 수 있는 길이 | 모델 전체의 값(이 방식을 콕 집은 말은 없음) · 보통 방식(standard mode)에서: 30초까지 | 처음과 끝 그림→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 만들 수 있는 해상도 | 캡컷 프로(유료)에서: 4K까지 | 참조→영상 | 공식 문서 | [캡컷](https://www.capcut.com/features/seedance-2-5-for-video-editor) |
| 만들 수 있는 해상도 | 공식 글에서 못 찾음 | 처음과 끝 그림→영상 | 공식 글에서 못 찾음 |  |
| 초당 프레임 수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 화면 비율 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 한 번에 만드는 개수 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 글에서 참조를 부르는 법 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |
| 공식이 권하는 값 | 공식 글에서 못 찾음 |  | 공식 글에서 못 찾음 |  |

</details>

## 읽은 공식 문서

- [Dreamina-Seedance-2.5 series prompt guide](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide)
- [Doubao-Seedance-2.5 系列提示词指南](https://docs.volcengine.com/docs/ark/seedance-2-5-prompt-guide?lang=zh)
- [Seedance 2.5 提示词撰写指南(라크 문서)](https://bytedance.larkoffice.com/docx/OsiUdR1OxoDqvnxsK8LczYx7nPd)
- [sd25-pe 0.1.1 SKILL.md(공식 프롬프트 스킬의 본문)](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- [sd25-pe 0.1.1 SKILL.md](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/ark-document-skills)
- [Dreamina-Seedance-2.6 and 2.5 series tutorial](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-and-2-6)
- [Doubao-Seedance-2.6 与 2.5 系列教程](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh)
- [Create a video generation task](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api)
- [创建视频生成任务](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh)
- [How to write better Seedance 2.5 prompts?](https://ai.byteplus.com/resources/how-to-write-better-seedance-2-5-prompts)
- [How to Extend a Video with AI: Continuity, Motion, and Audio](https://ai.byteplus.com/resources/how-to-extend-a-video-with-ai)
- [AI Video Editing Prompts: 6 Mistakes and Fixes](https://ai.byteplus.com/resources/ai-video-editing-prompts-6-mistakes-and-fixes)
- [Turn a Storyboard into a Consistent Video with Seedance 2.5](https://ai.byteplus.com/resources/storyboard-to-video-seedance-2-5)
- [Seedance 2.5 API Pricing, Draft Mode, and 2.5 Flash](https://ai.byteplus.com/resources/seedance-2-5-api-pricing-draft-mode-and-2-5-flash-how-to-cut-ai-video-iteration-costs-by-up-to-77)
- [即梦 Seedance 2.5 使用手册](https://jimeng.jianying.com/tutorials/seedance-2-5)
- [Seedance 2.5 Prompt Guide: Formula & Examples (2026) \| Dreamina](https://dreamina.capcut.com/seedance/seedance-2-5-prompt)
- [Introducing Seedance 2.5(Seed 블로그)](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5)

---

각 회사와 관계없는 비공식 정리입니다. 모델은 자주 바뀌므로 쓰기 전에 출처를 확인해 주세요. 2026년 12월 26일 확인 기준입니다.

이 자료의 글과 표는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko) 으로 공개합니다. 출처(영상 · 이미지 AI 모델 가이드, <https://github.com/H1dden404/ai-video-image-model-guide>)와 바꾼 곳을 밝히면 상업적으로도 쓰고 고치고 나눌 수 있습니다. 짧게 옮긴 공식 문장, 공식 틀에서 가져온 프롬프트 틀과 뼈대, 회사 · 모델 이름은 각 회사의 것이라 이 라이선스에 들어가지 않습니다.
