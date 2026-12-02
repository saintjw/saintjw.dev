import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * 서버 렌더와 첫 하이드레이션 동안은 false, 그 뒤 브라우저에서는 true.
 * 날짜·localStorage·무작위 값처럼 서버와 브라우저에서 달라지는 것을
 * 처음 상태로 읽어야 하는 화면을 브라우저에서만 그릴 때 쓴다.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
