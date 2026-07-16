import React, { useState } from "react";
import type { Case } from "../../types/case";
import { 
  Search, Plus, ShieldAlert, Eye, Edit, ArrowUpDown, 
  ArrowLeft, ArrowRight, Download, CheckCircle2, 
  User, MapPin, FileText, Cpu, Scale, Paperclip
} from "lucide-react";

// Mock initial cases list data
const initialCases: Case[] = [
  {
    id: "CAS-402",
    firNumber: "FIR-2026-0922",
    title: "Commercial Theft: Midtown Warehouse",
    crimeType: "Theft",
    investigationOfficer: "INSP. ALEXANDER MILLS",
    policeStation: "Metro Command Unit - Precinct 7",
    priority: "High",
    status: "Active",
    lastUpdated: "15-07-2026 18:02 UTC",
    dateOfIncident: "12-07-2026 03:30",
    location: "450 5th Avenue, New York NY",
    description: "Forced entry into commercial storage facility. High-value electronics inventory reported missing.",
    victims: [
      { name: "MARKUS VANCE", phone: "+1 555-0199", nationalId: "NID-9011-A", statement: "Owner of Midtown Logistics. Arrived at 07:00 and saw lock cylinders cut." }
    ],
    accused: [
      { name: "SUSPECT UNKNOWN", phone: "N/A", statement: "Physical stature matches video vectors (approx 6ft, dark jacket)." }
    ],
    witnesses: [
      { name: "CLARA COOPER", phone: "+1 555-0182", nationalId: "NID-2234-C", statement: "Securities officer on street level. Heard drilling noise around 03:45." }
    ],
    attachments: ["cctv_footage_clp.mp4", "itemized_loss_sheet.xlsx"],
    history: [
      { time: "12-07-2026 06:12 UTC", operator: "Precinct dispatch", description: "FIR logged and cases files generated." },
      { time: "13-07-2026 10:15 UTC", operator: "INSP. MILLS", description: "Initial scene diagnostics report attached." },
      { time: "15-07-2026 18:02 UTC", operator: "INSP. MILLS", description: "Attached Item EV-902 (security footage hash) to Case ledger." }
    ]
  },
  {
    id: "CAS-401",
    firNumber: "FIR-2026-0811",
    title: "Securities Fraud: Vanguard Holdings",
    crimeType: "Financial Fraud",
    investigationOfficer: "ANALYST CHEN",
    policeStation: "Financial Crimes Division",
    priority: "Critical",
    status: "Pending",
    lastUpdated: "15-07-2026 15:30 UTC",
    dateOfIncident: "01-05-2026 09:00",
    location: "80 Pine St, New York NY",
    description: "Suspected accounting mismatch and wire routing anomalies targeting client investment deposits.",
    victims: [
      { name: "HAROLD GATES", phone: "+1 555-8902", statement: "Individual investor. Reported lack of payout vector response." }
    ],
    accused: [
      { name: "ARTHUR SHAW", phone: "+1 555-1234", statement: "Former Managing Partner at Vanguard. Has since ignored legal inquiries." }
    ],
    witnesses: [],
    attachments: ["wire_transfers_audit.pdf", "corporate_articles.pdf"],
    history: [
      { time: "10-07-2026 11:20 UTC", operator: "Chen", description: "Securities audit files imported." },
      { time: "15-07-2026 15:30 UTC", operator: "System cron", description: "Auto-escalated priority to Critical based on vector values." }
    ]
  },
  {
    id: "CAS-398",
    firNumber: "FIR-2026-0750",
    title: "Assault Case: Metro Subway Line A",
    crimeType: "Assault",
    investigationOfficer: "AGENT SOMERSET",
    policeStation: "Transit Security Division",
    priority: "Medium",
    status: "Closed",
    lastUpdated: "14-07-2026 09:30 UTC",
    dateOfIncident: "08-07-2026 23:45",
    location: "Penn Station Subway Platform",
    description: "Physical altercation between transit commuters on northbound Train A.",
    victims: [
      { name: "JAMES DENT", phone: "+1 555-3210", statement: "Sustained facial abrasions. Desired to file charges." }
    ],
    accused: [
      { name: "ROY BATTY", phone: "N/A", statement: "Detained at platform level by transit officers." }
    ],
    witnesses: [
      { name: "STEVEN COBB", phone: "+1 555-4567", statement: "Commuter in same subway car. Confirmed sequence of attack." }
    ],
    attachments: ["medical_abrasions_log.pdf", "transit_officer_statement.txt"],
    history: [
      { time: "09-07-2026 01:20 UTC", operator: "Transit Depot", description: "Accused booked and statement recorded." },
      { time: "14-07-2026 09:30 UTC", operator: "AGENT SOMERSET", description: "Case resolved and archived. Defendant plead guilty." }
    ]
  }
];

type ActiveView = "list" | "create" | "details" | "edit";

