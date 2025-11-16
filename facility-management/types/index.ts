export type UserRole = 'reporter' | 'technician' | 'admin';

export type ReportStatus = 'pending' | 'in_progress' | 'fixed' | 'completed';

export type Priority = 'urgent' | 'medium' | 'low';

export type IssueCategory = 
  | 'Electrical'
  | 'Computer/IT'
  | 'Furniture'
  | 'Plumbing'
  | 'HVAC'
  | 'Lab Equipment'
  | 'Structural'
  | 'Other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Building {
  id: string;
  name: string;
  code: string;
}

export interface Room {
  id: string;
  buildingId: string;
  roomNumber: string;
  roomName: string;
}

export interface MediaFile {
  id: string;
  url: string;
  type: 'image' | 'video';
  uploadedAt: Date;
  uploadedBy: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  buildingId: string;
  roomId: string;
  status: ReportStatus;
  priority: Priority;
  reporterId: string;
  technicianId?: string;
  createdAt: Date;
  updatedAt: Date;
  beforeMedia: MediaFile[];
  afterMedia: MediaFile[];
  remarks?: string;
}

export interface Activity {
  id: string;
  reportId: string;
  userId: string;
  action: string;
  timestamp: Date;
  details?: string;
}

export interface Stats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue?: number;
}
