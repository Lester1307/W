import { Player, Coach, PracticeSession, CoachMessage, ScrimmageRequest, PaymentRecord, SubscriptionPlan, DrillTactic } from './types';

export const INITIAL_PLAYERS: Player[] = [
  {
    id: 'p1',
    name: 'Michael Jordan',
    age: 18,
    team: 'Under-19 Elites',
    position: 'Shooting Guard / Winger',
    status: 'Active',
    email: 'm.jordan@clubmanager.com',
    phone: '(555) 123-4567',
    duesStatus: 'Paid',
    joinedAt: '2024-03-15',
    attendanceRate: 95,
    goals: 24,
    assists: 12,
  },
  {
    id: 'p2',
    name: 'Alex Morgan',
    age: 19,
    team: 'Women First Team',
    position: 'Striker',
    status: 'Active',
    email: 'a.morgan@clubmanager.com',
    phone: '(555) 987-6543',
    duesStatus: 'Paid',
    joinedAt: '2023-08-20',
    attendanceRate: 98,
    goals: 31,
    assists: 8,
  },
  {
    id: 'p3',
    name: 'LeBron James',
    age: 19,
    team: 'Under-19 Elites',
    position: 'Forward / Midfielder',
    status: 'Active',
    email: 'l.james@clubmanager.com',
    phone: '(555) 456-7890',
    duesStatus: 'Pending',
    joinedAt: '2024-01-10',
    attendanceRate: 92,
    goals: 18,
    assists: 22,
  },
  {
    id: 'p4',
    name: 'Serena Williams',
    age: 21,
    team: 'Women First Team',
    position: 'Midfielder',
    status: 'Injured',
    email: 's.williams@clubmanager.com',
    phone: '(555) 234-5678',
    duesStatus: 'Paid',
    joinedAt: '2022-05-14',
    attendanceRate: 84,
    goals: 9,
    assists: 15,
  },
  {
    id: 'p5',
    name: 'Kylian Mbappé',
    age: 17,
    team: 'Under-19 Elites',
    position: 'Forward',
    status: 'Active',
    email: 'k.mbappe@clubmanager.com',
    phone: '(555) 345-6789',
    duesStatus: 'Overdue',
    joinedAt: '2025-02-01',
    attendanceRate: 90,
    goals: 15,
    assists: 6,
  }
];

export const INITIAL_COACHES: Coach[] = [
  {
    id: 'c1',
    name: 'Coach Ken Carter',
    specialization: 'Defensive Strategy & Discipline',
    license: 'UEFA Pro License',
    email: 'k.carter@clubmanager.com',
    phone: '(555) 765-4321',
    hourlyRate: 75,
    rating: 4.9,
    experienceYears: 15,
    joinedAt: '2021-06-01',
  },
  {
    id: 'c2',
    name: 'Coach Ted Lasso',
    specialization: 'Team Dynamics & Motivation',
    license: 'USSF A License',
    email: 't.lasso@clubmanager.com',
    phone: '(555) 876-5432',
    hourlyRate: 65,
    rating: 4.8,
    experienceYears: 8,
    joinedAt: '2023-01-15',
  },
  {
    id: 'c3',
    name: 'Coach Pep Guardiola',
    specialization: 'Tactical Play & Wing Expansion',
    license: 'UEFA Pro License',
    email: 'p.guardiola@clubmanager.com',
    phone: '(555) 321-7654',
    hourlyRate: 90,
    rating: 5.0,
    experienceYears: 18,
    joinedAt: '2020-09-10',
  }
];

