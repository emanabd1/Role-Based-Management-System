import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, Eye } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  createMember,
  deleteMember,
  getMembers,
  updateMember
} from "../api/memberApi";
import Modal from "../components/ui/Modal";
import Loading from "../components/ui/Loading";
import ErrorMessage from "../components/ui/ErrorMessage";

const emptyForm = {
  fullName: "",
  email: "",
  division: "",
  year: ""
};

function arrayFromResponse(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.members)) return data.members;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

export default function Members() {
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";
  const canWrite = user?.role === "Admin" || user?.role === "Supervisor";

  const [members, setMembers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getMembers();
      setMembers(arrayFromResponse(response.data));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;

    return members.filter((m) =>
      [m.fullName, m.email, m.division, m.year]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(q))
    );
  }, [members, query]);

  const openCreate = () => {
    setForm(emptyForm);
    setModal("create");
  };

  const openEdit = (member) => {
    setForm({
      fullName: member.fullName || "",
      email: member.email || "",
      division: member.division || "",
      year: member.year || ""
    });
    setModal({ type: "edit", member });
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (modal === "create") {
        await createMember(form);
      } else {
        await updateMember(modal.member._id || modal.member.id, form);
      }

      setModal(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save member.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (member) => {
    const id = member._id || member.id;
    if (!window.confirm(`Delete ${member.fullName}?`)) return;

    setError("");
    try {
      await deleteMember(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete member.");
    }
  };

  if (loading) return <Loading text="Loading members..." />;

  return (
    <section>
      <div className="page-heading">
        <div>
          <h2>All Members</h2>
          <p>Manage members according to your role permissions.</p>
        </div>

        {canWrite && (
          <button className="dark-blue-button" onClick={openCreate}>
            <Plus size={18} /> Add Member
          </button>
        )}
      </div>

      <ErrorMessage message={error} />

      <div className="table-card">
        <div className="table-toolbar">
          <label className="table-search">
            <Search size={19} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search members"
            />
          </label>
          <span>{filtered.length} members</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Division</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((member) => {
                const id = member._id || member.id;
                return (
                  <tr key={id}>
                    <td>{member.fullName}</td>
                    <td>{member.email}</td>
                    <td>{member.division || "—"}</td>
                    <td>{member.year || "—"}</td>
                    <td>
                      <div className="row-actions">
                        {!canWrite && <button title="View"><Eye size={17} /></button>}
                        {canWrite && (
                          <button title="Edit" onClick={() => openEdit(member)}>
                            <Pencil size={17} />
                          </button>
                        )}
                        {isAdmin && (
                          <button
                            title="Delete"
                            className="danger-icon"
                            onClick={() => remove(member)}
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr>
                  <td colSpan="5" className="empty-row">No members found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(modal)}
        title={modal === "create" ? "Add Member" : "Edit Member"}
        onClose={() => setModal(null)}
      >
        <form className="modal-form" onSubmit={save}>
          <label>Full Name<input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required /></label>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Division<select value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value })} required>
            <option value="">Select division</option>
            <option>Development</option>
            <option>Data Science</option>
            <option>CPD</option>
            <option>Cybersecurity</option>
          </select></label>
          <label>Year<input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} required /></label>
          <button className="primary-button" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
        </form>
      </Modal>
    </section>
  );
}
