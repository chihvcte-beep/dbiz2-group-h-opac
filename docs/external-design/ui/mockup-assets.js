/*
  Mockup assets. The screen HTML files are wireframes: the client logo and the book covers are grey frames
  (.asset-frame in ui-tokens.css) that name their image in data-asset ("logo", "cover:<file name>").
  Opened with ?mockup=1 in the URL, or when mockupAssets.show() is called, this script puts the real image
  from ui/assets/ in place of each frame, with the same class and the frame's accessible name as alt text
  (empty for a cover hidden with aria-hidden because its book title is shown beside it).
  The PNG export opens every screen with ?mockup=1 and waits for mockupAssets.ready.
*/
(function () {
  var base = new URL('assets/', document.currentScript.src).href;

  function source(asset) {
    if (asset === 'logo') return base + 'logo-nlv.png';
    if (asset.indexOf('cover:') === 0) return base + 'covers/' + asset.slice(6) + '.jpg';
    return null;
  }

  function loaded(img) {
    return new Promise(function (resolve) {
      if (img.complete) return resolve();
      img.addEventListener('load', resolve);
      img.addEventListener('error', resolve);
    });
  }

  // Replace every frame with its image; resolves when all images have loaded.
  function show() {
    var images = [];
    document.querySelectorAll('.asset-frame[data-asset]').forEach(function (frame) {
      var src = source(frame.getAttribute('data-asset'));
      if (!src) return;
      var img = document.createElement('img');
      img.className = frame.className.replace(/(^|\s)asset-frame(?=\s|$)/, ' ').trim();
      img.src = src;
      img.alt = frame.getAttribute('aria-label') || '';
      frame.replaceWith(img);
      images.push(img);
    });
    return Promise.all(images.map(loaded));
  }

  var wanted = new URLSearchParams(location.search).get('mockup') === '1';
  var ready = !wanted ? Promise.resolve() : new Promise(function (resolve) {
    function run() { show().then(resolve); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  });

  window.mockupAssets = { show: show, ready: ready };
})();
