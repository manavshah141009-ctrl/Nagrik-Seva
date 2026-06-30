export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type IssueStatus = 'Reported' | 'Verified' | 'In Progress' | 'Resolved';

export interface Comment {
  id: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface AIAnalysis {
  category: string;
  urgency: UrgencyLevel;
  confidence: number;
  estimatedImpact: number; // Scale 1-100
  tags: string[];
  actionPlan: string[];
  summary: string;
}

export interface EscalationStatus {
  slaHours: number;
  deadlineAt: string;
  responsibleOfficer: string;
  officerHandle: string;
  escalationStage: 'Active' | 'Warning Sent' | 'Escalated & Publicly Published';
  draftCallout?: string;
  lastCheckedAt?: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: UrgencyLevel;
  latitude: number; // 0 to 100 on SVG map grid
  longitude: number; // 0 to 100 on SVG map grid
  status: IssueStatus;
  reportedBy: string;
  reportedAt: string;
  validations: string[]; // List of user emails who verified this issue
  comments: Comment[];
  imageUrl: string;
  aiAnalysis?: AIAnalysis;
  escalation?: EscalationStatus;
}

export interface UserProfile {
  name: string;
  email: string;
  points: number;
  reportedCount: number;
  validatedCount: number;
  resolvedCount: number;
  badges: string[];
}

export interface LeaderboardEntry {
  name: string;
  points: number;
  rank: number;
  resolvedCount: number;
}

export interface SocialFeedPost {
  id: string;
  issueId: string;
  issueTitle: string;
  category: string;
  urgency: UrgencyLevel;
  reportedBy: string;
  reportedAt: string;
  publishedAt: string;
  responsibleOfficer: string;
  officerHandle: string;
  stage: string;
  content: string;
  likes: number;
  reposts: number;
  views: number;
}

