import { Bell, ChevronDown, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  const firstName = user?.fullName?.split(" ")[0] || "User";

  return (
    <header className="topbar">
      <div className="welcome">
        <h1>Hello {firstName} <span>👋</span></h1>
        <p>Good Morning</p>
      </div>
      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input placeholder="Search" aria-label="Search" />
        </label>
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
        <div className="profile-menu">
          <div className="avatar">{user?.fullName?.charAt(0)?.toUpperCase() || "U"}</div>
          <div className="profile-text">
            <strong>{user?.fullName || "User"}</strong>
            <span>{user?.role || "User"}</span>
          </div>
          <ChevronDown size={15} />
          <button className="logout-button" onClick={logout}>Logout</button>
        </div>
      </div>
    </header>
  );
}
