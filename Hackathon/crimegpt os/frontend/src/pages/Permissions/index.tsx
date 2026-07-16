import React, { useState } from "react";
import { mockPermissions, type Permission } from "../../data/permissions";
import { Search, Plus, ShieldAlert, X, AlertTriangle, ToggleLeft, ToggleRight } from "lucide-react";

const Permissions: React.FC = () => {
  const [permissionsList, setPermissionsList] = useState<Permission[]>(mockPermissions);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");
  const [riskFilter, setRiskFilter] = useState("All");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPermName, setNewPermName] = useState("");
  const [newPermCode, setNewPermCode] = useState("");
  const [newPermModule, setNewPermModule] = useState("Cases (M-04)");
  const [newPermRisk, setNewPermRisk] = useState<"Low" | "Medium" | "High">("Low");
  const [newPermDesc, setNewPermDesc] = useState("");
  const [formError, setFormError] = useState("");

  const handleToggleStatus = (permId: string) => {
    setPermissionsList(prev => 
      prev.map(p => {
        if (p.id === permId) {
          const updatedStatus = p.status === "Active" ? "Inactive" : "Active";
          return { ...p, status: updatedStatus as "Active" | "Inactive" };
        }
        return p;
      })
    );
  };

  const handleCreatePermission = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!newPermName.trim() || !newPermCode.trim() || !newPermDesc.trim()) {
      setFormError("All permission parameters must be defined.");
      return;
    }

    const codeExists = permissionsList.some(p => p.code.toLowerCase() === newPermCode.trim().toLowerCase());
    if (codeExists) {
      setFormError("Permission code identifier is already registered.");
      return;
    }

    const maxIdNumber = Math.max(...permissionsList.map(p => parseInt(p.id.split("-")[1])), 0);
    const newId = `PER-${String(maxIdNumber + 1).padStart(3, "0")}`;

    const newPermission: Permission = {
      id: newId,
      name: newPermName.trim(),
      code: newPermCode.trim().toLowerCase(),
      module: newPermModule,
      riskCategory: newPermRisk,
      description: newPermDesc.trim(),
      status: "Active"
    };

    setPermissionsList(prev => [...prev, newPermission]);
    setIsModalOpen(false);

    // Reset Form
    setNewPermName("");
    setNewPermCode("");
    setNewPermModule("Cases (M-04)");
    setNewPermRisk("Low");
    setNewPermDesc("");
  };

  // Filter Logic
  const filteredPermissions = permissionsList.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = moduleFilter === "All" || p.module.includes(moduleFilter);
    const matchesRisk = riskFilter === "All" || p.riskCategory === riskFilter;
    return matchesSearch && matchesModule && matchesRisk;
  });

  return (
    <div style={containerStyle}>
      {/* Search and Filters Header */}
      <div style={controlsRowStyle} className="glass-panel">
        <div style={searchContainerStyle}>
          <Search size={16} color="#64748B" style={searchIconStyle} />
          <input
            type="text"
            placeholder="Search permissions by name, code, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={searchInputStyle}
          />
        </div>

        <div style={filtersGroupStyle}>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            style={selectStyle}
          >
            <option value="All">All Modules</option>
            <option value="Cases">Cases (M-04)</option>
            <option value="OCR">OCR Engine (M-07)</option>
            <option value="Roles">Roles (M-01)</option>
            <option value="Audit">Audit / Search (M-08)</option>
            <option value="Document">Document Gen (M-06)</option>
            <option value="Legal">Legal Intelligence (M-05)</option>
          </select>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            style={selectStyle}
          >
            <option value="All">All Risk Levels</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>

          <button 
            style={addPermissionBtnStyle}
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} style={{ marginRight: "6px" }} />
            New Access Vector
          </button>
        </div>
      </div>

      {/* Permissions Grid Table */}
      <div style={tableContainerStyle} className="glass-panel">
        <table style={tableStyle}>
          <thead>
            <tr style={tableHeaderRowStyle}>
              <th style={thStyle}>VECTOR ID</th>
              <th style={thStyle}>NAME</th>
              <th style={thStyle}>CODE IDENTIFIER</th>
              <th style={thStyle}>MODULE</th>
              <th style={thStyle}>DESCRIPTION</th>
              <th style={thStyle}>RISK</th>
              <th style={thStyle}>STATUS</th>
              <th style={thRightStyle}>SYSTEM ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredPermissions.length > 0 ? (
              filteredPermissions.map((perm) => (
                <tr key={perm.id} style={tableBodyRowStyle}>
                  <td style={tdIdStyle}>{perm.id}</td>
                  <td style={tdNameStyle}>{perm.name}</td>
                  <td style={tdCodeStyle}>{perm.code}</td>
                  <td style={tdStyle}>{perm.module}</td>
                  <td style={tdDescStyle}>{perm.description}</td>
                  <td style={tdStyle}>
                    <span 
                      style={{
                        ...riskBadgeStyle,
                        color: perm.riskCategory === "High" ? "#EF4444" : 
                               perm.riskCategory === "Medium" ? "#F59E0B" : "#10B981",
                        borderColor: perm.riskCategory === "High" ? "rgba(239, 68, 68, 0.2)" : 
                                     perm.riskCategory === "Medium" ? "rgba(245, 158, 11, 0.2)" : "rgba(16, 185, 129, 0.2)",
                        background: perm.riskCategory === "High" ? "rgba(239, 68, 68, 0.05)" : 
                                    perm.riskCategory === "Medium" ? "rgba(245, 158, 11, 0.05)" : "rgba(16, 185, 129, 0.05)",
                      }}
                    >
                      {perm.riskCategory}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <span 
                      style={{
                        ...statusBadgeStyle,
                        color: perm.status === "Active" ? "#10B981" : "#64748B",
                        backgroundColor: perm.status === "Active" ? "rgba(16, 185, 129, 0.1)" : "rgba(255, 255, 255, 0.03)",
                      }}
                    >
                      {perm.status}
                    </span>
                  </td>
                  <td style={tdRightStyle}>
                    <button
                      onClick={() => handleToggleStatus(perm.id)}
                      style={{
                        ...actionBtnStyle,
                        color: perm.status === "Active" ? "#EF4444" : "#10B981",
                        borderColor: perm.status === "Active" ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.2)",
                        background: perm.status === "Active" ? "rgba(239, 68, 68, 0.05)" : "rgba(16, 185, 129, 0.05)",
                      }}
                      title={perm.status === "Active" ? "Disable permission" : "Enable permission"}
                    >
                      {perm.status === "Active" ? (
                        <>
                          <ToggleLeft size={16} style={{ marginRight: "4px" }} />
                          Disable
                        </>
                      ) : (
                        <>
                          <ToggleRight size={16} style={{ marginRight: "4px" }} />
                          Enable
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} style={noResultsStyle}>
                  <ShieldAlert size={24} color="#64748B" style={{ marginBottom: "8px" }} />
                  <div>No security access vectors found matching the filters.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* CREATE PERMISSION MODAL OVERLAY */}
      {isModalOpen && (
        <div style={modalOverlayStyle} onClick={() => setIsModalOpen(false)}>
          <div 
            style={modalContentStyle} 
            className="glass-panel" 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={modalHeaderStyle}>
              <h4 style={modalTitleStyle}>Register Permission Access Vector</h4>
              <button style={modalCloseBtnStyle} onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreatePermission} style={formStyle}>
              {formError && (
                <div style={errorContainerStyle}>
                  <AlertTriangle size={16} style={{ marginRight: "6px", flexShrink: 0 }} />
                  <span>{formError}</span>
                </div>
              )}

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.5 }}>
                  <label style={labelStyle}>VECTOR NAME</label>
                  <input
                    type="text"
                    placeholder="e.g. Write Legal Briefs"
                    value={newPermName}
                    onChange={(e) => setNewPermName(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>IDENTIFICATION CODE</label>
                  <input
                    type="text"
                    placeholder="e.g. brief:write"
                    value={newPermCode}
                    onChange={(e) => setNewPermCode(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.2 }}>
                  <label style={labelStyle}>TARGET MODULE</label>
                  <select
                    value={newPermModule}
                    onChange={(e) => setNewPermModule(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="Cases (M-04)">Cases (M-04)</option>
                    <option value="OCR Engine (M-07)">OCR Engine (M-07)</option>
                    <option value="Roles (M-01)">Roles (M-01)</option>
                    <option value="Search & Audit (M-08)">Search & Audit (M-08)</option>
                    <option value="Document Gen (M-06)">Document Gen (M-06)</option>
                    <option value="Legal Intelligence (M-05)">Legal Intelligence (M-05)</option>
                  </select>
                </div>

                <div style={{ ...formGroupStyle, flex: 0.8 }}>
                  <label style={labelStyle}>RISK CLASSIFICATION</label>
                  <select
                    value={newPermRisk}
                    onChange={(e) => setNewPermRisk(e.target.value as "Low" | "Medium" | "High")}
                    style={inputStyle}
                  >
                    <option value="Low">Low Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="High">High Risk</option>
                  </select>
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>VECTOR DESCRIPTION</label>
                <textarea
                  placeholder="Summarize the resource access parameters this vector authorizes..."
                  value={newPermDesc}
                  onChange={(e) => setNewPermDesc(e.target.value)}
                  style={{ ...inputStyle, minHeight: "80px", resize: "none" }}
                  required
                />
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
                  Register Vector
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline Layout Styling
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

const addPermissionBtnStyle: React.CSSProperties = {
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

const tableContainerStyle: React.CSSProperties = {
  width: "100%",
  overflowX: "auto",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left",
  fontSize: "13px",
  minWidth: "950px",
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
};

const thRightStyle: React.CSSProperties = {
  ...thStyle,
  textAlign: "right",
};

const tableBodyRowStyle: React.CSSProperties = {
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

const tdNameStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "600",
};

const tdCodeStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#06B6D4",
};

const tdDescStyle: React.CSSProperties = {
  ...tdStyle,
  color: "#94A3B8",
  maxWidth: "320px",
  whiteSpace: "normal",
  wordWrap: "break-word",
  lineHeight: "1.4",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
};

const riskBadgeStyle: React.CSSProperties = {
  padding: "3px 8px",
  border: "1px solid",
  borderRadius: "4px",
  fontSize: "10.5px",
  fontWeight: "700",
};

const statusBadgeStyle: React.CSSProperties = {
  padding: "2px 8px",
  borderRadius: "12px",
  fontSize: "11px",
  fontWeight: "700",
  display: "inline-block",
};

const actionBtnStyle: React.CSSProperties = {
  border: "1px solid",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
};

const noResultsStyle: React.CSSProperties = {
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

export default Permissions;
