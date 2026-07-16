import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  FileText, Cpu, Download, ArrowLeft, Scale, MessageSquare, 
  Printer, Share2, CheckCircle2, 
  Search, FileCheck, Layers, Globe, Loader2
} from "lucide-react";

interface CaseDetails {
  id: string;
  title: string;
  io: string;
  station: string;
}

interface RecentDocument {
  name: string;
  caseId: string;
  generatedBy: string;
  date: string;
  status: string;
}

const mockCases: Record<string, CaseDetails> = {
  "CAS-402": {
    id: "CAS-402",
    title: "Commercial Theft: Midtown Warehouse",
    io: "INSP. ALEXANDER MILLS",
    station: "Metro Command Unit - Precinct 7"
  },
  "CAS-401": {
    id: "CAS-401",
    title: "Securities Fraud: Vanguard Holdings",
    io: "ANALYST CHEN",
    station: "Financial Crimes Division"
  }
};

const initialRecentDocs: RecentDocument[] = [
  {
    name: "First Information Report (FIR)",
    caseId: "CAS-402",
    generatedBy: "INSP. ALEXANDER MILLS",
    date: "12-07-2026 06:12 UTC",
    status: "Signed & Filed"
  },
  {
    name: "Evidence Seizure Memorandum",
    caseId: "CAS-402",
    generatedBy: "INSP. ALEXANDER MILLS",
    date: "15-07-2026 18:10 UTC",
    status: "Verified"
  }
];

const DOCUMENT_TYPES = [
  "FIR",
  "Charge sheets",
  "Arrest memo",
  "Remand requests",
  "Seizure receipts",
  "Medical letters",
  "Court custody letters",
  "Face identification forms"
];

