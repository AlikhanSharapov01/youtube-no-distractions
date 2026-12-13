// Popup: shows the current state and writes user actions to storage.
const $ = (id) => document.getElementById(id);

function pauseEnd(choice, now = new Date()) {
  if (choice === "tomorrow") {
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return midnight.getTime();
  }
  return now.getTime() + Number(choice) * 60_000;
}

function statusText(state) {
  if (!state.enabled) return "Off";
  if (Settings.isActive(state)) return "On";
  const time = new Date(state.pausedUntil).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return `Paused until ${time}`;
}

function render(state) {
  const paused = state.enabled && !Settings.isActive(state);
  document.body.dataset.state = !state.enabled ? "off" : paused ? "paused" : "on";
  $("enabled").checked = state.enabled;
  $("status").textContent = statusText(state);
  $("pause").hidden = !state.enabled || paused;
  $("resume-section").hidden = !paused;
}

async function refresh() {
  render(await Settings.load());
}

$("enabled").addEventListener("change", (event) => {
  Settings.save({ enabled: event.target.checked, pausedUntil: 0 });
});

for (const chip of document.querySelectorAll("[data-pause]")) {
  chip.addEventListener("click", () => Settings.save({ pausedUntil: pauseEnd(chip.dataset.pause) }));
}

$("resume").addEventListener("click", () => Settings.save({ pausedUntil: 0 }));

Settings.onChange(refresh);
refresh();
