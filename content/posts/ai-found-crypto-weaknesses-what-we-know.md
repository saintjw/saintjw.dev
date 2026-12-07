---
title: AI가 찾은 암호 약점 발표, 지금 알 수 있는 것
description: OpenAI와 Anthropic의 암호 약점 공동 성명에서 확인되는 것과 아직 모르는 것을 나누고, 사이트 10곳의 양자내성 키 교환을 직접 확인했습니다.
date: '2026-12-08'
topic: tech-explained
tags: [암호, 양자내성암호, HTTPS, TLS, 보안]
draft: false
---

2026년 12월 5일, OpenAI와 Anthropic이 인터넷을 보호하는 암호 일부에서 약점을 발견했다는 공동 성명을 냈습니다. 제목만 보면 불안해지기 쉬워서, 성명에 적힌 것과 적히지 않은 것을 나눠 봤습니다. 사이트 10곳이 새 암호 방식을 받아들이는지도 직접 확인했습니다.

## 발표에서 확인되는 것

두 회사의 연구자들은 공개하지 않은 모델을 시험하다가 각각 약점을 찾았다고 밝혔습니다. 약점은 특정 프로그램의 실수가 아니라 바탕이 되는 수학에 있고, 원래부터 있었던 것이라고 설명합니다. 자물쇠에 비유하면 한 가게의 조립 불량보다 설계도 자체에서 빈틈이 보였다는 쪽에 가깝습니다.

성명이 함께 밝힌 내용은 이렇습니다.

- 대중에게 당장의 위협은 아닙니다.
- 미국 표준기관 NIST의 양자내성암호(PQC) 표준에는 영향이 없습니다.
- 발견 내용은 접근을 제한했고, 방법과 정확한 발견 시점은 공개하지 않습니다.
- 두 회사는 자체 시스템의 PQC 전환을 몇 년 뒤에서 2027년 상반기로 앞당깁니다.

앞서 12월 2일에는 미국 국가안보국(NSA)이 PQC로 즉시 전환하라는 권고를 냈습니다. 보도에 따르면 주 대상은 국가안보 시스템을 운영하거나 납품하는 곳입니다.

![발표 요약: 당장의 위협은 아니고, 대상 암호는 공개되지 않았으며, 양자내성암호 전환을 서두른다](/images/posts/ai-found-crypto-weaknesses-what-we-know/summary.png "두 회사 성명의 핵심 세 가지")

## 아직 모르는 것

어떤 알고리즘이나 제품이 약한지는 성명에 없습니다. RSA나 타원곡선 암호를 지목하는 추측이 돌지만 공식 확인된 내용은 아닙니다. 그래서 저는 "어느 암호가 깨졌다"는 식의 글은 지금 단계에서 믿지 않으려 합니다.

일반 사용자가 해야 할 일도 두 성명에는 나오지 않습니다. 비밀번호를 바꾸라거나 특정 앱을 지우라는 안내는 없습니다. 제 생각에는 브라우저와 운영체제 업데이트를 미루지 않는 정도가 지금 할 수 있는 현실적인 일입니다. 새 암호 방식은 대개 업데이트를 타고 들어오기 때문입니다.

## 새 암호는 어디까지 들어왔을까

양자내성암호는 원래 양자컴퓨터에 대비해 만든 암호입니다. 배경은 [양자컴퓨터 시대의 암호 글](/posts/post-quantum-cryptography-explained)에 정리해 두었습니다.

HTTPS로 접속할 때 공개키 암호는 크게 두 가지 일을 합니다. 하나는 대화를 잠글 비밀 열쇠를 함께 만드는 키 교환이고, 다른 하나는 접속한 곳이 진짜인지 확인하는 인증서 서명입니다. 키 교환에는 X25519MLKEM768이라는 하이브리드 방식이 퍼지고 있습니다. 기존의 타원곡선 방식(X25519)과 새 표준 방식(ML-KEM)을 겹쳐 쓰는 것으로, 자물쇠 두 개를 함께 채우는 셈입니다. Chrome은 131 버전을 이 방식으로 바꾸는 시점으로 잡았습니다.

![HTTPS 접속의 두 가지 일인 키 교환과 인증서 서명. 키 교환에는 하이브리드 방식이 보급 중이고, 확인한 인증서는 모두 기존 방식이었다](/images/posts/ai-found-crypto-weaknesses-what-we-know/two-jobs.png "키 교환과 서명은 따로 바뀝니다")

## 직접 재 봤습니다

파이썬으로 접속의 첫 인사(ClientHello)를 직접 만들었습니다. "저는 X25519MLKEM768만 할 수 있습니다"라고 알린 뒤 서버가 그 방식을 고르는지 거절하는지 봤습니다. 제 PC의 파이썬은 OpenSSL 1.1.1m을 쓰고 있어서 기본 기능 대신 바이트를 손으로 조립했습니다. 이어서 평소처럼 접속해 서버 인증서의 공개키 종류도 확인했습니다.

| 사이트 | 하이브리드 키 교환 | 인증서 공개키 |
|---|---|---|
| saintjw.dev | 선택 | RSA |
| www.google.com | 선택 | 타원곡선 |
| www.cloudflare.com | 선택 | 타원곡선 |
| www.apple.com | 선택 | RSA |
| www.microsoft.com | 선택 | RSA |
| www.amazon.com | 선택 | RSA |
| www.naver.com | 선택 | 타원곡선 |
| github.com | 거절 | 타원곡선 |
| www.wikipedia.org | 거절 | 타원곡선 |
| www.daum.net | 거절 | RSA |

10곳 중 7곳이 하이브리드 방식을 골랐고 3곳은 거절했습니다. 거절한 3곳도 일반 접속은 TLS 1.3으로 잘 됐습니다. 이 사이트(saintjw.dev)는 선택한 쪽이었습니다.

인증서는 결과가 달랐습니다. 10곳 모두 공개키가 RSA나 타원곡선이었습니다. 키 교환에서 새 방식을 받는 곳이라도 인증서까지 바뀐 것은 아니었습니다.

![확인 결과 막대그래프: 10곳 중 하이브리드 키 교환 선택 7곳, 거절 3곳, 인증서 공개키가 RSA 또는 타원곡선인 곳 10곳](/images/posts/ai-found-crypto-weaknesses-what-we-know/result.png "2026년 12월 8일 확인 결과")

이 숫자는 한 네트워크에서 한 번 확인한 것입니다. 같은 회사라도 다른 주소나 지역의 서버는 다를 수 있고, 거절한 곳이 다른 새 방식까지 전혀 지원하지 않는다는 뜻도 아닙니다. 또 하이브리드 키 교환을 쓴다고 이번에 발표된 약점에서 안전하다고 판단할 수는 없습니다. 약점의 대상이 공개되지 않았기 때문입니다.

## 다음에 볼 것

저는 세 가지를 지켜보려 합니다. 약점의 대상이 공개되는지, 브라우저와 서버 업체가 어떤 업데이트를 내는지, 인증서 서명 쪽 전환 일정이 나오는지입니다. 그전까지는 출처가 없는 "해독됐다"는 소식을 퍼 나르지 않는 편이 낫겠습니다.

## 참고한 자료

- [OpenAI: Joint statement on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Anthropic: Joint statement from Anthropic and OpenAI](https://www.anthropic.com/news/joint-statement-cryptography)
- [Security Magazine: NSA Urges Immediate Transition to Post-Quantum Cryptography](https://www.securitymagazine.com/articles/102759-nsa-urges-immediate-transition-to-post-quantum-cryptography)
- [Google Security Blog: A new path for Kyber on the web](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html)
