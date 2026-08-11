import { useEffect, useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { getMembers } from "../api/memberApi";
import {
  createAttendance,
  getAttendance,
  updateAttendance
} from "../api/attendanceApi";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/ui/Modal";
import Loading from "../components/ui/Loading";
import ErrorMessage from "../components/ui/ErrorMessage";

const emptyForm = {
  member: "",
  date: new Date().toISOString().slice(0, 10),
  status: "Present"
};

function list(data, key) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.records)) return data.records;
  return [];
}

function memberId(record) {
  return record?._id || record?.id;
}

export default function Attendance() {
  const { user } = useAuth();
  const canWrite = user?.role === "Admin" || user?.role === "Supervisor";

  const [records, setRecords] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const [attendanceResponse, membersResponse] = await Promise.all([
        getAttendance(),
        getMembers()
      ]);

      setRecords(list(attendanceResponse.data, "attendance"));
      setMembers(list(membersResponse.data, "members"));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load attendance.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setModal("create");
  };

  const openEdit = (record) => {
    const selectedMember =
      typeof record.member === "object"
        ? memberId(record.member)
        : record.member;

    setForm({
      member: selectedMember || "",
      date: record.date ? String(record.date).slice(0, 10) : emptyForm.date,
      status: record.status || "Present"
    });

    setModal({ type: "edit", record });
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (modal === "create") {
        await createAttendance(form);
      } else {
        // IMPORTANT: PUT uses attendance._id, not member._id.
        const attendanceId = modal.record._id || modal.record.id;
        await updateAttendance(attendanceId, form);
      }

      setModal(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save attendance.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading text="Loading attendance..." />;

  return (
    <section>
      <div className="page-heading">
        <div>
          <h2>Attendance</h2>
          <p>View and manage attendance according to your role.</p>
        </div>

        {canWrite && (
          <button className="dark-blue-button" onClick={openCreate}>
            <Plus size={18} /> Mark Attendance
          </button>
        )}
      </div>

      <ErrorMessage message={error} />

      <div className="table-card">
        <div className="table-toolbar">
          <strong>Attendance records</strong>
          <span>{records.length} records</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Date</th>
                <th>Status</th>
                {canWrite && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {records.map((record) => {
                const id = record._id || record.id;
                const member =
                  typeof record.member === "object"
                    ? record.member?.fullName
                    : members.find((m) => memberId(m) === record.member)?.fullName;

                return (
                  <tr key={id}>
                    <td>{member || "—"}</td>
                    <td>{record.date ? String(record.date).slice(0, 10) : "—"}</td>
                    <td>
                      <span className={`status ${String(record.status).toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    {canWrite && (
                      <td>
                        <button
                          className="table-action"
                          onClick={() => openEdit(record)}
                        >
                          <Pencil size={17} /> Edit
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
              {!records.length && (
                <tr>
                  <td colSpan={canWrite ? 4 : 3} className="empty-row">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {canWrite && (
        <Modal
          open={Boolean(modal)}
          title={modal === "create" ? "Mark Attendance" : "Edit Attendance"}
          onClose={() => setModal(null)}
        >
          <form className="modal-form" onSubmit={save}>
            <label>
              Member
              <select
                value={form.member}
                onChange={(e) => setForm({ ...form, member: e.target.value })}
                required
              >
                <option value="">Select member</option>
                {members.map((member) => (
                  <option key={memberId(member)} value={memberId(member)}>
                    {member.fullName}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Date
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </label>

            <label>
              Status
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                required
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </label>

            <button className="primary-button" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </form>
        </Modal>
      )}
    </section>
  );
}
