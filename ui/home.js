/**
 * Plugin Manager — Total Recall Plugin Lifecycle & Skill Audit Panel.
 */
class PluginManagerHome extends HTMLElement {
  set host(value) {
    this._host = value;
    this.load();
  }

  get host() {
    return this._host;
  }

  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }
    this.paint();
  }

  async load() {
    if (!this._host?.run || this._loading) return;
    this._loading = true;
    this.paint();
    try {
      const raw = await this._host.run("audit-skills", ["--json"]);
      this._audit = typeof raw === "string" ? JSON.parse(raw) : raw;
      this._error = null;
    } catch (err) {
      this._error = err?.message || String(err);
    } finally {
      this._loading = false;
      this.paint();
    }
  }

  async refreshPlugins() {
    if (!this._host?.run || this._loading) return;
    this._loading = true;
    this.paint();
    try {
      await this._host.run("refresh", []);
      await this.load();
    } catch (err) {
      this._error = err?.message || String(err);
      this._loading = false;
      this.paint();
    }
  }

  paint() {
    if (!this.shadowRoot) return;
    const audit = this._audit;
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: ui-sans-serif, system-ui, sans-serif; color: #e2e8f0; }
        .card { background: #0f172a; border: 1px solid #334155; border-radius: 10px; padding: 16px; }
        .row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
        .meta { color: #94a3b8; font-size: 13px; margin-top: 6px; }
        button { background: #2563eb; color: #fff; border: 0; border-radius: 6px; padding: 6px 12px; cursor: pointer; }
        button:disabled { opacity: 0.6; cursor: default; }
      </style>
      <div class="card">
        <div class="row">
          <strong>Plugin Manager</strong>
          <button id="refresh" ${this._loading ? "disabled" : ""}>${this._loading ? "Working..." : "Refresh & Audit"}</button>
        </div>
        <div class="meta">
          ${this._error ? `Error: ${this._error}` : audit ? `Installed plugins with SKILL.md + manifest.skills: ${audit.compliant}/${audit.total}` : "Loading plugin skill coverage..."}
        </div>
      </div>`;
    this.shadowRoot.querySelector("#refresh")?.addEventListener("click", () => this.refreshPlugins());
  }
}

if (!customElements.get("tr-plugin-manager-home")) {
  customElements.define("tr-plugin-manager-home", PluginManagerHome);
}
export default PluginManagerHome;
