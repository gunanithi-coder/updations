export interface CaseParticipant {
  name: string;
  phone: string;
  nationalId?: string;
  statement?: string;
}

export interface TimelineEvent {
  time: string;
  operator: string;
  description: string;
}

export interface Case {
  id: string;
  firNumber: string;
  title: string;
  crimeType: string;
  investigationOfficer: string;
  policeStation: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Active" | "Closed" | "Pending";
  lastUpdated: string;
  dateOfIncident: string;
  location: string;
  description: string;
  
  // Parties
  victims: CaseParticipant[];
  accused: CaseParticipant[];
  witnesses: CaseParticipant[];
  
  // Attachments
  attachments: string[];
  history: TimelineEvent[];
}

