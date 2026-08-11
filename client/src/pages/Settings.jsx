import { useEffect, useState } from "react";
import { Check, ChevronDown, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function readSetting(key, fallback = true) {
  const value = localStorage.getItem(key);
  return value === null ? fallback : value === "true";
}

export default function Settings() {
  const { user } = useAuth();
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [autoCalendar, setAutoCalendar] = useState(() => readSetting("autoCalendar"));
  const [publicPhone, setPublicPhone] = useState(() => readSetting("publicPhone"));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = (key, setter, value) => {
    setter(value);
    localStorage.setItem(key, String(value));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <section className="settings-page">
      <div className="page-heading">
        <div>
          <h2>Settings</h2>
          <p>Manage system preferences and your workspace experience.</p>
        </div>
        {saved && <span className="saved-badge"><Check size={15} /> Saved</span>}
      </div>

      <div className="settings-card">
        <div className="settings-section-title">
          <div className="settings-section-icon"><SlidersHorizontal size={18} /></div>
          <div><h3>Appearance</h3><p>Customize how the system looks on your device.</p></div>
        </div>
        <div className="setting-row">
          <div><strong>Theme</strong><p>Choose the interface appearance.</p></div>
          <label className="select-wrap">
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
            <ChevronDown size={14} />
          </label>
        </div>
        <div className="setting-row">
          <div><strong>Automatically Add Events to Calendar</strong><p>Save time by automatically adding events to your calendar.</p></div>
          <Toggle checked={autoCalendar} onChange={(v) => toggle("autoCalendar", setAutoCalendar, v)} />
        </div>
        <div className="setting-row">
          <div><strong>Make Your Phone Public</strong><p>Keep your phone private for safety, or share it for convenience.</p></div>
          <Toggle checked={publicPhone} onChange={(v) => toggle("publicPhone", setPublicPhone, v)} />
        </div>
      </div>

      <div className="settings-card admin-card">
        <div className="settings-section-title">
          <div className="settings-section-icon"><ShieldCheck size={18} /></div>
          <div><h3>Administrator</h3><p>Role and account information for the current administrator.</p></div>
        </div>
        <div className="admin-grid">
          <div><span>Name</span><strong>{user?.fullName || "—"}</strong></div>
          <div><span>Email</span><strong>{user?.email || "—"}</strong></div>
          <div><span>Role</span><strong>{user?.role || "Admin"}</strong></div>
          <div><span>Permissions</span><strong>Full system access</strong></div>
        </div>
      </div>
    </section>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={`toggle ${checked ? "on" : ""}`} onClick={() => onChange(!checked)}>
      <span />
    </button>
  );
}
