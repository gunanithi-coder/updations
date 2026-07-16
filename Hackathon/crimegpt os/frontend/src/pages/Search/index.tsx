import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { 
  Search as SearchIcon, ArrowRight, ArrowLeft,
  MessageSquare, Scale, Briefcase, FileText, Image, User, ShieldAlert
} from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  category: "Cases" | "FIRs" | "Evidence" | "Documents" | "Officers" | "Legal Sections" | "AI Conversations";
  description: string;
  lastUpdated: string;
  path: string;
}

const mockSearchResults: SearchResult[] = [
  {
    id: "CAS-402",
    title: "Midtown Warehouse Commercial Theft",
    category: "Cases",
    description: "Forced entry scene. Cylinder locks sheared. Electronics loss valued at $12,500.",
    lastUpdated: "15-07-2026 18:02 UTC",
    path: ROUTES.CASES
  },
  {
    id: "FIR-2026-0922",
    title: "FIR: Sector 7 Commercial Burglary",
    category: "FIRs",
    description: "Complainant Markus Vance reports break-in at 03:45 AM. Hooded suspect carrying grinder.",
    lastUpdated: "12-07-2026 06:12 UTC",
    path: ROUTES.CASES
  },
  {
    id: "EV-902",
    title: "cctv_footage_clp.mp4",
    category: "Evidence",
    description: "Security footage clip showing suspect entering primary loading bay shutter.",
    lastUpdated: "15-07-2026 18:02 UTC",
    path: ROUTES.EVIDENCE
  },
  {
    id: "DOC-201",
    title: "Arrest Warrant Briefing",
    category: "Documents",
    description: "Generated draft warrant request detailing metadata matching suspect profile.",
    lastUpdated: "15-07-2026 19:15 UTC",
    path: ROUTES.DOCUMENTS
  },
  {
    id: "OFF-002",
    title: "INSP. ALEXANDER MILLS",
    category: "Officers",
    description: "Senior Lead Investigator (Precinct 7). Command level security clearance tier.",
    lastUpdated: "15-07-2026 18:54 UTC",
    path: ROUTES.PROFILE
  },
  {
    id: "IPC-379",
    title: "Section 379: Theft",
    category: "Legal Sections",
    description: "Statutory punishment for removal of movable assets without owner authorization.",
    lastUpdated: "15-07-2026 09:30 UTC",
    path: ROUTES.LEGAL
  },
  {
    id: "CONV-102",
    title: "CAS-402 Logistics Theft Linkage Brief",
    category: "AI Conversations",
    description: "AI co-investigator chat log detailing potential Ford Fusion serial linkages.",
    lastUpdated: "15-07-2026 10:30 UTC",
    path: ROUTES.AI_ASSISTANT
  }
];

const mockSuggestions = [
  "Midtown warehouse break-in",
  "CCTV footage EV-902",
  "Arthur Shaw securities fraud",
  "IPC Section 461 lock damage",
  "precinct 7 investigation team"
];

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "CCTV clip EV-902",
    "CAS-402 lock breach",
    "Llama-3 model logs"
  ]);

  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !recentSearches.includes(query.trim())) {
      setRecentSearches(prev => [query.trim(), ...prev.slice(0, 4)]);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    if (!recentSearches.includes(suggestion)) {
      setRecentSearches(prev => [suggestion, ...prev.slice(0, 4)]);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Cases": return <Briefcase size={16} color="#3B82F6" />;
      case "FIRs": return <ShieldAlert size={16} color="#EF4444" />;
      case "Evidence": return <Image size={16} color="#10B981" />;
      case "Documents": return <FileText size={16} color="#A855F7" />;
      case "Officers": return <User size={16} color="#0EA5E9" />;
      case "Legal Sections": return <Scale size={16} color="#EAB308" />;
      default: return <MessageSquare size={16} color="#06B6D4" />;
    }
  };

  const filteredResults = mockSearchResults.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase()) ||
                          item.id.toLowerCase().includes(query.toLowerCase()) ||
                          item.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={containerStyle}>
      
      {/* 1. Global Search Form */}
      <div style={searchCardStyle} className="glass-panel">
        <form onSubmit={handleSearchSubmit} style={{ display: "flex", gap: "10px" }}>
          <div style={searchBarWrapperStyle}>
            <SearchIcon size={18} color="#64748B" style={searchIconStyle} />
            <input
              type="text"
              placeholder="Search mainframe records, cases, evidence indices..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={searchInputStyle}
            />
          </div>
          <button type="submit" style={submitSearchBtnStyle}>
            Search Console
          </button>
        </form>

        {/* Categories filters */}
        <div style={categoriesRowStyle}>
          {["All", "Cases", "FIRs", "Evidence", "Documents", "Officers", "Legal Sections", "AI Conversations"].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...categoryBadgeBtnStyle,
                backgroundColor: selectedCategory === cat ? "rgba(37, 99, 235, 0.15)" : "transparent",
                borderColor: selectedCategory === cat ? "#3B82F6" : "rgba(255,255,255,0.05)",
                color: selectedCategory === cat ? "var(--text-primary)" : "#94A3B8"
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Split Workspace for Suggestions/Recents and Results */}
      <div style={mainWorkspaceGridStyle}>
        
        {/* Left Column: Results List */}
        <div style={leftColStyle}>
          <div className="glass-panel" style={panelCardStyle}>
            <h4 style={panelHeaderTitleStyle}>Mainframe Search Results ({filteredResults.length})</h4>
            
            <div style={resultsListStyle}>
              {filteredResults.length > 0 ? (
                filteredResults.map((res) => (
                  <div key={res.id} style={resultCardStyle}>
                    <div style={resHeaderRowStyle}>
                      <div style={resCategoryGroupStyle}>
                        {getCategoryIcon(res.category)}
                        <span style={resCategoryTextStyle}>{res.category} // {res.id}</span>
                      </div>
                      <span style={resTimeStyle}>Updated {res.lastUpdated.split(" ")[0]}</span>
                    </div>

                    <h4 style={resTitleStyle}>{res.title}</h4>
                    <p style={resDescStyle}>{res.description}</p>

                    <div style={resFooterRowStyle}>
                      <button 
                        onClick={() => navigate(res.path)}
                        style={openBtnStyle}
                      >
                        Open Record <ArrowRight size={12} style={{ marginLeft: "4px" }} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={emptyResultsStyle}>
                  <ShieldAlert size={26} color="#475569" style={{ marginBottom: "10px" }} />
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748B" }}>No Records Located</span>
                  <p style={{ fontSize: "11.5px", color: "#475569", margin: "4px 0 0 0" }}>Modify query search text or filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Suggestions & Recent Searches */}
        <div style={rightColStyle}>
          <div className="glass-panel" style={panelCardStyle}>
            <h4 style={panelHeaderTitleStyle}>Search Suggestions</h4>
            <div style={suggestionsListStyle}>
              {mockSuggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(s)}
                  style={suggestionBtnStyle}
                >
                  <SearchIcon size={12} style={{ marginRight: "8px" }} color="#64748B" />
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={panelCardStyle}>
            <h4 style={panelHeaderTitleStyle}>Recent Searches</h4>
            <div style={suggestionsListStyle}>
              {recentSearches.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(s)}
                  style={suggestionBtnStyle}
                >
                  <ClockIcon size={12} style={{ marginRight: "8px" }} color="#64748B" />
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>


    </div>
  );
};

// Clock placeholder icon
const ClockIcon = ({ size, color, style }: any) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={style}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Inline CSS layout styles matching dark navy Portal theme
const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  flex: 1,
};

const searchCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const searchBarWrapperStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  flex: 1,
};

const searchIconStyle: React.CSSProperties = {
  position: "absolute",
  left: "14px",
};

const searchInputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px 12px 42px",
  background: "var(--bg-tertiary)",
  border: "1px solid var(--border-color)",
  borderRadius: "6px",
  color: "var(--text-primary)",
  outline: "none",
  fontSize: "13.5px",
};

const submitSearchBtnStyle: React.CSSProperties = {
  backgroundColor: "var(--accent-blue)",
  color: "var(--text-primary)",
  border: "none",
  borderRadius: "6px",
  padding: "0 20px",
  fontWeight: "600",
  fontSize: "13px",
  cursor: "pointer",
  boxShadow: "0 2px 8px var(--accent-blue-glow)",
};

const categoriesRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
  flexWrap: "wrap",
};

const categoryBadgeBtnStyle: React.CSSProperties = {
  border: "1px solid",
  borderRadius: "30px",
  padding: "4px 14px",
  fontSize: "11.5px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};

/* Workspace */
const mainWorkspaceGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "25px",
  alignItems: "start",
};

const leftColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const rightColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const panelCardStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
};

const panelHeaderTitleStyle: React.CSSProperties = {
  margin: "0 0 15px 0",
  fontSize: "13px",
  fontWeight: "700",
  color: "var(--text-secondary)",
  letterSpacing: "0.5px",
  borderBottom: "1px solid rgba(255,255,255,0.04)",
  paddingBottom: "8px",
};

/* Suggestions List */
const suggestionsListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const suggestionBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  background: "none",
  border: "none",
  color: "#94A3B8",
  fontSize: "12.5px",
  textAlign: "left",
  cursor: "pointer",
  padding: "6px 8px",
  borderRadius: "4px",
  transition: "all 0.15s ease",
  fontFamily: "inherit",
};

/* Results cards */
const resultsListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const resultCardStyle: React.CSSProperties = {
  padding: "16px",
  background: "rgba(255,255,255,0.01)",
  border: "1px solid rgba(255,255,255,0.03)",
  borderRadius: "6px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const resHeaderRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const resCategoryGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
};

const resCategoryTextStyle: React.CSSProperties = {
  fontSize: "9.5px",
  fontFamily: "monospace",
  color: "#94A3B8",
};

const resTimeStyle: React.CSSProperties = {
  fontSize: "10px",
  color: "var(--text-muted)",
  fontFamily: "monospace",
};

const resTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "14.5px",
  fontWeight: "600",
  color: "var(--text-primary)",
};

const resDescStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "12.5px",
  color: "var(--text-secondary)",
  lineHeight: "1.5",
};

const resFooterRowStyle: React.CSSProperties = {
  display: "flex",
  borderTop: "1px solid rgba(255,255,255,0.03)",
  paddingTop: "10px",
};

const openBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "var(--accent-blue-hover)",
  cursor: "pointer",
  fontSize: "12px",
  fontWeight: "600",
  display: "inline-flex",
  alignItems: "center",
  padding: 0,
};

const emptyResultsStyle: React.CSSProperties = {
  padding: "40px",
  textAlign: "center",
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

export default SearchPage;
