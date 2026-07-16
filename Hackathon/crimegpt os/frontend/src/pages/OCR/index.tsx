import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  FileText, Cpu, Copy, Check, Download, 
  Upload, Scale, MessageSquare, Loader2
} from "lucide-react";

interface OCRDoc {
  fileName: string;
  confidence: string;
  originalPreview: string;
  extractedText: string;
  fileUrl?: string;
  fileType?: string;
}

const OCR_DOCUMENTS: Record<string, OCRDoc> = {
  "deposition_log.pdf": {
    fileName: "deposition_log.pdf",
    confidence: "98.4%",
    originalPreview: `DEPOSITION LOG RECORD // CONFIDENTIAL
Date: 13-07-2026 14:00 UTC
Operator: INSP. ALEXANDER MILLS
Subject: Markus Vance (Midtown Logistics)

VANCE: Arrived at the storefront at approximately 07:00 AM.
I immediately observed that the lock cylinder of the primary security
shutter had been clean-cut, likely using a cordless angle grinder.
VANCE: Inside the warehouse, Bay 4 was completely emptied.
All boxes containing L-series processor chips (approx. 120 units)
were missing. Valued around $12,500.`,
    extractedText: `DEPOSITION LOG RECORD // CONFIDENTIAL
Date: 13-07-2026 14:00 UTC
Operator: INSP. ALEXANDER MILLS
Subject: Markus Vance (Midtown Logistics)

VANCE: Arrived at the storefront at approximately 07:00 AM.
I immediately observed that the lock cylinder of the primary security
shutter had been clean-cut, likely using a cordless angle grinder.
VANCE: Inside the warehouse, Bay 4 was completely emptied.
All boxes containing L-series processor chips (approx. 120 units)
were missing. Valued around $12,500.`
  },
  "medical_abrasions_log.pdf": {
    fileName: "medical_abrasions_log.pdf",
    confidence: "95.6%",
    originalPreview: `METRO GENERAL CLINIC // CLINICAL EMERGENCY INTAKE
Date: 08-07-2026 23:55 UTC
Patient: James Dent
Admitting: Dr. Lanning

DIAGNOSTIC REPORT:
Patient presents with multiple contusions on left cheek and orbital area.
Consistent with blunt-force contact. Patient reports altercation at transit
subway station line A around 23:40 PM.
Treatment: Cold compress, anti-inflammatory prescription. No skeletal fracture detected.`,
    extractedText: `METRO GENERAL CLINIC // CLINICAL EMERGENCY INTAKE
Date: 08-07-2026 23:55 UTC
Patient: James Dent
Admitting: Dr. Lanning

DIAGNOSTIC REPORT:
Patient presents with multiple contusions on left cheek and orbital area.
Consistent with blunt-force contact. Patient reports altercation at transit
subway station line A around 23:40 PM.
Treatment: Cold compress, anti-inflammatory prescription. No skeletal fracture detected.`
  }
};

