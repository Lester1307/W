export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Player' | 'Coach' | 'Admin';
  joinedAt: string;
  subscriptionPlan?: string;
  subscriptionStatus?: 'Active' | 'Pending' | 'None';
}

export interface Player {
  id: string;
  name: string;
  age: number;
  team: string;
  position: string;
  status: 'Active' | 'Injured' | 'Inactive';
  email: string;
  phone: string;
  duesStatus: 'Paid' | 'Pending' | 'Overdue';
  joinedAt: string;
  attendanceRate: number; // e.g. 92
  goals: number;
  assists: number;
  subscriptionPlan?: string;
}

export interface Coach {
  id: string;
  name: string;
  specialization: string;
  license: string;
  email: string;
  phone: string;
  hourlyRate: number;
  rating: number; // e.g. 4.9
  experienceYears: number;
  joinedAt: string;
}

export interface PracticeSession {
  id: string;
  title: string;
  date: string;
  time: string;
  field: string;
  team: string;
  drillType: string;
  description: string;
  coachId: string;
  coachName: string;
  attendeesCount: number;
  maxAttendees: number;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface CoachMessage {
  id: string;
  senderName: string;
  senderRole: string;
  content: string;
  timestamp: string;
  topic?: string;
}

export interface ScrimmageRequest {
  id: string;
  opponentTeam: string;
  date: string;
  time: string;
  location: string;
  contactPerson: string;
  contactEmail: string;
  notes: string;
  status: 'Pending' | 'Approved' | 'Declined';
  scrimmageType: 'Practice Match' | 'Joint Training' | 'Friendly Scrimmage';
}

export interface PaymentRecord {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  date: string;
  type: 'Membership' | 'Training Gear' | 'Camp Registration' | 'Coach Session';
  paymentMethod: string;
  status: 'Completed' | 'Pending' | 'Refunded';
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  color: string;
}

export interface DrillTactic {
  id: string;
  title: string;
  category: 'Offense' | 'Defense' | 'Conditioning' | 'Tactical';
  description: string;
  positions: { x: number; y: number; label: string; role: 'attacker' | 'defender' | 'ball' }[];
}
