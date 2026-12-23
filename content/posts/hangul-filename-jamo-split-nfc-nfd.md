---
title: 한글 파일 이름의 자모가 풀려 보이는 이유
description: 눈에는 같은 한글도 컴퓨터 안에서는 두 가지로 저장될 수 있습니다. NFC와 NFD의 차이를 직접 확인하고 파일 이름을 맞추는 방법을 정리했습니다.
date: '2026-12-24'
topic: tech-explained
tags: [유니코드, 한글, 파일 이름, NFC, NFD]
draft: false
---

받은 파일 이름이 'ㅎㅏㄴㄱㅡㄹ'처럼 풀려 보이거나, 분명히 있는 파일이 검색에 안 걸릴 때가 있습니다. 원인 가운데 하나는 같은 한글을 적는 방식이 두 가지라는 점입니다. Windows PC에서 직접 확인한 결과부터 보겠습니다.

![한 글자 '한'이 NFC에서는 1개, NFD에서는 자모 3개로 저장되는 것을 비교한 그림](/images/posts/hangul-filename-jamo-split-nfc-nfd/nfc-nfd-summary.png "같은 '한'을 저장하는 두 가지 방식")

## 직접 해 보니 같은 이름의 파일이 두 개 생겼습니다

Python으로 빈 폴더에 `회의록.txt`를 만들었습니다. 그다음 눈에는 똑같지만 자모를 풀어 쓴 이름으로 그 파일이 있는지 물었더니 없다는 답(False)이 나왔습니다. 그 이름으로 파일을 하나 더 만들자 오류 없이 생겼고, 폴더에는 `회의록.txt`가 2개 놓였습니다.

![NTFS 폴더에 이름이 같아 보이는 회의록.txt 두 개가 코드포인트 7개와 11개로 따로 존재하는 그림](/images/posts/hangul-filename-jamo-split-nfc-nfd/two-files-same-name.png "내용도 서로 다른 별개의 파일입니다")

한쪽 이름은 코드포인트(유니코드가 글자에 매긴 번호) 7개, 다른 쪽은 11개였습니다. 컴퓨터에게는 처음부터 다른 이름인 셈입니다.

## 완성된 글자와 풀어 쓴 자모

유니코드는 '한'을 두 가지로 적을 수 있게 해 둡니다. 완성된 글자 하나로 적는 것이 NFC이고, 초성 ㅎ, 중성 ㅏ, 종성 ㄴ을 차례로 늘어놓는 것이 NFD입니다. 레고로 치면 조립을 마친 모형 하나와, 순서대로 놓인 부품 세 개의 차이입니다. 유니코드 표준은 둘을 같은 글자로 취급하라고 정하지만, 저장된 값을 그대로 비교하는 프로그램은 다르다고 판단합니다.

크기도 다릅니다. 파일과 웹에서 널리 쓰는 UTF-8 방식으로 재면 '한'은 NFC에서 3바이트, NFD에서 9바이트입니다. `회의록.txt`는 13바이트와 25바이트였습니다.

![가, 한글, 회의록, 회의록.txt의 UTF-8 바이트 수를 NFC와 NFD로 비교한 막대그래프](/images/posts/hangul-filename-jamo-split-nfc-nfd/utf8-bytes-compare.png "자모를 풀어 쓰면 바이트가 늘어납니다")

주소창에 넣는 URL 인코딩으로 바꾸면 '한글'이 18자에서 54자로 늘어납니다.

완성형 한글 11,172자 전체도 풀어 봤습니다. 받침 없는 399자는 자모 2개, 받침 있는 10,773자는 3개가 됐고, 다시 합치자 11,172자 모두 원래대로 돌아왔습니다. 글자 번호에서 나눗셈과 나머지로 자모를 계산한 결과도 전부 일치했습니다. 한글은 규칙이 깔끔해서 변환표 없이 계산만으로 나누고 합칠 수 있습니다.

## 어디에서 갈라질까

