import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Settings as SettingsIcon, Cpu, ShieldAlert, CheckCircle, Database, Globe,
  Activity, Radio, Link as LinkIcon, HelpCircle, Clock,
  Sparkles, CheckCircle2, RefreshCw, LogOut, ArrowLeft
} from "lucide-react";

type ActiveTab = "preferences" | "health" | "integrations" | "support" | "about";

interface HealthIndicator {
  name: string;
  status: "Optimal" | "Degraded" | "Offline";
  latency: string;
}

interface IntegrationCard {
  name: string;
  connected: boolean;
  clearance: string;
}

const mockHealths: HealthIndicator[] = [
  { name: "API Gateway Handshake Socket", status: "Optimal", latency: "14ms" },
  { name: "PostgreSQL Database Mainframe Clusters", status: "Optimal", latency: "2ms" },
  { name: "CrimeGPT AI Synthesis LLM Pipeline", status: "Optimal", latency: "185ms" },
  { name: "FastParse OCR Tesseract Engine Node", status: "Degraded", latency: "890ms" },
  { name: "Secure Encrypted Document Blob Storage", status: "Optimal", latency: "42ms" },
  { name: "Emergency Broadcast SMTP Notification Router", status: "Optimal", latency: "12ms" }
];

const mockIntegrations: IntegrationCard[] = [
  { name: "CCTNS (Crime & Criminal Tracking Network System)", connected: true, clearance: "State Wide Access" },
  { name: "ICJS (Inter-operable Criminal Justice System)", connected: true, clearance: "National Database" },
  { name: "eCourts Services Framework", connected: false, clearance: "Awaiting Court Secret Key" },
  { name: "DigiLocker Verification API Core", connected: true, clearance: "Citizen Dossiers Verification" },
  { name: "Precinct Command SMTP Email Gateway", connected: true, clearance: "Internal Secure Email Only" },
  { name: "SMS Gateway Dispatch Router", connected: false, clearance: "Emergency Mobile Broacast Only" }
];

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("preferences");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState("");

  // Preference Settings States
  const [generalNotify, setGeneralNotify] = useState(true);
  const [themeMode, setThemeMode] = useState("Dark Navy");
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [mfaRequire, setMfaRequire] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("480");

  // Support State
  const [supportQuery, setSupportQuery] = useState("");
  const [supportCategory, setSupportCategory] = useState("General Question");

  const navigate = useNavigate();

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  return (
    <div style={containerStyle}>
      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      {/* 1. Header tabs layout */}
      <div style={tabsRowStyle} className="glass-panel">
        <button
          onClick={() => setActiveTab("preferences")}
          style={{
            ...tabBtnStyle,
            borderBottom: activeTab === "preferences" ? "2px solid #3B82F6" : "2px solid transparent",
            color: activeTab === "preferences" ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <SettingsIcon size={16} style={{ marginRight: "6px" }} />
          Platform Preferences
        </button>

        <button
          onClick={() => setActiveTab("health")}
          style={{
            ...tabBtnStyle,
            borderBottom: activeTab === "health" ? "2px solid #3B82F6" : "2px solid transparent",
            color: activeTab === "health" ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <Activity size={16} style={{ marginRight: "6px" }} />
          System Health Console
        </button>

        <button
          onClick={() => setActiveTab("integrations")}
          style={{
            ...tabBtnStyle,
            borderBottom: activeTab === "integrations" ? "2px solid #3B82F6" : "2px solid transparent",
            color: activeTab === "integrations" ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <LinkIcon size={16} style={{ marginRight: "6px" }} />
          External Integrations
        </button>

        <button
          onClick={() => setActiveTab("support")}
          style={{
            ...tabBtnStyle,
            borderBottom: activeTab === "support" ? "2px solid #3B82F6" : "2px solid transparent",
            color: activeTab === "support" ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <HelpCircle size={16} style={{ marginRight: "6px" }} />
          Help & Support Desk
        </button>

        <button
          onClick={() => setActiveTab("about")}
          style={{
            ...tabBtnStyle,
            borderBottom: activeTab === "about" ? "2px solid #3B82F6" : "2px solid transparent",
            color: activeTab === "about" ? "var(--text-primary)" : "#94A3B8",
          }}
        >
          <Radio size={16} style={{ marginRight: "6px" }} />
          About CrimeGPT
        </button>
      </div>

      <div className="glass-panel" style={contentCardStyle}>
        
        {saveSuccess && (
          <div style={successAlertStyle}>
            <CheckCircle size={16} style={{ marginRight: "8px" }} />
            <span>Mainframe settings updated successfully. System state synchronized.</span>
          </div>
        )}

        {/* ===================== TAB: PLATFORM PREFERENCES ===================== */}
        {activeTab === "preferences" && (
          <form onSubmit={handleSaveSettings} style={formStyle}>
            <div style={tabBodyStyle}>
              
              {/* General Options */}
              <div style={sectionGroupStyle}>
                <div style={sectionHeaderStyle}>
                  <Database size={16} color="#3B82F6" style={{ marginRight: "8px" }} />
                  <h4 style={sectionTitleStyle}>General Settings</h4>
                </div>
                <label style={checkboxLabelStyle}>
                  <input 
                    type="checkbox" 
                    checked={generalNotify}
                    onChange={(e) => setGeneralNotify(e.target.checked)}
                    style={{ marginRight: "8px" }}
                  />
                  Enable real-time notification alert sounds and visual cues.
                </label>
              </div>

              {/* Theme Selection */}
              <div style={sectionGroupStyle}>
                <div style={sectionHeaderStyle}>
                  <Sparkles size={16} color="#A855F7" style={{ marginRight: "8px" }} />
                  <h4 style={sectionTitleStyle}>Theme Settings (Aesthetics)</h4>
                </div>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>SELECT INTERFACE AESTHETICS MODEL</label>
                  <select value={themeMode} onChange={(e) => { setThemeMode(e.target.value); handleTriggerToast(`Theme toggle simulated to: ${e.target.value}`); }} style={inputStyle}>
                    <option value="Dark Navy">Dark Navy Azure Theme (Recommended)</option>
                    <option value="Light Slate">Light Slate Cloud Theme</option>
                  </select>
                </div>
              </div>

              {/* Language Preferences */}
              <div style={sectionGroupStyle}>
                <div style={sectionHeaderStyle}>
                  <Globe size={16} color="#3B82F6" style={{ marginRight: "8px" }} />
                  <h4 style={sectionTitleStyle}>Language Preferences</h4>
                </div>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>SYSTEM LOCALE DIRECTIVE</label>
                  <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} style={inputStyle}>
                    <option value="English">English (United States)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                    <option value="Telugu">Telugu (తెలుగు)</option>
                    <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                    <option value="Malayalam">Malayalam (മലയാളം)</option>
                  </select>
                </div>
              </div>

              {/* Security Preferences */}
              <div style={sectionGroupStyle}>
                <div style={sectionHeaderStyle}>
                  <ShieldAlert size={16} color="#EF4444" style={{ marginRight: "8px" }} />
                  <h4 style={sectionTitleStyle}>Security Preferences</h4>
                </div>
                <label style={checkboxLabelStyle}>
                  <input 
                    type="checkbox" 
                    checked={mfaRequire}
                    onChange={(e) => setMfaRequire(e.target.checked)}
                    style={{ marginRight: "8px" }}
                  />
                  Require biometrics MFA signature validation key for Level 3 documents.
                </label>
              </div>

              {/* Session Preferences */}
              <div style={sectionGroupStyle}>
                <div style={sectionHeaderStyle}>
                  <Clock size={16} color="#F59E0B" style={{ marginRight: "8px" }} />
                  <h4 style={sectionTitleStyle}>Session Preferences</h4>
                </div>
                <div style={formGroupStyle}>
                  <label style={labelStyle}>INACTIVITY AUTOMATED SESSION TIMEOUT</label>
                  <select value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} style={inputStyle}>
                    <option value="60">60 Minutes</option>
                    <option value="120">120 Minutes</option>
                    <option value="480">480 Minutes (8 Hours)</option>
                  </select>
                </div>
              </div>

            </div>

            <div style={actionsContainerStyle}>
              <button type="submit" style={submitBtnStyle} disabled={saving}>
                {saving ? "Saving Configurations..." : "Save Preferences"}
              </button>
            </div>
          </form>
        )}

        {/* ===================== TAB: SYSTEM HEALTH ===================== */}
        {activeTab === "health" && (
          <div style={healthTabContainerStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <span style={{ fontSize: "12px", color: "#64748B", fontWeight: "700" }}>PLATFORM TELEMETRY MONITORS</span>
              <button style={refreshBtnStyle} onClick={() => handleTriggerToast("Polling diagnostics socket connections... status green.")}>
                <RefreshCw size={12} style={{ marginRight: "4px" }} /> Refresh Telemetry
              </button>
            </div>

            <div style={healthGridStyle}>
              {mockHealths.map((h, idx) => (
                <div key={idx} style={healthCardStyle}>
                  <div style={healthCardHeaderStyle}>
                    <span style={healthNameStyle}>{h.name}</span>
                    <span style={{
                      ...healthBadgeStyle,
                      color: h.status === "Optimal" ? "#10B981" : h.status === "Degraded" ? "#F59E0B" : "#EF4444",
                      background: h.status === "Optimal" ? "rgba(16, 185, 129, 0.08)" : h.status === "Degraded" ? "rgba(245, 158, 11, 0.08)" : "rgba(239, 68, 68, 0.08)"
                    }}>
                      {h.status}
                    </span>
                  </div>
                  <div style={healthDetailsStyle}>
                    <span style={latencyLabelStyle}>LATENCY RATE</span>
                    <span style={latencyValueStyle}>{h.latency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB: EXTERNAL INTEGRATIONS ===================== */}
        {activeTab === "integrations" && (
          <div style={integrationsGridStyle}>
            {mockIntegrations.map((item, idx) => (
              <div key={idx} style={integrationCardStyle}>
                <div style={integrationHeaderStyle}>
                  <h4 style={integrationNameStyle}>{item.name}</h4>
                  <span style={{
                    ...badgeStyle,
                    color: item.connected ? "#10B981" : "#EF4444",
                    background: item.connected ? "rgba(16, 185, 129, 0.08)" : "rgba(239, 68, 68, 0.08)"
                  }}>
                    {item.connected ? "CONNECTED" : "NOT CONNECTED"}
                  </span>
                </div>
                <p style={integrationDescStyle}>Clearing Authority: <strong>{item.clearance}</strong></p>
                <div style={{ marginTop: "15px" }}>
                  <button 
                    style={configureBtnStyle}
                    onClick={() => handleTriggerToast(`Spooling integration settings form for ${item.name}`)}
                  >
                    Configure Integration
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===================== TAB: HELP & SUPPORT ===================== */}
        {activeTab === "support" && (
          <div style={supportTabContainerStyle}>
            {/* Split: FAQ list and Submit query */}
            <div style={supportGridStyle}>
              {/* FAQs and Guide */}
              <div style={supportColStyle}>
                <h4 style={supportSubHeaderStyle}>Platform FAQs & Documentation</h4>
                <div style={faqListStyle}>
                  <div style={faqItemStyle}>
                    <strong>Q: How do I verify a document SHA-256 hash envelope?</strong>
                    <p>A: When you generate any brief (FIR, arrest memo, chargesheet) inside Module 06, the platform compiles it onto a secure mock ledger. You can inspect its hash registry in the Document History grid.</p>
                  </div>
                  <div style={faqItemStyle}>
                    <strong>Q: Can I edit an active case detail folder?</strong>
                    <p>A: Active case folders can only be updated by the assigned Investigation Officer (Mills / Chen) or system Administrators.</p>
                  </div>
                </div>
              </div>

              {/* Submit Query Desk */}
              <div style={supportColStyle}>
                <h4 style={supportSubHeaderStyle}>Report Incident / Query support</h4>
                <form onSubmit={(e) => { e.preventDefault(); handleTriggerToast("Support ticket dispatched. Incident logged."); setSupportQuery(""); }} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={formGroupStyle}>
                    <label style={labelStyle}>INCIDENT CATEGORY</label>
                    <select value={supportCategory} onChange={(e) => setSupportCategory(e.target.value)} style={inputStyle}>
                      <option value="General Question">General Question</option>
                      <option value="Security Incident">Security Incident Alert</option>
                      <option value="OCR Parse Bug">OCR Parse Bug</option>
                    </select>
                  </div>
                  <div style={formGroupStyle}>
                    <label style={labelStyle}>INCIDENT DESCRIPTION</label>
                    <textarea 
                      value={supportQuery} 
                      onChange={(e) => setSupportQuery(e.target.value)} 
                      placeholder="Describe the issue query..."
                      style={{ ...inputStyle, minHeight: "80px", resize: "none" }}
                      required
                    />
                  </div>
                  <button type="submit" style={submitBtnStyle}>Submit Ticket</button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB: ABOUT CRIMEPGT ===================== */}
        {activeTab === "about" && (
          <div style={aboutContainerStyle}>
            <div style={aboutDetailsStyle}>
              <div style={aboutRowStyle}>
                <span style={aboutLabelStyle}>Application Name:</span>
                <span style={aboutValStyle}>CrimeGPT Enterprise Platform (Law Enforcement Assistant)</span>
              </div>
              <div style={aboutRowStyle}>
                <span style={aboutLabelStyle}>Version Number:</span>
                <span style={aboutValStyle}>v4.12.0</span>
              </div>
              <div style={aboutRowStyle}>
                <span style={aboutLabelStyle}>Build Compilation:</span>
                <span style={aboutValStyle}>BUILD-99022-X (Stable Production Node)</span>
              </div>
              <div style={aboutRowStyle}>
                <span style={aboutLabelStyle}>Development Team:</span>
                <span style={aboutValStyle}>CrimeGPT Tactical AI Command Core Team</span>
              </div>
              <div style={aboutRowStyle}>
                <span style={aboutLabelStyle}>License Terms:</span>
                <span style={aboutValStyle}>State Enforcement Agency Confidential Proprietary Agreement</span>
              </div>
            </div>
          </div>
        )}

      </div>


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

const tabsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "1px",
  overflowX: "auto",
  padding: "16px 20px 0 20px",
};

const tabBtnStyle: React.CSSProperties = {
  padding: "10px 16px",
  fontSize: "13px",
  fontWeight: "600",
  background: "none",
  border: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
  display: "flex",
  alignItems: "center",
};

const contentCardStyle: React.CSSProperties = {
  padding: "30px",
};

const successAlertStyle: React.CSSProperties = {
  background: "rgba(16, 185, 129, 0.08)",
  border: "1px solid rgba(16, 185, 129, 0.2)",
  borderRadius: "6px",
  padding: "12px",
  fontSize: "13px",
  color: "#10B981",
  display: "flex",
  alignItems: "center",
  marginBottom: "25px",
};

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const tabBodyStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const sectionGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  paddingBottom: "15px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
};

const sectionHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  marginBottom: "5px",
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: "13.5px",
  fontWeight: "700",
  margin: 0,
  color: "var(--text-primary)",
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "#94A3B8",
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

const checkboxLabelStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  fontSize: "12.5px",
  color: "#94A3B8",
  cursor: "pointer",
};

const actionsContainerStyle: React.CSSProperties = {
  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
  paddingTop: "20px",
  marginTop: "10px",
  display: "flex",
  justifyContent: "flex-end",
};

const submitBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px 24px",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

/* Health Console */
const healthTabContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const refreshBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "11.5px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};

const healthGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "18px",
};

const healthCardStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const healthCardHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
};

const healthNameStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const healthBadgeStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  padding: "2px 6px",
  borderRadius: "4px",
};

const healthDetailsStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderTop: "1px solid rgba(255, 255, 255, 0.03)",
  paddingTop: "10px",
};

const latencyLabelStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "#64748B",
  fontWeight: "600",
};

const latencyValueStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "#06B6D4",
  fontFamily: "monospace",
  fontWeight: "700",
};

/* Integrations */
const integrationsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
};

const integrationCardStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: "160px",
};

const integrationHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "10px",
};

const integrationNameStyle: React.CSSProperties = {
  fontSize: "13.5px",
  fontWeight: "700",
  color: "var(--text-primary)",
  margin: 0,
};

const badgeStyle: React.CSSProperties = {
  fontSize: "9.5px",
  fontWeight: "700",
  padding: "3px 8px",
  borderRadius: "4px",
};

const integrationDescStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-muted)",
  margin: "8px 0 0 0",
};

const configureBtnStyle: React.CSSProperties = {
  background: "none",
  border: "1px solid var(--border-color)",
  color: "var(--accent-blue-hover)",
  borderRadius: "4px",
  padding: "6px 12px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
  width: "100%",
  transition: "all 0.2s ease",
};

/* Support */
const supportTabContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const supportGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1.2fr 1fr",
  gap: "25px",
};

const supportColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const supportSubHeaderStyle: React.CSSProperties = {
  margin: "0 0 15px 0",
  fontSize: "14px",
  fontWeight: "700",
  color: "var(--text-primary)",
};

const faqListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const faqItemStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid rgba(255, 255, 255, 0.03)",
  borderRadius: "6px",
  padding: "15px",
};

/* About */
const aboutContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const aboutDetailsStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const aboutRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "13px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
  paddingBottom: "8px",
};

const aboutLabelStyle: React.CSSProperties = {
  color: "#64748B",
};

const aboutValStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "600",
};

/* Quick Actions Card */
const quickActionsCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  marginTop: "20px",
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

export default Settings;
