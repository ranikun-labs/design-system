/*
 * StateView 링크 행동의 href 검사(패키지 내부 전용).
 * 허용: "/"로 시작하는 같은 앱 경로(쿼리·해시 포함).
 * 거부: "//"(프로토콜 상대 URL), 역슬래시(브라우저가 "/"로 정규화), 공백·제어·비가시 문자,
 *       스킴(javascript:, https: 등), 빈 문자열, 문자열이 아닌 값.
 */
const INVISIBLE_OR_CONTROL =
  /[\u0000-\u001F\u007F-\u009F\s\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/;
const SCHEME = /^[a-zA-Z][a-zA-Z\d+.-]*:/;

function isSameAppHref(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0) return false;
  if (!value.startsWith('/') || value.startsWith('//')) return false;
  if (value.includes('\\')) return false;
  if (INVISIBLE_OR_CONTROL.test(value)) return false;
  if (SCHEME.test(value)) return false;
  return true;
}

export { isSameAppHref };
