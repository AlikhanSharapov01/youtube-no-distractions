// Storage schema and state rules, shared by the content script and the popup.
const Settings = {
  defaults: { enabled: true, pausedUntil: 0 },

  load() {
    return browser.storage.local.get(this.defaults);
  },

  save(patch) {
    return browser.storage.local.set(patch);
  },

  isActive({ enabled, pausedUntil }, now = Date.now()) {
    return enabled && pausedUntil <= now;
  },

  onChange(callback) {
    browser.storage.onChanged.addListener((changes, area) => {
      if (area === "local") callback();
    });
  },
};