export const INITIAL_PRACTICES: PracticeSession[] = [
  {
    id: 's1',
    title: 'High-Intensity Tactical Scrimmage',
    date: '2026-07-20',
    time: '16:00 - 18:00',
    field: 'Championship Field A',
    team: 'Under-19 Elites',
    drillType: 'Tactical Play',
    description: 'Focusing on transition speed and positioning. Standard 11v11 defensive layout with fast counters.',
    coachId: 'c3',
    coachName: 'Coach Pep Guardiola',
    attendeesCount: 14,
    maxAttendees: 22,
    status: 'Scheduled',
  },
  {
    id: 's2',
    title: 'Defensive Pressing & Zone Coverage',
    date: '2026-07-22',
    time: '09:00 - 11:00',
    field: 'West Field 2',
    team: 'Under-19 Elites',
    drillType: 'Defense',
    description: 'Drills focused on shutting down space, visual communication, and full-back overlaps.',
    coachId: 'c1',
    coachName: 'Coach Ken Carter',
    attendeesCount: 12,
    maxAttendees: 18,
    status: 'Scheduled',
  },
  {
    id: 's3',
    title: 'Shooting Drill & Wing Expansion',
    date: '2026-07-23',
    time: '15:00 - 17:00',
    field: 'Championship Field A',
    team: 'Women First Team',
    drillType: 'Offense',
    description: 'Building crosses from wingers, striker positional awareness, and finishing inside the box.',
    coachId: 'c3',
    coachName: 'Coach Pep Guardiola',
    attendeesCount: 10,
    maxAttendees: 15,
    status: 'Scheduled',
  },
  {
    id: 's4',
    title: 'Motivation Run & Endurance Loop',
    date: '2026-07-25',
    time: '08:00 - 10:00',
    field: 'Track & Hill Zone',
    team: 'All Squads',
    drillType: 'Conditioning',
    description: 'Standard aerobic conditioning, group jogging, and motivational relays.',
    coachId: 'c2',
    coachName: 'Coach Ted Lasso',
    attendeesCount: 25,
    maxAttendees: 40,
    status: 'Scheduled',
  }
];

export const INITIAL_MESSAGES: CoachMessage[] = [
  {
    id: 'm1',
    senderName: 'Coach Ken Carter',
    senderRole: 'Head Coach',
    topic: 'Under-19 Discipline',
    content: 'Team, I noticed three players were late to the 9:00 AM briefing. I am adding a 15-minute conditioning warm-up to tomorrow’s session. Let’s keep high standards.',
    timestamp: '2026-07-18T10:30:00Z',
  },
  {
    id: 'm2',
    senderName: 'Coach Pep Guardiola',
    senderRole: 'Tactical Director',
    topic: 'Counter-Attack Drill Idea',
    content: 'Hello everyone. I have designed a new tactical drill for fast transition counter-attacks. It requires 4 defenders, 3 midfielders, and 2 strikers. Let us test it in joint training.',
    timestamp: '2026-07-19T08:15:00Z',
  },
  {
    id: 'm3',
    senderName: 'Coach Ted Lasso',
    senderRole: 'Mentorship Lead',
    topic: 'Upcoming Scrimmage Prep',
    content: 'You bet, Pep! I think that drill will work wonders. Let us make sure we keep the spirits high and focus on team communication. I will bring the biscuits!',
    timestamp: '2026-07-19T09:45:00Z',
  }
];

