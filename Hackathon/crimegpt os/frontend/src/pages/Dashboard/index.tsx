import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { useAuth } from "../../hooks/useAuth";
import { 
  Briefcase, MessageSquare, Scale, Image, FileText, 
  Search, BarChart3, Bell, ShieldAlert, Cpu, 
  Play, ArrowRight, Clock, Plus, Terminal 
} from "lucide-react";

interface CaseRow {
  id: string;
  title: string;
  officer: string;
  status: "Active" | "Closed" | "Pending";
  priority: "Critical" | "High" | "Medium" | "Low";
  lastUpdated: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const kpis = [
    { title: "ACTIVE CASES", value: "142", desc: "+12 this week", icon: <Briefcase size={20} color="#3B82F6" />, glow: "rgba(59, 130, 246, 0.15)" },
    { title: "PENDING FIRS", value: "8", desc: "Requires assignment", icon: <ShieldAlert size={20} color="#F59E0B" />, glow: "rgba(245, 158, 11, 0.15)" },
    { title: "DOCUMENTS GENERATED", value: "3,120", desc: "Briefs & Charge sheets", icon: <FileText size={20} color="#A855F7" />, glow: "rgba(168, 85, 247, 0.15)" },
    { title: "AI ANALYSES COMPLETED", value: "758", desc: "Entity mappings okay", icon: <Cpu size={20} color="#06B6D4" />, glow: "rgba(6, 182, 212, 0.15)" },
    { title: "LEGAL RECOMMENDATIONS", value: "47", desc: "Statutes synchronized", icon: <Scale size={20} color="#EAB308" />, glow: "rgba(234, 179, 8, 0.15)" },
    { title: "AUDIT EVENTS TODAY", value: "148", desc: "Immutable logging live", icon: <Terminal size={20} color="#64748B" />, glow: "rgba(100, 116, 139, 0.15)" },
    { title: "UNREAD NOTIFICATIONS", value: "3", desc: "Broadcast alerts priority", icon: <Bell size={20} color="#EF4444" />, glow: "rgba(239, 68, 68, 0.15)" },
  ];

  const quickActions = [
    { name: "Register FIR", path: ROUTES.CASES, icon: <Plus size={16} />, desc: "Initialize first information log" },
    { name: "Create Case", path: ROUTES.CASES, icon: <Briefcase size={16} />, desc: "Deploy case folder registry" },
    { name: "Open AI Assistant", path: ROUTES.AI_ASSISTANT, icon: <MessageSquare size={16} />, desc: "Cross-reference depos & briefs" },
    { name: "Legal Analysis", path: ROUTES.LEGAL, icon: <Scale size={16} />, desc: "Search statute libraries" },
    { name: "Generate Documents", path: ROUTES.DOCUMENTS, icon: <FileText size={16} />, desc: "Draft warrant request files" },
    { name: "View Analytics", path: ROUTES.ANALYTICS, icon: <BarChart3 size={16} />, desc: "Inspect crime hotspots maps" },
    ...(user?.role?.toLowerCase() === 'admin' ? [{ name: "Revoke Credentials", path: ROUTES.USERS, icon: <ShieldAlert size={16} />, desc: "Revoke access for officers under you" }] : [])
  ];

  const activities = [
    { time: "10 mins ago", operator: "INSP. ALEXANDER MILLS", text: "Attached Item EV-902 (security footage hash) to Case #402", type: "success" },
    { time: "28 mins ago", operator: "OCR ENGINE", text: "Successfully completed lexical scanning on 'deposition_log.pdf'", type: "info" },
    { time: "1 hour ago", operator: "LEGAL CO-INVESTIGATOR", text: "Generated charge summary brief matching NY Penal Code 120.00", type: "info" },
    { time: "3 hours ago", operator: "SYSTEM COMPLIANCE", text: "Blocked unauthorized IP address route handshake from 198.51.100.4", type: "warning" },
  ];

