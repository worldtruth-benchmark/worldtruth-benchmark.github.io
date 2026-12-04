(() => {
  if (!('IntersectionObserver' in window)) return;
  const topLink = document.getElementById('back-to-top');
  const headerObserver = new IntersectionObserver(([entry]) => {
    topLink.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
  });
  headerObserver.observe(document.querySelector('.study-head'));
})();
(() => {
  const chapters = Array.from(document.querySelectorAll('.top .navlinks a[href^="#"]'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1)).closest('main > section'),
  }));
  let active;
  let pending = false;
  function update() {
    pending = false;
    const marker = Math.max(90, innerHeight * .25);
    const current = chapters.find(({section}) => {
      const {top, bottom} = section.getBoundingClientRect();
      return top <= marker && marker < bottom;
    });
    if (active === current) return;
    for (const chapter of chapters) {
      if (chapter === current) chapter.link.setAttribute('aria-current', 'location');
      else chapter.link.removeAttribute('aria-current');
    }
    active = current;
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  update();
  addEventListener('pageshow', schedule);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('main'));
})();
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.boundingClientRect.bottom >= 0) continue;
      entry.target.classList.remove('scroll-reveal-pending');
      observer.unobserve(entry.target);
    }
  }, {rootMargin:'0px 0px -6% 0px'});

  for (const block of document.querySelectorAll('[data-scroll-reveal]')) {
    if (block.getBoundingClientRect().top < innerHeight) continue;
    block.classList.add('scroll-reveal-pending');
    observer.observe(block);
  }
})();

(() => {
  const counter = document.getElementById('page-views');
  const site = counter.dataset.goatcounterSite;
  if (!site) return;

  const origin = 'https://' + site + '.goatcounter.com';
  const tracker = document.createElement('script');
  tracker.async = true;
  tracker.dataset.goatcounter = origin + '/count';
  tracker.src = 'https://gc.zgo.at/count.js';
  document.head.append(tracker);

  fetch(origin + '/counter/TOTAL.json')
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      if (data?.count != null) counter.textContent = data.count;
    })
    .catch(() => {});
})();