const OCRViewer: React.FC = () => {
  const [selectedDocKey, setSelectedDocKey] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [docData, setDocData] = useState<OCRDoc | null>(null);

  const navigate = useNavigate();

  const handleDocumentChange = (key: string) => {
    setSelectedDocKey(key);
    setDocData(OCR_DOCUMENTS[key] || OCR_DOCUMENTS["deposition_log.pdf"]);
    setCopied(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setDocData({
        fileName: file.name,
        confidence: "Pending Scan",
        originalPreview: "",
        extractedText: "Run scan to extract text from the newly added file...",
        fileUrl: url,
        fileType: file.type
      });
      setSelectedDocKey(file.name);
      setIsScanning(false);
      setCopied(false);
    }
  };

  const handleCopyText = () => {
    if (!docData) return;
    navigator.clipboard.writeText(docData.extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTriggerScan = () => {
    if (!docData) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 1200);
  };

  return (
    <div style={containerStyle}>
      
      {/* 1. Header Toolbar */}
      <div style={toolbarRowStyle} className="glass-panel">
        <div style={selectorContainerStyle}>
          <FileText size={16} color="#3B82F6" style={{ marginRight: "10px" }} />
          <span style={toolbarLabelStyle}>Active Document: {docData ? docData.fileName : "None"}</span>
        </div>

        <div style={toolbarActionsGroupStyle}>

          <button 
            style={scanBtnStyle}
            disabled={isScanning}
            onClick={handleTriggerScan}
          >
            {isScanning ? (
              <>
                <Loader2 size={14} style={spinnerStyle} />
                RUNNING SCAN...
              </>
            ) : (
              <>
                <Cpu size={14} style={{ marginRight: "6px" }} />
                Execute OCR Scan
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Main Content double-panel split */}
      <div style={splitGridStyle}>
        
        {/* Left Side: original document mockup preview */}
        <div style={leftPanelStyle} className="glass-panel">
          <div style={panelHeaderStyle}>
            <span style={panelTitleStyle}>ORIGINAL DOCUMENT PREVIEW</span>
            <span style={scannedModeLabelStyle}>SCANNED FLATBED VIEW</span>
          </div>

          <div style={scannedDocContainerStyle}>
            {!docData ? (
              <div style={emptyStateStyle}>
                <Upload size={32} color="#64748B" style={{ marginBottom: "10px" }} />
                <p>Please insert a file to preview and scan.</p>
              </div>
            ) : docData.fileUrl ? (
              docData.fileType?.startsWith("image/") ? (
                <img src={docData.fileUrl} alt="Preview" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
              ) : docData.fileType === "application/pdf" ? (
                <embed src={docData.fileUrl} type="application/pdf" width="100%" height="100%" />
              ) : (
                <iframe src={docData.fileUrl} style={{ width: "100%", height: "100%", border: "none", background: "white" }} title="Preview" />
              )
            ) : (
              <pre style={preDocStyle}>
                {docData.originalPreview}
              </pre>
            )}
          </div>
          
          <div style={{ marginTop: "15px", display: "flex", justifyContent: "flex-start" }}>
            <button 
              style={btnActionSecondaryStyle}
              onClick={() => document.getElementById('ocr-file-upload')?.click()}
            >
              <Upload size={14} style={{ marginRight: "6px" }} />
              Add File
              <input type="file" id="ocr-file-upload" style={{ display: "none" }} onChange={handleFileUpload} />
            </button>
          </div>
        </div>

        {/* Right Side: OCR outputs telemetry */}
        <div style={rightPanelStyle} className="glass-panel">
          <div style={panelHeaderStyle}>
            <span style={panelTitleStyle}>OCR TEXT EXTRACTOR</span>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={confidenceLabelStyle}>Confidence:</span>
              <span style={confidenceScoreStyle}>{docData ? docData.confidence : "N/A"}</span>
            </div>
          </div>

          <div style={extractedTextContainerStyle}>
            <textarea
              value={docData ? docData.extractedText : ""}
              onChange={(e) => docData && setDocData({ ...docData, extractedText: e.target.value })}
              style={textareaStyle}
              disabled={isScanning || !docData}
              placeholder="Extracted text will appear here..."
            />
          </div>

          <div style={ocrActionsRowStyle}>
            <button style={btnActionSecondaryStyle} onClick={handleCopyText}>
              {copied ? (
                <>
                  <Check size={14} color="#10B981" style={{ marginRight: "6px" }} />
                  Copied Extracted Text
                </>
              ) : (
                <>
                  <Copy size={14} style={{ marginRight: "6px" }} />
                  Copy Text
                </>
              )}
            </button>

            <button style={btnActionSecondaryStyle} title="Download text logs placeholder">
              <Download size={14} style={{ marginRight: "6px" }} />
              Download Text Logs
            </button>
          </div>
        </div>

      </div>


    </div>
  );
};

// CSS-in-JS Layout Styles matching modern glass navy UI
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const emptyStateStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  color: "#64748B",
  fontSize: "13px",
  fontWeight: "500",
  textAlign: "center"
};

const toolbarRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 20px",
  flexWrap: "wrap",
  gap: "15px",
};

const selectorContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
};

const toolbarLabelStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-secondary)",
  marginRight: "10px",
  fontWeight: "500",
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

const toolbarActionsGroupStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
};

const scanBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "8px 16px",
  fontWeight: "600",
  fontSize: "12.5px",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  boxShadow: "0 2px 6px var(--accent-blue-glow)",
};

const spinnerStyle: React.CSSProperties = {
  animation: "spin 1s linear infinite",
  marginRight: "6px",
};

/* Split Panels */
const splitGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1.1fr",
  gap: "20px",
  alignItems: "stretch",
  minHeight: "380px",
};

const leftPanelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  padding: "20px",
};

const rightPanelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  padding: "20px",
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

const scannedModeLabelStyle: React.CSSProperties = {
  fontSize: "9.5px",
  fontWeight: "700",
  color: "#94A3B8",
  background: "rgba(255,255,255,0.03)",
  padding: "2px 6px",
  borderRadius: "4px",
};

const scannedDocContainerStyle: React.CSSProperties = {
  flex: 1,
  background: "var(--text-primary)",
  borderRadius: "6px",
  padding: "20px",
  boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
  overflowY: "auto",
};

const preDocStyle: React.CSSProperties = {
  color: "#0F172A",
  fontFamily: "monospace",
  fontSize: "12.5px",
  lineHeight: "1.6",
  margin: 0,
  whiteSpace: "pre-wrap",
};

const confidenceLabelStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
};

const confidenceScoreStyle: React.CSSProperties = {
  fontSize: "11.5px",
  fontWeight: "700",
  color: "#10B981",
  background: "rgba(16, 185, 129, 0.1)",
  padding: "2px 6px",
  borderRadius: "4px",
};

const extractedTextContainerStyle: React.CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  marginBottom: "15px",
};

const textareaStyle: React.CSSProperties = {
  flex: 1,
  width: "100%",
  minHeight: "220px",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  fontSize: "13px",
  lineHeight: "1.6",
  fontFamily: "monospace",
  padding: "15px",
  outline: "none",
  resize: "none",
};

const ocrActionsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  justifyContent: "flex-end",
};

const btnActionSecondaryStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "12.5px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  transition: "all 0.2s ease",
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

export default OCRViewer;
