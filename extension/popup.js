const api = globalThis.browser?.storage ? globalThis.browser : globalThis.chrome;
const $ = (id) => document.getElementById(id);
const save = (patch) => api.storage.local.set(patch);

api.storage.local.get(SS_DEFAULTS, (s) => {
  for (const [key, value] of Object.entries({ ...SS_DEFAULTS, ...s })) {
    const el = $(key);
    if (!el) continue;
    if (el.type === "checkbox") { el.checked = value; el.onchange = () => save({ [key]: el.checked }); }
    else if (el.tagName === "TEXTAREA") {
      el.value = value.join("\n");
      el.oninput = () => save({ [key]: el.value.split("\n").map((x) => x.trim()).filter(Boolean) });
    } else { el.value = value; el.onchange = () => save({ [key]: el.value }); }
  }

  api.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    api.tabs.sendMessage(tab.id, "ss-status", (res) => {
      if (api.runtime.lastError || !res) return;
      const sites = new Set(s.allowSites || []);
      $("status").textContent = `${res.count} item(s) hidden on ${res.host}`;
      const button = $("site");
      button.hidden = false;
      const label = () => { button.textContent = sites.has(res.host) ? `Turn back on for ${res.host}` : `Turn off on ${res.host}`; };
      button.onclick = () => {
        sites.has(res.host) ? sites.delete(res.host) : sites.add(res.host);
        save({ allowSites: [...sites] });
        label();
      };
      label();
    });
  });
});