export const INITIAL_SCRIMMAGES: ScrimmageRequest[] = [
  {
    id: 'sc1',
    opponentTeam: 'Riverside FC U19',
    date: '2026-07-24',
    time: '18:00',
    location: 'Riverside Athletic Park',
    contactPerson: 'Manager Arthur Dent',
    contactEmail: 'a.dent@riversidefc.com',
    notes: 'Friendly practice match to test U19 rosters before the summer championship league begins.',
    status: 'Approved',
    scrimmageType: 'Practice Match'
  },
  {
    id: 'sc2',
    opponentTeam: 'Metro Athletic Alliance',
    date: '2026-07-28',
    time: '17:00',
    location: 'Championship Field A (Our Club)',
    contactPerson: 'Coach Samantha Swift',
    contactEmail: 'swift@metroathletics.org',
    notes: 'Joint tactical drill session followed by a short 45-minute scrimmage.',
    status: 'Pending',
    scrimmageType: 'Joint Training'
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay1',
    userId: 'p1',
    userName: 'Michael Jordan',
    amount: 79,
    date: '2026-07-01',
    type: 'Membership',
    paymentMethod: 'Credit Card',
    status: 'Completed'
  },
  {
    id: 'pay2',
    userId: 'p2',
    userName: 'Alex Morgan',
    amount: 120,
    date: '2026-07-03',
    type: 'Membership',
    paymentMethod: 'PayPal',
    status: 'Completed'
  },
  {
    id: 'pay3',
    userId: 'p1',
    userName: 'Michael Jordan',
    amount: 45,
    date: '2026-07-10',
    type: 'Training Gear',
    paymentMethod: 'Credit Card',
    status: 'Completed'
  },
  {
    id: 'pay4',
    userId: 'p3',
    userName: 'LeBron James',
    amount: 79,
    date: '2026-07-12',
    type: 'Membership',
    paymentMethod: 'Apple Pay',
    status: 'Pending'
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'sub_basic',
    name: 'Standard Player',
    price: 49,
    interval: 'monthly',
    features: [
      'Access to standard group training sessions',
      'Basic performance statistics & history',
      'Match schedule & attendance RSVP',
      'Member dashboard & notifications'
    ],
    color: 'emerald'
  },
  {
    id: 'sub_pro',
    name: 'Pro Athlete',
    price: 79,
    interval: 'monthly',
    features: [
      'Access to all premium & specialized drill sessions',
      'Interactive Tactics Board access & playbook',
      'Personal video session breakdowns (1/mo)',
      'Priority squad selection & stats history',
      'Dues discount on winter specialized camps'
    ],
    color: 'blue'
  },
  {
    id: 'sub_elite',
    name: 'Elite Training',
    price: 120,
    interval: 'monthly',
    features: [
      'Unlimited group & tactical sessions',
      'Weekly 1-on-1 private coaching hours with licensed coaches',
      'Customized diet & conditioning reports',
      'Free customized training kit & gear',
      'Access to coach-only playbooks'
    ],
    color: 'purple'
  }
];

export const DRILL_TACTICS: DrillTactic[] = [
  {
    id: 'dt1',
    title: 'Quick Counter Attack (3-2-3)',
    category: 'Offense',
    description: 'Move ball swiftly from defending zone. Attackers overlap down the wings to open space inside the penalty box.',
    positions: [
      { x: 20, y: 50, label: 'GK', role: 'defender' },
      { x: 35, y: 25, label: 'LB', role: 'defender' },
      { x: 35, y: 75, label: 'RB', role: 'defender' },
      { x: 50, y: 50, label: 'CM', role: 'defender' },
      { x: 65, y: 20, label: 'LW', role: 'attacker' },
      { x: 65, y: 80, label: 'RW', role: 'attacker' },
      { x: 80, y: 50, label: 'ST', role: 'attacker' },
      { x: 62, y: 52, label: '⚽', role: 'ball' },
    ]
  },
  {
    id: 'dt2',
    title: 'Zonal Defensive Pressing',
    category: 'Defense',
    description: 'Squeeze the opponent in the middle. Restrict wide spaces and force turnovers through immediate center-circle traps.',
    positions: [
      { x: 50, y: 35, label: 'CM', role: 'defender' },
      { x: 50, y: 65, label: 'DM', role: 'defender' },
      { x: 60, y: 50, label: 'CB', role: 'defender' },
      { x: 45, y: 48, label: 'Opponent', role: 'attacker' },
      { x: 43, y: 49, label: '⚽', role: 'ball' },
      { x: 35, y: 30, label: 'Cover', role: 'defender' },
      { x: 35, y: 70, label: 'Cover', role: 'defender' },
    ]
  },
  {
    id: 'dt3',
    title: 'Wing-Play Overlap Drill',
    category: 'Tactical',
    description: 'Fullback overlaps midfielder to cross into the path of incoming central striker.',
    positions: [
      { x: 40, y: 20, label: 'LB (Overlapping)', role: 'defender' },
      { x: 55, y: 25, label: 'LM', role: 'defender' },
      { x: 75, y: 30, label: 'ST', role: 'attacker' },
      { x: 53, y: 23, label: '⚽', role: 'ball' },
      { x: 70, y: 70, label: 'GK', role: 'defender' },
    ]
  }
];
