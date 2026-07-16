export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  clearanceLevel: string;
  status: "Active" | "Suspended";
  lastLogin: string;
}

export const mockUsers: User[] = [
  { 
    id: "USR-001", 
    name: "ADMIN OPERATOR", 
    email: "admin@crimegpt.gov", 
    role: "Admin", 
    clearanceLevel: "Level 5 (Max Clearance)", 
    status: "Active", 
    lastLogin: "15-07-2026 18:04 UTC" 
  },
  { 
    id: "USR-002", 
    name: "DETECTIVE MILLS", 
    email: "detective.mills@crimegpt.gov", 
    role: "Investigator", 
    clearanceLevel: "Level 3 (Secret)", 
    status: "Active", 
    lastLogin: "15-07-2026 17:12 UTC" 
  },
  { 
    id: "USR-003", 
    name: "PROSECUTOR DENT", 
    email: "prosecutor.dent@crimegpt.gov", 
    role: "Legal Counsel", 
    clearanceLevel: "Level 4 (Top Secret)", 
    status: "Active", 
    lastLogin: "15-07-2026 16:45 UTC" 
  },
  { 
    id: "USR-004", 
    name: "AGENT SOMERSET", 
    email: "somerset@crimegpt.gov", 
    role: "Investigator", 
    clearanceLevel: "Level 3 (Secret)", 
    status: "Active", 
    lastLogin: "14-07-2026 09:30 UTC" 
  },
  { 
    id: "USR-005", 
    name: "ANALYST CHEN", 
    email: "chen@crimegpt.gov", 
    role: "Investigator", 
    clearanceLevel: "Level 2 (Confidential)", 
    status: "Suspended", 
    lastLogin: "08-07-2026 14:15 UTC" 
  },
];
