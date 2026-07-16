import React, { useState } from "react";
import { mockAuditEvents, type AuditEvent } from "../../data/audit";
import { 
  Search, ShieldAlert, X, Eye, Terminal, ArrowDownToLine, 
  FileCode, ArrowUpDown, ArrowLeft, ArrowRight, CheckCircle2 
} from "lucide-react";

export const Audit: React.FC = () => {
  const [eventsList] = useState<AuditEvent[]>(mockAuditEvents);
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Selection Detail Modal State
  const [selectedEvent, setSelectedEvent] = useState<AuditEvent | null>(null);
  
  // Sort State
  const [sortField, setSortField] = useState<keyof AuditEvent>("timestamp");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Export feedback state
  const [exporting, setExporting] = useState(false);
  const [showExportSuccess, setShowExportSuccess] = useState(false);

  const handleTriggerExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setShowExportSuccess(true);
      setTimeout(() => setShowExportSuccess(false), 3000);
    }, 1200);
  };

  const getSimulatedRole = (operatorId: string) => {
    if (operatorId.startsWith("SYSTEM")) return "System Service";
    if (operatorId === "USR-001") return "Administrator";
    if (operatorId === "USR-002" || operatorId === "USR-004") return "Investigator";
    if (operatorId === "USR-005") return "Analyst";
    return "Operator";
  };

  // Sorting Handler
  const handleSort = (field: keyof AuditEvent) => {
    const isAsc = sortField === field && sortDirection === "asc";
    setSortDirection(isAsc ? "desc" : "asc");
    setSortField(field);
  };

  const filteredEvents = eventsList.filter(event => {
    const matchesSearch = event.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.operatorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.targetResource.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.ipAddress.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesModule = moduleFilter === "All" || event.module.includes(moduleFilter);
    const matchesStatus = statusFilter === "All" || event.severity === statusFilter;
    
    return matchesSearch && matchesModule && matchesStatus;
  });

  // Sort logic
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    let fieldA = a[sortField];
    let fieldB = b[sortField];

    if (typeof fieldA === "string") {
      fieldA = fieldA.toLowerCase();
      fieldB = (fieldB as string).toLowerCase();
    }

    if (fieldA < fieldB) return sortDirection === "asc" ? -1 : 1;
    if (fieldA > fieldB) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedEvents.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedEvents.length / itemsPerPage);

  return (
    <div style={containerStyle}>
      {/* Search and Filters Header */}
      <div style={controlsRowStyle} className="glass-panel">
        <div style={searchContainerStyle}>
          <Search size={16} color="#64748B" style={searchIconStyle} />
          <input
            type="text"
            placeholder="Search logs by ID, action, operator, IP address..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            style={searchInputStyle}
          />
        </div>

        <div style={filtersGroupStyle}>
          <select
            value={moduleFilter}
            onChange={(e) => { setModuleFilter(e.target.value); setCurrentPage(1); }}
            style={selectStyle}
          >
            <option value="All">All Sources</option>
            <option value="Cases">Cases (M-04)</option>
            <option value="AI Assistant">AI Assistant (M-02)</option>
            <option value="OCR Engine">OCR Engine (M-07)</option>
            <option value="Roles">Roles (M-01)</option>
            <option value="Users">Users (M-01)</option>
            <option value="Security">Security Firewall (M-10)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            style={selectStyle}
          >
            <option value="All">All Status Levels</option>
            <option value="Info">Info logs</option>
            <option value="Success">Success logs</option>
            <option value="Warning">Warning alerts</option>
            <option value="Critical">Critical threats</option>
          </select>

          <button 
            style={exportBtnStyle}
            onClick={handleTriggerExport}
            disabled={exporting}
          >
            <ArrowDownToLine size={16} style={{ marginRight: "6px" }} />
            {exporting ? "Compiling CSV..." : "Export Forensic Log"}
          </button>
        </div>
      </div>

      {/* Export notification overlay success */}
      {showExportSuccess && (
        <div style={alertSuccessStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>Forensic export compiled. <strong>CRIMEGPT_AUDIT_REPORT.csv</strong> generated successfully.</span>
        </div>
      )}

      {/* Audit Log Grid Table */}
      <div style={tableContainerStyle} className="glass-panel">
        <table style={tableStyle}>
          <thead>
            <tr style={tableHeaderRowStyle}>
              <th style={thStyle} onClick={() => handleSort("timestamp")}>
                TIMESTAMP <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
              </th>
              <th style={thStyle} onClick={() => handleSort("operator")}>
                USER <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
              </th>
              <th style={thStyle}>ROLE</th>
              <th style={thStyle} onClick={() => handleSort("module")}>
                MODULE <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
              </th>
              <th style={thStyle} onClick={() => handleSort("action")}>
                ACTION <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
              </th>
              <th style={thStyle}>RESOURCE</th>
              <th style={thStyle} onClick={() => handleSort("severity")}>
                STATUS <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
              </th>
              <th style={thStyle}>IP ADDRESS</th>
              <th style={thRightStyle}>SYSTEM ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((event) => (
                <tr key={event.id} style={tableBodyRowStyle}>
                  <td style={tdTimeStyle}>{event.timestamp}</td>
                  <td style={tdNameStyle}>
                    <div>{event.operator}</div>
                    <div style={subLabelIdStyle}>{event.operatorId}</div>
                  </td>
                  <td style={tdRoleStyle}>{getSimulatedRole(event.operatorId)}</td>
                  <td style={tdStyle}>{event.module}</td>
                  <td style={tdActionStyle}>{event.action}</td>
                  <td style={tdCodeStyle}>{event.targetResource}</td>
                  <td style={tdStyle}>
                    <span 
                      style={{
                        ...severityBadgeStyle,
                        color: event.severity === "Critical" ? "#EF4444" : 
                               event.severity === "Warning" ? "#F59E0B" : 
                               event.severity === "Success" ? "#10B981" : "#0EA5E9",
                        borderColor: event.severity === "Critical" ? "rgba(239, 68, 68, 0.2)" : 
                                     event.severity === "Warning" ? "rgba(245, 158, 11, 0.2)" : 
                                     event.severity === "Success" ? "rgba(16, 185, 129, 0.2)" : "rgba(14, 165, 233, 0.2)",
                        background: event.severity === "Critical" ? "rgba(239, 68, 68, 0.05)" : 
                                    event.severity === "Warning" ? "rgba(245, 158, 11, 0.05)" : 
                                    event.severity === "Success" ? "rgba(16, 185, 129, 0.05)" : "rgba(14, 165, 233, 0.05)",
                      }}
                    >
                      {event.severity}
                    </span>
                  </td>
                  <td style={tdIpStyle}>{event.ipAddress}</td>
                  <td style={tdRightStyle}>
                    <button
                      onClick={() => setSelectedEvent(event)}
                      style={inspectBtnStyle}
                      title="Inspect Raw Log Payload"
                    >
                      <Eye size={12} style={{ marginRight: "4px" }} />
                      Inspect
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} style={noResultsStyle}>
                  <ShieldAlert size={24} color="#64748B" style={{ marginBottom: "8px" }} />
                  <div>No security activities log found matching the filters.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div style={paginationRowStyle}>
          <span style={{ color: "#64748B", fontSize: "12px" }}>
            Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedEvents.length)} of {sortedEvents.length} events
          </span>
          <div style={paginationGroupStyle}>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              style={paginationBtnStyle}
            >
              <ArrowLeft size={14} />
            </button>
            <span style={{ color: "var(--text-primary)", fontSize: "13px", fontWeight: "600" }}>Page {currentPage} of {totalPages}</span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              style={paginationBtnStyle}
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* METADATA INSPECT PAYLOAD OVERLAY MODAL */}
      {selectedEvent && (
        <div style={modalOverlayStyle} onClick={() => setSelectedEvent(null)}>
          <div 
            style={modalContentStyle} 
            className="glass-panel" 
            onClick={(e) => e.stopPropagation()}
          >
            <div style={modalHeaderStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Terminal size={18} color="#3B82F6" />
                <h4 style={modalTitleStyle}>Inspect Event: {selectedEvent.id}</h4>
              </div>
              <button style={modalCloseBtnStyle} onClick={() => setSelectedEvent(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={modalBodyStyle}>
              <div style={metaSummaryGridStyle}>
                <div style={metaSummaryItemStyle}>
                  <span style={metaSummaryLabelStyle}>TIMESTAMP</span>
                  <span style={metaSummaryValStyle}>{selectedEvent.timestamp}</span>
                </div>
                <div style={metaSummaryItemStyle}>
                  <span style={metaSummaryLabelStyle}>OPERATOR IDENTITY</span>
                  <span style={metaSummaryValStyle}>{selectedEvent.operator} ({selectedEvent.operatorId})</span>
                </div>
                <div style={metaSummaryItemStyle}>
                  <span style={metaSummaryLabelStyle}>SYSTEM MODULE</span>
                  <span style={metaSummaryValStyle}>{selectedEvent.module}</span>
                </div>
                <div style={metaSummaryItemStyle}>
                  <span style={metaSummaryLabelStyle}>IP ADDRESS ROUTE</span>
                  <span style={metaSummaryValStyle}>{selectedEvent.ipAddress}</span>
                </div>
              </div>

              <div style={payloadHeaderStyle}>
                <FileCode size={14} color="#06B6D4" style={{ marginRight: "6px" }} />
                <span>RAW COMPLIANCE PAYLOAD (JSON)</span>
              </div>
              <pre style={payloadPreStyle}>
                {selectedEvent.metaPayload}
              </pre>
            </div>

            <div style={modalActionsStyle}>
              <button 
                type="button" 
                onClick={() => setSelectedEvent(null)}
                style={closeBtnStyle}
              >
                Close Mainframe Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// CSS-in-JS Layout Styling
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

const exportBtnStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  transition: "all 0.2s ease",
  cursor: "pointer",
};

const alertSuccessStyle: React.CSSProperties = {
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "12px 16px",
  fontSize: "13px",
  color: "#10B981",
  display: "flex",
  alignItems: "center",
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
  minWidth: "1100px",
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

const tableBodyRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  transition: "background-color 0.2s ease",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 20px",
  color: "var(--text-primary)",
};

const tdRoleStyle: React.CSSProperties = {
  ...tdStyle,
  color: "#3B82F6",
  fontWeight: "500",
};

const tdTimeStyle: React.CSSProperties = {
  ...tdStyle,
  color: "#94A3B8",
  fontFamily: "monospace",
  fontSize: "12px",
};

const tdNameStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "600",
};

const subLabelIdStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "#64748B",
  fontFamily: "monospace",
  marginTop: "2px",
};

const tdActionStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "500",
};

const tdCodeStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#06B6D4",
};

const tdIpStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#94A3B8",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
};

const severityBadgeStyle: React.CSSProperties = {
  padding: "3px 8px",
  border: "1px solid",
  borderRadius: "4px",
  fontSize: "10.5px",
  fontWeight: "700",
};

const inspectBtnStyle: React.CSSProperties = {
  border: "1px solid var(--border-color)",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "11.5px",
  fontWeight: "600",
  color: "var(--text-secondary)",
  background: "rgba(255, 255, 255, 0.03)",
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
  maxWidth: "600px",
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

const modalBodyStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const metaSummaryGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  padding: "15px",
};

const metaSummaryItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const metaSummaryLabelStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "var(--text-muted)",
  letterSpacing: "0.5px",
};

const metaSummaryValStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-primary)",
  fontWeight: "600",
};

const payloadHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  marginBottom: "-10px",
};

const payloadPreStyle: React.CSSProperties = {
  background: "rgba(5, 8, 14, 0.9)",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  borderRadius: "6px",
  padding: "15px",
  color: "#38BDF8",
  fontSize: "12px",
  fontFamily: "monospace",
  maxHeight: "220px",
  overflowY: "auto",
  whiteSpace: "pre-wrap",
};

const modalActionsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "20px",
  borderTop: "1px solid var(--border-color)",
  paddingTop: "15px",
};

const closeBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px 16px",
  fontWeight: "600",
  cursor: "pointer",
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

export default Audit;
