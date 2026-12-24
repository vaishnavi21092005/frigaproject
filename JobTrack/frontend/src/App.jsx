import { useEffect, useState } from "react";
import API from "./services/api";

function App() {

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [isRegister, setIsRegister] = useState(false);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    interviews: 0,
    selected: 0,
    rejected: 0
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const emptyForm = {
    companyName: "",
    jobRole: "",
    jobType: "Full-time",
    location: "",
    salary: "",
    status: "Applied",
    applicationDate: new Date().toISOString().slice(0, 10),
    description: ""
  };

  const [form, setForm] = useState(emptyForm);

  const [auth, setAuth] = useState({
    name: "",
    email: "",
    password: ""
  });

  // LOGIN AND REGISTER
  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister
        ? "/auth/register"
        : "/auth/login";

      const response = await API.post(endpoint, auth);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setUser(response.data.user);
      setAuth({ name: "", email: "", password: "" });

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // FETCH APPLICATIONS
  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load applications");
    }
  };

  // FETCH DASHBOARD STATISTICS
  const fetchStats = async () => {
    try {
      const response = await API.get("/applications/stats");
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load statistics");
    }
  };

  useEffect(() => {
    if (user) {
      fetchApplications();
      fetchStats();
    }
  }, [user]);

  // FORM INPUT HANDLING
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  // ADD OR UPDATE APPLICATION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await API.put(`/applications/${editingId}`, form);
        alert("Application updated successfully!");
      } else {
        await API.post("/applications", form);
        alert("Application added successfully!");
      }

      setForm(emptyForm);
      setEditingId(null);

      await fetchApplications();
      await fetchStats();

    } catch (err) {
      setError(err.response?.data?.message || "Unable to save application");
    }
  };

  // EDIT APPLICATION
  const handleEdit = (application) => {
    setEditingId(application._id);

    setForm({
      companyName: application.companyName,
      jobRole: application.jobRole,
      jobType: application.jobType,
      location: application.location || "",
      salary: application.salary || "",
      status: application.status,
      applicationDate: new Date(application.applicationDate)
        .toISOString().slice(0, 10),
      description: application.description || ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE APPLICATION
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      await API.delete(`/applications/${id}`);

      await fetchApplications();
      await fetchStats();

    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete application");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setApplications([]);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  // SEARCH AND FILTER
  const filteredApplications = applications.filter((app) => {

    const matchesSearch =
      app.companyName.toLowerCase().includes(search.toLowerCase()) ||
      app.jobRole.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || app.status === filter;

    return matchesSearch && matchesFilter;
  });

  // AUTHENTICATION PAGE
  if (!user) {
    return (
      <div className="auth-page">

        <form className="auth-card" onSubmit={handleAuth}>

          <h1>JobTrack</h1>
          <p>Manage your career opportunities in one place.</p>

          <h2>
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>

          {error && <div className="error">{error}</div>}

          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={auth.name}
              onChange={(e) =>
                setAuth({ ...auth, name: e.target.value })
              }
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={auth.email}
            onChange={(e) =>
              setAuth({ ...auth, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={auth.password}
            onChange={(e) =>
              setAuth({ ...auth, password: e.target.value })
            }
            required
            minLength="6"
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegister ? "Register" : "Login"}
          </button>

          <p>
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <span
              className="link"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? " Login" : " Register"}
            </span>
          </p>

        </form>
      </div>
    );
  }

  // MAIN DASHBOARD
  return (
    <div className="dashboard">

      <header className="navbar">
        <h1>JobTrack</h1>

        <div className="nav-user">
          <span>Welcome, {user.name}</span>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">

        <div className="page-heading">
          <div>
            <h2>Dashboard</h2>
            <p>Track and manage your job applications.</p>
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        {/* STATISTICS */}

        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{stats.total}</h2>
          </div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{stats.applied}</h2>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{stats.interviews}</h2>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{stats.selected}</h2>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{stats.rejected}</h2>
          </div>

        </section>

        {/* APPLICATION FORM */}

        <section className="panel">

          <h2>
            {editingId ? "Edit Application" : "Add New Application"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <input
                name="companyName"
                placeholder="Company Name *"
                value={form.companyName}
                onChange={handleChange}
                required
              />

              <input
                name="jobRole"
                placeholder="Job Role *"
                value={form.jobRole}
                onChange={handleChange}
                required
              />

              <select
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
              >
                <option>Full-time</option>
                <option>Internship</option>
                <option>Part-time</option>
              </select>

              <input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
              />

              <input
                name="salary"
                placeholder="Salary / Stipend"
                value={form.salary}
                onChange={handleChange}
              />

              <input
                type="date"
                name="applicationDate"
                value={form.applicationDate}
                onChange={handleChange}
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Applied</option>
                <option>Shortlisted</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

              <input
                name="description"
                placeholder="Job Description"
                value={form.description}
                onChange={handleChange}
              />

            </div>

            <div className="form-actions">

              <button type="submit">
                {editingId ? "Update Application" : "Add Application"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>

        {/* APPLICATION LIST */}

        <section className="panel">

          <h2>My Applications</h2>

          <div className="filters">

            <input
              placeholder="Search company or job role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Shortlisted</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredApplications.length === 0 ? (

                  <tr>
                    <td colSpan="7" className="empty">
                      No applications found.
                    </td>
                  </tr>

                ) : (

                  filteredApplications.map((app) => (

                    <tr key={app._id}>

                      <td>{app.companyName}</td>
                      <td>{app.jobRole}</td>
                      <td>{app.jobType}</td>
                      <td>{app.location || "-"}</td>

                      <td>
                        {new Date(app.applicationDate)
                          .toLocaleDateString("en-IN")}
                      </td>

                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(app._id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>
    </div>
  );
}

export default App;