[Microsoft 문서](https://learn.microsoft.com/en-us/windows/win32/intl/using-unicode-normalization-to-represent-strings)는 Windows에서 평소 입력하면 대체로 NFC가 만들어지며, 웹이나 다른 플랫폼에서 가져온 글자에는 다른 형태가 섞일 수 있다고 설명합니다.

Mac 쪽은 [유니코드 FAQ](https://www.unicode.org/faq/normalization.html)에 따르면 옛 파일 시스템인 HFS+가 이름을 NFD 계열로 저장했고, 지금의 APFS는 이를 강제하지 않지만 Finder는 여전히 자모를 풉니다. [Apple의 APFS 안내](https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/APFS_Guide/FAQ/FAQ.html)를 보면 High Sierra의 APFS는 이름의 형태를 그대로 보존하되 찾을 때는 두 형태를 같게 봅니다. 그래서 Mac 안에서는 티가 안 나던 이름이, 압축 파일이나 클라우드를 거쳐 다른 환경으로 가면 NFD 그대로 드러날 수 있습니다. 옮기는 도구에 따라 결과는 달라집니다.

화면에서 자모를 합쳐 그리지 못하는 프로그램에서는 글자가 풀려 보입니다. 합쳐 그리는 프로그램에서는 멀쩡해 보여서 더 헷갈립니다. 저는 이번에 Mac과 화면 표시는 시험하지 않았고, 위 설명은 문서를 근거로 한 것입니다.

## 비교하기 전에 형태를 맞추기

검색에서도 같은 일이 생깁니다. NFD로 된 `회의록.txt`에서 NFC로 입력한 '회의'를 찾으면 실패했고, 양쪽을 NFC로 바꾼 뒤에는 찾았습니다.

![그대로 비교하면 '회의'를 못 찾고, 양쪽을 NFC로 맞추면 찾는 것을 보여주는 그림](/images/posts/hangul-filename-jamo-split-nfc-nfd/normalize-before-search.png "비교 전에 NFC로 통일합니다")

직접 프로그램을 만든다면 저장하거나 비교하는 입구에서 `unicodedata.normalize("NFC", text)` 한 줄을 거치게 하면 됩니다. 이미 받아 둔 파일 이름은 아래 Windows용 코드로 정리할 수 있습니다.

```python
import sys, unicodedata
from pathlib import Path

for p in Path(sys.argv[1]).iterdir():
    new = p.with_name(unicodedata.normalize("NFC", p.name))
    if new.name == p.name: continue
    print(p.name, "->", "건너뜀(같은 이름 있음)" if new.exists() else "바꿀 대상")
    if "--apply" in sys.argv and not new.exists():
        p.rename(new)
```

`python 파일.py 폴더경로`로 실행하면 대상만 보여 주고, 끝에 `--apply`를 붙여야 이름을 바꿉니다. 임시 폴더에서 돌려 보니 NFD 이름의 `사진.txt`는 NFC로 바뀌었고, 같은 이름의 NFC 파일이 이미 있는 `회의록.txt`는 건너뛰었습니다. 하위 폴더는 들어가지 않습니다. 중요한 폴더라면 복사본에서 먼저 확인하세요. 미리보기를 두는 이유는 [일괄 수정을 맡길 때의 글](/posts/preview-before-ai-bulk-edits)에서도 다뤘습니다.

Mac의 APFS에서는 두 형태를 같은 파일로 보기 때문에 이 코드가 모두 '같은 이름 있음'으로 판단할 수 있으니 그대로 쓰지 않는 편이 좋습니다.

## 참고한 자료

- [Unicode Standard Annex #15: Unicode Normalization Forms](https://www.unicode.org/reports/tr15/)
- [Unicode FAQ: Normalization](https://www.unicode.org/faq/normalization.html)
- [Apple: APFS Guide FAQ](https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/APFS_Guide/FAQ/FAQ.html)
- [Microsoft Learn: Using Unicode Normalization to Represent Strings](https://learn.microsoft.com/en-us/windows/win32/intl/using-unicode-normalization-to-represent-strings)
