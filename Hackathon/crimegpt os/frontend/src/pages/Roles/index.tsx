import React, { useState } from "react";
import { mockRoles, type Role } from "../../data/roles";
import { Search, ShieldAlert, X, AlertCircle, Plus, Shield, ShieldOff, ShieldCheck, Users } from "lucide-react";

const Roles: React.FC = () => {
  const [rolesList, setRolesList] = useState<Role[]>(mockRoles);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleCode, setNewRoleCode] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");
  const [newRoleClearance, setNewRoleClearance] = useState("Level 3 (Secret)");
  const [newRolePermissionsCount, setNewRolePermissionsCount] = useState(10);
  const [formError, setFormError] = useState("");

  const handleToggleStatus = (roleId: string) => {
    setRolesList(prev => 
      prev.map(r => {
        if (r.id === roleId) {
          const updatedStatus = r.status === "Active" ? "Inactive" : "Active";
          return { ...r, status: updatedStatus as "Active" | "Inactive" };
        }
        return r;
      })
    );
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!newRoleName.trim() || !newRoleCode.trim() || !newRoleDesc.trim()) {
      setFormError("All profile fields must be filled out.");
      return;
    }

    const codeExists = rolesList.some(r => r.code.toUpperCase() === newRoleCode.toUpperCase().trim());
    if (codeExists) {
      setFormError("Role code identifier is already mapped to an existing role.");
      return;
    }

    const maxIdNumber = Math.max(...rolesList.map(r => parseInt(r.id.split("-")[1])), 0);
    const newId = `ROL-${String(maxIdNumber + 1).padStart(3, "0")}`;

    const newRole: Role = {
      id: newId,
      name: newRoleName.trim(),
      code: newRoleCode.trim().toUpperCase(),
      description: newRoleDesc.trim(),
      clearanceLevel: newRoleClearance,
      permissionsCount: Number(newRolePermissionsCount) || 0,
      assignedUsers: 0,
      status: "Active"
    };

    setRolesList(prev => [...prev, newRole]);
    setIsModalOpen(false);

    // Reset Form
    setNewRoleName("");
    setNewRoleCode("");
    setNewRoleDesc("");
    setNewRoleClearance("Level 3 (Secret)");
    setNewRolePermissionsCount(10);
  };

  const filteredRoles = rolesList.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div style={containerStyle}>
      {/* Controls row */}
      <div style={controlsRowStyle} className="glass-panel">
        <div style={searchContainerStyle}>
          <Search size={16} color="#64748B" style={searchIconStyle} />
          <input
            type="text"
            placeholder="Search roles name, code, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={searchInputStyle}
          />
        </div>

        <div style={filtersGroupStyle}>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={selectStyle}
          >
            <option value="All">All Role States</option>
            <option value="Active">Active Profile</option>
            <option value="Inactive">Inactive Profile</option>
          </select>

          <button 
            style={addRoleBtnStyle}
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} style={{ marginRight: "6px" }} />
            New Command Role
          </button>
        </div>
      </div>

      {/* Grid of Role Cards */}
      <div style={cardsGridStyle}>
        {filteredRoles.length > 0 ? (
          filteredRoles.map((role) => (
            <div 
              key={role.id} 
              className="glass-panel" 
              style={{
                ...cardStyle,
                borderTop: role.status === "Active" ? "4px solid #2563eb" : "4px solid #64748b",
              }}
            >
              <div style={cardHeaderStyle}>
                <div>
                  <span style={roleIdStyle}>{role.id}</span>
                  <h4 style={roleNameStyle}>{role.name}</h4>
                  <span style={roleCodeStyle}>Code: {role.code}</span>
                </div>
                <div style={{
                  ...badgeStyle,
                  color: role.status === "Active" ? "#10B981" : "#EF4444",
                  backgroundColor: role.status === "Active" ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)"
                }}>
                  {role.status}
                </div>
              </div>

              <p style={roleDescStyle}>{role.description}</p>

              <div style={dividerStyle}></div>

              <div style={metricsRowStyle}>
                <div style={metricItemStyle}>
                  <Shield size={14} color="#06B6D4" />
                  <div style={metricContentStyle}>
                    <span style={metricLabelStyle}>Clearance</span>
                    <span style={metricValueStyle}>{role.clearanceLevel.split(" ")[0]}</span>
                  </div>
                </div>

                <div style={metricItemStyle}>
                  <ShieldCheck size={14} color="#10B981" />
                  <div style={metricContentStyle}>
                    <span style={metricLabelStyle}>Vectors</span>
                    <span style={metricValueStyle}>{role.permissionsCount} mapped</span>
                  </div>
                </div>

                <div style={metricItemStyle}>
                  <Users size={14} color="#3B82F6" />
                  <div style={metricContentStyle}>
                    <span style={metricLabelStyle}>Operators</span>
                    <span style={metricValueStyle}>{role.assignedUsers} active</span>
                  </div>
                </div>
              </div>

              <div style={cardActionsStyle}>
                <button
                  onClick={() => handleToggleStatus(role.id)}
                  style={{
                    ...actionBtnStyle,
                    color: role.status === "Active" ? "#EF4444" : "#10B981",
                    borderColor: role.status === "Active" ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.2)",
                    background: role.status === "Active" ? "rgba(239, 68, 68, 0.05)" : "rgba(16, 185, 129, 0.05)"
                  }}
                >
                  {role.status === "Active" ? (
                    <>
                      <ShieldOff size={14} style={{ marginRight: "6px" }} />
                      Deactivate Profile
                    </>
                  ) : (
                    <>
                      <Shield size={14} style={{ marginRight: "6px" }} />
                      Activate Profile
                    </>
                  )}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div style={noResultsContainerStyle} className="glass-panel">
            <ShieldAlert size={28} color="#64748B" style={{ marginBottom: "8px" }} />
            <div>No matching configuration profiles found.</div>
          </div>
        )}
      </div>

      {/* CREATE ROLE MODAL OVERLAY */}
      {isModalOpen && (
        <div style={modalOverlayStyle} onClick={() => setIsModalOpen(false)}>
          <div 
            style={modalContentStyle} 
            className="glass-panel" 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={modalHeaderStyle}>
              <h4 style={modalTitleStyle}>Authorize New Role Profile</h4>
              <button style={modalCloseBtnStyle} onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateRole} style={formStyle}>
              {formError && (
                <div style={errorContainerStyle}>
                  <AlertCircle size={16} style={{ marginRight: "6px", flexShrink: 0 }} />
                  <span>{formError}</span>
                </div>
              )}

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 2 }}>
                  <label style={labelStyle}>ROLE NAME</label>
                  <input
                    type="text"
                    placeholder="e.g. Legal Analyst"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>CODE IDENTIFIER</label>
                  <input
                    type="text"
                    placeholder="e.g. LEGAL_ANALYST"
                    value={newRoleCode}
                    onChange={(e) => setNewRoleCode(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>ROLE DESCRIPTION</label>
                <textarea
                  placeholder="Define operations clearance and security parameters..."
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  style={{ ...inputStyle, minHeight: "80px", resize: "none" }}
                  required
                />
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>SECURITY CLEARANCE TIER</label>
                  <select
                    value={newRoleClearance}
                    onChange={(e) => setNewRoleClearance(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="Level 1 (Basic)">Level 1 (Basic)</option>
                    <option value="Level 2 (Confidential)">Level 2 (Confidential)</option>
                    <option value="Level 3 (Secret)">Level 3 (Secret)</option>
                    <option value="Level 4 (Top Secret)">Level 4 (Top Secret)</option>
                    <option value="Level 5 (Max Clearance)">Level 5 (Max Clearance)</option>
                  </select>
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>ESTIMATED PERMISSIONS VECTORS</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={newRolePermissionsCount}
                    onChange={(e) => setNewRolePermissionsCount(Number(e.target.value))}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div style={modalActionsStyle}>
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  style={cancelBtnStyle}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={submitBtnStyle}
                >
                  Authorize Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Layout Styling (AWS / Azure Console inspired cards layout)
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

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

const addRoleBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  transition: "all 0.2s ease",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const cardsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "20px",
};

const cardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: "260px",
};

const cardHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "15px",
};

const roleIdStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const roleNameStyle: React.CSSProperties = {
  fontSize: "16px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: "4px 0 2px 0",
};

const roleCodeStyle: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "700",
  color: "#3B82F6",
  fontFamily: "monospace",
};

const badgeStyle: React.CSSProperties = {
  padding: "2px 8px",
  borderRadius: "12px",
  fontSize: "10px",
  fontWeight: "700",
};

const roleDescStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
  marginBottom: "20px",
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "0 0 15px 0",
};

const metricsRowStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "10px",
  marginBottom: "20px",
};

const metricItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const metricContentStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const metricLabelStyle: React.CSSProperties = {
  fontSize: "9px",
  color: "var(--text-muted)",
  textTransform: "uppercase",
};

const metricValueStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-primary)",
  fontWeight: "600",
};

const cardActionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
};

const actionBtnStyle: React.CSSProperties = {
  border: "1px solid",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "11px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
};

const noResultsContainerStyle: React.CSSProperties = {
  gridColumn: "1 / -1",
  padding: "40px",
  textAlign: "center",
  color: "#64748B",
};

/* Modal Styles */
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
};

const errorContainerStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.08)",
  border: "1px solid rgba(239, 68, 68, 0.2)",
  borderRadius: "6px",
  padding: "10px 12px",
  fontSize: "12px",
  color: "#EF4444",
  display: "flex",
  alignItems: "center",
};

const modalActionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "10px",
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

export default Roles;
