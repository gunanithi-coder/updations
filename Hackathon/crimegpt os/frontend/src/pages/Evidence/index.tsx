import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Search, Eye, ArrowLeft, 
  Upload, FileText, Image, Film, File, Trash2, 
  Cpu, Info, ShieldCheck
} from "lucide-react";

interface EvidenceItem {
  id: string;
  caseId: string;
  title: string;
  type: "Image" | "PDF" | "Video" | "Audio" | "Document";
  uploadedBy: string;
  uploadDate: string;
  status: "Sealed" | "Verified" | "Tamper-Risk";
  fileSize: string;
  hash: string;
  custody: { time: string; action: string; officer: string }[];
}

const initialEvidence: EvidenceItem[] = [
  {
    id: "EV-902",
    caseId: "CAS-402",
    title: "cctv_footage_clp.mp4",
    type: "Video",
    uploadedBy: "INSP. ALEXANDER MILLS",
    uploadDate: "15-07-2026 18:02 UTC",
    status: "Sealed",
    fileSize: "42.5 MB",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    custody: [
      { time: "12-07-2026 03:45 UTC", action: "Scene CCTV memory drive seized", officer: "Officer Mills" },
      { time: "12-07-2026 06:12 UTC", action: "Transferred to Precinct secure storage", officer: "Depot Custodian" },
      { time: "15-07-2026 18:02 UTC", action: "Uploaded & sealed in CrimeGPT OS registry", officer: "Officer Mills" }
    ]
  },
  {
    id: "EV-901",
    caseId: "CAS-402",
    title: "deposition_log.pdf",
    type: "PDF",
    uploadedBy: "INSP. ALEXANDER MILLS",
    uploadDate: "14-07-2026 11:20 UTC",
    status: "Verified",
    fileSize: "1.2 MB",
    hash: "6e340b9c34f89d81d6d87e07aef0fdfdfbcde88a912e8311a2f90ea39c4d9a5b",
    custody: [
      { time: "13-07-2026 14:00 UTC", action: "Deposition statement recorded", officer: "INSP. MILLS" },
      { time: "14-07-2026 11:20 UTC", action: "PDF file generated and checksum cataloged", officer: "INSP. MILLS" }
    ]
  },
  {
    id: "EV-900",
    caseId: "CAS-398",
    title: "medical_abrasions_log.pdf",
    type: "Document",
    uploadedBy: "AGENT SOMERSET",
    uploadDate: "09-07-2026 02:45 UTC",
    status: "Sealed",
    fileSize: "3.4 MB",
    hash: "54b9d02e88cb1c998bfb4f9812ea20c5d72f90a2a5b6d5c6e8e8f812bb11082c",
    custody: [
      { time: "08-07-2026 23:55 UTC", action: "Medical scan log generated at Metro Clinic", officer: "Dr. Lanning" },
      { time: "09-07-2026 02:45 UTC", action: "Sealed file uploaded to transit repository", officer: "AGENT SOMERSET" }
    ]
  }
];

type ActiveView = "list" | "upload" | "details";