const Documents: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>("CAS-402");
  const [selectedDocType, setSelectedDocType] = useState<string>("FIR");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("English");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("Standard Federal");
  
  // AI options checkboxes
  const [aiImprove, setAiImprove] = useState(false);
  const [aiSummarize, setAiSummarize] = useState(false);
  const [aiReferences, setAiReferences] = useState(false);
  const [aiTimeline, setAiTimeline] = useState(false);

  // States
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [previewContent, setPreviewContent] = useState<string>("");
  const [previewTitle, setPreviewTitle] = useState<string>("");
  
  const [recentDocs, setRecentDocs] = useState<RecentDocument[]>(initialRecentDocs);
  const [showToast, setShowToast] = useState("");

  const navigate = useNavigate();

  const activeCase = mockCases[selectedCaseId] || mockCases["CAS-402"];

  const handleTriggerToast = (text: string) => {
    setShowToast(text);
    setTimeout(() => setShowToast(""), 3000);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setShowSuccessAlert(false);

    setTimeout(() => {
      setIsGenerating(false);
      setShowSuccessAlert(true);
      
      // Build dynamic preview content
      let text = `DOCUMENT CLASSIFICATION: [STANDARD FILE]\n`;
      text += `Document Type: ${selectedDocType}\n`;
      text += `Case File Link: ${activeCase.id} // ${activeCase.title}\n`;
      text += `Police Command: ${activeCase.station}\n`;
      text += `Officer in Charge: ${activeCase.io}\n`;
      text += `Language Rule: ${selectedLanguage} // Template: ${selectedTemplate}\n`;
      text += `--------------------------------------------------------\n\n`;

      // Mock text depending on type
      if (selectedDocType === "FIR") {
        text += `FIR DETAILS // STATEMENT RECORD:\n`;
        text += `Unauthorized entry detected. Cylinder locks cut by battery grinder.\n`;
        text += `Inventory stolen: L-series processors ($12,500 total valuation).\n`;
      } else if (selectedDocType === "Charge sheets") {
        text += `CHARGESHEET STATEMENT // STATUTORY BRIEF:\n`;
        text += `Accused bypassed primary locking assemblies to commit larceny at night.\n`;
      } else {
        text += `SECURE RECORD // CRIMEGPT MAINFRAME DRAFT:\n`;
        text += `This document contains official investigation notes compiled by ${activeCase.io}.\n`;
      }

      // Add AI options indicators
      if (aiImprove) {
        text += `\n[AI OPTIMIZED]: Content adjusted for legal counsel vocabulary guidelines.`;
      }
      if (aiSummarize) {
        text += `\n[AI SUMMARY]: Key entities isolated and redundant logs truncated.`;
      }
      if (aiReferences) {
        text += `\n[IPC / BNS CODES]: Section 379 (Larceny) and Section 461 (Receptacle Breaking) recommended.`;
      }
      if (aiTimeline) {
        text += `\n[CHRON TIMELINE]: Incident occurred 12-07-2026 at 03:30 AM. Investigation open 12-07-2026 at 06:12 AM.`;
      }

      setPreviewTitle(`${selectedDocType} - ${activeCase.id}`);
      setPreviewContent(text);

      // Append to recent documents table
      const newDoc: RecentDocument = {
        name: selectedDocType,
        caseId: activeCase.id,
        generatedBy: activeCase.io,
        date: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC",
        status: "Draft Generated"
      };
      setRecentDocs(prev => [newDoc, ...prev]);
    }, 1200);
  };

  return (
    <div style={containerStyle}>
      
      {/* Inline Breadcrumbs and Short Description */}
      <div style={headerContainerStyle}>
        <div style={breadcrumbRowStyle}>
          <Link to={ROUTES.DASHBOARD} style={breadcrumbLinkStyle}>Home</Link>
          <span style={breadcrumbSeparatorStyle}>/</span>
          <Link to={ROUTES.DOCUMENTS} style={breadcrumbLinkStyle}>Documents</Link>
          <span style={breadcrumbSeparatorStyle}>/</span>
          <span style={{ color: "var(--text-primary)" }}>Generate Document</span>
        </div>
        <h3 style={pageTitleStyle}>Generate Document</h3>
        <p style={pageDescStyle}>Search context registries, configure templates rules, and synthesize legal briefs using AI co-investigation models.</p>
      </div>

      {showToast && (
        <div style={toastAlertStyle}>
          <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
          <span>{showToast}</span>
        </div>
      )}

      {/* Main split grid */}
      <div style={mainGridStyle}>
        
        {/* Left Column: Selection form fields */}
        <div style={leftColStyle}>
          <div className="glass-panel" style={formCardStyle}>
            <form onSubmit={handleGenerate} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              
              {/* Case Selection */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>SELECT TACTICAL CASE</label>
                <div style={inputContainerStyle}>
                  <Search size={16} color="#64748B" style={inputIconStyle} />
                  <select 
                    value={selectedCaseId} 
                    onChange={(e) => setSelectedCaseId(e.target.value)}
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                  >
                    <option value="CAS-402">CAS-402: Commercial Theft (Midtown)</option>
                    <option value="CAS-401">CAS-401: Securities Fraud (Vanguard)</option>
                  </select>
                </div>
              </div>

              {/* Case Meta Details Display */}
              <div style={caseMetaDisplayBoxStyle}>
                <div style={metaDetailRowStyle}>
                  <span style={metaLabelStyle}>Case Title:</span>
                  <span style={metaValueStyle}>{activeCase.title}</span>
                </div>
                <div style={metaDetailRowStyle}>
                  <span style={metaLabelStyle}>Assigned Officer:</span>
                  <span style={metaValueStyle}>{activeCase.io}</span>
                </div>
                <div style={metaDetailRowStyle}>
                  <span style={metaLabelStyle}>Police Station:</span>
                  <span style={metaValueStyle}>{activeCase.station}</span>
                </div>
              </div>

              {/* Document Type (Searchable Dropdown Mock) */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>DOCUMENT TYPE</label>
                <div style={inputContainerStyle}>
                  <FileText size={16} color="#3B82F6" style={inputIconStyle} />
                  <select 
                    value={selectedDocType}
                    onChange={(e) => setSelectedDocType(e.target.value)}
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                  >
                    {DOCUMENT_TYPES.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Template & Language Dropdowns */}
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>TRANSLATION LANGUAGE</label>
                  <div style={inputContainerStyle}>
                    <Globe size={16} color="#64748B" style={inputIconStyle} />
                    <select 
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      style={{ ...inputStyle, paddingLeft: "36px" }}
                    >
                      <option value="English">English (United States)</option>
                      <option value="Gujarati">Gujarati</option>
                      <option value="Hindi">Hindi (Official Draft)</option>
                    </select>
                  </div>
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>TEMPLATE LAYOUT RULES</label>
                  <div style={inputContainerStyle}>
                    <Layers size={16} color="#64748B" style={inputIconStyle} />
                    <select 
                      value={selectedTemplate}
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      style={{ ...inputStyle, paddingLeft: "36px" }}
                    >
                      <option value="Standard Federal">Standard Federal Format</option>
                      <option value="Precinct Form 4">Precinct Form 4 Command</option>
                      <option value="Legal Counsel Draft">Legal Counsel Draft</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* AI Options checklist */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>AI ASSISTANT OPTIONS</label>
                <div style={checkboxGridStyle}>
                  <label style={checkboxLabelStyle}>
                    <input 
                      type="checkbox" 
                      checked={aiImprove}
                      onChange={(e) => setAiImprove(e.target.checked)}
                      style={checkboxInputStyle}
                    />
                    Improve Writing Structure
                  </label>
                  
                  <label style={checkboxLabelStyle}>
                    <input 
                      type="checkbox" 
                      checked={aiSummarize}
                      onChange={(e) => setAiSummarize(e.target.checked)}
                      style={checkboxInputStyle}
                    />
                    Summarize Content
                  </label>

                  <label style={checkboxLabelStyle}>
                    <input 
                      type="checkbox" 
                      checked={aiReferences}
                      onChange={(e) => setAiReferences(e.target.checked)}
                      style={checkboxInputStyle}
                    />
                    Include Legal References
                  </label>

                  <label style={checkboxLabelStyle}>
                    <input 
                      type="checkbox" 
                      checked={aiTimeline}
                      onChange={(e) => setAiTimeline(e.target.checked)}
                      style={checkboxInputStyle}
                    />
                    Include Investigation Timeline
                  </label>
                </div>
              </div>

              {/* Generate Trigger */}
              <button 
                type="submit" 
                style={generateBtnStyle}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={16} style={spinnerStyle} />
                    SYNTHESIZING DOCUMENT DRAFT...
                  </>
                ) : (
                  <>
                    <Cpu size={16} style={{ marginRight: "6px" }} />
                    Draft Document
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

        {/* Right Column: Previews Sheet */}
        <div style={rightColStyle}>
          <div className="glass-panel" style={previewCardStyle}>
            <div style={panelHeaderStyle}>
              <span style={panelTitleStyle}>DOCUMENT PREVIEW PANEL</span>

            </div>

            {/* Notification alert banner */}
            {showSuccessAlert && (
              <div style={successAlertStyle}>
                <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0, marginRight: "8px" }} />
                <span>[IMMUTABLE LEDGER REGISTERED] Document compiled and stored.</span>
              </div>
            )}

            {previewContent ? (
              <>
                <div style={sheetContainerStyle}>
                  <h4 style={sheetTitleStyle}>{previewTitle}</h4>
                  <pre style={sheetPreStyle}>{previewContent}</pre>
                </div>
                
                {/* Actions row */}
                <div style={previewActionsStyle}>
                  <button style={btnActionSecondaryStyle} onClick={() => handleTriggerToast("Spooling print job to Precinct-7 layout printer...")}>
                    <Printer size={14} style={{ marginRight: "6px" }} /> Print Document
                  </button>
                  <button style={btnActionSecondaryStyle} onClick={() => handleTriggerToast("Compiling PDF draft... Download initialized.")}>
                    <Download size={14} style={{ marginRight: "6px" }} /> PDF
                  </button>
                  <button style={btnActionSecondaryStyle} onClick={() => handleTriggerToast("Formatting Word DOCX... Download initialized.")}>
                    <FileText size={14} style={{ marginRight: "6px" }} /> DOCX
                  </button>
                  <button style={btnActionSecondaryStyle} onClick={() => handleTriggerToast("Generated secure envelope link sharing token.")}>
                    <Share2 size={14} style={{ marginRight: "6px" }} /> Share
                  </button>
                </div>
              </>
            ) : (
              <div style={emptyPreviewStyle}>
                <FileCheck size={36} color="#475569" style={{ marginBottom: "12px" }} />
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748B" }}>No Document Compiled</span>
                <p style={{ fontSize: "11.5px", color: "#475569", margin: "4px 0 0 0" }}>Configure parameters on the left and click "Draft Document".</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 3. Recent Documents History table */}
      <div style={tableContainerStyle} className="glass-panel">
        <div style={tableHeaderTitleRowStyle}>
          <h4 style={{ margin: 0, fontSize: "13.5px", color: "var(--text-primary)" }}>Recent Documents Ledger</h4>
        </div>
        <table style={tableStyle}>
          <thead>
            <tr style={tableHeaderRowStyle}>
              <th style={thStyle}>DOCUMENT NAME</th>
              <th style={thStyle}>CASE ID</th>
              <th style={thStyle}>GENERATED BY</th>
              <th style={thStyle}>GENERATED DATE</th>
              <th style={thRightStyle}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {recentDocs.map((item, idx) => (
              <tr key={idx} style={tableRowStyle}>
                <td style={tdTitleStyle}>{item.name}</td>
                <td style={tdCaseIdStyle}>{item.caseId}</td>
                <td style={tdStyle}>{item.generatedBy}</td>
                <td style={tdTimeStyle}>{item.date}</td>
                <td style={tdRightStyle}>
                  <span style={{
                    ...badgeStyle,
                    color: item.status.includes("Filed") ? "#10B981" : "#3B82F6",
                    background: item.status.includes("Filed") ? "rgba(16, 185, 129, 0.08)" : "rgba(59, 130, 246, 0.08)"
                  }}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

const headerContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const breadcrumbRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "11px",
  color: "#64748B",
  marginBottom: "4px",
};

const breadcrumbLinkStyle: React.CSSProperties = {
  color: "#64748B",
  textDecoration: "none",
};

const breadcrumbSeparatorStyle: React.CSSProperties = {
  color: "#475569",
};

const pageTitleStyle: React.CSSProperties = {
  fontSize: "22px",
  fontWeight: "700",
  margin: 0,
  color: "var(--text-primary)",
};

const pageDescStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "var(--text-secondary)",
  margin: 0,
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

/* Grid Split */
const mainGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "25px",
  alignItems: "stretch",
};

const leftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const rightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const formCardStyle: React.CSSProperties = {
  padding: "25px",
  flex: 1,
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const inputContainerStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
};

const inputIconStyle: React.CSSProperties = {
  position: "absolute",
  left: "12px",
  pointerEvents: "none",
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
  cursor: "pointer",
};

/* Case Meta Display */
const caseMetaDisplayBoxStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  padding: "12px 16px",
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
};

const metaDetailRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: "12px",
};

const metaLabelStyle: React.CSSProperties = {
  color: "var(--text-muted)",
};

const metaValueStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "600",
};

const formRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
};

/* Checkboxes */
const checkboxGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px",
  marginTop: "4px",
};

const checkboxLabelStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  fontSize: "12px",
  color: "#94A3B8",
  cursor: "pointer",
  userSelect: "none",
};

const checkboxInputStyle: React.CSSProperties = {
  marginRight: "8px",
};

const generateBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px",
  fontWeight: "700",
  fontSize: "13px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const spinnerStyle: React.CSSProperties = {
  animation: "spin 1s linear infinite",
  marginRight: "8px",
};

/* Previews panel */
const previewCardStyle: React.CSSProperties = {
  padding: "25px",
  flex: 1,
  display: "flex",
  flexDirection: "column",
};

const panelHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "12px",
  marginBottom: "15px",
};

const panelTitleStyle: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
};

const previewBadgeStyle: React.CSSProperties = {
  fontSize: "9px",
  fontWeight: "700",
  color: "#06B6D4",
  background: "rgba(6, 182, 212, 0.08)",
  padding: "2px 6px",
  borderRadius: "4px",
};

const successAlertStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "10px 12px",
  background: "rgba(16, 185, 129, 0.05)",
  border: "1px solid rgba(16, 185, 129, 0.15)",
  borderRadius: "6px",
  fontSize: "11.5px",
  color: "#10B981",
  marginBottom: "15px",
};

