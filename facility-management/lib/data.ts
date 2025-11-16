import { User, Building, Room, Report, Activity } from '@/types';

export const users: User[] = [
  { id: 'u1', name: 'John Smith', email: 'john@school.edu', role: 'reporter' },
  { id: 'u2', name: 'Sarah Johnson', email: 'sarah@school.edu', role: 'reporter' },
  { id: 'u3', name: 'Mike Wilson', email: 'mike@school.edu', role: 'technician' },
  { id: 'u4', name: 'Lisa Brown', email: 'lisa@school.edu', role: 'technician' },
  { id: 'u5', name: 'Admin User', email: 'admin@school.edu', role: 'admin' },
];

export const buildings: Building[] = [
  { id: 'b1', name: 'Science Building', code: 'SCI' },
  { id: 'b2', name: 'Engineering Hall', code: 'ENG' },
  { id: 'b3', name: 'Library', code: 'LIB' },
  { id: 'b4', name: 'Administration Building', code: 'ADM' },
  { id: 'b5', name: 'Student Center', code: 'STU' },
];

export const rooms: Room[] = [
  { id: 'r1', buildingId: 'b1', roomNumber: '101', roomName: 'Chemistry Lab' },
  { id: 'r2', buildingId: 'b1', roomNumber: '102', roomName: 'Physics Lab' },
  { id: 'r3', buildingId: 'b1', roomNumber: '201', roomName: 'Biology Lab' },
  { id: 'r4', buildingId: 'b2', roomNumber: '101', roomName: 'Computer Lab 1' },
  { id: 'r5', buildingId: 'b2', roomNumber: '102', roomName: 'Computer Lab 2' },
  { id: 'r6', buildingId: 'b2', roomNumber: '201', roomName: 'Lecture Hall A' },
  { id: 'r7', buildingId: 'b3', roomNumber: '101', roomName: 'Reading Room' },
  { id: 'r8', buildingId: 'b3', roomNumber: '201', roomName: 'Study Area' },
  { id: 'r9', buildingId: 'b4', roomNumber: '101', roomName: 'Main Office' },
  { id: 'r10', buildingId: 'b5', roomNumber: '101', roomName: 'Cafeteria' },
];

export const reports: Report[] = [
  {
    id: 'rep1',
    title: 'Broken projector in Chemistry Lab',
    description: 'The projector is not turning on. Checked the power cable and it seems fine.',
    category: 'Computer/IT',
    buildingId: 'b1',
    roomId: 'r1',
    status: 'completed',
    priority: 'urgent',
    reporterId: 'u1',
    technicianId: 'u3',
    createdAt: new Date('2025-11-10T09:00:00'),
    updatedAt: new Date('2025-11-12T14:30:00'),
    beforeMedia: [
      { id: 'm1', url: '/placeholder-broken.jpg', type: 'image', uploadedAt: new Date('2025-11-10T09:00:00'), uploadedBy: 'u1' }
    ],
    afterMedia: [
      { id: 'm2', url: '/placeholder-fixed.jpg', type: 'image', uploadedAt: new Date('2025-11-12T14:30:00'), uploadedBy: 'u3' }
    ],
    remarks: 'Replaced the projector bulb and tested. Working fine now.'
  },
  {
    id: 'rep2',
    title: 'Flickering lights in Computer Lab 1',
    description: 'Multiple ceiling lights are flickering. May be a wiring issue.',
    category: 'Electrical',
    buildingId: 'b2',
    roomId: 'r4',
    status: 'in_progress',
    priority: 'urgent',
    reporterId: 'u2',
    technicianId: 'u3',
    createdAt: new Date('2025-11-14T10:30:00'),
    updatedAt: new Date('2025-11-15T08:00:00'),
    beforeMedia: [],
    afterMedia: [],
    remarks: 'Inspecting the electrical panel. Will update soon.'
  },
  {
    id: 'rep3',
    title: 'Broken chair in Lecture Hall A',
    description: 'One of the chairs has a broken leg and is unsafe to use.',
    category: 'Furniture',
    buildingId: 'b2',
    roomId: 'r6',
    status: 'pending',
    priority: 'low',
    reporterId: 'u1',
    createdAt: new Date('2025-11-15T11:00:00'),
    updatedAt: new Date('2025-11-15T11:00:00'),
    beforeMedia: [],
    afterMedia: []
  },
  {
    id: 'rep4',
    title: 'AC not working in Reading Room',
    description: 'The air conditioning unit is not cooling. Room temperature is very high.',
    category: 'HVAC',
    buildingId: 'b3',
    roomId: 'r7',
    status: 'in_progress',
    priority: 'medium',
    reporterId: 'u2',
    technicianId: 'u4',
    createdAt: new Date('2025-11-13T14:00:00'),
    updatedAt: new Date('2025-11-14T09:00:00'),
    beforeMedia: [],
    afterMedia: []
  },
  {
    id: 'rep5',
    title: 'Leaking faucet in Cafeteria',
    description: 'The sink faucet in the kitchen area is constantly dripping.',
    category: 'Plumbing',
    buildingId: 'b5',
    roomId: 'r10',
    status: 'pending',
    priority: 'medium',
    reporterId: 'u1',
    createdAt: new Date('2025-11-15T16:00:00'),
    updatedAt: new Date('2025-11-15T16:00:00'),
    beforeMedia: [],
    afterMedia: []
  },
  {
    id: 'rep6',
    title: 'Computer not booting in Lab 2',
    description: 'PC #12 shows a blue screen on startup.',
    category: 'Computer/IT',
    buildingId: 'b2',
    roomId: 'r5',
    status: 'completed',
    priority: 'medium',
    reporterId: 'u2',
    technicianId: 'u4',
    createdAt: new Date('2025-11-11T10:00:00'),
    updatedAt: new Date('2025-11-13T15:00:00'),
    beforeMedia: [],
    afterMedia: [],
    remarks: 'Reinstalled operating system. Computer is working now.'
  },
  {
    id: 'rep7',
    title: 'Microscope malfunction in Biology Lab',
    description: 'The microscope lens is stuck and cannot be adjusted.',
    category: 'Lab Equipment',
    buildingId: 'b1',
    roomId: 'r3',
    status: 'pending',
    priority: 'urgent',
    reporterId: 'u1',
    createdAt: new Date('2025-11-16T08:00:00'),
    updatedAt: new Date('2025-11-16T08:00:00'),
    beforeMedia: [],
    afterMedia: []
  },
  {
    id: 'rep8',
    title: 'Whiteboard marker not erasing properly',
    description: 'The whiteboard in Physics Lab has permanent stains.',
    category: 'Other',
    buildingId: 'b1',
    roomId: 'r2',
    status: 'completed',
    priority: 'low',
    reporterId: 'u2',
    technicianId: 'u3',
    createdAt: new Date('2025-11-09T13:00:00'),
    updatedAt: new Date('2025-11-10T10:00:00'),
    beforeMedia: [],
    afterMedia: [],
    remarks: 'Cleaned with special whiteboard cleaner. Looks good now.'
  }
];

