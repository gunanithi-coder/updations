import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Users as UsersIcon, Shield, Key, Clock, UserPlus, 
  Search, Eye, Edit2, X, ToggleLeft, 
  ToggleRight, CheckCircle2, ArrowLeft, ArrowRight, KeyRound
} from "lucide-react";

type ActiveTab = "users" | "roles" | "matrix" | "history" | "sessions";

interface Officer {
  id: string;
  badge: string;
  name: string;
  email: string;
  phone: string;
  rank: string;
  station: string;
  district: string;
  state: string;
  role: string;
  status: "Active" | "Inactive";
  lastLogin: string;
}

interface LoginHistoryItem {
  loginTime: string;
  logoutTime: string;
  device: string;
  browser: string;
  ipAddress: string;
  status: string;
}

interface ActiveSessionItem {
  id: string;
  user: string;
  device: string;
  loginTime: string;
  status: string;
}

const mockOfficers: Officer[] = [
  {
    id: "OFF-301",
    badge: "BADGE-4420",
    name: "INSP. ALEXANDER MILLS",
    email: "mills@command.gov",
    phone: "+1 555-0192",
    rank: "Inspector",
    station: "Precinct 7 Command",
    district: "Manhattan South",
    state: "NY",
    role: "Investigation Officer",
    status: "Active",
    lastLogin: "15-07-2026 18:02 UTC"
  },
  {
    id: "OFF-302",
    badge: "BADGE-2204",
    name: "ANALYST CHEN",
    email: "chen@command.gov",
    phone: "+1 555-0811",
    rank: "Senior Analyst",
    station: "Financial Crimes Unit",
    district: "Brooklyn North",
    state: "NY",
    role: "Legal Officer",
    status: "Active",
    lastLogin: "15-07-2026 17:45 UTC"
  },
  {
    id: "OFF-303",
    badge: "BADGE-0922",
    name: "COMMANDER VANCE",
    email: "vance@command.gov",
    phone: "+1 555-9011",
    rank: "Precinct Commander",
    station: "Metro Command Center",
    district: "Manhattan South",
    state: "NY",
    role: "Administrator",
    status: "Active",
    lastLogin: "15-07-2026 18:54 UTC"
  },
  {
    id: "OFF-304",
    badge: "BADGE-7711",
    name: "OFFICER COOPER",
    email: "cooper@command.gov",
    phone: "+1 555-3341",
    rank: "Patrol Officer",
    station: "Precinct 7 Command",
    district: "Manhattan South",
    state: "NY",
    role: "Observer",
    status: "Inactive",
    lastLogin: "12-07-2026 09:30 UTC"
  }
];

const initialHistory: LoginHistoryItem[] = [
  { loginTime: "15-07-2026 18:02 UTC", logoutTime: "15-07-2026 18:54 UTC", device: "Precinct 7 Terminal", browser: "Chrome Enterprise", ipAddress: "192.168.1.45", status: "Success" },
  { loginTime: "15-07-2026 17:45 UTC", logoutTime: "Active Session", device: "HQ Station C", browser: "Edge Security", ipAddress: "127.0.0.1", status: "Success" },
  { loginTime: "15-07-2026 16:12 UTC", logoutTime: "15-07-2026 16:30 UTC", device: "Mobile Investigator Tablet", browser: "CrimeGPT App", ipAddress: "10.0.4.12", status: "Terminated" }
];

const initialSessions: ActiveSessionItem[] = [
  { id: "SESS-1", user: "INSP. ALEXANDER MILLS", device: "Precinct 7 Terminal", loginTime: "15-07-2026 18:02 UTC", status: "Active" },
  { id: "SESS-2", user: "ANALYST CHEN", device: "HQ Station C", loginTime: "15-07-2026 17:45 UTC", status: "Active" }
];

const ROLES_LIST = [
  "Administrator",
  "SHO",
  "Investigation Officer",
  "Legal Officer",
  "Observer"
];

