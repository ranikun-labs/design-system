(() => {
  const root = document.querySelector('.home-deeper');
  if (!root) return;
  const steps = [...root.querySelectorAll('.home-stair > li')];
  const layers = [...root.querySelectorAll('.home-depth > div')]; // 안쪽(1단계)부터
  let current = -1, near = false, queued = false;
  // 단계의 유일한 기준은 스크롤 위치다: 화면 가운데 선에 걸친 설명. 버튼은 스크롤만 옮긴다.
  const sync = () => {
    queued = false;
    const mid = document.documentElement.clientHeight / 2;
    let next = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) next = i; });
    if (next === current) return;
    current = next;
    steps.forEach((s, i) => (i === next ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current')));
    layers.forEach((l, i) => {
      l.toggleAttribute('data-on', i <= next);
      const a = l.querySelector('a');
      if (i === next) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
  };
  const ask = () => { if (near && !queued) { queued = true; requestAnimationFrame(sync); } };
  // 구역이 화면에 없으면 계산하지 않는다.
  new IntersectionObserver(([e]) => { near = e.isIntersecting; sync(); }).observe(root);
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  sync();
  root.setAttribute('data-live', '');
})();
