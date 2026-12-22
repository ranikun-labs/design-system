/*
 * 제목 앞에 붙는, 화면에는 보이지 않고 스크린리더만 읽는 상태 이름(패키지 내부 전용, 공개 API 아님).
 * 구분 기호 ": "는 화면에 보이지 않고 읽을 때 쉬는 자리만 만들므로 언어마다 나누지 않는다.
 * 빈 문자열(공백만 있는 값 포함)이면 ": "만 남지 않게 아무것도 그리지 않는다.
 */
export function StatusPrefix({ label }: { label: string }) {
  return label.trim() ? <span className="sr-only">{label}: </span> : null;
}
