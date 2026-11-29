/* Phenomiq: gentle scroll reveal and image placeholders. No libraries.
   Content is never hidden unless this script runs and motion is allowed. */
(function () {
  'use strict';
  var root = document.documentElement;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Image placeholders: soft shimmer until each project image has loaded.
  document.querySelectorAll('.project-media').forEach(function (box) {
    var img = box.querySelector('img');
    if (!img || img.complete) return;
    if (!calm) box.classList.add('skel');
    var done = function () { box.classList.remove('skel'); box.classList.add('skel-done'); };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });

  // Scroll reveal: cards and steps only, never the first screen.
  if (calm || !('IntersectionObserver' in window)) return;
  var items = document.querySelectorAll('.services > *, .project, .step, .how-promises li');
  if (!items.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el, i) {
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) return; // already on screen: leave alone
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % 3) * 80 + 'ms');
    io.observe(el);
  });
  // Safety net: never leave anything hidden.
  setTimeout(function () { document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); }); }, 6000);
})();