const Cases: React.FC = () => {
  const [casesList, setCasesList] = useState<Case[]>(initialCases);
  const [view, setView] = useState<ActiveView>("list");
  
  // Selection details
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [editCaseId, setEditCaseId] = useState<string | null>(null);

  // Search & Filter List States
  const [searchQuery, setSearchQuery] = useState("");
  const [crimeFilter, setCrimeFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  
  // Sort State
  const [sortField, setSortField] = useState<keyof Case>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Export indicator
  const [showExportSuccess, setShowExportSuccess] = useState(false);

  // Multi-step Form Wizard States (Step 1, 2, 3)
  const [currentStep, setCurrentStep] = useState(1);
  const [formError, setFormError] = useState("");
  
  // Create / Edit Input States
  const [title, setTitle] = useState("");
  const [firNumber, setFirNumber] = useState("");
  const [crimeType, setCrimeType] = useState("Theft");
  const [io, setIo] = useState("INSP. ALEXANDER MILLS");
  const [policeStation, setPoliceStation] = useState("Metro Command Unit - Precinct 7");
  const [priority, setPriority] = useState<"Critical" | "High" | "Medium" | "Low">("Medium");
  const [status, setStatus] = useState<"Active" | "Closed" | "Pending">("Active");
  const [dateOfIncident, setDateOfIncident] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  // People
  const [victimName, setVictimName] = useState("");
  const [victimPhone, setVictimPhone] = useState("");
  const [accusedName, setAccusedName] = useState("");
  const [accusedPhone, setAccusedPhone] = useState("");
  const [witnessName, setWitnessName] = useState("");
  const [witnessPhone, setWitnessPhone] = useState("");

  // Attachments
  const [attachmentsText, setAttachmentsText] = useState("");

  // Details View Tab State
  const [detailsTab, setDetailsTab] = useState<"summary" | "timeline" | "people" | "evidence" | "ai">("summary");

  // Trigger export CSV
  const handleExportCSV = () => {
    setShowExportSuccess(true);
    setTimeout(() => setShowExportSuccess(false), 3000);
  };

  // Sorting Handler
  const handleSort = (field: keyof Case) => {
    const isAsc = sortField === field && sortDirection === "asc";
    setSortDirection(isAsc ? "desc" : "asc");
    setSortField(field);
  };


  // Open Edit Form
  const triggerEditView = (c: Case) => {
    setEditCaseId(c.id);
    setTitle(c.title);
    setFirNumber(c.firNumber);
    setCrimeType(c.crimeType);
    setIo(c.investigationOfficer);
    setPoliceStation(c.policeStation);
    setPriority(c.priority);
    setStatus(c.status);
    setDateOfIncident(c.dateOfIncident);
    setLocation(c.location);
    setDescription(c.description);
    
    // involved parties
    setVictimName(c.victims[0]?.name || "");
    setVictimPhone(c.victims[0]?.phone || "");
    setAccusedName(c.accused[0]?.name || "");
    setAccusedPhone(c.accused[0]?.phone || "");
    setWitnessName(c.witnesses[0]?.name || "");
    setWitnessPhone(c.witnesses[0]?.phone || "");

    setAttachmentsText(c.attachments.join(", "));
    setFormError("");
    setCurrentStep(1);
    setView("edit");
  };

  // Save Case Edit Form
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim() || !firNumber.trim() || !description.trim()) {
      setFormError("Basic information and description fields must be completed.");
      return;
    }

    setCasesList(prev => 
      prev.map(c => {
        if (c.id === editCaseId) {
          const updatedCase: Case = {
            ...c,
            title: title.trim(),
            firNumber: firNumber.trim(),
            crimeType: crimeType,
            investigationOfficer: io,
            policeStation: policeStation,
            priority: priority,
            status: status,
            dateOfIncident: dateOfIncident,
            location: location.trim(),
            description: description.trim(),
            victims: victimName.trim() ? [{ name: victimName.trim().toUpperCase(), phone: victimPhone }] : [],
            accused: accusedName.trim() ? [{ name: accusedName.trim().toUpperCase(), phone: accusedPhone }] : [],
            witnesses: witnessName.trim() ? [{ name: witnessName.trim().toUpperCase(), phone: witnessPhone }] : [],
            attachments: attachmentsText.split(",").map(s => s.trim()).filter(Boolean),
            lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC"
          };
          
          // If details is viewing, update it too
          if (selectedCase?.id === editCaseId) {
            setSelectedCase(updatedCase);
          }
          return updatedCase;
        }
        return c;
      })
    );
    setView("list");
  };

  // Reset Create Form
  const triggerCreateView = () => {
    setTitle("");
    setFirNumber("");
    setCrimeType("Theft");
    setIo("INSP. ALEXANDER MILLS");
    setPoliceStation("Metro Command Unit - Precinct 7");
    setPriority("Medium");
    setStatus("Active");
    setDateOfIncident("");
    setLocation("");
    setDescription("");
    setVictimName("");
    setVictimPhone("");
    setAccusedName("");
    setAccusedPhone("");
    setWitnessName("");
    setWitnessPhone("");
    setAttachmentsText("");
    setFormError("");
    setCurrentStep(1);
    setView("create");
  };

  // Create Case Submit Wizard
  const handleCreateCase = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (currentStep < 3) {
      // Validate inputs depending on step
      if (currentStep === 1) {
        if (!title.trim() || !firNumber.trim()) {
          setFormError("Title and FIR parameters are required.");
          return;
        }
      }
      setCurrentStep(prev => prev + 1);
      return;
    }

    // Final Submission
    const maxIdNumber = Math.max(...casesList.map(c => parseInt(c.id.split("-")[1])), 0);
    const newId = `CAS-${String(maxIdNumber + 1).padStart(3, "0")}`;

    const newCase: Case = {
      id: newId,
      firNumber: firNumber.trim(),
      title: title.trim(),
      crimeType: crimeType,
      investigationOfficer: io,
      policeStation: policeStation,
      priority: priority,
      status: status,
      lastUpdated: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC",
      dateOfIncident: dateOfIncident || "Unknown",
      location: location.trim() || "Precinct Mainframe",
      description: description.trim(),
      victims: victimName.trim() ? [{ name: victimName.trim().toUpperCase(), phone: victimPhone }] : [],
      accused: accusedName.trim() ? [{ name: accusedName.trim().toUpperCase(), phone: accusedPhone }] : [],
      witnesses: witnessName.trim() ? [{ name: witnessName.trim().toUpperCase(), phone: witnessPhone }] : [],
      attachments: attachmentsText.split(",").map(s => s.trim()).filter(Boolean),
      history: [
        { 
          time: new Date().toISOString().replace("T", " ").substring(0, 16) + " UTC", 
          operator: io.split(" ")[1] || "SYSTEM", 
          description: "FIR logged and cases files generated." 
        }
      ]
    };

    setCasesList(prev => [newCase, ...prev]);
    setView("list");
  };

  // Filter & Search Logic
  const filteredCases = casesList.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.firNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.crimeType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.investigationOfficer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCrime = crimeFilter === "All" || c.crimeType === crimeFilter;
    const matchesPriority = priorityFilter === "All" || c.priority === priorityFilter;
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesCrime && matchesPriority && matchesStatus;
  });

  // Sort Logic
  const sortedCases = [...filteredCases].sort((a, b) => {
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

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedCases.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedCases.length / itemsPerPage);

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
                placeholder="Search by ID, FIR, Title, Crime Type, IO..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                style={searchInputStyle}
              />
            </div>

            <div style={filtersGroupStyle}>
              <select
                value={crimeFilter}
                onChange={(e) => { setCrimeFilter(e.target.value); setCurrentPage(1); }}
                style={selectStyle}
              >
                <option value="All">All Crime Types</option>
                <option value="Theft">Theft</option>
                <option value="Financial Fraud">Financial Fraud</option>
                <option value="Assault">Assault</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
                style={selectStyle}
              >
                <option value="All">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                style={selectStyle}
              >
                <option value="All">All States</option>
                <option value="Active">Active Case</option>
                <option value="Pending">Pending File</option>
                <option value="Closed">Closed Case</option>
              </select>

              <button style={actionBtnIconStyle} onClick={handleExportCSV} title="Export CSV Report">
                <Download size={16} />
              </button>

              <button style={createBtnStyle} onClick={triggerCreateView}>
                <Plus size={16} style={{ marginRight: "6px" }} />
                Initialize Case File
              </button>
            </div>
          </div>

          {/* Export Toast Alert */}
          {showExportSuccess && (
            <div style={exportAlertSuccessStyle}>
              <CheckCircle2 size={16} style={{ marginRight: "8px" }} />
              <span>CSV Log export compiled. <strong>CRIMEGPT_CASES_REPORT.csv</strong> generated.</span>
            </div>
          )}

          {/* Main Grid Data Table */}
          <div style={tableContainerStyle} className="glass-panel">
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderRowStyle}>
                  <th style={thStyle} onClick={() => handleSort("id")}>
                    CASE ID <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle} onClick={() => handleSort("firNumber")}>
                    FIR NUMBER <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle} onClick={() => handleSort("title")}>
                    CASE TITLE <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle} onClick={() => handleSort("crimeType")}>
                    CRIME TYPE <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle}>INVESTIGATION OFFICER</th>
                  <th style={thStyle}>POLICE STATION</th>
                  <th style={thStyle} onClick={() => handleSort("priority")}>
                    PRIORITY <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle} onClick={() => handleSort("status")}>
                    STATUS <ArrowUpDown size={10} style={{ marginLeft: "4px" }} />
                  </th>
                  <th style={thStyle}>LAST UPDATED</th>
                  <th style={thRightStyle}>SYSTEM ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((c) => (
                    <tr key={c.id} style={tableRowStyle}>
                      <td style={tdIdStyle}>{c.id}</td>
                      <td style={tdFirStyle}>{c.firNumber}</td>
                      <td style={tdTitleStyle}>{c.title}</td>
                      <td style={tdStyle}>{c.crimeType}</td>
                      <td style={tdStyle}>{c.investigationOfficer}</td>
                      <td style={tdStyle}>{c.policeStation}</td>
                      <td style={tdStyle}>
                        <span style={{
                          ...badgeStyle,
                          color: c.priority === "Critical" ? "#EF4444" : c.priority === "High" ? "#F59E0B" : c.priority === "Medium" ? "#3B82F6" : "#64748B",
                          background: c.priority === "Critical" ? "rgba(239, 68, 68, 0.1)" : c.priority === "High" ? "rgba(245, 158, 11, 0.1)" : c.priority === "Medium" ? "rgba(59, 130, 246, 0.1)" : "rgba(255,255,255,0.03)"
                        }}>
                          {c.priority}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          ...badgeStyle,
                          color: c.status === "Active" ? "#10B981" : c.status === "Pending" ? "#F59E0B" : "#64748B",
                          background: c.status === "Active" ? "rgba(16, 185, 129, 0.1)" : c.status === "Pending" ? "rgba(245, 158, 11, 0.1)" : "rgba(255,255,255,0.02)"
                        }}>
                          {c.status}
                        </span>
                      </td>
                      <td style={tdTimeStyle}>{c.lastUpdated}</td>
                      <td style={tdRightStyle}>
                        <div style={actionsRowStyle}>
                          <button
                            onClick={() => { setSelectedCase(c); setDetailsTab("summary"); setView("details"); }}
                            style={tableActionBtnStyle}
                            title="Inspect Detailed Timeline"
                          >
                            <Eye size={12} style={{ marginRight: "4px" }} />
                            View
                          </button>
                          <button
                            onClick={() => triggerEditView(c)}
                            style={tableActionBtnStyle}
                            title="Edit Case Information"
                          >
                            <Edit size={12} style={{ marginRight: "4px" }} />
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} style={noResultsStyle}>
                      <ShieldAlert size={24} color="#64748B" style={{ marginBottom: "8px" }} />
                      <div>No active case files matched filters.</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer Row */}
          {totalPages > 1 && (
            <div style={paginationRowStyle}>
              <span style={{ color: "#64748B", fontSize: "12px" }}>
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedCases.length)} of {sortedCases.length} records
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
        </>
      )}

      {/* ===================== WIZARD CREATE VIEW ===================== */}
      {view === "create" && (
        <div className="glass-panel" style={formCardStyle}>
          {/* Header */}
          <div style={formHeaderStyle}>
            <div>
              <h3 style={{ margin: 0 }}>Register New Case Ledger File</h3>
              <p style={{ color: "#94A3B8", fontSize: "12.5px", marginTop: "2px" }}>Complete the multi-step tactical diagnostics wizard.</p>
            </div>
            <button style={backBtnLinkStyle} onClick={() => setView("list")}>
              <ArrowLeft size={14} style={{ marginRight: "6px" }} /> Back to Registry
            </button>
          </div>

          {/* Form Wizard Progress Tabs Indicator */}
          <div style={wizardIndicatorRowStyle}>
            <div style={{ ...wizardStepItemStyle, borderBottom: currentStep >= 1 ? "2px solid #3B82F6" : "2px solid rgba(255,255,255,0.05)", color: currentStep >= 1 ? "var(--text-primary)" : "#64748B" }}>
              STEP 1: BASIC & FIR INFO
            </div>
            <div style={{ ...wizardStepItemStyle, borderBottom: currentStep >= 2 ? "2px solid #3B82F6" : "2px solid rgba(255,255,255,0.05)", color: currentStep >= 2 ? "var(--text-primary)" : "#64748B" }}>
              STEP 2: INVOLVED PARTIES
            </div>
            <div style={{ ...wizardStepItemStyle, borderBottom: currentStep >= 3 ? "2px solid #3B82F6" : "2px solid rgba(255,255,255,0.05)", color: currentStep >= 3 ? "var(--text-primary)" : "#64748B" }}>
              STEP 3: LOCATION & UPLOADS
            </div>
          </div>

          {formError && (
            <div style={errorBannerStyle}>
              <ShieldAlert size={16} style={{ marginRight: "6px", flexShrink: 0 }} />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleCreateCase} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            {/* Step 1 Fields */}
            {currentStep === 1 && (
              <div style={formSectionStyle}>
                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 2 }}>
                    <label style={labelStyle}>CASE TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Commercial Burglary: Sector 4"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>FIR REGISTRATION NUMBER</label>
                    <input
                      type="text"
                      placeholder="e.g. FIR-2026-0034"
                      value={firNumber}
                      onChange={(e) => setFirNumber(e.target.value)}
                      style={inputStyle}
                      required
                    />
                  </div>
                </div>

                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>CRIME TYPE CATEGORY</label>
                    <select value={crimeType} onChange={(e) => setCrimeType(e.target.value)} style={inputStyle}>
                      <option value="Theft">Theft</option>
                      <option value="Financial Fraud">Financial Fraud</option>
                      <option value="Assault">Assault</option>
                      <option value="Other Felony">Other Felony</option>
                    </select>
                  </div>

                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>SECURITY PRIORITY LEVEL</label>
                    <select value={priority} onChange={(e) => setPriority(e.target.value as any)} style={inputStyle}>
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>CURRENT CASE STATUS</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value as any)} style={inputStyle}>
                      <option value="Active">Active Case</option>
                      <option value="Pending">Pending File</option>
                      <option value="Closed">Closed Case</option>
                    </select>
                  </div>
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>CASE INCIDENT DESCRIPTION SUMMARY</label>
                  <textarea
                    placeholder="Provide chronological breakdown of reports..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ ...inputStyle, minHeight: "100px", resize: "none" }}
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 2 Fields */}
            {currentStep === 2 && (
              <div style={formSectionStyle}>
                <div style={partiesHeaderRowStyle}>
                  <User size={16} color="#3B82F6" />
                  <strong style={{ fontSize: "13px" }}>Victim / Complaint Party Details</strong>
                </div>
                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1.5 }}>
                    <label style={labelStyle}>VICTIM FULL NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. JOHN DOE"
                      value={victimName}
                      onChange={(e) => setVictimName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>SECURE CONTACT PHONE</label>
                    <input
                      type="text"
                      placeholder="+1 555-0100"
                      value={victimPhone}
                      onChange={(e) => setVictimPhone(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={partiesHeaderRowStyle}>
                  <User size={16} color="#EF4444" />
                  <strong style={{ fontSize: "13px" }}>Accused / Suspect Details</strong>
                </div>
                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1.5 }}>
                    <label style={labelStyle}>SUSPECT NAME / ALIAS</label>
                    <input
                      type="text"
                      placeholder="e.g. SUSPECT UNKNOWN or ROY BATTY"
                      value={accusedName}
                      onChange={(e) => setAccusedName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>CONTACT / IDENTIFYING INFO</label>
                    <input
                      type="text"
                      placeholder="e.g. Height 6ft, tattoos"
                      value={accusedPhone}
                      onChange={(e) => setAccusedPhone(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={partiesHeaderRowStyle}>
                  <User size={16} color="#10B981" />
                  <strong style={{ fontSize: "13px" }}>Witness Details</strong>
                </div>
                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1.5 }}>
                    <label style={labelStyle}>WITNESS FULL NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. CLARA COOPER"
                      value={witnessName}
                      onChange={(e) => setWitnessName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>CONTACT SECURE PHONE</label>
                    <input
                      type="text"
                      placeholder="+1 555-0299"
                      value={witnessPhone}
                      onChange={(e) => setWitnessPhone(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 Fields */}
            {currentStep === 3 && (
              <div style={formSectionStyle}>
                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>DATE & TIME OF INCIDENT</label>
                    <input
                      type="text"
                      placeholder="e.g. 12-07-2026 03:30"
                      value={dateOfIncident}
                      onChange={(e) => setDateOfIncident(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 2.5 }}>
                    <label style={labelStyle}>CRIME SCENE LOCATION ADDR</label>
                    <input
                      type="text"
                      placeholder="e.g. Penn Station Platform A, NY"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={formRowStyle}>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>ASSIGNED INVESTIGATION OFFICER</label>
                    <input
                      type="text"
                      value={io}
                      onChange={(e) => setIo(e.target.value)}
                      style={inputStyle}
                      required
                    />
                  </div>
                  <div style={{ ...formGroupStyle, flex: 1 }}>
                    <label style={labelStyle}>TACTICAL PRECINCT STATION</label>
                    <input
                      type="text"
                      value={policeStation}
                      onChange={(e) => setPoliceStation(e.target.value)}
                      style={inputStyle}
                      required
                    />
                  </div>
                </div>

                <div style={formGroupStyle}>
                  <label style={labelStyle}>FILE ATTACHMENTS (COMMA SEPARATED)</label>
                  <div style={inputContainerStyle}>
                    <Paperclip size={16} color="#64748B" style={inputIconStyle} />
                    <input
                      type="text"
                      placeholder="e.g. cctv_footage.mp4, transfer_logs.pdf"
                      value={attachmentsText}
                      onChange={(e) => setAttachmentsText(e.target.value)}
                      style={{ ...inputStyle, paddingLeft: "36px" }}
                    />
                  </div>
                  <span style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>Separate multiple file logs by commas.</span>
                </div>
              </div>
            )}

            {/* Actions Row */}
            <div style={formActionsRowStyle}>
              {currentStep > 1 && (
                <button 
                  type="button" 
                  onClick={() => setCurrentStep(prev => prev - 1)} 
                  style={wizardBackBtnStyle}
                >
                  Previous Step
                </button>
              )}
              <button type="submit" style={wizardSubmitBtnStyle}>
                {currentStep < 3 ? "Next step" : "Create Case File"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===================== DETAIL VIEW ===================== */}
      {view === "details" && selectedCase && (
        <div style={detailsGridStyle}>
          {/* Left Column: Details Cards */}
          <div style={detailsLeftColStyle}>
            <div className="glass-panel" style={detailsHeaderCardStyle}>
              <div style={detailsHeaderTopRowStyle}>
                <div>
                  <span style={detailsBadgeIdStyle}>{selectedCase.id} // {selectedCase.firNumber}</span>
                  <h3 style={detailsTitleStyle}>{selectedCase.title}</h3>
                </div>
                <button style={inspectBtnStyle} onClick={() => triggerEditView(selectedCase)}>
                  <Edit size={12} style={{ marginRight: "4px" }} />
                  Edit File
                </button>
              </div>

              <div style={detailsDividerStyle}></div>

              <div style={detailsMetaGridStyle}>
                <div style={metaDetailItemStyle}>
                  <span style={detailLabelStyle}>Crime Category</span>
                  <span style={detailValueStyle}>{selectedCase.crimeType}</span>
                </div>
                <div style={metaDetailItemStyle}>
                  <span style={detailLabelStyle}>Assigned IO</span>
                  <span style={detailValueStyle}>{selectedCase.investigationOfficer}</span>
                </div>
                <div style={metaDetailItemStyle}>
                  <span style={detailLabelStyle}>Incident Date</span>
                  <span style={detailValueStyle}>{selectedCase.dateOfIncident}</span>
                </div>
                <div style={metaDetailItemStyle}>
                  <span style={detailLabelStyle}>Precinct Station</span>
                  <span style={detailValueStyle}>{selectedCase.policeStation}</span>
                </div>
              </div>

              <div style={metaDetailFullWidthItemStyle}>
                <span style={detailLabelStyle}>Scene Location Address</span>
                <span style={{ ...detailValueStyle, display: "flex", alignItems: "center", gap: "4px", marginTop: "2px" }}>
                  <MapPin size={12} color="#EF4444" />
                  {selectedCase.location}
                </span>
              </div>
            </div>

            {/* Tab Controllers */}
            <div style={tabsRowStyle}>
              <button 
                onClick={() => setDetailsTab("summary")}
                style={{ ...tabBtnStyle, borderBottom: detailsTab === "summary" ? "2px solid #3B82F6" : "2px solid transparent", color: detailsTab === "summary" ? "var(--text-primary)" : "#94A3B8" }}
              >
                Case Summary
              </button>
              <button 
                onClick={() => setDetailsTab("people")}
                style={{ ...tabBtnStyle, borderBottom: detailsTab === "people" ? "2px solid #3B82F6" : "2px solid transparent", color: detailsTab === "people" ? "var(--text-primary)" : "#94A3B8" }}
              >
                Involved Parties
              </button>

              <button 
                onClick={() => setDetailsTab("timeline")}
                style={{ ...tabBtnStyle, borderBottom: detailsTab === "timeline" ? "2px solid #3B82F6" : "2px solid transparent", color: detailsTab === "timeline" ? "var(--text-primary)" : "#94A3B8" }}
              >
                Operational Timeline
              </button>
              <button 
                onClick={() => setDetailsTab("ai")}
                style={{ ...tabBtnStyle, borderBottom: detailsTab === "ai" ? "2px solid #3B82F6" : "2px solid transparent", color: detailsTab === "ai" ? "var(--text-primary)" : "#94A3B8" }}
              >
                AI & Legal Analysis
              </button>
            </div>

            {/* Tab Body */}
            <div className="glass-panel" style={{ padding: "25px", minHeight: "220px" }}>
              {detailsTab === "summary" && (
                <div>
                  <h4 style={{ marginBottom: "10px", fontSize: "14px" }}>Case Description & Objectives</h4>
                  <p style={summaryTextDescStyle}>{selectedCase.description}</p>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
                    <h4 style={{ fontSize: "14px", marginBottom: "5px" }}>Sealed Case Attachments</h4>
                    {selectedCase.attachments.length > 0 ? (
                      selectedCase.attachments.map((file, i) => (
                        <div key={i} style={fileRowStyle}>
                          <FileText size={16} color="#3B82F6" style={{ marginRight: "10px" }} />
                          <span style={{ fontFamily: "monospace", fontSize: "13px" }}>{file}</span>
                          <span style={fileSizeTagStyle}>SECURE LOG</span>
                        </div>
                      ))
                    ) : <span style={noDataStyle}>No media files attached.</span>}
                  </div>
                </div>
              )}

              {detailsTab === "people" && (
                <div style={peopleListContainerStyle}>
                  {/* Victims */}
                  <div>
                    <h5 style={peopleGroupTitleStyle}>VICTIMS / COMPLAINANTS</h5>
                    {selectedCase.victims.length > 0 ? (
                      selectedCase.victims.map((v, i) => (
                        <div key={i} style={personCardStyle}>
                          <strong>{v.name}</strong>
                          <div style={{ color: "#94A3B8", fontSize: "11px", marginTop: "2px" }}>Contact: {v.phone} // ID: {v.nationalId || "N/A"}</div>
                          {v.statement && <p style={statementTextStyle}>"{v.statement}"</p>}
                        </div>
                      ))
                    ) : <span style={noDataStyle}>No victims declared.</span>}
                  </div>

                  {/* Accused */}
                  <div>
                    <h5 style={peopleGroupTitleStyle}>ACCUSED / SUSPECTS</h5>
                    {selectedCase.accused.length > 0 ? (
                      selectedCase.accused.map((a, i) => (
                        <div key={i} style={personCardStyle}>
                          <strong>{a.name}</strong>
                          <div style={{ color: "#94A3B8", fontSize: "11px", marginTop: "2px" }}>Contact: {a.phone}</div>
                          {a.statement && <p style={statementTextStyle}>Notes: {a.statement}</p>}
                        </div>
                      ))
                    ) : <span style={noDataStyle}>No suspects declared.</span>}
                  </div>

                  {/* Witnesses */}
                  <div>
                    <h5 style={peopleGroupTitleStyle}>WITNESSES</h5>
                    {selectedCase.witnesses.length > 0 ? (
                      selectedCase.witnesses.map((w, i) => (
                        <div key={i} style={personCardStyle}>
                          <strong>{w.name}</strong>
                          <div style={{ color: "#94A3B8", fontSize: "11px", marginTop: "2px" }}>Contact: {w.phone} // ID: {w.nationalId || "N/A"}</div>
                          {w.statement && <p style={statementTextStyle}>"{w.statement}"</p>}
                        </div>
                      ))
                    ) : <span style={noDataStyle}>No witnesses declared.</span>}
                  </div>
                </div>
              )}



              {detailsTab === "timeline" && (
                <div style={{ display: "flex", flexDirection: "column", marginTop: "5px" }}>
                  {selectedCase.history.map((h, i) => (
                    <div key={i} style={detailsTimelineItemStyle}>
                      <div style={timelineIndicatorWrapperStyle}>
                        <div style={timelineDotStyle}></div>
                        {i < selectedCase.history.length - 1 && <div style={timelineLineStyle}></div>}
                      </div>
                      <div style={timelineContentStyle}>
                        <div style={timelineHeaderStyle}>
                          <strong style={{ fontSize: "12px", color: "var(--text-primary)" }}>{h.operator}</strong>
                          <span style={timelineTimeStyle}>{h.time}</span>
                        </div>
                        <p style={timelineDescStyle}>{h.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {detailsTab === "ai" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {/* AI Analysis Placeholder */}
                  <div style={placeholderCardStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <Cpu size={18} color="#06B6D4" />
                      <strong style={{ fontSize: "13px" }}>AI Case Linkage Report</strong>
                    </div>
                    <p style={placeholderTextDescStyle}>
                      [AI ANALYSIS QUEUE] Linkage check pending. The model will analyze crime location vectors, suspect physical matches, and compare them against historical incident databases to identify potential serial linkages once backend integrations are live.
                    </p>
                  </div>

                  {/* Legal Suggestions Placeholder */}
                  <div style={placeholderCardStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <Scale size={18} color="#EAB308" />
                      <strong style={{ fontSize: "13px" }}>Legal Charging Suggestions</strong>
                    </div>
                    <p style={placeholderTextDescStyle}>
                      [LEGAL CORE] Statutory charging recommendations will populate here automatically. System will match crime details against NY Penal Law guidelines to draft recommended charge counts (such as Larceny, Criminal Trespass, or Burglary).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Short Actions Detail list */}
          <div style={detailsRightColStyle}>
            <div className="glass-panel" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
              <button style={backBtnLinkStyle} onClick={() => setView("list")}>
                <ArrowLeft size={14} style={{ marginRight: "6px" }} /> Back to Cases Registry
              </button>
              
              <div style={dividerStyle}></div>



              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "5px" }}>
                <span style={detailLabelStyle}>Ledger Signature Hash</span>
                <span style={{ fontSize: "10.5px", fontFamily: "monospace", color: "#3B82F6", wordBreak: "break-all", background: "rgba(5,8,14,0.6)", padding: "10px", borderRadius: "4px" }}>
                  sha256:d8a23b9ca7e8b61c92a94f0e3d24c...
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== EDIT VIEW ===================== */}
      {view === "edit" && (
        <div className="glass-panel" style={formCardStyle}>
          {/* Header */}
          <div style={formHeaderStyle}>
            <div>
              <h3 style={{ margin: 0 }}>Edit Case Ledger: {editCaseId}</h3>
              <p style={{ color: "#94A3B8", fontSize: "12.5px", marginTop: "2px" }}>Update investigation records, contacts, or priorities.</p>
            </div>
            <button style={backBtnLinkStyle} onClick={() => setView("list")}>
              <ArrowLeft size={14} style={{ marginRight: "6px" }} /> Cancel Edits
            </button>
          </div>

          {formError && (
            <div style={errorBannerStyle}>
              <ShieldAlert size={16} style={{ marginRight: "6px", flexShrink: 0 }} />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSaveEdit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            
            <div style={formSectionStyle}>
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 2 }}>
                  <label style={labelStyle}>CASE TITLE</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>FIR REGISTRATION NUMBER</label>
                  <input
                    type="text"
                    value={firNumber}
                    onChange={(e) => setFirNumber(e.target.value)}
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>CRIME TYPE CATEGORY</label>
                  <select value={crimeType} onChange={(e) => setCrimeType(e.target.value)} style={inputStyle}>
                    <option value="Theft">Theft</option>
                    <option value="Financial Fraud">Financial Fraud</option>
                    <option value="Assault">Assault</option>
                    <option value="Other Felony">Other Felony</option>
                  </select>
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>SECURITY PRIORITY LEVEL</label>
                  <select value={priority} onChange={(e) => setPriority(e.target.value as any)} style={inputStyle}>
                    <option value="Critical">Critical</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>CURRENT CASE STATUS</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value as any)} style={inputStyle}>
                    <option value="Active">Active Case</option>
                    <option value="Pending">Pending File</option>
                    <option value="Closed">Closed Case</option>
                  </select>
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>CASE INCIDENT DESCRIPTION SUMMARY</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ ...inputStyle, minHeight: "100px", resize: "none" }}
                  required
                />
              </div>

              <div style={partiesHeaderRowStyle}>
                <User size={16} color="#3B82F6" />
                <strong style={{ fontSize: "13px" }}>Victim / Complaint Party Details</strong>
              </div>
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.5 }}>
                  <label style={labelStyle}>VICTIM FULL NAME</label>
                  <input
                    type="text"
                    value={victimName}
                    onChange={(e) => setVictimName(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>SECURE CONTACT PHONE</label>
                  <input
                    type="text"
                    value={victimPhone}
                    onChange={(e) => setVictimPhone(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={partiesHeaderRowStyle}>
                <User size={16} color="#EF4444" />
                <strong style={{ fontSize: "13px" }}>Accused / Suspect Details</strong>
              </div>
              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1.5 }}>
                  <label style={labelStyle}>SUSPECT NAME / ALIAS</label>
                  <input
                    type="text"
                    value={accusedName}
                    onChange={(e) => setAccusedName(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>CONTACT / IDENTIFYING INFO</label>
                  <input
                    type="text"
                    value={accusedPhone}
                    onChange={(e) => setAccusedPhone(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={formRowStyle}>
                <div style={{ ...formGroupStyle, flex: 1 }}>
                  <label style={labelStyle}>DATE & TIME OF INCIDENT</label>
                  <input
                    type="text"
                    value={dateOfIncident}
                    onChange={(e) => setDateOfIncident(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div style={{ ...formGroupStyle, flex: 2.5 }}>
                  <label style={labelStyle}>CRIME SCENE LOCATION ADDR</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>FILE ATTACHMENTS (COMMA SEPARATED)</label>
                <div style={inputContainerStyle}>
                  <Paperclip size={16} color="#64748B" style={inputIconStyle} />
                  <input
                    type="text"
                    value={attachmentsText}
                    onChange={(e) => setAttachmentsText(e.target.value)}
                    style={{ ...inputStyle, paddingLeft: "36px" }}
                  />
                </div>
              </div>
            </div>

            {/* Actions Row */}
            <div style={formActionsRowStyle}>
              <button 
                type="button" 
                onClick={() => setView("list")} 
                style={wizardBackBtnStyle}
              >
                Cancel Edits
              </button>
              <button type="submit" style={wizardSubmitBtnStyle}>
                Save Case Changes
              </button>
            </div>
          </form>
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

const actionBtnIconStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "10px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const createBtnStyle: React.CSSProperties = {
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

const exportAlertSuccessStyle: React.CSSProperties = {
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

const tdFirStyle: React.CSSProperties = {
  ...tdStyle,
  fontFamily: "monospace",
  color: "#94A3B8",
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
  padding: "3px 8px",
  borderRadius: "4px",
  fontSize: "11px",
  fontWeight: "700",
  display: "inline-block",
};

const actionsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  justifyContent: "flex-end",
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

const noResultsStyle: React.CSSProperties = {
  padding: "40px",
  textAlign: "center",
  color: "#64748B",
};

/* Pagination */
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

const backBtnLinkStyle: React.CSSProperties = {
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

const wizardIndicatorRowStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "10px",
  marginBottom: "25px",
};

const wizardStepItemStyle: React.CSSProperties = {
  paddingBottom: "10px",
  fontSize: "11px",
  fontWeight: "700",
  textAlign: "center",
  letterSpacing: "0.5px",
};

const errorBannerStyle: React.CSSProperties = {
  background: "rgba(239, 68, 68, 0.08)",
  border: "1px solid rgba(239, 68, 68, 0.2)",
  borderRadius: "6px",
  padding: "12px",
  fontSize: "13px",
  color: "#EF4444",
  display: "flex",
  alignItems: "center",
  marginBottom: "15px",
};

const formSectionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const formRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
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

const partiesHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  marginTop: "10px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
  paddingBottom: "6px",
};

const formActionsRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  marginTop: "10px",
  borderTop: "1px solid var(--border-color)",
  paddingTop: "20px",
};

const wizardBackBtnStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid var(--border-color)",
  color: "var(--text-primary)",
  borderRadius: "6px",
  padding: "12px 20px",
  fontWeight: "600",
  cursor: "pointer",
};

const wizardSubmitBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "12px 20px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

/* Details View Styles */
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

const inspectBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "8px 14px",
  fontWeight: "600",
  fontSize: "12.5px",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
};

const detailsDividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "15px 0",
};

const detailsMetaGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "15px",
  marginBottom: "15px",
};

const metaDetailItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "3px",
};

const metaDetailFullWidthItemStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  marginTop: "5px",
};

const tabsRowStyle: React.CSSProperties = {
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

const summaryTextDescStyle: React.CSSProperties = {
  fontSize: "13.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.6",
  margin: 0,
};

/* Parties List */
const peopleListContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const peopleGroupTitleStyle: React.CSSProperties = {
  fontSize: "10.5px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
  paddingBottom: "6px",
  marginBottom: "10px",
};

const personCardStyle: React.CSSProperties = {
  padding: "12px 16px",
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid rgba(255, 255, 255, 0.03)",
  borderRadius: "6px",
  marginBottom: "10px",
};

const statementTextStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "#94A3B8",
  fontStyle: "italic",
  margin: "8px 0 0 0",
  lineHeight: "1.4",
};

const noDataStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-muted)",
};

/* Attachments */
const fileRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "10px 14px",
  background: "rgba(255, 255, 255, 0.01)",
  border: "1px solid rgba(255, 255, 255, 0.03)",
  borderRadius: "6px",
};

const fileSizeTagStyle: React.CSSProperties = {
  marginLeft: "auto",
  fontSize: "9px",
  fontWeight: "700",
  color: "#06B6D4",
  background: "rgba(6, 182, 212, 0.1)",
  padding: "2px 6px",
  borderRadius: "4px",
};

/* Details Timeline */
const detailsTimelineItemStyle: React.CSSProperties = {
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

const timelineDescStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.4",
  margin: 0,
};

/* Placeholders */
const placeholderCardStyle: React.CSSProperties = {
  padding: "16px",
  borderRadius: "6px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  background: "rgba(255, 255, 255, 0.01)",
};

const placeholderTextDescStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-muted)",
  lineHeight: "1.5",
  margin: 0,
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

const dividerStyle: React.CSSProperties = {
  height: "1px",
  background: "rgba(255, 255, 255, 0.05)",
  margin: "12px 0",
};

export default Cases;

