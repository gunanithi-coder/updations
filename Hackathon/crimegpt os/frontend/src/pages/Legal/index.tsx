import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Scale, FileText, Cpu, AlertTriangle, CheckCircle2, 
  Download, MessageSquare, ExternalLink, 
  ShieldAlert, Award, FileSpreadsheet, ChevronRight 
} from "lucide-react";

interface CaseLegalData {
  caseId: string;
  title: string;
  riskScore: string;
  completeness: string;
  summary: string;
  facts: string[];
  issues: string[];
  actions: string[];
  missingEvidence: string[];
  confidence: string;
  statutes: { section: string; title: string; desc: string; reason: string; severity: "Felony" | "Misdemeanor"; confidence: string }[];
  precedents: { name: string; court: string; year: string; summary: string; relevance: string }[];
  timeline: { title: string; date: string; status: "Completed" | "Current" | "Pending" }[];
}

const LEGAL_CASE_REGISTRY: Record<string, CaseLegalData> = {
  "CAS-402": {
    caseId: "CAS-402",
    title: "Commercial Theft: Midtown Warehouse",
    riskScore: "Low Risk (15%)",
    completeness: "92%",
    summary: "Prosecution files demonstrate clear lock breach and video linkage. Physical evidence logs map directly to the accused's profile, providing sound evidentiary foundation for charges.",
    facts: [
      "Securities cylinder locks cut at Midtown Logistics entrance at 03:45 AM.",
      "Video cameras captured adult male suspect retrieving container bins.",
      "Complainant reported missing L-series processor chips worth $12,500."
    ],
    issues: [
      "Establishing absolute physical identity of the masked suspect.",
      "Demonstrating intent to permanently deprive owner of assets."
    ],
    actions: [
      "File arrest warrant requests for the suspect matching camera stature.",
      "Serve subpoena to neighbouring storefronts for secondary CCTV feeds.",
      "Draft formal chargesheet documents cataloging SHA-256 evidence logs."
    ],
    missingEvidence: [
      "Isolate exact escape vehicle license plates.",
      "Retrieve suspect fingerprint scan matching the gate handle shavings."
    ],
    confidence: "94.5%",
    statutes: [
      { section: "Sect. 379", title: "Larceny / Theft", desc: "Punishment for dishonestly taking movable property without consent.", reason: "Accused removed high-value processor bins from Bay 4.", severity: "Felony", confidence: "98%" },
      { section: "Sect. 461", title: "Receptacle Breaking", desc: "Dishonestly breaking open a closed container containing property.", reason: "Accused cut primary shutter lock cylinders to enter storage.", severity: "Felony", confidence: "95%" },
      { section: "Sect. 457", title: "Lurking Night Trespass", desc: "House-breaking by night to commit an offense.", reason: "Incident timeline verified between 03:32 and 03:48 AM.", severity: "Felony", confidence: "90%" }
    ],
    precedents: [
      { name: "State v. Henderson", court: "Supreme Court", year: "2019", summary: "Lock cylinder destruction under nightfall establishes felony intent.", relevance: "96%" },
      { name: "People v. Carter", court: "Appellate Court", year: "2021", summary: "Reflective glove fibers found at points-of-entry admissible as circumstantial indicators.", relevance: "88%" }
    ],
    timeline: [
      { title: "FIR Registered", date: "12-07-2026", status: "Completed" },
      { title: "Investigation Started", date: "12-07-2026", status: "Completed" },
      { title: "Evidence Collected", date: "15-07-2026", status: "Completed" },
      { title: "Legal Review", date: "15-07-2026", status: "Current" },
      { title: "Chargesheet Ready", date: "Pending", status: "Pending" }
    ]
  },
  "CAS-401": {
    caseId: "CAS-401",
    title: "Securities Fraud: Vanguard Holdings",
    riskScore: "High Risk (75%)",
    completeness: "64%",
    summary: "Financial audits indicate massive discrepancies, but direct attribution to Arthur Shaw requires corporate authorization logs. Circumstantial wire logs require forensic audit verification.",
    facts: [
      "Discrepancies in deposit logs totaling $240,000 noticed in April.",
      "Suspect Arthur Shaw authorized internal routing address modification.",
      "Client accounts show mock withdrawals matching Shaw's offshore account."
    ],
    issues: [
      "Attributing wire routing changes directly to suspect's credentials.",
      "Proving intent vs. operational system accounting glitches."
    ],
    actions: [
      "Subpoena bank wire transmission metadata hashes.",
      "Conduct deposition of corporate IT systems administrator."
    ],
    missingEvidence: [
      "Obtain system server audit login logs matching Arthur Shaw's credentials.",
      "Isolate authorized transaction tokens."
    ],
    confidence: "72.4%",
    statutes: [
      { section: "Sect. 420", title: "Cheating & Inducing Delivery", desc: "Dishonestly inducing delivery of property based on fraud.", reason: "Suspect redirected investment deposits to personal accounts.", severity: "Felony", confidence: "85%" },
      { section: "Sect. 409", title: "Criminal Breach of Trust", desc: "Breach of trust by public servant, banker, merchant or agent.", reason: "Shaw holds fiduciary duties as Managing Partner of investment assets.", severity: "Felony", confidence: "92%" }
    ],
    precedents: [
      { name: "SEC v. Vance Fin.", court: "Federal Court", year: "2018", summary: "System routing log alterations constitute prima facie evidence of intent.", relevance: "89%" }
    ],
    timeline: [
      { title: "FIR Registered", date: "10-07-2026", status: "Completed" },
      { title: "Investigation Started", date: "11-07-2026", status: "Completed" },
      { title: "Evidence Collected", date: "13-07-2026", status: "Completed" },
      { title: "Legal Review", date: "15-07-2026", status: "Current" },
      { title: "Chargesheet Ready", date: "Pending", status: "Pending" }
    ]
  }
};

