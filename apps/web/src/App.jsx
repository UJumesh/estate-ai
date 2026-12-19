import React, { useState, useEffect } from "react";
import "./styles.css";

const initialLeads = [
  { id: 1, name: "Rahul Sharma", property: "3 BHK Apartment", budget: "Rs. 75-90 L", status: "New" },
  { id: 2, name: "Priya Verma", property: "Villa", budget: "Rs. 1.2-1.5 Cr", status: "Contacted" },
  { id: 3, name: "Amit Patel", property: "2 BHK Flat", budget: "Rs. 45-55 L", status: "Qualified" },
  { id: 4, name: "Neha Singh", property: "Commercial Space", budget: "Rs. 80-95 L", status: "New" },
];

const initialProperties = [
  {
    id: 101,
    title: "Premium 3 BHK Apartment",
    type: "Apartment",
    location: "Arera Colony, Bhopal",
    price: "Rs. 85 L",
    bedrooms: 3,
    area: "1650 sq.ft.",
    status: "Available",
  },
  {
    id: 102,
    title: "Luxury Independent Villa",
    type: "Villa",
    location: "Kolar Road, Bhopal",
    price: "Rs. 1.4 Cr",
    bedrooms: 4,
    area: "2400 sq.ft.",
    status: "Available",
  },
  {
    id: 103,
    title: "Modern 2 BHK Flat",
    type: "Apartment",
    location: "Hoshangabad Road, Bhopal",
    price: "Rs. 52 L",
    bedrooms: 2,
    area: "1100 sq.ft.",
    status: "Sold",
  },
];
function Dashboard({ onLogout, email }) {
  const [active, setActive] = useState("Overview");

 const [leads, setLeads] = useState([]);
const [leadsLoading, setLeadsLoading] = useState(true);

useEffect(() => {
  const loadLeads = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/leads/"
      );

      if (!response.ok) {
        throw new Error("Failed to load leads");
      }

      const data = await response.json();

      const formattedLeads = data.map((lead) => ({
        ...lead,
        property: lead.property_type || "",
        status:
          lead.status.charAt(0).toUpperCase() +
          lead.status.slice(1),
      }));

      setLeads(formattedLeads);
    } catch (error) {
      console.error("Leads loading error:", error);
      alert("Unable to load leads from backend.");
    } finally {
      setLeadsLoading(false);
    }
  };

  loadLeads();
}, []);


const [properties, setProperties] = useState(initialProperties);
const [propertySearch, setPropertySearch] = useState("");
const [propertyFilter, setPropertyFilter] = useState("All");
const [showPropertyForm, setShowPropertyForm] = useState(false);
const [editingProperty, setEditingProperty] = useState(null);

const emptyPropertyForm = {
  title: "",
  type: "Apartment",
  location: "",
  price: "",
  bedrooms: 2,
  area: "",
  status: "Available",
};

const [propertyForm, setPropertyForm] = useState(emptyPropertyForm);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    property: "",
    budget: "",
    status: "New",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  const navItems = [
    ["Overview", "⌂"],
    ["Leads", "♧"],
    ["Properties", "⌂"],
    ["AI Assistant", "✧"],
    ["Site Visits", "▦"],
    ["Analytics", "▥"],
    ["Settings", "⚙"],
  ];

  const statuses = ["New", "Contacted", "Qualified", "Converted"];

  const filteredLeads = leads.filter((lead) => {
    const query = search.toLowerCase();

    const matchesSearch =
      lead.name.toLowerCase().includes(query) ||
      (lead.email || "").toLowerCase().includes(query) ||
      lead.property.toLowerCase().includes(query);

    const matchesStatus =
      filter === "All" || lead.status === filter;

    return matchesSearch && matchesStatus;
  });