  const cases: CaseRow[] = [
    { id: "CAS-402", title: "Commercial Theft: Midtown Warehouse", officer: "INSP. MILLS", status: "Active", priority: "High", lastUpdated: "15-07-2026 18:02" },
    { id: "CAS-401", title: "Securities Fraud: Vanguard Holdings", officer: "ANALYST CHEN", status: "Pending", priority: "Critical", lastUpdated: "15-07-2026 15:30" },
    { id: "CAS-398", title: "Assault Case: Metro Subway Line A", officer: "AGENT SOMERSET", status: "Closed", priority: "Medium", lastUpdated: "14-07-2026 09:30" },
  ];

  const currentDateTime = "15-07-2026 18:54 UTC // SECURE MAINFRAME FEED";

  return (
    <div style={containerStyle}>
      
      {/* 1. Welcome Header Section */}
      <div style={welcomeHeaderStyle} className="glass-panel">
        <div>
          <div style={statusDotContainerStyle}>
            <span style={statusDotStyle}></span>
            <span style={statusTextStyle}>SYSTEM STATUS ACTIVE // SECURE ACCESS GRANTED</span>
          </div>
          <h2 style={welcomeTitleStyle}>INVESTIGATOR CONSOLE</h2>
          <div style={officerGridStyle}>
            <div style={officerDetailItemStyle}>
              <span style={detailLabelStyle}>Officer Name</span>
              <span style={detailValueStyle}>INSP. ALEXANDER MILLS</span>
            </div>
            <div style={officerDetailItemStyle}>
              <span style={detailLabelStyle}>Command Role</span>
              <span style={detailValueStyle}>Senior Lead Investigator (Badge #7023)</span>
            </div>
            <div style={officerDetailItemStyle}>
              <span style={detailLabelStyle}>Tactical Unit</span>
              <span style={detailValueStyle}>Metro Command Unit - Precinct 7</span>
            </div>
          </div>
        </div>
        <div style={dateTimeSectionStyle}>
          <Clock size={16} color="#06B6D4" style={{ marginRight: "6px" }} />
          <span style={dateTimeTextStyle}>{currentDateTime}</span>
        </div>
      </div>

      {/* 2. KPI Cards Section */}
      <div style={kpisGridStyle}>
        {kpis.map((kpi, idx) => (
          <div 
            key={idx} 
            className="glass-panel" 
            style={{ 
              ...kpiCardStyle,
              boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.25), inset 0 0 10px ${kpi.glow}` 
            }}
          >
            <div style={kpiHeaderStyle}>
              <span style={kpiTitleStyle}>{kpi.title}</span>
              <div style={kpiIconWrapperStyle}>{kpi.icon}</div>
            </div>
            <div style={kpiValueStyle}>{kpi.value}</div>
            <span style={kpiDescStyle}>{kpi.desc}</span>
          </div>
        ))}
      </div>

      {/* 3. Main Dashboard Double Column split */}
      <div style={mainContentGridStyle}>
        
        {/* Left Column: Actions, Cases Table, Analytics */}
        <div style={leftColStyle}>
          


          {/* Recent Cases Table */}
          <div className="glass-panel" style={panelStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h4 style={panelTitleStyle}>Recent Active Case Files</h4>
              <Link to={ROUTES.CASES} style={viewAllLinkStyle}>
                View Cases Registry <ArrowRight size={14} style={{ marginLeft: "5px" }} />
              </Link>
            </div>
            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={thStyle}>CASE ID</th>
                    <th style={thStyle}>TITLE</th>
                    <th style={thStyle}>OFFICER</th>
                    <th style={thStyle}>STATUS</th>
                    <th style={thStyle}>PRIORITY</th>
                    <th style={thRightStyle}>LAST UPDATED</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((c) => (
                    <tr key={c.id} style={tableRowStyle}>
                      <td style={tdIdStyle}>{c.id}</td>
                      <td style={tdTitleStyle}>{c.title}</td>
                      <td style={tdStyle}>{c.officer}</td>
                      <td style={tdStyle}>
                        <span style={{
                          ...badgeStyle,
                          color: c.status === "Active" ? "#3B82F6" : c.status === "Pending" ? "#F59E0B" : "#10B981",
                          background: c.status === "Active" ? "rgba(59, 130, 246, 0.1)" : c.status === "Pending" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)"
                        }}>
                          {c.status}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          ...badgeStyle,
                          color: c.priority === "Critical" ? "#EF4444" : c.priority === "High" ? "#F59E0B" : "#10B981",
                          background: c.priority === "Critical" ? "rgba(239, 68, 68, 0.1)" : c.priority === "High" ? "rgba(245, 158, 11, 0.1)" : "rgba(16, 185, 129, 0.1)"
                        }}>
                          {c.priority}
                        </span>
                      </td>
                      <td style={tdRightStyle}>{c.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Analytics Preview Panel */}
          <div className="glass-panel" style={panelStyle}>
            <h4 style={panelTitleStyle}>Crime Analytics Telemetry Preview</h4>
            <div style={analyticsPreviewContainerStyle}>
              {/* Chart 1: Case Closures (Custom styled bars) */}
              <div style={chartCardStyle}>
                <span style={chartTitleStyle}>Monthly Case Closures (2026)</span>
                <div style={barsContainerStyle}>
                  {[30, 45, 60, 80, 55, 95].map((val, idx) => (
                    <div key={idx} style={barWrapperStyle}>
                      <div 
                        style={{
                          ...barStyle,
                          height: `${val}%`,
                          background: idx === 5 ? "var(--accent-cyan)" : "var(--accent-blue)",
                          boxShadow: idx === 5 ? "0 0 10px rgba(6, 182, 212, 0.3)" : "0 0 10px rgba(37, 99, 235, 0.3)"
                        }}
                      >
                        <span style={barValStyle}>{val}</span>
                      </div>
                      <span style={barLabelStyle}>M0{idx+1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart 2: Category Split */}
              <div style={chartCardStyle}>
                <span style={chartTitleStyle}>Crime Category Vectors</span>
                <div style={horizontalBarsListStyle}>
                  {[
                    { label: "Financial Fraud", val: "72%", color: "#3B82F6" },
                    { label: "Cyber Breach", val: "54%", color: "#06B6D4" },
                    { label: "Physical Theft", val: "40%", color: "#10B981" },
                    { label: "Aggravated Assault", val: "22%", color: "#F59E0B" }
                  ].map((item, idx) => (
                    <div key={idx} style={horizBarRowStyle}>
                      <div style={horizLabelRowStyle}>
                        <span style={horizLabelStyle}>{item.label}</span>
                        <span style={horizValStyle}>{item.val}</span>
                      </div>
                      <div style={horizTrackStyle}>
                        <div style={{ ...horizFillStyle, width: item.val, backgroundColor: item.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: AI Widget, Activity Timeline, Notifications */}
        <div style={rightColStyle}>
          
          {/* AI Assistant Widget */}
          <div className="glass-panel" style={{ ...panelStyle, borderLeft: "4px solid var(--accent-cyan)" }}>
            <div style={aiWidgetHeaderStyle}>
              <Cpu size={22} color="#06B6D4" />
              <h4 style={aiWidgetTitleStyle}>AI Co-Investigator Assistant</h4>
            </div>
            <p style={aiWidgetDescStyle}>
              Unlock predictive intelligence, deposition transcription entity linkage, and automated legal charging draft generations.
            </p>
            <Link to={ROUTES.AI_ASSISTANT} style={aiWidgetBtnStyle}>
              <MessageSquare size={14} style={{ marginRight: "6px" }} />
              Launch AI Co-Investigator Mainframe
            </Link>
          </div>

          {/* Recent Activity Timeline */}
          <div className="glass-panel" style={panelStyle}>
            <h4 style={panelTitleStyle}>Recent Investigation Timeline</h4>
            <div style={timelineContainerStyle}>
              {activities.map((act, idx) => (
                <div key={idx} style={timelineItemStyle}>
                  <div style={timelineIndicatorWrapperStyle}>
                    <div style={{
                      ...timelineDotStyle,
                      backgroundColor: act.type === "success" ? "#10B981" : act.type === "warning" ? "#EF4444" : "#3B82F6"
                    }}></div>
                    {idx < activities.length - 1 && <div style={timelineLineStyle}></div>}
                  </div>
                  <div style={timelineContentStyle}>
                    <div style={timelineHeaderStyle}>
                      <strong style={timelineOperatorStyle}>{act.operator}</strong>
                      <span style={timelineTimeStyle}>{act.time}</span>
                    </div>
                    <p style={timelineDescStyle}>{act.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>



        </div>

      </div>

    </div>
  );
};

// CSS-in-JS Layout Styles
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "25px",
  flex: 1,
};

const welcomeHeaderStyle: React.CSSProperties = {
  padding: "25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  flexWrap: "wrap",
  gap: "20px",
  borderLeft: "4px solid var(--accent-blue)"
};

const statusDotContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  marginBottom: "8px",
};

const statusDotStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  backgroundColor: "#10B981",
  display: "inline-block",
  marginRight: "8px",
  boxShadow: "0 0 8px #10B981",
};

const statusTextStyle: React.CSSProperties = {
  fontSize: "9.5px",
  fontWeight: "700",
  color: "#10B981",
  letterSpacing: "0.5px",
};

const welcomeTitleStyle: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: "700",
  letterSpacing: "-0.5px",
  margin: 0,
};

const officerGridStyle: React.CSSProperties = {
  display: "flex",
  gap: "30px",
  marginTop: "15px",
  flexWrap: "wrap",
};

const officerDetailItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const detailLabelStyle: React.CSSProperties = {
  fontSize: "9px",
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginBottom: "2px",
};

const detailValueStyle: React.CSSProperties = {
  fontSize: "12.5px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const dateTimeSectionStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  fontSize: "12px",
  color: "var(--text-secondary)",
  fontFamily: "monospace",
};

const dateTimeTextStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "500",
};

/* KPI Cards */
const kpisGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "15px",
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
  fontSize: "11px",
  color: "var(--text-muted)",
};

/* Columns Grid */
const mainContentGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1.7fr 1fr",
  gap: "25px",
  alignItems: "start",
};

const leftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "25px",
};

const rightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "25px",
};

const panelStyle: React.CSSProperties = {
  padding: "22px",
  display: "flex",
  flexDirection: "column",
};

const panelTitleStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: 0,
};

const viewAllLinkStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--accent-blue-hover)",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  fontWeight: "500",
};

/* Actions Grid */
const quickActionsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "12px",
  marginTop: "15px",
};

const actionLinkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "10px 12px",
  background: "rgba(255, 255, 255, 0.02)",
  border: "1px solid rgba(255, 255, 255, 0.04)",
  borderRadius: "6px",
  textDecoration: "none",
  color: "inherit",
  transition: "all 0.2s ease",
  position: "relative",
};

const actionIconContainerStyle: React.CSSProperties = {
  width: "30px",
  height: "30px",
  borderRadius: "4px",
  backgroundColor: "rgba(37, 99, 235, 0.15)",
  color: "var(--accent-blue-hover)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: "10px",
  flexShrink: 0,
};

const actionNameStyle: React.CSSProperties = {
  fontSize: "12.5px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const actionDescStyle: React.CSSProperties = {
  fontSize: "10.5px",
  color: "var(--text-muted)",
};

const actionPlayIconStyle: React.CSSProperties = {
  marginLeft: "auto",
  color: "#475569",
};

/* Case Table Styles */
const tableWrapperStyle: React.CSSProperties = {
  width: "100%",
  overflowX: "auto",
  marginTop: "10px",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left",
  fontSize: "12.5px",
  minWidth: "750px",
};

const tableHeaderRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
};

const thStyle: React.CSSProperties = {
  padding: "12px 14px",
  fontSize: "11px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const thRightStyle: React.CSSProperties = {
  ...thStyle,
  textAlign: "right",
};

const tableRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
  transition: "background-color 0.15s ease",
};

const tdStyle: React.CSSProperties = {
  padding: "12px 14px",
  color: "var(--text-primary)",
};

const tdIdStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  fontWeight: "700",
  color: "var(--accent-blue-hover)",
};

const tdTitleStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "500",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
  fontFamily: "monospace",
  color: "#94A3B8",
};

const badgeStyle: React.CSSProperties = {
  padding: "2px 6px",
  borderRadius: "4px",
  fontSize: "10.5px",
  fontWeight: "700",
};

/* Analytics Preview */
const analyticsPreviewContainerStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1.2fr 1fr",
  gap: "20px",
  marginTop: "15px",
  alignItems: "stretch",
};

const chartCardStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid rgba(255, 255, 255, 0.03)",
  borderRadius: "6px",
  padding: "15px",
};

const chartTitleStyle: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  marginBottom: "15px",
};

const barsContainerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  height: "140px",
  paddingBottom: "10px",
};

const barWrapperStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "12%",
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
  top: "-16px",
  fontSize: "9px",
  color: "var(--text-primary)",
  fontWeight: "600",
};

const barLabelStyle: React.CSSProperties = {
  fontSize: "10px",
  color: "var(--text-muted)",
  marginTop: "6px",
};

const horizontalBarsListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const horizBarRowStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const horizLabelRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "11.5px",
};

const horizLabelStyle: React.CSSProperties = {
  color: "var(--text-secondary)",
  fontWeight: "500",
};

const horizValStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "600",
  fontFamily: "monospace",
};

const horizTrackStyle: React.CSSProperties = {
  height: "6px",
  background: "rgba(255, 255, 255, 0.05)",
  borderRadius: "3px",
  overflow: "hidden",
};

const horizFillStyle: React.CSSProperties = {
  height: "100%",
  borderRadius: "3px",
};

/* AI Assistant Widget */
const aiWidgetHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginBottom: "10px",
};

const aiWidgetTitleStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: 0,
};

const aiWidgetDescStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
  margin: "0 0 15px 0",
};

const aiWidgetBtnStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "12.5px",
  fontWeight: "600",
  textDecoration: "none",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

/* Activity Timeline */
const timelineContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  marginTop: "15px",
};

const timelineItemStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
};

const timelineIndicatorWrapperStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const timelineDotStyle: React.CSSProperties = {
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  marginTop: "6px",
  zIndex: 1,
};

const timelineLineStyle: React.CSSProperties = {
  width: "2px",
  flex: 1,
  background: "rgba(255, 255, 255, 0.05)",
  margin: "4px 0",
};

const timelineContentStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  paddingBottom: "18px",
  flex: 1,
};

const timelineHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "4px",
};

const timelineOperatorStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-primary)",
};

const timelineTimeStyle: React.CSSProperties = {
  fontSize: "10.5px",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const timelineDescStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-secondary)",
  lineHeight: "1.4",
  margin: 0,
};

/* Bulletins Panel */
const notificationsListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginTop: "12px",
};

const notifItemStyle: React.CSSProperties = {
  padding: "10px 12px",
  border: "1px solid rgba(255, 255, 255, 0.03)",
  borderRadius: "6px",
};

const notifHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "4px",
};

const notifTimeTextStyle: React.CSSProperties = {
  fontSize: "10px",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const notifMessageTextStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.4",
  margin: 0,
};

// Add standard styles inside document head for table row hover states
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    tbody tr:hover {
      background-color: rgba(255, 255, 255, 0.02) !important;
    }
    @media (max-width: 1024px) {
      div[style*="gridTemplateColumns: 1.75fr 1fr"],
      div[style*="gridTemplateColumns: 1.7fr 1fr"] {
        grid-template-columns: 1fr !important;
      }
      div[style*="gridTemplateColumns: 1.2fr 1fr"] {
        grid-template-columns: 1fr !important;
        gap: 15px !important;
      }
    }
  `;
  document.head.appendChild(style);
}

export default Dashboard;
