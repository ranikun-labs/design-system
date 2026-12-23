// 비교판 전용: 두 화면을 같은 구역 위치로 맞춘다. 시안 자체의 기능이 아니다.
(() => {
  if (parent === window) return;
  document.getElementById('board-tag')?.remove(); // 비교판 안에서는 바깥 제목이 이름표다
  const secs = () => [0, ...[...document.querySelectorAll('main > section, footer')].slice(1).map(s => s.getBoundingClientRect().top + scrollY), document.documentElement.scrollHeight];
  let quiet = 0;
  const line = () => innerHeight / 2;
  addEventListener('scroll', () => {
    if (performance.now() < quiet) return;
    const t = secs(), y = scrollY + line(); let i = 0; while (i < t.length - 2 && y >= t[i + 1]) i++;
    parent.postMessage({ pos: i + (y - t[i]) / (t[i + 1] - t[i]), y: scrollY, max: document.documentElement.scrollHeight - innerHeight }, '*');
  }, { passive: true });
  addEventListener('message', e => {
    if (e.source !== parent || typeof e.data?.pos !== 'number') return;
    const pic = document.querySelector('.home-depth');
    if (e.data.fit && !(pic && getComputedStyle(pic).display !== 'none')) { // 카드 배치면 구역 전체가 보이게 가운데에
      const a = document.getElementById('deeper-title').getBoundingClientRect().top + scrollY, z = document.querySelector('.home-stair').getBoundingClientRect().bottom + scrollY;
      quiet = performance.now() + 150;
      return scrollTo({ top: a - Math.max(16, (innerHeight - (z - a)) / 2), behavior: 'instant' });
    }
    const t = secs(), i = Math.min(t.length - 2, Math.floor(e.data.pos));
    quiet = performance.now() + 150;
    scrollTo({ top: e.data.y === 0 ? 0 : t[i] + (e.data.pos - i) * (t[i + 1] - t[i]) - line(), behavior: 'instant' });
  });
})();
