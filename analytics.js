/*
 * analytics.js — self-hosted Umami, the same server MPATIA uses, reached through its games address.
 *
 * - Page views, referrers, devices, countries: Umami tracker (/m.js), cookieless.
 * - Session replay + heatmaps: Umami recorder (/recorder.js), loaded only once the page is idle.
 *   Sample rates and masking are set in the dashboard (Websites → Lisan al-Gaib Games → Settings).
 * - Events: which game cover was opened, and how often the ogre is asked for another joke.
 * Tracking runs only on the production domain (add ?lg_analytics=1 to test elsewhere),
 * and stays off until WEBSITE_ID is filled in.
 */
(function () {
   'use strict';
   var HOST = 'https://lisan-al-gaib-analytics.vercel.app';
   var WEBSITE_ID = '8add6398-742e-4222-aab4-edeef1cea30d'; // Umami → Websites → Lisan al-Gaib Games → Website ID
   var DOMAINS = ['lisan-al-gaib-games.vercel.app'];
   if (!WEBSITE_ID) return;
   if (DOMAINS.indexOf(location.hostname) < 0 && !/[?&]lg_analytics=1\b/.test(location.search)) return;

   var queue = [];
   function track(name, data) {
      if (window.umami && window.umami.track) window.umami.track(name, data);
      else queue.push([name, data]);
   }
   window.LGTrack = track;

   function inject(src, attrs, onload) {
      var s = document.createElement('script');
      s.src = HOST + src; s.async = true; s.defer = true;
      for (var k in attrs) s.setAttribute(k, attrs[k]);
      if (onload) s.onload = onload;
      document.head.appendChild(s);
   }
   inject('/m.js', { 'data-website-id': WEBSITE_ID, 'data-domains': DOMAINS.join(',') }, function () {
      var q = queue; queue = [];
      q.forEach(function (e) { track(e[0], e[1]); });
   });
   function loadRecorder() { inject('/recorder.js', { 'data-website-id': WEBSITE_ID }); }
   function idle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(fn, { timeout: 4000 }); }
   if (document.readyState === 'complete') idle(loadRecorder); else window.addEventListener('load', function () { idle(loadRecorder); });

   /* ---------- EVENTS ---------- */
   var jokes = 0;
   document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.game, #jb');
      if (!a) return;
      if (a.id === 'jb') return track('Another joke', { count: ++jokes });
      var h = a.querySelector('h2');
      track('Game opened', { game: h ? h.textContent.trim() : a.getAttribute('href') });
   }, true);
})();
