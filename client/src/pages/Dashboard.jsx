import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, CalendarDays, Clock3, Layers3, UsersRound } from "lucide-react";
import { getMembers } from "../api/memberApi";
import { getAttendance } from "../api/attendanceApi";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/ui/Loading";
import ErrorMessage from "../components/ui/ErrorMessage";

function unwrapArray(data, keys) {
  if (Array.isArray(data)) return data;
  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
  }
  return [];
}

export default function Dashboard() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const requests = [getMembers()];
    if (user?.role === "Admin" || user?.role === "Supervisor") {
      requests.push(getAttendance());
    }

    Promise.allSettled(requests)
      .then((results) => {
        if (!mounted) return;

        const membersResult = results[0];
        const attendanceResult = results[1];

        if (membersResult.status === "fulfilled") {
          setMembers(
            unwrapArray(membersResult.value.data, ["members", "data"])
          );
        }

        if (attendanceResult?.status === "fulfilled") {
          setAttendance(
            unwrapArray(
              attendanceResult.value.data,
              ["attendance", "records", "data"]
            )
          );
        }

        if (membersResult.status === "rejected") {
          setError("Unable to load dashboard data.");
        }
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const divisions = useMemo(
    () => new Set(members.map((member) => member.division).filter(Boolean)).size,
    [members]
  );

  const attendanceRate = useMemo(() => {
    if (!attendance.length) return 0;

    const present = attendance.filter(
      (record) => String(record.status).toLowerCase() === "present"
    ).length;

    return Math.round((present / attendance.length) * 100);
  }, [attendance]);

  if (loading) return <Loading text="Loading dashboard..." />;

  return (
    <div>
      <ErrorMessage message={error} />

      <section className="event-banner">
        <div>
          <span className="event-tag">Members</span>
          <h2>Upcoming Event</h2>
          <p>Cross-division knowledge-sharing</p>
          <button className="dark-blue-button">Add to calendar</button>
        </div>
        <div className="event-art"><img src="/hero-illustration.png" alt="Member profile illustration" /></div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-main">
          <div className="stats-grid">
            <StatCard
              icon={<UsersRound />}
              label="Total Members"
              value={members.length}
              change="12%"
              up
            />
            <StatCard
              icon={<Layers3 />}
              label="Total Divisions"
              value={divisions}
              change="5%"
              up
            />
            <StatCard
              icon={<CalendarDays />}
              label="Attendance Rate"
              value={`${attendanceRate}%`}
              change="8%"
              up={false}
            />
            <StatCard
              icon={<Clock3 />}
              label="Upcoming Sessions"
              value="—"
              change="—"
              up
            />
          </div>

          <AttendanceOverview attendance={attendance} />
        </div>

        <SessionPanel />
      </section>

      <p className="role-note">
        Signed in as <strong>{user?.role}</strong>
      </p>
    </div>
  );
}

function StatCard({ icon, label, value, change, up }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
        <span className="stat-label">{label}</span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-footer">
        <span>Updated today</span>
        {change !== "—" && (
          <span className={up ? "trend positive" : "trend negative"}>
            {up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
            {change}
          </span>
        )}
      </div>
    </article>
  );
}

function AttendanceOverview({ attendance }) {
  const present = attendance.filter(
    (r) => String(r.status).toLowerCase() === "present"
  ).length;

  const rate = attendance.length
    ? Math.round((present / attendance.length) * 100)
    : 0;

  return (
    <section className="chart-card">
      <div className="chart-tabs">
        <button className="chart-tab active">Attendance Overview</button>
        <button className="chart-tab">Total Members</button>
        <button className="chart-tab">Total Event</button>
        <span className="chart-legend"><i /> This year</span>
        <span className="chart-legend blue"><i /> Last year</span>
      </div>

      <div className="fake-chart">
        <div className="y-labels">
          <span>100%</span>
          <span>50%</span>
          <span>10%</span>
          <span>0</span>
        </div>
        <svg viewBox="0 0 700 220" preserveAspectRatio="none">
          <path
            d="M0 190 C35 155 50 170 80 178 C120 190 125 130 165 160 C200 185 230 170 265 150 C305 128 320 150 350 100 C380 48 405 100 430 75 C460 50 480 55 500 105 C530 145 550 80 580 95 C620 120 650 65 700 45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
        <div className="x-labels">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
          <span>May</span><span>Jun</span><span>Jul</span>
        </div>
      </div>

      <div className="chart-real-value">
        Current attendance rate: <strong>{rate}%</strong>
      </div>
    </section>
  );
}

function SessionPanel() {
  return (
    <aside className="session-panel">
      <div className="session-heading">
        <h2>Session</h2>
        <div className="calendar-icon"><CalendarDays /></div>
      </div>

      <div className="calendar-month">
        <button>←</button>
        <strong>July, 2023</strong>
        <button>→</button>
      </div>

      <div className="calendar-week">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="calendar-days">
        {Array.from({ length: 31 }, (_, i) => (
          <span key={i} className={i === 5 || i === 7 ? "selected-day" : ""}>
            {i + 1}
          </span>
        ))}
      </div>

      <div className="session-list">
        <h3>Wednesday, 06 July 2025</h3>
        <SessionItem time="09:30" division="CPD" title="Contest in CPD Division" />
        <SessionItem time="12:00" division="Development Division" title="Development Weekly Sessions" />
        <SessionItem time="01:30" division="Cyber" title="Cyber Weekly Sessions" />

        <h3>Thursday, 07 July 2025</h3>
        <SessionItem time="09:30" division="Data Science" title="Data Science Weekly Sessions" />
        <SessionItem time="11:00" division="CPD" title="Contest Analysis in CPD Division" />
      </div>
    </aside>
  );
}

function SessionItem({ time, division, title }) {
  return (
    <div className="session-item">
      <strong>{time}</strong>
      <div>
        <span>{division}</span>
        <b>{title}</b>
      </div>
    </div>
  );
}