const PERMISSIONS_CATEGORIES = [
  "Case Management",
  "Evidence",
  "Legal Intelligence",
  "Document Generation",
  "Search",
  "Analytics",
  "User Management",
  "Settings"
];

const Users: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("users");
  const [officersList, setOfficersList] = useState<Officer[]>(mockOfficers);
  const [historyList] = useState<LoginHistoryItem[]>(initialHistory);
  const [sessionList, setSessionList] = useState<ActiveSessionItem[]>(initialSessions);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Sorting
  const [sortField, setSortField] = useState<keyof Officer>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Modal forms
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);

  // Form Fields
  const [officerIdField, setOfficerIdField] = useState("");
  const [badgeField, setBadgeField] = useState("");
  const [fullNameField, setFullNameField] = useState("");
  const [emailField, setEmailField] = useState("");
  const [phoneField, setPhoneField] = useState("");
  const [rankField, setRankField] = useState("");
  const [stationField, setStationField] = useState("");
  const [districtField, setDistrictField] = useState("");
  const [stateField, setStateField] = useState("");
  const [roleField, setRoleField] = useState("Investigation Officer");
  const [statusField, setStatusField] = useState<"Active" | "Inactive">("Active");

  // Permissions Matrix matrix state (initial mock matrix mapping)
  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>({
    "Administrator": { "Case Management": true, "Evidence": true, "Legal Intelligence": true, "Document Generation": true, "Search": true, "Analytics": true, "User Management": true, "Settings": true },
    "SHO": { "Case Management": true, "Evidence": true, "Legal Intelligence": true, "Document Generation": true, "Search": true, "Analytics": true, "User Management": false, "Settings": false },
    "Investigation Officer": { "Case Management": true, "Evidence": true, "Legal Intelligence": false, "Document Generation": true, "Search": true, "Analytics": false, "User Management": false, "Settings": false },
    "Legal Officer": { "Case Management": true, "Evidence": false, "Legal Intelligence": true, "Document Generation": true, "Search": true, "Analytics": false, "User Management": false, "Settings": false },
    "Observer": { "Case Management": true, "Evidence": false, "Legal Intelligence": false, "Document Generation": false, "Search": true, "Analytics": false, "User Management": false, "Settings": false }
  });

  const [formError, setFormError] = useState("");
  const [showToast, setShowToast] = useState("");

  const navigate = useNavigate();

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  const handleToggleUserStatus = (id: string) => {
    setOfficersList(prev => 
      prev.map(off => {
        if (off.id === id) {
          const toggled = off.status === "Active" ? "Inactive" : "Active";
          return { ...off, status: toggled };
        }
        return off;
      })
    );
    handleTriggerToast("User clearance status updated.");
  };

  const handleOpenCreateModal = () => {
    setFormError("");
    setOfficerIdField(`OFF-${300 + officersList.length + 1}`);
    setBadgeField("");
    setFullNameField("");
    setEmailField("");
    setPhoneField("");
    setRankField("Investigator");
    setStationField("Precinct 7 Command");
    setDistrictField("Manhattan South");
    setStateField("NY");
    setRoleField("Investigation Officer");
    setStatusField("Active");
    setIsCreateModalOpen(true);
  };

  const handleCreateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullNameField.trim() || !emailField.trim() || !badgeField.trim()) {
      setFormError("All profile fields must be provided.");
      return;
    }

    const newOfficer: Officer = {
      id: officerIdField,
      badge: badgeField.trim(),
      name: fullNameField.trim().toUpperCase(),
      email: emailField.trim().toLowerCase(),
      phone: phoneField.trim(),
      rank: rankField,
      station: stationField,
      district: districtField,
      state: stateField,
      role: roleField,
      status: statusField,
      lastLogin: "Never"
    };

    setOfficersList(prev => [newOfficer, ...prev]);
    setIsCreateModalOpen(false);
    handleTriggerToast(`Clearance ID ${newOfficer.id} authorized.`);
  };

  const handleOpenEditModal = (off: Officer) => {
    setFormError("");
    setSelectedOfficer(off);
    setOfficerIdField(off.id);
    setBadgeField(off.badge);
    setFullNameField(off.name);
    setEmailField(off.email);
    setPhoneField(off.phone);
    setRankField(off.rank);
    setStationField(off.station);
    setDistrictField(off.district);
    setStateField(off.state);
    setRoleField(off.role);
    setStatusField(off.status);
    setIsEditModalOpen(true);
  };

  const handleEditUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullNameField.trim() || !emailField.trim()) {
      setFormError("Identity markers cannot be blank.");
      return;
    }

    setOfficersList(prev => 
      prev.map(u => {
        if (u.id === officerIdField) {
          return {
            ...u,
            badge: badgeField.trim(),
            name: fullNameField.trim().toUpperCase(),
            email: emailField.trim().toLowerCase(),
            phone: phoneField.trim(),
            rank: rankField,
            station: stationField,
            district: districtField,
            state: stateField,
            role: roleField,
            status: statusField
          };
        }
        return u;
      })
    );

    setIsEditModalOpen(false);
    handleTriggerToast(`Clearance ID ${officerIdField} synchronized.`);
  };

  const handleToggleMatrix = (role: string, perm: string) => {
    setMatrix(prev => {
      const nextRole = { ...prev[role] };
      nextRole[perm] = !nextRole[perm];
      return { ...prev, [role]: nextRole };
    });
  };

  const handleRevokeSession = (sessId: string) => {
    setSessionList(prev => prev.filter(s => s.id !== sessId));
    handleTriggerToast("Operator active session cryptographic token revoked.");
  };

  const handleSort = (field: keyof Officer) => {
    const isAsc = sortField === field && sortDirection === "asc";
    setSortDirection(isAsc ? "desc" : "asc");
    setSortField(field);
  };

  // Filter & Search computation
  const filteredOfficers = officersList.filter(off => {
    const matchesSearch = off.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          off.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          off.badge.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "All" || off.role === roleFilter;
    const matchesStatus = statusFilter === "All" || off.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const sortedOfficers = [...filteredOfficers].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === "string") {
      valA = valA.toLowerCase();
      valB = (valB as string).toLowerCase();
    }
    if (valA < valB) return sortDirection === "asc" ? -1 : 1;
    if (valA > valB) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedOfficers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedOfficers.length / itemsPerPage);

  return (
    <div style={containerStyle}>
      
      {/* Tab selection toolbar */}
      <div style={toolbarRowStyle} className="glass-panel">
        <div style={tabsListStyle}>
          <button 
            onClick={() => setActiveTab("users")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "users" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "users" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Users Directory
          </button>
          <button 
            onClick={() => setActiveTab("roles")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "roles" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "roles" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Roles Registry
          </button>
          <button 
            onClick={() => setActiveTab("matrix")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "matrix" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "matrix" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Permissions Matrix
          </button>
          <button 
            onClick={() => setActiveTab("history")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "history" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "history" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Login History
          </button>
          <button 
            onClick={() => setActiveTab("sessions")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "sessions" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "sessions" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Active Sessions ({sessionList.length})
          </button>
        </div>
      </div>

      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      {/* ===================== TAB: USERS ===================== */}
      {activeTab === "users" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Controls filtering row */}
          <div style={controlsRowStyle} className="glass-panel">
            <div style={searchContainerStyle}>
              <Search size={16} color="#64748B" style={searchIconStyle} />
              <input
                type="text"
                placeholder="Search officers by ID, badge, name..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                style={searchInputStyle}
              />
            </div>

            <div style={filtersGroupStyle}>
              <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }} style={selectStyle}>
                <option value="All">All Roles</option>
                {ROLES_LIST.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }} style={selectStyle}>
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <button style={primaryBtnStyle} onClick={handleOpenCreateModal}>
                <UserPlus size={16} style={{ marginRight: "6px" }} /> Create User
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div style={tableContainerStyle} className="glass-panel">
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderRowStyle}>
                  <th style={thStyle} onClick={() => handleSort("id")}>
                    OFFICER ID <ArrowUpDownIcon />
                  </th>
                  <th style={thStyle} onClick={() => handleSort("name")}>
                    NAME <ArrowUpDownIcon />
                  </th>
                  <th style={thStyle}>RANK</th>
                  <th style={thStyle}>ROLE</th>
                  <th style={thStyle}>POLICE STATION</th>
                  <th style={thStyle}>DISTRICT</th>
                  <th style={thStyle}>STATUS</th>
                  <th style={thStyle}>LAST LOGIN</th>
                  <th style={thRightStyle}>SYSTEM ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((off) => (
                  <tr key={off.id} style={tableRowStyle}>
                    <td style={tdIdStyle}>{off.id}</td>
                    <td style={tdTitleStyle}>{off.name}</td>
                    <td style={tdStyle}>{off.rank}</td>
                    <td style={tdStyle}>
                      <span style={roleBadgeStyle}>{off.role}</span>
                    </td>
                    <td style={tdStyle}>{off.station}</td>
                    <td style={tdStyle}>{off.district}</td>
                    <td style={tdStyle}>
                      <span style={{
                        ...badgeStyle,
                        color: off.status === "Active" ? "#10B981" : "#64748B",
                        background: off.status === "Active" ? "rgba(16, 185, 129, 0.08)" : "rgba(255, 255, 255, 0.03)"
                      }}>
                        {off.status}
                      </span>
                    </td>
                    <td style={tdTimeStyle}>{off.lastLogin}</td>
                    <td style={tdRightStyle}>
                      <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                        <button style={tableActionBtnStyle} onClick={() => { setSelectedOfficer(off); setIsDetailsModalOpen(true); }}>
                          <Eye size={12} />
                        </button>
                        <button style={tableActionBtnStyle} onClick={() => handleOpenEditModal(off)}>
                          <Edit2 size={12} />
                        </button>
                        <button 
                          style={{ ...tableActionBtnStyle, color: off.status === "Active" ? "#EF4444" : "#10B981" }}
                          onClick={() => handleToggleUserStatus(off.id)}
                        >
                          {off.status === "Active" ? <ToggleLeft size={14} /> : <ToggleRight size={14} />}
                        </button>
                        <button style={tableActionBtnStyle} onClick={() => handleTriggerToast(`Reset password token dispatch to ${off.email}`)}>
                          <KeyRound size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={paginationRowStyle}>
              <span style={{ color: "#64748B", fontSize: "12px" }}>
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedOfficers.length)} of {sortedOfficers.length} users
              </span>
              <div style={paginationGroupStyle}>
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} style={paginationBtnStyle}>
                  <ArrowLeft size={14} />
                </button>
                <span style={{ color: "var(--text-primary)", fontSize: "13px", fontWeight: "600" }}>Page {currentPage} of {totalPages}</span>
                <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} style={paginationBtnStyle}>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* ===================== TAB: ROLES ===================== */}
      {activeTab === "roles" && (
        <div style={rolesGridStyle}>
          {ROLES_LIST.map((role) => {
            const count = officersList.filter(o => o.role === role || (role === "Investigation Officer" && o.role === "Investigation Officer")).length;
            return (
              <div key={role} className="glass-panel" style={roleCardStyle}>
                <div style={roleHeaderRowStyle}>
                  <Shield size={20} color="#3B82F6" />
                  <span style={badgeStyle}>SECURITY CLEARANCE</span>
                </div>
                <h4 style={roleCardTitleStyle}>{role}</h4>
                <p style={roleCardDescStyle}>Manages operational clearance profiles and tactical data reads for {role.toLowerCase()} categories.</p>
                <div style={dividerStyle}></div>
                <div style={roleFooterRowStyle}>
                  <span style={{ fontSize: "12px", color: "#64748B" }}>Mapped Users: <strong>{count} active</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== TAB: PERMISSIONS MATRIX ===================== */}
      {activeTab === "matrix" && (
        <div style={tableContainerStyle} className="glass-panel">
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={thStyle}>PERMISSION Access Vector</th>
                {ROLES_LIST.map(role => (
                  <th key={role} style={thStyle}>{role}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS_CATEGORIES.map(perm => (
                <tr key={perm} style={tableRowStyle}>
                  <td style={{ ...tdTitleStyle, fontSize: "13px" }}>{perm}</td>
                  {ROLES_LIST.map(role => (
                    <td key={role} style={tdStyle}>
                      <input
                        type="checkbox"
                        checked={matrix[role]?.[perm] || false}
                        onChange={() => handleToggleMatrix(role, perm)}
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===================== TAB: LOGIN HISTORY ===================== */}
      {activeTab === "history" && (
        <div style={tableContainerStyle} className="glass-panel">
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={thStyle}>LOGIN TIME</th>
                <th style={thStyle}>LOGOUT TIME</th>
                <th style={thStyle}>DEVICE</th>
                <th style={thStyle}>BROWSER</th>
                <th style={thStyle}>IP ADDRESS</th>
                <th style={thRightStyle}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {historyList.map((item, idx) => (
                <tr key={idx} style={tableRowStyle}>
                  <td style={tdTimeStyle}>{item.loginTime}</td>
                  <td style={tdTimeStyle}>{item.logoutTime}</td>
                  <td style={tdStyle}>{item.device}</td>
                  <td style={tdStyle}>{item.browser}</td>
                  <td style={tdCodeStyle}>{item.ipAddress}</td>
                  <td style={tdRightStyle}>
                    <span style={{
                      ...badgeStyle,
                      color: item.status === "Success" ? "#10B981" : "#EF4444",
                      background: item.status === "Success" ? "rgba(16, 185, 129, 0.08)" : "rgba(239, 68, 68, 0.08)"
                    }}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===================== TAB: ACTIVE SESSIONS ===================== */}
      {activeTab === "sessions" && (
        <div style={tableContainerStyle} className="glass-panel">
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={thStyle}>OPERATOR</th>
                <th style={thStyle}>DEVICE</th>
                <th style={thStyle}>LOGIN TIME</th>
                <th style={thStyle}>STATUS</th>
                <th style={thRightStyle}>SYSTEM ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {sessionList.map((item) => (
                <tr key={item.id} style={tableRowStyle}>
                  <td style={tdTitleStyle}>{item.user}</td>
                  <td style={tdStyle}>{item.device}</td>
                  <td style={tdTimeStyle}>{item.loginTime}</td>
                  <td style={tdStyle}>
                    <span style={{ ...badgeStyle, color: "#10B981", background: "rgba(16, 185, 129, 0.08)" }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={tdRightStyle}>
                    <button 
                      style={tableActionBtnStyle} 
                      onClick={() => handleRevokeSession(item.id)}
                    >
                      Revoke Token
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}


      {/* CREATE USER MODAL */}
      {isCreateModalOpen && (
        <div style={modalOverlayStyle} onClick={() => setIsCreateModalOpen(false)}>
          <div style={modalContentStyle} className="glass-panel" onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <h4 style={modalTitleStyle}>Create New User Clearance</h4>
              <button style={modalCloseBtnStyle} onClick={() => setIsCreateModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreateUserSubmit} style={formStyle}>
              {formError && <div style={errorStyle}>{formError}</div>}
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>OFFICER ID</label>
                  <input type="text" value={officerIdField} readOnly style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>BADGE NUMBER</label>
                  <input type="text" value={badgeField} onChange={(e) => setBadgeField(e.target.value)} placeholder="BADGE-0000" style={inputStyle} required />
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>FULL NAME</label>
                <input type="text" value={fullNameField} onChange={(e) => setFullNameField(e.target.value)} placeholder="e.g. Alexander Mills" style={inputStyle} required />
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>AGENCY EMAIL</label>
                  <input type="email" value={emailField} onChange={(e) => setEmailField(e.target.value)} placeholder="mills@command.gov" style={inputStyle} required />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>PHONE NUMBER</label>
                  <input type="text" value={phoneField} onChange={(e) => setPhoneField(e.target.value)} placeholder="+1 555-xxxx" style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>RANK</label>
                  <input type="text" value={rankField} onChange={(e) => setRankField(e.target.value)} placeholder="Inspector" style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>POLICE STATION</label>
                  <input type="text" value={stationField} onChange={(e) => setStationField(e.target.value)} placeholder="Precinct 7 Command" style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.5 }}>
                  <label style={labelStyle}>DISTRICT</label>
                  <input type="text" value={districtField} onChange={(e) => setDistrictField(e.target.value)} placeholder="Manhattan South" style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 0.8 }}>
                  <label style={labelStyle}>STATE</label>
                  <input type="text" value={stateField} onChange={(e) => setStateField(e.target.value)} placeholder="NY" style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.2 }}>
                  <label style={labelStyle}>CLEARANCE ROLE</label>
                  <select value={roleField} onChange={(e) => setRoleField(e.target.value)} style={inputStyle}>
                    {ROLES_LIST.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div style={{ ...formGroupStyle, flex: 0.8 }}>
                  <label style={labelStyle}>STATUS</label>
                  <select value={statusField} onChange={(e) => setStatusField(e.target.value as "Active" | "Inactive")} style={inputStyle}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div style={modalActionsStyle}>
                <button type="button" onClick={() => setIsCreateModalOpen(false)} style={cancelBtnStyle}>Cancel</button>
                <button type="submit" style={submitBtnStyle}>Create Clearance</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT USER MODAL */}
      {isEditModalOpen && (
        <div style={modalOverlayStyle} onClick={() => setIsEditModalOpen(false)}>
          <div style={modalContentStyle} className="glass-panel" onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <h4 style={modalTitleStyle}>Edit User Clearance: {officerIdField}</h4>
              <button style={modalCloseBtnStyle} onClick={() => setIsEditModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleEditUserSubmit} style={formStyle}>
              {formError && <div style={errorStyle}>{formError}</div>}
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>OFFICER ID</label>
                  <input type="text" value={officerIdField} readOnly style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>BADGE NUMBER</label>
                  <input type="text" value={badgeField} onChange={(e) => setBadgeField(e.target.value)} style={inputStyle} required />
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>FULL NAME</label>
                <input type="text" value={fullNameField} onChange={(e) => setFullNameField(e.target.value)} style={inputStyle} required />
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>AGENCY EMAIL</label>
                  <input type="email" value={emailField} onChange={(e) => setEmailField(e.target.value)} style={inputStyle} required />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>PHONE NUMBER</label>
                  <input type="text" value={phoneField} onChange={(e) => setPhoneField(e.target.value)} style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>RANK</label>
                  <input type="text" value={rankField} onChange={(e) => setRankField(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>POLICE STATION</label>
                  <input type="text" value={stationField} onChange={(e) => setStationField(e.target.value)} style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.5 }}>
                  <label style={labelStyle}>DISTRICT</label>
                  <input type="text" value={districtField} onChange={(e) => setDistrictField(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ ...formGroupStyle, flex: 0.8 }}>
                  <label style={labelStyle}>STATE</label>
                  <input type="text" value={stateField} onChange={(e) => setStateField(e.target.value)} style={inputStyle} />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.2 }}>
                  <label style={labelStyle}>CLEARANCE ROLE</label>
                  <select value={roleField} onChange={(e) => setRoleField(e.target.value)} style={inputStyle}>
                    {ROLES_LIST.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div style={{ ...formGroupStyle, flex: 0.8 }}>
                  <label style={labelStyle}>STATUS</label>
                  <select value={statusField} onChange={(e) => setStatusField(e.target.value as "Active" | "Inactive")} style={inputStyle}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div style={modalActionsStyle}>
                <button type="button" onClick={() => setIsEditModalOpen(false)} style={cancelBtnStyle}>Cancel</button>
                <button type="submit" style={submitBtnStyle}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAILS USER MODAL */}
      {isDetailsModalOpen && selectedOfficer && (
        <div style={modalOverlayStyle} onClick={() => setIsDetailsModalOpen(false)}>
          <div style={{ ...modalContentStyle, maxWidth: "580px" }} className="glass-panel" onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <UsersIcon size={18} color="#3B82F6" />
                <h4 style={modalTitleStyle}>User Details: {selectedOfficer.id}</h4>
              </div>
              <button style={modalCloseBtnStyle} onClick={() => setIsDetailsModalOpen(false)}><X size={18} /></button>
            </div>
            
            <div style={detailsGridStyle}>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Officer Name</span>
                <span style={detailValStyle}>{selectedOfficer.name}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Badge Number</span>
                <span style={detailValStyle}>{selectedOfficer.badge}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Agency Email</span>
                <span style={detailValStyle}>{selectedOfficer.email}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Phone Number</span>
                <span style={detailValStyle}>{selectedOfficer.phone || "N/A"}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Rank</span>
                <span style={detailValStyle}>{selectedOfficer.rank}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Clearance Role</span>
                <span style={{ ...detailValStyle, color: "#3B82F6" }}>{selectedOfficer.role}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Police Station</span>
                <span style={detailValStyle}>{selectedOfficer.station}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>District & State</span>
                <span style={detailValStyle}>{selectedOfficer.district}, {selectedOfficer.state}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Status</span>
                <span style={{ ...detailValStyle, color: selectedOfficer.status === "Active" ? "#10B981" : "#EF4444" }}>{selectedOfficer.status}</span>
              </div>
              <div style={detailItemStyle}>
                <span style={detailLabelStyle}>Last Login Timestamp</span>
                <span style={detailValStyle}>{selectedOfficer.lastLogin}</span>
              </div>
            </div>

            <div style={modalActionsStyle}>
              <button onClick={() => setIsDetailsModalOpen(false)} style={closeBtnStyle}>Close Panel</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// Internal icon component
const ArrowUpDownIcon = () => (
  <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
);

const ArrowUpDown = ({ size, style }: any) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={style}
  >
    <path d="m21 16-4 4-4-4" />
    <path d="M17 20V4" />
    <path d="m3 8 4-4 4 4" />
    <path d="M7 4v16" />
  </svg>
);

// Inline CSS layout styles matching dark navy Portal theme
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const toolbarRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 20px 0 20px",
  flexWrap: "wrap",
  gap: "15px",
};

const tabsListStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "1px",
  overflowX: "auto",
};

const tabBtnStyle: React.CSSProperties = {
  padding: "10px 16px",
  fontSize: "13px",
  fontWeight: "600",
  background: "none",
  border: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const toastAlertStyle: React.CSSProperties = {
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "12px 16px",
  fontSize: "13px",
  color: "#10B981",
  display: "flex",
  alignItems: "center",
};

/* Controls row */
const controlsRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 20px",
  flexWrap: "wrap",
  gap: "15px",
};

const searchContainerStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  flex: 1,
  maxWidth: "400px",
};

const searchIconStyle: React.CSSProperties = {
  position: "absolute",
  left: "12px",
};

const searchInputStyle: React.CSSProperties = {
  width: "100%",
  paddingLeft: "36px",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  outline: "none",
};

const filtersGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  flexWrap: "wrap",
};

const selectStyle: React.CSSProperties = {
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "#94A3B8",
  padding: "10px 14px",
  cursor: "pointer",
  outline: "none",
};

const primaryBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

/* Table Grid */
const tableContainerStyle: React.CSSProperties = {
  width: "100%",
  overflowX: "auto",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left",
  fontSize: "13px",
  minWidth: "1150px",
};

const tableHeaderRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  background: "rgba(255, 255, 255, 0.01)",
};

const thStyle: React.CSSProperties = {
  padding: "16px 20px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  fontSize: "11px",
  cursor: "pointer",
  userSelect: "none",
};

const thRightStyle: React.CSSProperties = {
  ...thStyle,
  textAlign: "right",
  cursor: "default",
};

const tableRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  transition: "background-color 0.2s ease",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 20px",
  color: "var(--text-primary)",
};

const tdIdStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  fontWeight: "700",
  color: "#3B82F6",
};

const tdCodeStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#06B6D4",
};

const tdTitleStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "600",
};

const tdTimeStyle: React.CSSProperties = {
  ...tdStyle,
  color: "#94A3B8",
  fontSize: "12px",
  fontFamily: "monospace",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
};

const roleBadgeStyle: React.CSSProperties = {
  padding: "4px 8px",
  borderRadius: "4px",
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  fontSize: "11px",
  color: "#94A3B8",
  fontWeight: "600",
};

const badgeStyle: React.CSSProperties = {
  padding: "2px 8px",
  borderRadius: "12px",
  fontSize: "11px",
  fontWeight: "700",
  display: "inline-block",
};

const tableActionBtnStyle: React.CSSProperties = {
  border: "1px solid var(--border-color)",
  borderRadius: "4px",
  padding: "6px",
  fontSize: "11.5px",
  fontWeight: "600",
  color: "var(--text-secondary)",
  background: "rgba(255, 255, 255, 0.03)",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
};

/* Pagination styles */
const paginationRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 5px",
};

const paginationGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const paginationBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "4px",
  padding: "8px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/* Roles Card Grid */
const rolesGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
};

const roleCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const roleHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const roleCardTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "15px",
  fontWeight: "700",
  color: "var(--text-primary)",
};

const roleCardDescStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-muted)",
  lineHeight: "1.4",
  margin: 0,
  flex: 1,
};

const roleFooterRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

/* Modal Overlay */
const modalOverlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  zIndex: 1000,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  backdropFilter: "blur(6px)",
};

const modalContentStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "540px",
  padding: "30px",
  background: "var(--bg-secondary)",
};

const modalHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "15px",
  marginBottom: "20px",
};

const modalTitleStyle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "600",
  letterSpacing: "0.5px",
  margin: 0,
};

const modalCloseBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#64748B",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const formRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  fontSize: "13px",
  outline: "none",
  padding: "10px 14px",
};

const errorStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.08)",
  border: "1px solid rgba(239, 68, 68, 0.2)",
  borderRadius: "6px",
  padding: "10px 12px",
  fontSize: "12px",
  color: "#EF4444",
  marginBottom: "5px",
};

const modalActionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "20px",
  borderTop: "1px solid var(--border-color)",
  paddingTop: "15px",
};

const cancelBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  cursor: "pointer",
};

const submitBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const closeBtnStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  cursor: "pointer",
};

/* Details Modal Grid */
const detailsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px",
};

const detailItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const detailLabelStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const detailValStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-primary)",
  fontWeight: "600",
};

/* Quick Actions Card */
const quickActionsCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const quickActionsHeaderStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "13px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const quickActionsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
};

const actionBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "12px 0",
};

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    tbody tr:hover {
      background-color: rgba(255, 255, 255, 0.02) !important;
    }
  `;
  document.head.appendChild(style);
}

export default Users;
