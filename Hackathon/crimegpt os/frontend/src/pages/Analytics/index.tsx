import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Scale, FileText, Cpu, AlertTriangle, CheckCircle2, 
  MessageSquare, Briefcase, Search,
  ShieldAlert, Image, Printer, FileSpreadsheet, ArrowLeft 
} from "lucide-react";

type SubTab = "overview" | "crime" | "investigation" | "officer";

interface OfficerRow {
  name: string;
  assigned: number;
  completed: number;
  pending: number;
  score: string;
}

const mockOfficers: OfficerRow[] = [
  { name: "INSP. ALEXANDER MILLS", assigned: 24, completed: 20, pending: 4, score: "94.5%" },
  { name: "ANALYST CHEN", assigned: 18, completed: 12, pending: 6, score: "88.0%" },
  { name: "AGENT SOMERSET", assigned: 15, completed: 14, pending: 1, score: "96.2%" },
  { name: "DETECTIVE LUPIN", assigned: 10, completed: 8, pending: 2, score: "90.0%" }
];

const Analytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SubTab>("overview");
  
  // Filters
  const [dateFilter, setDateFilter] = useState("Last 30 Days");
  const [districtFilter, setDistrictFilter] = useState("All Districts");
  const [stationFilter, setStationFilter] = useState("All Stations");
  const [crimeFilter, setCrimeFilter] = useState("All Crimes");
  const [officerFilter, setOfficerFilter] = useState("All Officers");

  // Selection states
  const [showToast, setShowToast] = useState("");

  const navigate = useNavigate();

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  // Re-calculate mock numbers depending on filters
  const multiplier = dateFilter === "Last 7 Days" ? 0.25 : dateFilter === "Last 90 Days" ? 2.5 : 1.0;

  const kpis = [
    { title: "TOTAL CASES", value: Math.round(192 * multiplier), desc: "Registered case ledger logs", icon: <Briefcase size={20} color="#3B82F6" /> },
    { title: "ACTIVE CASES", value: Math.round(142 * multiplier), desc: "Active field investigation files", icon: <ShieldAlert size={20} color="#EF4444" /> },
    { title: "CLOSED CASES", value: Math.round(42 * multiplier), desc: "Resolved court files archived", icon: <CheckCircle2 size={20} color="#10B981" /> },
    { title: "PENDING CASES", value: Math.round(8 * multiplier), desc: "Awaiting legal counsel assignments", icon: <AlertTriangle size={20} color="#F59E0B" /> },
    { title: "FIRS REGISTERED", value: Math.round(192 * multiplier), desc: "First Information Reports archived", icon: <FileText size={20} color="#A855F7" /> },
    { title: "EVIDENCE UPLOADED", value: Math.round(942 * multiplier), desc: "Cryptographic secure hash logs", icon: <Image size={20} color="#0EA5E9" /> },
    { title: "DOCUMENTS GENERATED", value: "3,120", desc: "Briefs, warrants, and sheets", icon: <FileSpreadsheet size={20} color="#EAB308" /> },
    { title: "AI ANALYSES COMPLETED", value: Math.round(758 * multiplier), desc: "Entity mappings verified", icon: <Cpu size={20} color="#06B6D4" /> },
    { title: "LEGAL RECOMMENDATIONS", value: Math.round(47 * multiplier), desc: "Penal code statutes linked", icon: <Scale size={20} color="#10B981" /> }
  ];

  return (
    <div style={containerStyle}>
      
      {/* 1. Interactive Filters Header */}
      <div style={filtersRowStyle} className="glass-panel">
        <div style={filtersGroupStyle}>
          <div style={filterFieldStyle}>
            <span style={filterLabelStyle}>Date Range</span>
            <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={selectStyle}>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last 90 Days">Last 90 Days</option>
            </select>
          </div>

          <div style={filterFieldStyle}>
            <span style={filterLabelStyle}>District Context</span>
            <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} style={selectStyle}>
              <option value="All Districts">All Districts</option>
              <option value="Manhattan South">Manhattan South</option>
              <option value="Brooklyn North">Brooklyn North</option>
            </select>
          </div>

          <div style={filterFieldStyle}>
            <span style={filterLabelStyle}>Police Station</span>
            <select value={stationFilter} onChange={(e) => setStationFilter(e.target.value)} style={selectStyle}>
              <option value="All Stations">All Stations</option>
              <option value="Precinct 7 Command">Precinct 7 Command</option>
              <option value="Financial Division">Financial Division</option>
            </select>
          </div>

          <div style={filterFieldStyle}>
            <span style={filterLabelStyle}>Crime Category</span>
            <select value={crimeFilter} onChange={(e) => setCrimeFilter(e.target.value)} style={selectStyle}>
              <option value="All Crimes">All Crimes</option>
              <option value="Theft">Commercial Theft</option>
              <option value="Financial Fraud">Financial Fraud</option>
              <option value="Assault">Physical Assault</option>
            </select>
          </div>

          <div style={filterFieldStyle}>
            <span style={filterLabelStyle}>Officer In-Charge</span>
            <select value={officerFilter} onChange={(e) => setOfficerFilter(e.target.value)} style={selectStyle}>
              <option value="All Officers">All Officers</option>
              <option value="Insp. Mills">INSP. ALEXANDER MILLS</option>
              <option value="Analyst Chen">ANALYST CHEN</option>
            </select>
          </div>
        </div>

        {/* Tab Selection buttons */}
        <div style={tabsListStyle}>
          <button 
            onClick={() => setActiveTab("overview")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "overview" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "overview" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Dashboard Overview
          </button>
          <button 
            onClick={() => setActiveTab("crime")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "crime" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "crime" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Crime Statistics
          </button>
          <button 
            onClick={() => setActiveTab("investigation")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "investigation" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "investigation" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Investigation Performance
          </button>
          <button 
            onClick={() => setActiveTab("officer")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "officer" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "officer" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Officer Performance
          </button>
        </div>
      </div>

      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      {/* ===================== TAB: OVERVIEW ===================== */}
      {activeTab === "overview" && (
        <div style={kpisGridStyle}>
          {kpis.map((kpi, idx) => (
            <div key={idx} className="glass-panel" style={kpiCardStyle}>
              <div style={kpiHeaderStyle}>
                <span style={kpiTitleStyle}>{kpi.title}</span>
                <div style={kpiIconWrapperStyle}>{kpi.icon}</div>
              </div>
              <div style={kpiValueStyle}>{kpi.value}</div>
              <span style={kpiDescStyle}>{kpi.desc}</span>
            </div>
          ))}
        </div>
      )}

      {/* ===================== TAB: CRIME STATISTICS ===================== */}
      {activeTab === "crime" && (
        <div style={chartsGridStyle}>
          {/* Chart 1: Crime Types */}
          <div className="glass-panel" style={chartCardStyle}>
            <span style={chartTitleStyle}>Cases by Crime Category</span>
            <div style={chartContentStyle}>
              {[
                { label: "Financial Fraud", val: 72, color: "#3B82F6" },
                { label: "Commercial Theft", val: 110, color: "#06B6D4" },
                { label: "Physical Assault", val: 30, color: "#A855F7" },
                { label: "Other Felony", val: 24, color: "#EAB308" }
              ].map((item, idx) => (
                <div key={idx} style={horizBarRowStyle}>
                  <div style={horizLabelRowStyle}>
                    <span style={horizLabelStyle}>{item.label}</span>
                    <span style={horizValStyle}>{item.val}</span>
                  </div>
                  <div style={horizTrackStyle}>
                    <div style={{ ...horizFillStyle, width: `${(item.val / 110) * 100}%`, backgroundColor: item.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: Districts */}
          <div className="glass-panel" style={chartCardStyle}>
            <span style={chartTitleStyle}>Cases by District Jurisdiction</span>
            <div style={chartContentStyle}>
              {[
                { label: "Manhattan South", val: 95, color: "#10B981" },
                { label: "Brooklyn North", val: 60, color: "#0EA5E9" },
                { label: "Queens East", val: 42, color: "#F59E0B" }
              ].map((item, idx) => (
                <div key={idx} style={horizBarRowStyle}>
                  <div style={horizLabelRowStyle}>
                    <span style={horizLabelStyle}>{item.label}</span>
                    <span style={horizValStyle}>{item.val}</span>
                  </div>
                  <div style={horizTrackStyle}>
                    <div style={{ ...horizFillStyle, width: `${(item.val / 95) * 100}%`, backgroundColor: item.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 3: Month vertical bars */}
          <div className="glass-panel" style={{ ...chartCardStyle, gridColumn: "span 2" }}>
            <span style={chartTitleStyle}>Cases Logged by Month (2026)</span>
            <div style={barsContainerStyle}>
              {[25, 40, 55, 75, 90, 110, 85].map((val, idx) => (
                <div key={idx} style={barWrapperStyle}>
                  <div 
                    style={{
                      ...barStyle,
                      height: `${val}%`,
                      background: "var(--accent-blue)",
                      boxShadow: "0 0 10px rgba(37, 99, 235, 0.2)"
                    }}
                  >
                    <span style={barValStyle}>{val}</span>
                  </div>
                  <span style={barLabelStyle}>Month 0{idx+1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB: INVESTIGATION PERFORMANCE ===================== */}
      {activeTab === "investigation" && (
        <div style={investWorkspaceGridStyle}>
          {/* Average Investigation Time Card */}
          <div className="glass-panel" style={performanceCardStyle}>
            <span style={perfLabelStyle}>AVERAGE INVESTIGATION TIME</span>
            <div style={perfValueStyle}>14.2 Days</div>
            <span style={perfDescStyle}>Mean interval between FIR registry and final chargesheet draft submissions.</span>
          </div>

          {/* Cases Completed */}
          <div className="glass-panel" style={performanceCardStyle}>
            <span style={perfLabelStyle}>COMPLETED INVESTIGATIONS</span>
            <div style={perfValueStyle}>248 Cases</div>
            <span style={perfDescStyle}>Cases closed and cataloged in immutable archives this quarter.</span>
          </div>

          {/* Pending investigations */}
          <div className="glass-panel" style={performanceCardStyle}>
            <span style={perfLabelStyle}>PENDING FIELD FILE AUDITS</span>
            <div style={perfValueStyle}>42 Files</div>
            <span style={perfDescStyle}>Open cases files undergoing active lexical deposition scans.</span>
          </div>

          {/* Evidence progress */}
          <div className="glass-panel" style={performanceCardStyle}>
            <span style={perfLabelStyle}>EVIDENCE SECURE LINKAGE RATIO</span>
            <div style={perfValueStyle}>88.4%</div>
            <div style={completenessTrackStyle}>
              <div style={{ ...completenessFillStyle, width: "88.4%" }}></div>
            </div>
            <span style={perfDescStyle}>Cases containing verified SHA-256 evidence item envelopes.</span>
          </div>
        </div>
      )}

      {/* ===================== TAB: OFFICER PERFORMANCE ===================== */}
      {activeTab === "officer" && (
        <div style={tableContainerStyle} className="glass-panel">
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={thStyle}>OFFICER NAME</th>
                <th style={thStyle}>ASSIGNED CASES</th>
                <th style={thStyle}>COMPLETED CASES</th>
                <th style={thStyle}>PENDING CASES</th>
                <th style={thRightStyle}>PERFORMANCE SCORE</th>
              </tr>
            </thead>
            <tbody>
              {mockOfficers.map((off, idx) => (
                <tr key={idx} style={tableRowStyle}>
                  <td style={tdTitleStyle}>{off.name}</td>
                  <td style={tdStyle}>{off.assigned}</td>
                  <td style={tdStyle}>{off.completed}</td>
                  <td style={tdStyle}>{off.pending}</td>
                  <td style={tdRightStyle}>
                    <span style={scoreBadgeStyle}>{off.score}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 2. Export Actions Panel */}
      <div className="glass-panel" style={quickActionsCardStyle}>
        <h4 style={quickActionsHeaderStyle}>Forensic Reports Generation</h4>
        <div style={quickActionsRowStyle}>
          <button style={actionBtnStyle} onClick={() => handleTriggerToast("Compiling full PDF Briefing Package...")}>
            <FileText size={14} style={{ marginRight: "6px" }} />
            Export PDF Report
          </button>
          
          <button style={actionBtnStyle} onClick={() => handleTriggerToast("Generating Excel cases registry log...")}>
            <FileSpreadsheet size={14} style={{ marginRight: "6px" }} />
            Export Excel Sheet
          </button>

          <button style={actionBtnStyle} onClick={() => handleTriggerToast("Formatting paper report... Printing initialized.")}>
            <Printer size={14} style={{ marginRight: "6px" }} />
            Print Report
          </button>
        </div>
      </div>


    </div>
  );
};

// Inline Layout Styles matching modern glass navy UI
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const filtersRowStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  padding: "16px 20px 0 20px",
  gap: "15px",
};

const filtersGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  flexWrap: "wrap",
};

const filterFieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const filterLabelStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const selectStyle: React.CSSProperties = {
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  padding: "8px 12px",
  cursor: "pointer",
  outline: "none",
  fontSize: "12.5px",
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

/* KPI Cards Overview Grid */
const kpisGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const kpiCardStyle: React.CSSProperties = {
  padding: "18px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const kpiHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const kpiTitleStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "1px",
};

const kpiIconWrapperStyle: React.CSSProperties = {
  width: "32px",
  height: "32px",
  borderRadius: "6px",
  background: "rgba(255, 255, 255, 0.02)",
  border: "1px solid var(--border-color)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const kpiValueStyle: React.CSSProperties = {
  fontSize: "26px",
  fontWeight: "700",
  color: "var(--text-primary)",
  letterSpacing: "-0.5px",
};

const kpiDescStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-muted)",
};

/* Charts Tab */
const chartsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "25px",
};

const chartCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
};

const chartTitleStyle: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  marginBottom: "20px",
};

const chartContentStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const horizBarRowStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const horizLabelRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "12px",
};

const horizLabelStyle: React.CSSProperties = {
  color: "var(--text-secondary)",
};

const horizValStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "700",
};

const horizTrackStyle: React.CSSProperties = {
  height: "6px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "3px",
  overflow: "hidden",
};

const horizFillStyle: React.CSSProperties = {
  height: "100%",
  borderRadius: "3px",
};

/* Vertical Month Bars */
const barsContainerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  height: "180px",
  paddingBottom: "10px",
};

const barWrapperStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "10%",
  height: "100%",
  justifyContent: "flex-end",
};

const barStyle: React.CSSProperties = {
  width: "100%",
  borderRadius: "3px 3px 0 0",
  position: "relative",
  display: "flex",
  justifyContent: "center",
};

const barValStyle: React.CSSProperties = {
  position: "absolute",
  top: "-18px",
  fontSize: "9.5px",
  color: "var(--text-primary)",
  fontWeight: "700",
};

const barLabelStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
  marginTop: "8px",
};

/* Performance Tab */
const investWorkspaceGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "20px",
};

const performanceCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const perfLabelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const perfValueStyle: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "700",
  color: "var(--text-primary)",
};

const perfDescStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-muted)",
  lineHeight: "1.4",
};

const completenessTrackStyle: React.CSSProperties = {
  height: "6px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "3px",
  overflow: "hidden",
  margin: "5px 0",
};

const completenessFillStyle: React.CSSProperties = {
  height: "100%",
  backgroundColor: "#3B82F6",
  borderRadius: "3px",
};

/* Table */
const tableContainerStyle: React.CSSProperties = {
  width: "100%",
  overflowX: "auto",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left",
  fontSize: "13px",
  minWidth: "900px",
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

const tableRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  transition: "background-color 0.2s ease",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 20px",
  color: "var(--text-primary)",
};

const tdTitleStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "600",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
};

const scoreBadgeStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "700",
  color: "#10B981",
  background: "rgba(16, 185, 129, 0.1)",
  padding: "3px 8px",
  borderRadius: "4px",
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

export default Analytics;
