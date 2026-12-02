document.querySelectorAll('[data-interactive-preview]').forEach(preview => {
  const launch = preview.querySelector('[data-launch-scene]');
  const cover = preview.querySelector('[data-scene-cover]');
  const frame = preview.querySelector('[data-scene-frame]');
  const direct = preview.querySelector('[data-direct-scene]');
  launch.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    frame.src = launch.href;
    frame.hidden = false;
    cover.hidden = true;
    direct.hidden = false;
    frame.focus({preventScroll: true});
  });
});