export const activities: Activity[] = [
  { id: 'a1', reportId: 'rep1', userId: 'u1', action: 'Report submitted', timestamp: new Date('2025-11-10T09:00:00') },
  { id: 'a2', reportId: 'rep1', userId: 'u3', action: 'Marked as In Progress', timestamp: new Date('2025-11-10T10:00:00') },
  { id: 'a3', reportId: 'rep1', userId: 'u3', action: 'Uploaded after image', timestamp: new Date('2025-11-12T14:30:00') },
  { id: 'a4', reportId: 'rep1', userId: 'u3', action: 'Completed the repair', timestamp: new Date('2025-11-12T14:30:00') },
  { id: 'a5', reportId: 'rep2', userId: 'u2', action: 'Report submitted', timestamp: new Date('2025-11-14T10:30:00') },
  { id: 'a6', reportId: 'rep2', userId: 'u3', action: 'Marked as In Progress', timestamp: new Date('2025-11-15T08:00:00') },
  { id: 'a7', reportId: 'rep3', userId: 'u1', action: 'Report submitted', timestamp: new Date('2025-11-15T11:00:00') },
  { id: 'a8', reportId: 'rep4', userId: 'u2', action: 'Report submitted', timestamp: new Date('2025-11-13T14:00:00') },
  { id: 'a9', reportId: 'rep4', userId: 'u4', action: 'Marked as In Progress', timestamp: new Date('2025-11-14T09:00:00') },
  { id: 'a10', reportId: 'rep5', userId: 'u1', action: 'Report submitted', timestamp: new Date('2025-11-15T16:00:00') },
];

// Helper functions
export const getUserById = (id: string) => users.find(u => u.id === id);
export const getBuildingById = (id: string) => buildings.find(b => b.id === id);
export const getRoomById = (id: string) => rooms.find(r => r.id === id);
export const getReportById = (id: string) => reports.find(r => r.id === id);

export const getReportsByReporter = (reporterId: string) => 
  reports.filter(r => r.reporterId === reporterId);

export const getReportsByTechnician = (technicianId: string) => 
  reports.filter(r => r.technicianId === technicianId);

export const getActivitiesByReport = (reportId: string) => 
  activities.filter(a => a.reportId === reportId).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

export const getRoomsByBuilding = (buildingId: string) => 
  rooms.filter(r => r.buildingId === buildingId);
