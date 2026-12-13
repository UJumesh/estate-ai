import { useState } from "react";

const initialLeads = [
  { name: "Rahul Sharma", property: "3 BHK Apartment", budget: "₹75–90 L", status: "New" },
  { name: "Priya Verma", property: "Villa", budget: "₹1.2–1.5 Cr", status: "Contacted" },
  { name: "Amit Patel", property: "2 BHK Flat", budget: "₹45–55 L", status: "Qualified" },
  { name: "Neha Singh", property: "Commercial Space", budget: "₹80–95 L", status: "New" },
];

function Dashboard({ onLogout, email }) {
  const [active, setActive] = useState("Overview");

  const navItems = [
    ["Overview", "⌂"],
    ["Leads", "♧"],
    ["Properties", "⌂"],
    ["AI Assistant", "✧"],
    ["Site Visits", "▦"],
    ["Analytics", "▥"],
    ["Settings", "⚙"],
  ];

  const stats = [
    { label: "Total Leads", value: "248", change: "+12.8%", icon: "♧" },
    { label: "Properties", value: "64", change: "+8.2%", icon: "⌂" },
    { label: "Site Visits", value: "32", change: "+18.4%", icon: "▦" },
    { label: "Conversions", value: "18", change: "+5.6%", icon: "↗" },
  ];

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span className="brand-mark">E</span>
          <strong>Estate<span>AI</span></strong>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav>
          {navItems.map(([label, icon]) => (
            <button
              key={label}
              className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => setActive(label)}
            >
              <span>{icon}</span>
              {label}
              {label === "Leads" && <small>12</small>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div className="profile-info">
            <strong>Agency Admin</strong>
            <span>{email}</span>
          </div>
          <button className="logout-button" onClick={onLogout}>↗</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <span className="breadcrumb">Workspace / {active}</span>
            <h1>{active}</h1>
          </div>

          <div className="topbar-actions">
            <span className="online-status"><i /> AI Agent Active</span>
            <button className="notification-button" aria-label="Notifications">♧</button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {active === "Overview" ? (
          <>
            <section className="welcome-banner">
              <div>
                <span>YOUR BUSINESS AT A GLANCE</span>
                <h2>Welcome back, Admin!</h2>
                <p>Here's what's happening with your real estate business today.</p>
              </div>
              <div className="welcome-decoration">E</div>
            </section>

            <section className="stats-grid">
              {stats.map((item) => (
                <article className="stat-card" key={item.label}>
                  <div className="stat-top">
                    <span>{item.label}</span>
                    <span className="stat-icon">{item.icon}</span>
                  </div>
                  <strong>{item.value}</strong>
                  <p><span className="positive">{item.change}</span> vs last month</p>
                </article>
              ))}
            </section>

            <section className="dashboard-content-grid">
              <article className="dashboard-panel leads-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Leads</h3>
                    <p>Latest customer enquiries</p>
                  </div>
                  <button onClick={() => setActive("Leads")}>View all →</button>
                </div>

                <div className="table-scroll">
                  <table className="leads-table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Interested In</th>
                        <th>Budget</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {initialLeads.map((lead) => (
                        <tr key={lead.name}>
                          <td><strong>{lead.name}</strong></td>
                          <td>{lead.property}</td>
                          <td>{lead.budget}</td>
                          <td><span className={`lead-status ${lead.status.toLowerCase()}`}>{lead.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="dashboard-panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <h3>AI Assistant</h3>
                    <p>Agent activity overview</p>
                  </div>
                  <span className="ai-indicator">● Live</span>
                </div>

                <div className="ai-summary">
                  <div className="ai-circle">✧</div>
                  <strong>AI Agent is active</strong>
                  <p>Your assistant is ready to handle customer enquiries.</p>
                </div>

                <div className="activity-row">
                  <span>Conversations today</span>
                  <strong>28</strong>
                </div>
                <div className="activity-row">
                  <span>Leads captured</span>
                  <strong>12</strong>
                </div>
                <div className="activity-row">
                  <span>Pending follow-ups</span>
                  <strong>06</strong>
                </div>
              </article>
            </section>

            <section className="dashboard-panel visits-panel">
              <div className="panel-heading">
                <div>
                  <h3>Upcoming Site Visits</h3>
                  <p>Keep track of your property appointments</p>
                </div>
                <button onClick={() => setActive("Site Visits")}>View schedule →</button>
              </div>

              <div className="empty-visits">
                <span>▦</span>
                <p>Site visit calendar will appear here.</p>
              </div>
            </section>
          </>
        ) : (
          <section className="dashboard-panel placeholder-panel">
            <div className="placeholder-icon">✧</div>
            <h2>{active}</h2>
            <p>This module is planned for the next development stage.</p>
            <button onClick={() => setActive("Overview")}>Back to Overview</button>
          </section>
        )}

        <footer className="dashboard-footer">
          EstateAI © 2026 <span>Real estate intelligence platform</span>
        </footer>
      </main>
    </div>
  );
}
export default function App() {
  const [page, setPage] = useState("login");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    agency: "",
    email: "",
    password: "",
    confirmPassword: "",
    remember: true,
  });

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((old) => ({
      ...old,
      [name]: type === "checkbox" ? checked : value,
    }));
    setMessage("");
  };

  const submit = (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (page === "forgot") {
      setMessage("Demo only: Password reset will be connected later.");
      return;
    }

    if (!form.password.trim()) {
      setMessage("Please enter your password.");
      return;
    }

    if (page === "signup") {
      if (!form.name.trim() || !form.agency.trim()) {
        setMessage("Please enter your name and agency name.");
        return;
      }
      if (form.password.length < 8) {
        setMessage("Password must be at least 8 characters.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }
      setMessage("Demo signup validated. Please sign in to continue.");
      setPage("login");
      return;
    }

    setLoggedIn(true);
  };

  if (loggedIn) {
    return (
      <Dashboard
        email={form.email}
        onLogout={() => {
          setLoggedIn(false);
          setPage("login");
          setMessage("");
          setForm((old) => ({ ...old, password: "" }));
        }}
      />
    );
  }

  return (
    <main className="auth-shell">
      <section className="brand-panel">
        <div className="brand-content">
          <a className="brand-logo" href="#" onClick={(e) => e.preventDefault()}>
            <span className="brand-mark">E</span>
            <span>Estate<span className="logo-light">AI</span></span>
          </a>

          <div className="brand-copy">
            <span className="brand-tag">REAL ESTATE. REIMAGINED.</span>
            <h1>Turn every enquiry into an opportunity.</h1>
            <p>
              Meet your intelligent real estate sales assistant.
              Manage leads, discover property matches and build
              better customer relationships.
            </p>
          </div>

          <div className="brand-stats">
            <div><strong>AI</strong><span>Smart assistance</span></div>
            <div><strong>24/7</strong><span>Always available</span></div>
            <div><strong>1</strong><span>Unified workspace</span></div>
          </div>
        </div>

        <div className="brand-footer">
          <span>© 2026 EstateAI</span>
          <span>Built for modern real estate teams</span>
        </div>
      </section>

      <section className="form-panel">
        <div className="mobile-brand">
          <span className="brand-mark">E</span>
          <strong>Estate<span>AI</span></strong>
        </div>

        <div className="auth-card">
          <div className="form-heading">
            <span className="form-eyebrow">
              {page === "login" ? "WELCOME BACK" : page === "signup" ? "GET STARTED" : "ACCOUNT RECOVERY"}
            </span>
            <h2>
              {page === "login" ? "Sign in to EstateAI" : page === "signup" ? "Create your account" : "Reset your password"}
            </h2>
            <p>
              {page === "login"
                ? "Enter your details to access your workspace."
                : page === "signup"
                ? "Set up your agency workspace in a few steps."
                : "Enter your email to reset your password."}
            </p>
          </div>

          <form onSubmit={submit} noValidate>
            {page === "signup" && (
              <>
                <label htmlFor="name">Your full name</label>
                <input id="name" name="name" value={form.name} onChange={update} placeholder="Your name" />

                <label htmlFor="agency">Agency / business name</label>
                <input id="agency" name="agency" value={form.agency} onChange={update} placeholder="Your agency" />
              </>
            )}

            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com" />

            {page !== "forgot" && (
              <>
                <div className="label-row">
                  <label htmlFor="password">Password</label>
                  {page === "login" && (
                    <button type="button" className="text-button" onClick={() => { setPage("forgot"); setMessage(""); }}>
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="password-wrap">
                  <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={update} placeholder="Enter your password" />
                  <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </>
            )}

            {page === "signup" && (
              <>
                <label htmlFor="confirmPassword">Confirm password</label>
                <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} placeholder="Confirm password" />
              </>
            )}

            {page === "login" && (
              <label className="remember-row">
                <input type="checkbox" name="remember" checked={form.remember} onChange={update} />
                <span>Remember me</span>
              </label>
            )}

            {message && <div className="form-message" role="status">{message}</div>}

            <button className="submit-button" type="submit">
              {page === "login" ? "Sign in to workspace" : page === "signup" ? "Create account" : "Continue"}
              <span>→</span>
            </button>
          </form>

          <div className="form-switch">
            {page === "login" ? (
              <>New to EstateAI? <button onClick={() => { setPage("signup"); setMessage(""); }}>Create an account</button></>
            ) : (
              <>Already have an account? <button onClick={() => { setPage("login"); setMessage(""); }}>Sign in</button></>
            )}
          </div>

          {page === "forgot" && (
            <button className="back-button" onClick={() => { setPage("login"); setMessage(""); }}>
              ← Back to sign in
            </button>
          )}

          <div className="secure-note">
            <span>◈</span> Your workspace is designed with security in mind.
          </div>
        </div>

        <footer className="form-footer">
          <span>Privacy</span>
          <span>Terms</span>
          <span>EstateAI Platform</span>
        </footer>
      </section>
    </main>
  );
}