const sheetContainerStyle: React.CSSProperties = {
  background: "var(--text-primary)",
  borderRadius: "6px",
  padding: "20px",
  boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
  flex: 1,
  overflowY: "auto",
  maxHeight: "360px",
};

const sheetTitleStyle: React.CSSProperties = {
  color: "#0F172A",
  margin: "0 0 12px 0",
  fontSize: "14px",
  fontWeight: "700",
  borderBottom: "1px solid rgba(0,0,0,0.06)",
  paddingBottom: "8px",
};

const sheetPreStyle: React.CSSProperties = {
  color: "#334155",
  fontFamily: "monospace",
  fontSize: "12px",
  lineHeight: "1.6",
  margin: 0,
  whiteSpace: "pre-wrap",
};

const previewActionsStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  marginTop: "15px",
  flexWrap: "wrap",
};

const btnActionSecondaryStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "8px 12px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
};

const emptyPreviewStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  flex: 1,
  padding: "40px 20px",
};

/* History Table */
const tableContainerStyle: React.CSSProperties = {
  width: "100%",
  overflowX: "auto",
};

const tableHeaderTitleRowStyle: React.CSSProperties = {
  padding: "16px 20px",
  borderBottom: "1px solid var(--border-color)",
  background: "rgba(255, 255, 255, 0.01)",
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
  background: "rgba(255, 255, 255, 0.005)",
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

const tdCaseIdStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#60A5FA",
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

const badgeStyle: React.CSSProperties = {
  padding: "2px 6px",
  borderRadius: "4px",
  fontSize: "10.5px",
  fontWeight: "700",
  display: "inline-block",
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


// Add standard keyframe spin inside document head
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .spin {
      animation: spin 1s linear infinite;
    }
    @media (max-width: 1024px) {
      div[style*="gridTemplateColumns: 1fr 1fr"] {
        grid-template-columns: 1fr !important;
        gap: 15px !important;
      }
    }
  `;
  document.head.appendChild(style);
}

export default Documents;
