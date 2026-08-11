import React from "react";
import { NavLink } from "react-router-dom";
import { CalendarCheck2, Grid2X2, Moon, Settings, Sun, UsersRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import Logo from "../Logo";

const menuByRole = {
  Admin: [
    { label: "Dashboard", to: "/dashboard", icon: Grid2X2 },
    { label: "All Members", to: "/members", icon: UsersRound },
    { label: "Attendance", to: "/attendance", icon: CalendarCheck2 },
    { label: "Settings", to: "/settings", icon: Settings }
  ],
  Supervisor: [
    { label: "Dashboard", to: "/dashboard", icon: Grid2X2 },
    { label: "All Members", to: "/members", icon: UsersRound },
    { label: "Attendance", to: "/attendance", icon: CalendarCheck2 }
  ],
  User: [
    { label: "Dashboard", to: "/dashboard", icon: Grid2X2 },
    { label: "All Members", to: "/members", icon: UsersRound }
  ]
};

export default function Sidebar() {
  const { user } = useAuth();
  const items = menuByRole[user?.role] || menuByRole.User;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo"><Logo compact /></div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {items.map(({ label, to, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            <Icon size={20} strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <ThemeSwitch />
    </aside>
  );
}

function ThemeSwitch() {
  const [dark, setDark] = React.useState(() => localStorage.getItem("theme") === "dark");

  React.useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const setTheme = (value) => {
    const next = value === "dark";
    setDark(next);
    localStorage.setItem("theme", value);
    document.documentElement.dataset.theme = value;
  };

  return (
    <div className="theme-switch">
      <button className={!dark ? "theme-btn selected" : "theme-btn"} onClick={() => setTheme("light")}>
        <Sun size={16} /> Light
      </button>
      <button className={dark ? "theme-btn selected" : "theme-btn"} onClick={() => setTheme("dark")}>
        <Moon size={16} /> Dark
      </button>
    </div>
  );
}
