// Marks <html> with data-ynd-off while the extension is off or paused.
// hide.css hides everything by default, so the feed never flashes while storage loads.
let resumeTimer;

async function apply() {
  const state = await Settings.load();
  document.documentElement.toggleAttribute("data-ynd-off", !Settings.isActive(state));

  clearTimeout(resumeTimer);
  const pauseLeft = state.pausedUntil - Date.now();
  if (state.enabled && pauseLeft > 0) resumeTimer = setTimeout(apply, pauseLeft);
}

apply();
Settings.onChange(apply);