const Evidence: React.FC = () => {
  const [evidenceList, setEvidenceList] = useState<EvidenceItem[]>(initialEvidence);
  const [view, setView] = useState<ActiveView>("list");
  const [selectedItem, setSelectedItem] = useState<EvidenceItem | null>(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  
  // Upload Wizard states
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadCaseId, setUploadCaseId] = useState("CAS-402");
  const [uploadFileType, setUploadFileType] = useState<"Image" | "PDF" | "Video" | "Audio" | "Document">("PDF");

  const navigate = useNavigate();

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleStartUpload = () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const newItem: EvidenceItem = {
              id: `EV-${900 + evidenceList.length + 1}`,
              caseId: uploadCaseId,
              title: selectedFile.name,
              type: uploadFileType,
              uploadedBy: "INSP. ALEXANDER MILLS",
              uploadDate: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC",
              status: "Sealed",
              fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
              hash: "d8a23b9ca7e8b61c92a94f0e3d24c81fdfd88a12e8311a2f90ea39c4d9a5bcd2",
              custody: [
                { time: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC", action: "Sealed file uploaded to secure mainframe", officer: "INSP. MILLS" }
              ]
            };
            setEvidenceList(prevList => [newItem, ...prevList]);
            setIsUploading(false);
            setSelectedFile(null);
            setView("list");
          }, 600);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const filteredEvidence = evidenceList.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "All" || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case "Video": return <Film size={20} color="#A855F7" />;
      case "Image": return <Image size={20} color="#10B981" />;
      case "PDF": return <FileText size={20} color="#EF4444" />;
      default: return <File size={20} color="#3B82F6" />;
    }
  };

  return (
    <div style={containerStyle}>

      {/* ===================== LIST VIEW ===================== */}
      {view === "list" && (
        <>
          {/* Controls Panel */}
          <div style={controlsRowStyle} className="glass-panel">
            <div style={searchContainerStyle}>
              <Search size={16} color="#64748B" style={searchIconStyle} />
              <input
                type="text"
                placeholder="Search by ID, title, officer, case ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={searchInputStyle}
              />
            </div>

            <div style={filtersGroupStyle}>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={selectStyle}
              >
                <option value="All">All Types</option>
                <option value="Image">Image File</option>
                <option value="PDF">PDF Document</option>
                <option value="Video">Video Footage</option>
                <option value="Document">General Document</option>
              </select>

              <button style={uploadTriggerBtnStyle} onClick={() => setView("upload")}>
                <Upload size={16} style={{ marginRight: "6px" }} />
                Seal New Evidence
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div style={cardsGridStyle}>
            {filteredEvidence.map((item) => (
              <div key={item.id} className="glass-panel" style={evidenceCardStyle}>
                <div style={cardHeaderRowStyle}>
                  <span style={cardIdStyle}>{item.id}</span>
                  <span style={{
                    ...badgeStyle,
                    color: item.status === "Sealed" ? "#10B981" : "#3B82F6",
                    background: item.status === "Sealed" ? "rgba(16, 185, 129, 0.1)" : "rgba(59, 130, 246, 0.1)"
                  }}>
                    {item.status}
                  </span>
                </div>
                <div style={cardBodyStyle}>
                  <div style={cardIconContainerStyle}>
                    {getFileIcon(item.type)}
                  </div>
                  <div>
                    <h4 style={cardTitleStyle}>{item.title}</h4>
                    <div style={cardMetaTextStyle}>Case: <strong style={{ color: "#3B82F6" }}>{item.caseId}</strong></div>
                    <div style={cardMetaTextStyle}>Type: {item.type} // Size: {item.fileSize}</div>
                  </div>
                </div>
                <div style={cardFooterRowStyle}>
                  <span style={cardDateStyle}>Uploaded {item.uploadDate.split(" ")[0]}</span>
                  <button 
                    onClick={() => { setSelectedItem(item); setView("details"); }}
                    style={detailsBtnStyle}
                  >
                    <Eye size={12} style={{ marginRight: "4px" }} />
                    Inspect Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Table view */}
          <div style={tableContainerStyle} className="glass-panel">
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderRowStyle}>
                  <th style={thStyle}>EVIDENCE ID</th>
                  <th style={thStyle}>CASE ID</th>
                  <th style={thStyle}>FILE NAME</th>
                  <th style={thStyle}>TYPE</th>
                  <th style={thStyle}>UPLOADED BY</th>
                  <th style={thStyle}>DATE UPLOADED</th>
                  <th style={thStyle}>STATUS</th>
                  <th style={thRightStyle}>SYSTEM ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvidence.map((item) => (
                  <tr key={item.id} style={tableRowStyle}>
                    <td style={tdIdStyle}>{item.id}</td>
                    <td style={tdCaseIdStyle}>{item.caseId}</td>
                    <td style={tdTitleStyle}>{item.title}</td>
                    <td style={tdStyle}>{item.type}</td>
                    <td style={tdStyle}>{item.uploadedBy}</td>
                    <td style={tdTimeStyle}>{item.uploadDate}</td>
                    <td style={tdStyle}>
                      <span style={{
                        ...badgeStyle,
                        color: item.status === "Sealed" ? "#10B981" : "#3B82F6",
                        background: item.status === "Sealed" ? "rgba(16, 185, 129, 0.1)" : "rgba(59, 130, 246, 0.1)"
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={tdRightStyle}>
                      <button
                        onClick={() => { setSelectedItem(item); setView("details"); }}
                        style={tableActionBtnStyle}
                      >
                        <Eye size={12} style={{ marginRight: "4px" }} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ===================== UPLOAD VIEW ===================== */}
      {view === "upload" && (
        <div className="glass-panel" style={formCardStyle}>
          <div style={formHeaderStyle}>
            <div>
              <h3 style={{ margin: 0 }}>Seal Evidence Object</h3>
              <p style={{ color: "#94A3B8", fontSize: "12.5px", marginTop: "2px" }}>Drag files into the crypto-container for ingestion.</p>
            </div>
            <button style={backBtnStyle} onClick={() => setView("list")}>
              <ArrowLeft size={14} style={{ marginRight: "6px" }} /> Back
            </button>
          </div>

          <div style={uploadWorkspaceGridStyle}>
            {/* Left side upload parameters */}
            <div style={uploadFormColStyle}>
              <div style={formGroupStyle}>
                <label style={labelStyle}>ASSOCIATE TO CASE ID</label>
                <input
                  type="text"
                  value={uploadCaseId}
                  onChange={(e) => setUploadCaseId(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>EVIDENCE TYPE CATEGORY</label>
                <select 
                  value={uploadFileType} 
                  onChange={(e) => setUploadFileType(e.target.value as any)} 
                  style={inputStyle}
                >
                  <option value="Image">Image (JPEG, PNG)</option>
                  <option value="PDF">PDF Document</option>
                  <option value="Video">Video (MP4, MKV)</option>
                  <option value="Audio">Audio Tape (WAV, MP3)</option>
                  <option value="Document">General Document (TXT, DOCX)</option>
                </select>
              </div>
            </div>

            {/* Right side upload area */}
            <div style={uploadDropzoneColStyle}>
              <div 
                style={dropzoneAreaStyle}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleFileDrop}
              >
                <Upload size={32} color="#3B82F6" style={{ marginBottom: "15px" }} />
                <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>Drag & Drop tactical evidence files here</span>
                <span style={{ fontSize: "11px", color: "#64748B", margin: "4px 0 15px 0" }}>Maximum file size: 100MB</span>
                
                <input
                  type="file"
                  id="evidence-file-picker"
                  onChange={handleFileSelect}
                  style={{ display: "none" }}
                  disabled={isUploading}
                />
                <label htmlFor="evidence-file-picker" style={browseLabelBtnStyle}>
                  Browse Local Storage
                </label>
              </div>

              {/* Selected File Previews & Controls */}
              {selectedFile && (
                <div style={filePreviewCardStyle}>
                  <FileText size={20} color="#3B82F6" style={{ marginRight: "10px" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-primary)" }}>{selectedFile.name}</div>
                    <div style={{ fontSize: "11px", color: "#64748B" }}>{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB</div>
                  </div>
                  
                  {!isUploading && (
                    <button style={removeFileBtnStyle} onClick={() => setSelectedFile(null)}>
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              )}

              {/* Progress Bar indicator */}
              {isUploading && (
                <div style={progressContainerStyle}>
                  <div style={progressHeaderStyle}>
                    <span style={{ fontSize: "11px", fontWeight: "700" }}>SEALING FILE IN MAINFRAME...</span>
                    <span style={{ fontSize: "11px", fontFamily: "monospace" }}>{uploadProgress}%</span>
                  </div>
                  <div style={progressBarTrackStyle}>
                    <div style={{ ...progressBarFillStyle, width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              )}

              {/* Submit triggers */}
              {selectedFile && !isUploading && (
                <button style={uploadSubmitBtnStyle} onClick={handleStartUpload}>
                  Ingest & Seal File
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================== DETAILS VIEW ===================== */}
      {view === "details" && selectedItem && (
        <div style={detailsGridStyle}>
          {/* Left panel: Preview & metadata */}
          <div style={detailsLeftColStyle}>
            <div className="glass-panel" style={detailsHeaderCardStyle}>
              <div style={detailsHeaderTopRowStyle}>
                <div>
                  <span style={detailsBadgeIdStyle}>{selectedItem.id} // SECURE ENVELOPE</span>
                  <h3 style={detailsTitleStyle}>{selectedItem.title}</h3>
                </div>
                {/* OCR Trigger CTA */}
                {(selectedItem.type === "PDF" || selectedItem.type === "Document" || selectedItem.type === "Image") && (
                  <button 
                    style={ocrTriggerBtnStyle}
                    onClick={() => navigate(ROUTES.OCR)}
                  >
                    <Cpu size={14} style={{ marginRight: "6px" }} />
                    Run OCR Text Scan
                  </button>
                )}
              </div>

              {/* Cryptographic hash checksum info */}
              <div style={cryptoHashBoxStyle}>
                <ShieldCheck size={16} color="#10B981" style={{ flexShrink: 0 }} />
                <div>
                  <span style={cryptoLabelStyle}>IMMUTABLE REGISTRY SHA-256 SUM</span>
                  <code style={cryptoValueStyle}>{selectedItem.hash}</code>
                </div>
              </div>

              <div style={detailsDividerStyle}></div>

              {/* Specs grid */}
              <div style={metaGridStyle}>
                <div style={metaItemStyle}>
                  <span style={detailLabelStyle}>Uploaded By</span>
                  <span style={detailValueStyle}>{selectedItem.uploadedBy}</span>
                </div>
                <div style={metaItemStyle}>
                  <span style={detailLabelStyle}>Date Sealed</span>
                  <span style={detailValueStyle}>{selectedItem.uploadDate}</span>
                </div>
                <div style={metaItemStyle}>
                  <span style={detailLabelStyle}>File Size</span>
                  <span style={detailValueStyle}>{selectedItem.fileSize}</span>
                </div>
                <div style={metaItemStyle}>
                  <span style={detailLabelStyle}>Associated Case</span>
                  <Link to={ROUTES.CASES} style={{ ...detailValueStyle, color: "#3B82F6", textDecoration: "none" }}>{selectedItem.caseId}</Link>
                </div>
              </div>
            </div>

            {/* Custody timeline list */}
            <div className="glass-panel" style={{ padding: "25px" }}>
              <h4 style={{ margin: "0 0 15px 0", fontSize: "14px" }}>Chain of Custody Tracking Log</h4>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {selectedItem.custody.map((c, i) => (
                  <div key={i} style={custodyItemStyle}>
                    <div style={timelineIndicatorWrapperStyle}>
                      <div style={timelineDotStyle}></div>
                      {i < selectedItem.custody.length - 1 && <div style={timelineLineStyle}></div>}
                    </div>
                    <div style={timelineContentStyle}>
                      <div style={timelineHeaderStyle}>
                        <strong style={{ fontSize: "12px", color: "var(--text-primary)" }}>{c.action}</strong>
                        <span style={timelineTimeStyle}>{c.time}</span>
                      </div>
                      <span style={{ fontSize: "11px", color: "#94A3B8" }}>Officer In-Charge: {c.officer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel actions */}
          <div style={detailsRightColStyle}>
            <div className="glass-panel" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
              <button style={backBtnStyle} onClick={() => setView("list")}>
                <ArrowLeft size={14} style={{ marginRight: "6px" }} /> Return to Vault
              </button>
              
              <div style={dividerStyle}></div>

              <div style={disclaimerBoxStyle}>
                <Info size={14} color="#3B82F6" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span style={disclaimerTextStyle}>
                  SECUR-LOCK INDICATION: Evidence ledger logs are locked using SHA-256 keys. Unauthorized updates trigger administrative audit alarms.
                </span>
              </div>
            </div>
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

const uploadTriggerBtnStyle: React.CSSProperties = {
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

/* Cards */
const cardsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px",
};

const evidenceCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const cardHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const cardIdStyle: React.CSSProperties = {
  fontSize: "11px",
  fontFamily: "monospace",
  fontWeight: "700",
  color: "#3B82F6",
};

const cardBodyStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
  alignItems: "center",
};

const cardIconContainerStyle: React.CSSProperties = {
  width: "42px",
  height: "42px",
  borderRadius: "8px",
  background: "rgba(255, 255, 255, 0.02)",
  border: "1px solid var(--border-color)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: "0 0 4px 0",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: "180px",
};

const cardMetaTextStyle: React.CSSProperties = {
  fontSize: "11.5px",
  color: "var(--text-muted)",
};

const cardFooterRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "5px",
  borderTop: "1px solid rgba(255, 255, 255, 0.04)",
  paddingTop: "12px",
};

const cardDateStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
};

const detailsBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "var(--accent-blue-hover)",
  cursor: "pointer",
  fontSize: "11.5px",
  display: "flex",
  alignItems: "center",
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

const tdIdStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  fontWeight: "700",
  color: "#3B82F6",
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

const tableActionBtnStyle: React.CSSProperties = {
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

/* Form Layout styles */
const formCardStyle: React.CSSProperties = {
  padding: "30px",
};

const formHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  borderBottom: "1px solid var(--border-color)",
  paddingBottom: "15px",
  marginBottom: "20px",
};

const backBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "8px 14px",
  fontSize: "12.5px",
  fontWeight: "600",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
};

const uploadWorkspaceGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1.5fr",
  gap: "30px",
};

const uploadFormColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const uploadDropzoneColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const dropzoneAreaStyle: React.CSSProperties = {
  border: "2px dashed rgba(59, 130, 246, 0.3)",
  borderRadius: "8px",
  background: "rgba(7, 11, 19, 0.4)",
  padding: "40px 20px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  cursor: "pointer",
};

const browseLabelBtnStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "4px",
  padding: "8px 16px",
  fontSize: "12px",
  fontWeight: "600",
  cursor: "pointer",
};

const filePreviewCardStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "12px 16px",
  background: "rgba(16, 185, 129, 0.05)",
  border: "1px solid rgba(16, 185, 129, 0.15)",
  borderRadius: "6px",
};

const removeFileBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#EF4444",
  cursor: "pointer",
};

const progressContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  marginTop: "5px",
};

const progressHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  color: "#94A3B8",
};

const progressBarTrackStyle: React.CSSProperties = {
  height: "6px",
  background: "rgba(255, 255, 255, 0.05)",
  borderRadius: "3px",
  overflow: "hidden",
};

const progressBarFillStyle: React.CSSProperties = {
  height: "100%",
  backgroundColor: "var(--accent-blue)",
  borderRadius: "3px",
  transition: "width 0.2s ease",
};

const uploadSubmitBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px",
  fontWeight: "600",
  cursor: "pointer",
  width: "100%",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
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

/* Details Grid */
const detailsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2.2fr 1fr",
  gap: "25px",
  alignItems: "start",
};

const detailsLeftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const detailsRightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const detailsHeaderCardStyle: React.CSSProperties = {
  padding: "25px",
};

const detailsHeaderTopRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
};

const detailsBadgeIdStyle: React.CSSProperties = {
  fontSize: "11px",
  fontFamily: "monospace",
  fontWeight: "700",
  color: "#3B82F6",
};

const detailsTitleStyle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: "600",
  color: "var(--text-primary)",
  margin: "4px 0 0 0",
};

const ocrTriggerBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "8px 14px",
  fontWeight: "600",
  fontSize: "12px",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  boxShadow: "0 2px 6px var(--accent-blue-glow)",
};

const cryptoHashBoxStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
  background: "rgba(16, 185, 129, 0.05)",
  border: "1px solid rgba(16, 185, 129, 0.15)",
  borderRadius: "6px",
  padding: "12px",
  marginTop: "15px",
  alignItems: "center",
};

const cryptoLabelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "9px",
  fontWeight: "700",
  color: "#10B981",
  letterSpacing: "0.5px",
  marginBottom: "2px",
};

const cryptoValueStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-primary)",
  fontFamily: "monospace",
  wordBreak: "break-all",
};

const detailsDividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "15px 0",
};

const metaGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "15px",
};

const metaItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "3px",
};

const detailLabelStyle: React.CSSProperties = {
  color: "#64748B",
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.5px"
};

const detailValueStyle: React.CSSProperties = {
  color: "var(--text-primary)",
  fontWeight: "500",
  fontSize: "13.5px"
};

/* Timeline / Custody */
const custodyItemStyle: React.CSSProperties = {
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
  backgroundColor: "#3B82F6",
  marginTop: "5px",
  boxShadow: "0 0 6px #3B82F6",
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

const timelineTimeStyle: React.CSSProperties = {
  fontSize: "11px",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "12px 0",
};

const disclaimerBoxStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  background: "rgba(59, 130, 246, 0.05)",
  border: "1px solid rgba(59, 130, 246, 0.1)",
  borderRadius: "6px",
  padding: "10px",
};

const disclaimerTextStyle: React.CSSProperties = {
  fontSize: "9.5px",
  color: "#60A5FA",
  lineHeight: "1.4",
};

export default Evidence;