type TabView = "dashboard" | "analysis" | "statutes" | "precedent" | "timeline";

const Legal: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState<string>("CAS-402");
  const [activeTab, setActiveTab] = useState<TabView>("dashboard");
  const [showActionToast, setShowActionToast] = useState("");

  const navigate = useNavigate();

  const caseData = LEGAL_CASE_REGISTRY[activeCaseId] || LEGAL_CASE_REGISTRY["CAS-402"];

  const handleTriggerAction = (actionName: string) => {
    setShowActionToast(`Mainframe: ${actionName} operation dispatched successfully.`);
    setTimeout(() => setShowActionToast(""), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "#10B981";
      case "Current": return "#3B82F6";
      default: return "#475569";
    }
  };

  return (
    <div style={containerStyle}>
      
      {/* 1. Header case selection toolbar */}
      <div style={toolbarStyle} className="glass-panel">
        <div style={selectorRowStyle}>
          <Scale size={18} color="#3B82F6" style={{ marginRight: "10px" }} />
          <span style={toolbarLabelStyle}>Active Case Context:</span>
          <select 
            value={activeCaseId}
            onChange={(e) => { setActiveCaseId(e.target.value); setActiveTab("dashboard"); }}
            style={selectStyle}
          >
            <option value="CAS-402">CAS-402: Commercial Theft (Midtown)</option>
            <option value="CAS-401">CAS-401: Securities Fraud (Vanguard)</option>
          </select>
        </div>

        {/* Tab List selectors */}
        <div style={tabsListStyle}>
          <button 
            onClick={() => setActiveTab("dashboard")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "dashboard" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "dashboard" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Legal Dashboard
          </button>
          <button 
            onClick={() => setActiveTab("analysis")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "analysis" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "analysis" ? "var(--text-primary)" : "#94A3B8" }}
          >
            AI Legal Analysis
          </button>
          <button 
            onClick={() => setActiveTab("statutes")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "statutes" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "statutes" ? "var(--text-primary)" : "#94A3B8" }}
          >
            IPC & BNS Recommendations
          </button>
          <button 
            onClick={() => setActiveTab("precedent")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "precedent" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "precedent" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Case Law Explorer
          </button>
          <button 
            onClick={() => setActiveTab("timeline")}
            style={{ ...tabBtnStyle, borderBottom: activeTab === "timeline" ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === "timeline" ? "var(--text-primary)" : "#94A3B8" }}
          >
            Legal Timeline
          </button>
        </div>
      </div>

      {/* Action Dispatched Toast */}
      {showActionToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showActionToast}</span>
        </div>
      )}

      {/* ===================== TAB: DASHBOARD ===================== */}
      {activeTab === "dashboard" && (
        <div style={dashboardGridStyle}>
          <div className="glass-panel" style={metricCardStyle}>
            <span style={metricTitleStyle}>APPLICABLE SECTIONS</span>
            <div style={metricValueRowStyle}>
              <span style={metricValueStyle}>{caseData.statutes.length} Sections</span>
              <Scale size={24} color="#3B82F6" />
            </div>
            <span style={metricDescStyle}>Indexed criminal codes</span>
          </div>

          <div className="glass-panel" style={metricCardStyle}>
            <span style={metricTitleStyle}>RECOMMENDED CHARGES</span>
            <div style={metricValueRowStyle}>
              <span style={{ ...metricValueStyle, fontSize: "16px" }}>
                {caseData.statutes.map(s => s.title).join(", ")}
              </span>
              <FileText size={24} color="#A855F7" />
            </div>
            <span style={metricDescStyle}>Pre-drafted charge guidelines</span>
          </div>

          <div className="glass-panel" style={metricCardStyle}>
            <span style={metricTitleStyle}>RELATED CASE LAWS</span>
            <div style={metricValueRowStyle}>
              <span style={metricValueStyle}>{caseData.precedents.length} Cases Linked</span>
              <Award size={24} color="#EAB308" />
            </div>
            <span style={metricDescStyle}>Judicial precedents matched</span>
          </div>

          <div className="glass-panel" style={metricCardStyle}>
            <span style={metricTitleStyle}>LEGAL RISK SCORE</span>
            <div style={metricValueRowStyle}>
              <span style={{ 
                ...metricValueStyle, 
                color: caseData.riskScore.includes("High") ? "#EF4444" : "#10B981" 
              }}>
                {caseData.riskScore.split(" ")[0]} Risk
              </span>
              <ShieldAlert size={24} color={caseData.riskScore.includes("High") ? "#EF4444" : "#10B981"} />
            </div>
            <span style={metricDescStyle}>{caseData.riskScore.split(" ")[1]} risk index value</span>
          </div>

          <div className="glass-panel" style={{ ...metricCardStyle, gridColumn: "span 2" }}>
            <span style={metricTitleStyle}>INVESTIGATION COMPLETENESS</span>
            <div style={metricValueRowStyle}>
              <span style={metricValueStyle}>{caseData.completeness} Complete</span>
              <div style={completenessTrackStyle}>
                <div style={{ ...completenessFillStyle, width: caseData.completeness }}></div>
              </div>
            </div>
            <span style={metricDescStyle}>Required evidence factors logged</span>
          </div>
        </div>
      )}

      {/* ===================== TAB: LEGAL ANALYSIS ===================== */}
      {activeTab === "analysis" && (
        <div style={doubleColGridStyle}>
          {/* Facts, issues, actions */}
          <div style={leftColStyle}>
            <div className="glass-panel" style={panelSectionStyle}>
              <h4 style={panelHeaderTitleStyle}>Case Facts & Chronology</h4>
              <ul style={listStyle}>
                {caseData.facts.map((fact, i) => (
                  <li key={i} style={listItemStyle}>
                    <ChevronRight size={14} color="#3B82F6" style={{ marginTop: "2px", flexShrink: 0 }} />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel" style={panelSectionStyle}>
              <h4 style={panelHeaderTitleStyle}>Identified Legal Issues</h4>
              <ul style={listStyle}>
                {caseData.issues.map((issue, i) => (
                  <li key={i} style={listItemStyle}>
                    <AlertTriangle size={14} color="#F59E0B" style={{ marginTop: "2px", flexShrink: 0 }} />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel" style={panelSectionStyle}>
              <h4 style={panelHeaderTitleStyle}>Recommended Action Plan</h4>
              <ul style={listStyle}>
                {caseData.actions.map((action, i) => (
                  <li key={i} style={listItemStyle}>
                    <CheckCircle2 size={14} color="#10B981" style={{ marginTop: "2px", flexShrink: 0 }} />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Summary, confidence, missing evidence */}
          <div style={rightColStyle}>
            <div className="glass-panel" style={{ ...panelSectionStyle, borderLeft: "4px solid var(--accent-cyan)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <Cpu size={16} color="#06B6D4" />
                <h4 style={{ margin: 0, fontSize: "13px" }}>AI Co-Investigator Brief Summary</h4>
              </div>
              <p style={summaryParagraphStyle}>{caseData.summary}</p>
              
              <div style={dividerStyle}></div>

              <div style={confidenceRowStyle}>
                <span style={confidenceLabelStyle}>AI Prediction Confidence:</span>
                <span style={confidenceScoreStyle}>{caseData.confidence}</span>
              </div>
            </div>

            <div className="glass-panel" style={panelSectionStyle}>
              <h4 style={{ ...panelHeaderTitleStyle, color: "#EF4444" }}>Missing Evidentiary Links</h4>
              <ul style={listStyle}>
                {caseData.missingEvidence.map((me, i) => (
                  <li key={i} style={listItemStyle}>
                    <ShieldAlert size={14} color="#EF4444" style={{ marginTop: "2px", flexShrink: 0 }} />
                    <span>{me}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB: IPC RECOMMENDATIONS ===================== */}
      {activeTab === "statutes" && (
        <div style={tableContainerStyle} className="glass-panel">
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={thStyle}>SECTION</th>
                <th style={thStyle}>TITLE</th>
                <th style={thStyle}>CODE DESCRIPTION</th>
                <th style={thStyle}>RECOMMENDATION REASON</th>
                <th style={thStyle}>SEVERITY</th>
                <th style={thRightStyle}>CONFIDENCE SCORE</th>
              </tr>
            </thead>
            <tbody>
              {caseData.statutes.map((s, idx) => (
                <tr key={idx} style={tableRowStyle}>
                  <td style={tdSectionStyle}>{s.section}</td>
                  <td style={tdTitleStyle}>{s.title}</td>
                  <td style={tdDescStyle}>{s.desc}</td>
                  <td style={tdReasonStyle}>{s.reason}</td>
                  <td style={tdStyle}>
                    <span style={{
                      ...badgeStyle,
                      color: s.severity === "Felony" ? "#EF4444" : "#F59E0B",
                      background: s.severity === "Felony" ? "rgba(239, 68, 68, 0.1)" : "rgba(245, 158, 11, 0.1)"
                    }}>
                      {s.severity}
                    </span>
                  </td>
                  <td style={tdRightStyle}>
                    <span style={statuteConfidenceStyle}>{s.confidence}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===================== TAB: CASE LAW EXPLORER ===================== */}
      {activeTab === "precedent" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {caseData.precedents.map((prec, idx) => (
            <div key={idx} className="glass-panel" style={precedentCardStyle}>
              <div style={precHeaderRowStyle}>
                <div>
                  <h4 style={precNameStyle}>{prec.name}</h4>
                  <span style={precCourtStyle}>{prec.court} // {prec.year}</span>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={relevanceLabelStyle}>Relevance:</span>
                  <span style={relevanceScoreStyle}>{prec.relevance}</span>
                </div>
              </div>
              <p style={precSummaryStyle}>{prec.summary}</p>
              <div style={precFooterRowStyle}>
                <button 
                  style={viewDetailsLinkBtnStyle}
                  onClick={() => handleTriggerAction(`Isolating judicial logs for ${prec.name}`)}
                >
                  View Full Precedent File <ExternalLink size={12} style={{ marginLeft: "4px" }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===================== TAB: LEGAL TIMELINE ===================== */}
      {activeTab === "timeline" && (
        <div className="glass-panel" style={{ padding: "30px" }}>
          <h4 style={{ margin: "0 0 25px 0", fontSize: "14px" }}>Legal Milestones Workflow</h4>
          <div style={timelineContainerStyle}>
            {caseData.timeline.map((item, idx) => (
              <div key={idx} style={timelineItemStyle}>
                <div style={timelineIndicatorStyle}>
                  <div style={{
                    ...timelineDotStyle,
                    backgroundColor: getStatusColor(item.status),
                    boxShadow: item.status === "Current" ? "0 0 8px #3B82F6" : "none"
                  }}></div>
                  {idx < caseData.timeline.length - 1 && <div style={timelineLineStyle}></div>}
                </div>
                <div style={timelineContentStyle}>
                  <div style={timelineHeaderStyle}>
                    <strong style={{ fontSize: "13px", color: item.status === "Pending" ? "#64748B" : "var(--text-primary)" }}>{item.title}</strong>
                    <span style={timelineDateStyle}>{item.date}</span>
                  </div>
                  <span style={{
                    ...timelineStatusBadgeStyle,
                    color: getStatusColor(item.status),
                    background: item.status === "Completed" ? "rgba(16, 185, 129, 0.08)" : item.status === "Current" ? "rgba(59, 130, 246, 0.08)" : "rgba(255,255,255,0.02)"
                  }}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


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

const toolbarStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  padding: "16px 20px 0 20px",
  gap: "15px",
};

const selectorRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const toolbarLabelStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  marginRight: "10px",
  fontWeight: "600",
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

/* Dashboard Tab grid */
const dashboardGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const metricCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const metricTitleStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "1px",
};

const metricValueRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
};

const metricValueStyle: React.CSSProperties = {
  fontSize: "22px",
  fontWeight: "700",
  color: "var(--text-primary)",
  letterSpacing: "-0.5px",
};

const metricDescStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
};

const completenessTrackStyle: React.CSSProperties = {
  width: "120px",
  height: "6px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "3px",
  overflow: "hidden",
};

const completenessFillStyle: React.CSSProperties = {
  height: "100%",
  backgroundColor: "#10B981",
  borderRadius: "3px",
};

/* Double columns info */
const doubleColGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1.2fr 1fr",
  gap: "25px",
  alignItems: "start",
};

const leftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const rightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const panelSectionStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
};

const panelHeaderTitleStyle: React.CSSProperties = {
  margin: "0 0 15px 0",
  fontSize: "13.5px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  borderBottom: "1px solid rgba(255,255,255,0.04)",
  paddingBottom: "8px",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const listItemStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  fontSize: "13px",
  color: "var(--text-primary)",
  lineHeight: "1.4",
};

const summaryParagraphStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-secondary)",
  lineHeight: "1.6",
  margin: 0,
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "12px 0",
};

const confidenceRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const confidenceLabelStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-muted)",
};

const confidenceScoreStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "700",
  color: "#06B6D4",
  background: "rgba(6, 182, 212, 0.1)",
  padding: "3px 8px",
  borderRadius: "4px",
};

/* Code Recommendations Table */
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

const tableRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  transition: "background-color 0.2s ease",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 20px",
  color: "var(--text-primary)",
};

const tdSectionStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  fontWeight: "700",
  color: "#3B82F6",
};

const tdTitleStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: "600",
};

const tdDescStyle: React.CSSProperties = {
  ...tdStyle,
  color: "var(--text-secondary)",
  maxWidth: "280px",
};

const tdReasonStyle: React.CSSProperties = {
  ...tdStyle,
  color: "var(--text-muted)",
  maxWidth: "250px",
};

const tdRightStyle: React.CSSProperties = {
  ...tdStyle,
  textAlign: "right",
};

const badgeStyle: React.CSSProperties = {
  padding: "3px 8px",
  borderRadius: "4px",
  fontSize: "10.5px",
  fontWeight: "700",
  display: "inline-block",
};

const statuteConfidenceStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "700",
  color: "#10B981",
  background: "rgba(16, 185, 129, 0.1)",
  padding: "2px 6px",
  borderRadius: "4px",
};

/* Precedents cards */
const precedentCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const precHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
};

const precNameStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "14px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const precCourtStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
};

const relevanceLabelStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
};

const relevanceScoreStyle: React.CSSProperties = {
  fontSize: "11.5px",
  fontWeight: "700",
  color: "#EAB308",
  background: "rgba(234, 179, 8, 0.1)",
  padding: "2px 6px",
  borderRadius: "4px",
};

const precSummaryStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
  margin: 0,
};

const precFooterRowStyle: React.CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.03)",
  paddingTop: "10px",
  display: "flex",
};

const viewDetailsLinkBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "var(--accent-blue-hover)",
  cursor: "pointer",
  fontSize: "12px",
  display: "inline-flex",
  alignItems: "center",
  padding: 0,
};

/* Timeline progress */
const timelineContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const timelineItemStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
};

const timelineIndicatorStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const timelineDotStyle: React.CSSProperties = {
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  marginTop: "5px",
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
  paddingBottom: "22px",
  flex: 1,
};

const timelineHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "4px",
};

const timelineDateStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const timelineStatusBadgeStyle: React.CSSProperties = {
  alignSelf: "flex-start",
  fontSize: "9px",
  fontWeight: "700",
  padding: "2px 6px",
  borderRadius: "3px",
  marginTop: "4px",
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

export default Legal;
