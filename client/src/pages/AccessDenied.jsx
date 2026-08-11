import { ShieldX, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AccessDenied() {
  const navigate = useNavigate();
  return (
    <main className="access-page">
      <div className="access-card">
        <div className="access-icon"><ShieldX size={38} /></div>
        <span className="eyebrow">403</span>
        <h1>Access Denied</h1>
        <p>You do not have permission to view this page with your current role.</p>
        <button className="primary-button access-back" onClick={() => navigate("/dashboard")}>
          <ArrowLeft size={18} /> Back to dashboard
        </button>
      </div>
    </main>
  );
}
