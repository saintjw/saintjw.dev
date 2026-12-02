// /now 페이지 내용. 한 달에 한 번쯤 고치고 updated 날짜도 같이 바꿔주세요.
// 참고: https://nownownow.com/about

export const nowUpdated = "2026-12-02";

export type NowSection = {
  title: string;
  items: string[];
};

export const nowSections: NowSection[] = [
  {
    title: "쓰는 것",
    items: [
      "탐구노트에 만들기 기록, AI와 일하기, 쉽게 읽는 IT 세 갈래로 글을 쓰고 있어요.",
      "요즘은 직접 부딪혀 본 일을 더 많이 남기려고 해요. 화면을 캡처하고, 해 본 결과를 숫자로 적어 두는 식으로요.",
    ],
  },
  {
    title: "만드는 것",
    items: [
      "사이트 아래쪽에 오늘·어제·누적 방문자 수를 달았어요. 같은 사람은 하루에 한 번만 세요.",
      "로그인 없이 질문을 남기는 이야기방과 작은 웹 게임 7개를 다듬고 있어요.",
    ],
  },
  {
    title: "다음에 할 것",
    items: [
      "미니게임 순위표를 방문자끼리 겨룰 수 있는 전체 순위로 바꾸기",
      "러닝 페이스 계산기 만들기",
    ],
  },
];
