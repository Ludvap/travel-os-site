// One "back" on an iPhone, not two.
//
// A swipe from the edge is Safari's own gesture and the app's as well. Both
// ran: Safari slid the previous page in, then the app, told by the history
// event, slid the page that was already gone out once more.
//
// The app keeps the gesture, because its page follows the finger. Cancelling
// the touch stops Safari's; pointer events, which Flutter reads, still arrive.
// Should Safari go back anyway, `globefolioBrowserBack` says so and the app
// changes the page without an animation of its own.
(function () {
  var EDGE = 30;
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var last = -Infinity;
  window.globefolioBrowserBack = function () { return performance.now() - last < 800; };
  if (!ios) return;

  addEventListener('popstate', function () { last = performance.now(); }, true);
  addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1 || !event.cancelable) return;
    // The guide of install.js is HTML: there a cancelled touch is a lost tap.
    if (event.target.closest && event.target.closest('#install')) return;
    var x = event.touches[0].clientX;
    if (x < EDGE || x > innerWidth - EDGE) event.preventDefault();
  }, { passive: false, capture: true });
})();