const filteredProperties = properties.filter((property) => {
  const query = propertySearch.toLowerCase();

  const matchesSearch =
    property.title.toLowerCase().includes(query) ||
    property.location.toLowerCase().includes(query) ||
    property.type.toLowerCase().includes(query);

  const matchesStatus =
    propertyFilter === "All" || property.status === propertyFilter;

  return matchesSearch && matchesStatus;
});


  const openAddForm = () => {
    setEditingLead(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (lead) => {
    setEditingLead(lead);
    setForm({
      ...emptyForm,
      ...lead,
    });
    setShowForm(true);
  };

  const saveLead = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      alert("Please enter customer name and phone number.");
      return;
    }

    if (editingLead) {
      setLeads((old) =>
        old.map((lead) =>
          lead.id === editingLead.id
            ? { ...form, id: editingLead.id }
            : lead
        )
      );
    } else {
      setLeads((old) => [
        { ...form, id: Date.now() },
        ...old,
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingLead(null);
  };

  const updateStatus = (id, status) => {
    setLeads((old) =>
      old.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  };

const openAddPropertyForm = () => {
  setEditingProperty(null);
  setPropertyForm(emptyPropertyForm);
  setShowPropertyForm(true);
};

const openEditPropertyForm = (property) => {
  setEditingProperty(property);
  setPropertyForm({ ...emptyPropertyForm, ...property });
  setShowPropertyForm(true);
};

const saveProperty = (e) => {
  e.preventDefault();

  if (!propertyForm.title.trim() || !propertyForm.location.trim() || !propertyForm.price.trim()) {
    alert("Please enter property title, location and price.");
    return;
  }

  if (editingProperty) {
    setProperties((old) =>
      old.map((property) =>
        property.id === editingProperty.id
          ? { ...propertyForm, id: editingProperty.id }
          : property
      )
    );
  } else {
    setProperties((old) => [
      { ...propertyForm, id: Date.now() },
      ...old,
    ]);
  }

  setShowPropertyForm(false);
  setPropertyForm(emptyPropertyForm);
  setEditingProperty(null);
};

const updatePropertyStatus = (id, status) => {
  setProperties((old) =>
    old.map((property) =>
      property.id === id ? { ...property, status } : property
    )
  );
};

const deleteProperty = (id) => {
  if (window.confirm("Are you sure you want to delete this property?")) {
    setProperties((old) =>
      old.filter((property) => property.id !== id)
    );
  }
};


  const deleteLead = (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      setLeads((old) => old.filter((lead) => lead.id !== id));
    }
  };

  const stats = [
    { label: "Total Leads", value: leads.length, icon: "♧" },
    { label: "New Leads", value: leads.filter((l) => l.status === "New").length, icon: "✧" },
    { label: "Qualified", value: leads.filter((l) => l.status === "Qualified").length, icon: "✓" },
    { label: "Converted", value: leads.filter((l) => l.status === "Converted").length, icon: "↗" },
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
              {label === "Leads" && <small>{leads.length}</small>}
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
            <div className="top-avatar">A</div>
          </div>
        </header>

{active === "AI Assistant" ? (
  <section className="ai-workspace">
    <div className="crm-heading">
      <div>
        <h2>EstateAI Sales Assistant</h2>
        <p>Your intelligent real estate conversation workspace.</p>
      </div>
      <span className="online-status"><i /> Demo Mode</span>
    </div>

    <div className="ai-layout">
      <aside className="ai-settings-panel">
        <h3>Assistant Settings</h3>

        <label htmlFor="ai-language">Conversation Language</label>
        <select id="ai-language">
          <option>English</option>
          <option>Hindi</option>
          <option>Hinglish</option>
        </select>

        <div className="ai-info-card">
          <span>✧</span>
          <strong>Lead Qualification</strong>
          <p>Collect budget, location and property preferences.</p>
        </div>

        <div className="ai-info-card">
          <span>⌂</span>
          <strong>Property Matching</strong>
          <p>Explore properties from your agency inventory.</p>
        </div>
      </aside>

      <div className="ai-chat-panel">
        <div className="ai-chat-header">
          <div className="ai-avatar">E</div>
          <div>
            <strong>EstateAI Assistant</strong>
            <span><i /> Ready to assist</span>
          </div>
        </div>

        <div className="ai-messages">
          <div className="ai-message bot-message">
            Hello! Welcome to EstateAI. 👋
            <br />
            I can help you find the right property.
            <br />
            What's your preferred location and budget?
          </div>

          <div className="ai-message user-message">
            I am looking for a 2 BHK in Bhopal.
          </div>

          <div className="ai-message bot-message">
            Great! What's your approximate budget?
            <br />
            You can also tell me whether you prefer an apartment or independent house.
          </div>
        </div>

        <div className="ai-chat-input">
          <input
            placeholder="AI chat will be connected in the next stage..."
            disabled
          />
          <button disabled>Send</button>
        </div>
        <p className="ai-demo-note">Preview conversation · AI model not connected yet</p>
      </div>
    </div>
  </section>
) : active === "Properties" ? (
  <section className="crm-section">
    <div className="crm-heading">
      <div>
        <h2>Property Management</h2>
        <p>Manage your real estate inventory.</p>
      </div>
      <button className="add-lead-button" onClick={openAddPropertyForm}>
        + Add Property
      </button>
    </div>

    <div className="stats-grid">
      {[
        ["Total Properties", properties.length],
        ["Available", properties.filter(p => p.status === "Available").length],
        ["Sold", properties.filter(p => p.status === "Sold").length],
        ["Rented", properties.filter(p => p.status === "Rented").length],
      ].map(([label, value]) => (
        <article className="stat-card" key={label}>
          <div className="stat-top"><span>{label}</span></div>
          <strong>{value}</strong>
          <p>Property records</p>
        </article>
      ))}
    </div>

    <div className="dashboard-panel crm-table-panel">
      <div className="crm-toolbar">
        <input
          className="crm-search"
          placeholder="Search property or location..."
          value={propertySearch}
          onChange={(e) => setPropertySearch(e.target.value)}
        />

        <select
          className="crm-filter"
          value={propertyFilter}
          onChange={(e) => setPropertyFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Available">Available</option>
          <option value="Sold">Sold</option>
          <option value="Rented">Rented</option>
        </select>
      </div>

      <div className="table-scroll">
        <table className="leads-table crm-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Type</th>
              <th>Location</th>
              <th>Price</th>
              <th>Bedrooms</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProperties.map((property) => (
              <tr key={property.id}>
                <td>
                  <strong>{property.title}</strong>
                  <small className="customer-email">{property.area}</small>
                </td>
                <td>{property.type}</td>
                <td>{property.location}</td>
                <td>{property.price}</td>
                <td>{property.bedrooms} BHK</td>
                <td>
                  <select
                    className={`lead-status-select ${property.status.toLowerCase()}`}
                    value={property.status}
                    onChange={(e) => updatePropertyStatus(property.id, e.target.value)}
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                    <option value="Rented">Rented</option>
                  </select>
                </td>
                <td>
                  <div className="lead-actions">
                    <button onClick={() => openEditPropertyForm(property)}>✎</button>
                    <button onClick={() => deleteProperty(property.id)}>×</button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProperties.length === 0 && (
              <tr>
                <td colSpan="7" className="no-leads">No properties found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="crm-count">
        Showing {filteredProperties.length} of {properties.length} properties
      </p>
    </div>

    {showPropertyForm && (
      <div className="crm-modal-overlay">
        <form className="crm-modal" onSubmit={saveProperty}>
          <div className="crm-modal-heading">
            <div>
              <h2>{editingProperty ? "Edit Property" : "Add New Property"}</h2>
              <p>Enter property details.</p>
            </div>
            <button type="button" onClick={() => setShowPropertyForm(false)}>×</button>
          </div>

          <label>Property title *</label>
          <input
            value={propertyForm.title}
            onChange={(e) => setPropertyForm({...propertyForm, title:e.target.value})}
            placeholder="Premium 3 BHK Apartment"
            required
          />

          <label>Property type</label>
          <select
            value={propertyForm.type}
            onChange={(e) => setPropertyForm({...propertyForm, type:e.target.value})}
          >
            <option>Apartment</option>
            <option>Villa</option>
            <option>Independent House</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>

          <label>Location *</label>
          <input
            value={propertyForm.location}
            onChange={(e) => setPropertyForm({...propertyForm, location:e.target.value})}
            placeholder="Arera Colony, Bhopal"
            required
          />

          <label>Price *</label>
          <input
            value={propertyForm.price}
            onChange={(e) => setPropertyForm({...propertyForm, price:e.target.value})}
            placeholder="Rs. 85 L"
            required
          />

          <label>Bedrooms (BHK)</label>
          <input
            type="number"
            min="0"
            value={propertyForm.bedrooms}
            onChange={(e) => setPropertyForm({...propertyForm, bedrooms:e.target.value})}
          />

          <label>Area</label>
          <input
            value={propertyForm.area}
            onChange={(e) => setPropertyForm({...propertyForm, area:e.target.value})}
            placeholder="1650 sq.ft."
          />

          <label>Availability status</label>
          <select
            value={propertyForm.status}
            onChange={(e) => setPropertyForm({...propertyForm, status:e.target.value})}
          >
            <option>Available</option>
            <option>Sold</option>
            <option>Rented</option>
          </select>

          <div className="crm-modal-actions">
            <button type="button" onClick={() => setShowPropertyForm(false)}>Cancel</button>
            <button type="submit">{editingProperty ? "Save Changes" : "Add Property"}</button>
          </div>
        </form>
      </div>
    )}
  </section>
) : active === "Leads" ? (

          <section className="crm-section">
            <div className="crm-heading">
              <div>
                <h2>Lead Management</h2>
                <p>Manage and track your customer enquiries.</p>
              </div>
              <button className="add-lead-button" onClick={openAddForm}>
                + Add New Lead
              </button>
            </div>

            <div className="stats-grid">
              {stats.map((item) => (
                <article className="stat-card" key={item.label}>
                  <div className="stat-top">
                    <span>{item.label}</span>
                    <span className="stat-icon">{item.icon}</span>
                  </div>
                  <strong>{item.value}</strong>
                  <p>Current records</p>
                </article>
              ))}
            </div>

            <div className="dashboard-panel crm-table-panel">
              <div className="crm-toolbar">
                <input
                  className="crm-search"
                  placeholder="Search name, email or property..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select
                  className="crm-filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="All">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="table-scroll">
                <table className="leads-table crm-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Interested In</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id}>
                        <td>
                          <strong>{lead.name}</strong>
                          <small className="customer-email">{lead.email}</small>
                        </td>
                        <td>{lead.phone}</td>
                        <td>{lead.property}</td>
                        <td>{lead.budget}</td>
                        <td>
                          <select
                            className={`lead-status-select ${lead.status.toLowerCase()}`}
                            value={lead.status}
                            onChange={(e) => updateStatus(lead.id, e.target.value)}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className="lead-actions">
                            <button onClick={() => openEditForm(lead)} title="Edit lead">✎</button>
                            <button onClick={() => deleteLead(lead.id)} title="Delete lead">×</button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredLeads.length === 0 && (
                      <tr>
                        <td colSpan="6" className="no-leads">
                          No leads found. Try another search or add a new lead.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="crm-count">
                Showing {filteredLeads.length} of {leads.length} leads
              </p>
            </div>

            {showForm && (
              <div className="crm-modal-overlay">
                <form className="crm-modal" onSubmit={saveLead}>
                  <div className="crm-modal-heading">
                    <div>
                      <h2>{editingLead ? "Edit Lead" : "Add New Lead"}</h2>
                      <p>Enter customer information below.</p>
                    </div>
                    <button type="button" onClick={() => setShowForm(false)}>×</button>
                  </div>

                  <label>Customer name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Customer full name"
                    required
                  />

                  <label>Email address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="customer@email.com"
                  />

                  <label>Phone number *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    required
                  />

                  <label>Interested property</label>
                  <input
                    value={form.property}
                    onChange={(e) => setForm({ ...form, property: e.target.value })}
                    placeholder="2 BHK Apartment"
                  />

                  <label>Budget</label>
                  <input
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="₹50–70 L"
                  />

                  <label>Lead status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>

                  <label>Follow-up notes</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Add customer requirements or follow-up notes..."
                    rows="3"
                  />

                  <div className="crm-modal-actions">
                    <button type="button" onClick={() => setShowForm(false)}>
                      Cancel
                    </button>
                    <button type="submit">
                      {editingLead ? "Save Changes" : "Add Lead"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </section>
        ) : active === "Overview" ? (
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
                  <p>Current records</p>
                </article>
              ))}
            </section>

            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Leads</h3>
                  <p>Latest customer enquiries</p>
                </div>
                <button onClick={() => setActive("Leads")}>Manage leads →</button>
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
                    {leads.slice(0, 4).map((lead) => (
                      <tr key={lead.id}>
                        <td><strong>{lead.name}</strong></td>
                        <td>{lead.property}</td>
                        <td>{lead.budget}</td>
                        <td>{lead.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
          EstateAI © 2026
          <span>Real estate intelligence platform</span>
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
