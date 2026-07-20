import React, { useState } from 'react';
import { DollarSign, ShieldAlert, Users, Award, TrendingUp, Plus, Trash2, Edit2, Check, X, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';
import { Player, Coach, PaymentRecord, SubscriptionPlan } from '../types';

interface ManagerPortalProps {
  players: Player[];
  coaches: Coach[];
  payments: PaymentRecord[];
  subscriptionPlans: SubscriptionPlan[];
  onAddPlayer: (player: Player) => void;
  onDeletePlayer: (id: string) => void;
  onAddCoach: (coach: Coach) => void;
  onDeleteCoach: (id: string) => void;
  onAddPayment: (payment: Omit<PaymentRecord, 'id'>) => void;
  onUpdateSubscriptionPrice: (planId: string, newPrice: number) => void;
}

export default function ManagerPortal({
  players,
  coaches,
  payments,
  subscriptionPlans,
  onAddPlayer,
  onDeletePlayer,
  onAddCoach,
  onDeleteCoach,
  onAddPayment,
  onUpdateSubscriptionPrice,
}: ManagerPortalProps) {
  // Toggle Forms
  const [showPlayerForm, setShowPlayerForm] = useState(false);
  const [showCoachForm, setShowCoachForm] = useState(false);

  // New Player Form State
  const [newPlayer, setNewPlayer] = useState({
    name: '',
    age: 18,
    team: 'Under-19 Elites',
    position: 'Midfielder',
    status: 'Active' as 'Active' | 'Injured' | 'Inactive',
    email: '',
    phone: '',
    duesStatus: 'Paid' as 'Paid' | 'Pending' | 'Overdue',
    attendanceRate: 100,
    goals: 0,
    assists: 0,
  });

  // New Coach Form State
  const [newCoach, setNewCoach] = useState({
    name: '',
    specialization: 'Tactical Play',
    license: 'UEFA Pro License',
    email: '',
    phone: '',
    hourlyRate: 80,
    rating: 5.0,
    experienceYears: 10,
  });

  // Direct simulated quick-payment form state (Invoice generator)
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    userId: '',
    amount: 50,
    type: 'Membership' as 'Membership' | 'Training Gear' | 'Camp Registration' | 'Coach Session',
    paymentMethod: 'Credit Card',
  });

  // Editing pricing state
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [editingPrice, setEditingPrice] = useState<number>(0);

  // Directory visual toggles (Tabs)
  const [activeTab, setActiveTab] = useState<'players' | 'coaches' | 'payments' | 'subscriptions'>('players');

  // Calculations
  const totalRevenue = payments
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const outstandingDues = players
    .filter(p => p.duesStatus !== 'Paid')
    .length * 79; // Simulate average monthly standard fee

  const activeSubscriptionsCount = players.filter(p => p.status === 'Active').length;

  const handlePlayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayer.name) return;

    onAddPlayer({
      id: 'p_' + Date.now(),
      name: newPlayer.name,
      age: Number(newPlayer.age),
      team: newPlayer.team,
      position: newPlayer.position,
      status: newPlayer.status,
      email: newPlayer.email || `${newPlayer.name.toLowerCase().replace(/\s/g, '')}@club.com`,
      phone: newPlayer.phone || '(555) 000-0000',
      duesStatus: newPlayer.duesStatus,
      joinedAt: new Date().toISOString().split('T')[0],
      attendanceRate: Number(newPlayer.attendanceRate),
      goals: Number(newPlayer.goals),
      assists: Number(newPlayer.assists),
    });

    setShowPlayerForm(false);
    setNewPlayer({
      name: '',
      age: 18,
      team: 'Under-19 Elites',
      position: 'Midfielder',
      status: 'Active',
      email: '',
      phone: '',
      duesStatus: 'Paid',
      attendanceRate: 100,
      goals: 0,
      assists: 0,
    });
  };

  const handleCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoach.name) return;

    onAddCoach({
      id: 'c_' + Date.now(),
      name: newCoach.name,
      specialization: newCoach.specialization,
      license: newCoach.license,
      email: newCoach.email || `${newCoach.name.toLowerCase().replace(/\s/g, '')}@coach.com`,
      phone: newCoach.phone || '(555) 000-0000',
      hourlyRate: Number(newCoach.hourlyRate),
      rating: Number(newCoach.rating),
      experienceYears: Number(newCoach.experienceYears),
      joinedAt: new Date().toISOString().split('T')[0],
    });

    setShowCoachForm(false);
    setNewCoach({
      name: '',
      specialization: 'Tactical Play',
      license: 'UEFA Pro License',
      email: '',
      phone: '',
      hourlyRate: 80,
      rating: 5.0,
      experienceYears: 10,
    });
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentForm.userId) return;

    const matchedPlayer = players.find(p => p.id === paymentForm.userId);
    if (!matchedPlayer) return;

    onAddPayment({
      userId: matchedPlayer.id,
      userName: matchedPlayer.name,
      amount: Number(paymentForm.amount),
      date: new Date().toISOString().split('T')[0],
      type: paymentForm.type,
      paymentMethod: paymentForm.paymentMethod,
      status: 'Completed',
    });

    setShowPaymentForm(false);
    setPaymentForm({
      userId: '',
      amount: 50,
      type: 'Membership',
      paymentMethod: 'Credit Card',
    });
  };

  const handleSavePrice = (planId: string) => {
    onUpdateSubscriptionPrice(planId, editingPrice);
    setEditingPlanId(null);
  };

  return (
    <div className="space-y-10 py-4">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 bg-rose-50 text-rose-600 rounded">
              <TrendingUp size={14} />
            </span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Executive Management Desk</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-1">Club Operations Headquarters</h2>
          <p className="text-sm text-slate-500 mt-0.5">Edit athlete rosters, configure coach licenses, register invoice payments, and edit pricing levels.</p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => {
              setActiveTab('players');
              setShowPlayerForm(true);
            }}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Athlete
          </button>
          <button
            onClick={() => {
              setActiveTab('coaches');
              setShowCoachForm(true);
            }}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Plus size={14} /> Add Coach
          </button>
        </div>
      </div>

      {/* Financial Overview Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex justify-between items-center relative overflow-hidden">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Simulated Cash Revenue</p>
            <h3 className="text-3xl font-extrabold text-slate-800">${totalRevenue}.00</h3>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <DollarSign size={24} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex justify-between items-center relative overflow-hidden">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Pending Outstanding Dues</p>
            <h3 className="text-3xl font-extrabold text-rose-500">${outstandingDues}.00</h3>
          </div>
          <div className="p-4 bg-rose-50 text-rose-600 rounded-xl">
            <ShieldAlert size={24} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex justify-between items-center relative overflow-hidden">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Active Subscriptions</p>
            <h3 className="text-3xl font-extrabold text-blue-600">{activeSubscriptionsCount} Members</h3>
          </div>
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Users size={24} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex justify-between items-center relative overflow-hidden">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase">Licensed Staff</p>
            <h3 className="text-3xl font-extrabold text-purple-600">{coaches.length} Coaches</h3>
          </div>
          <div className="p-4 bg-purple-50 text-purple-600 rounded-xl">
            <Award size={24} />
          </div>
        </div>
      </div>

      {/* Directory Tab View selector */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        {/* Navigation Tab Header */}
        <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 gap-2">
          <button
            onClick={() => setActiveTab('players')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'players' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Players Directory ({players.length})
          </button>
          <button
            onClick={() => setActiveTab('coaches')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'coaches' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Coaches Directory ({coaches.length})
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'payments' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Simulated Payments & Checkout Log
          </button>
          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'subscriptions' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Configure Subscription Tiers
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6">
          
          {/* Tab 1: Players CRUD Directory */}
          {activeTab === 'players' && (
            <div className="space-y-6">
              {showPlayerForm && (
                <form onSubmit={handlePlayerSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4 animate-in slide-in-from-top-4 duration-200">
                  <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                    <h4 className="text-xs font-bold uppercase text-slate-500">Register New Athlete Profile</h4>
                    <button type="button" onClick={() => setShowPlayerForm(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">&times;</button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kobe Bryant"
                        value={newPlayer.name}
                        onChange={e => setNewPlayer({...newPlayer, name: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Age</label>
                      <input
                        type="number"
                        required
                        value={newPlayer.age}
                        onChange={e => setNewPlayer({...newPlayer, age: Number(e.target.value)})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Squad / Team</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Under-19 Elites"
                        value={newPlayer.team}
                        onChange={e => setNewPlayer({...newPlayer, team: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Primary Position</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Midfielder"
                        value={newPlayer.position}
                        onChange={e => setNewPlayer({...newPlayer, position: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Roster Status</label>
                      <select
                        value={newPlayer.status}
                        onChange={e => setNewPlayer({...newPlayer, status: e.target.value as any})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      >
                        <option>Active</option>
                        <option>Injured</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Dues Payment Status</label>
                      <select
                        value={newPlayer.duesStatus}
                        onChange={e => setNewPlayer({...newPlayer, duesStatus: e.target.value as any})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      >
                        <option>Paid</option>
                        <option>Pending</option>
                        <option>Overdue</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="kobe@club.com"
                        value={newPlayer.email}
                        onChange={e => setNewPlayer({...newPlayer, email: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Phone</label>
                      <input
                        type="text"
                        placeholder="(555) 333-4444"
                        value={newPlayer.phone}
                        onChange={e => setNewPlayer({...newPlayer, phone: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Init Attendance %</label>
                      <input
                        type="number"
                        value={newPlayer.attendanceRate}
                        onChange={e => setNewPlayer({...newPlayer, attendanceRate: Number(e.target.value)})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowPlayerForm(false)}
                      className="px-4 py-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-xs"
                    >
                      Add to Roster
                    </button>
                  </div>
                </form>
              )}

              {/* Table List */}
              <div className="overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-left text-xs text-slate-500">
                  <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3.5">Athlete</th>
                      <th className="px-6 py-3.5">Squad/Age</th>
                      <th className="px-6 py-3.5">Role/Pos</th>
                      <th className="px-6 py-3.5">Roster Status</th>
                      <th className="px-6 py-3.5">Att. Rate</th>
                      <th className="px-6 py-3.5">Dues Status</th>
                      <th className="px-6 py-3.5 text-right">Deduction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {players.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <span className="font-bold text-slate-800 text-sm block">{p.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{p.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <span className="font-bold text-slate-700 block">{p.team}</span>
                            <span className="text-slate-400">{p.age} yrs old</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <span className="font-semibold text-slate-700 block">{p.position}</span>
                            <span className="text-[10px] font-mono text-slate-400">Goals: {p.goals} | Assists: {p.assists}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            p.status === 'Active' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : p.status === 'Injured' 
                                ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                                : 'bg-slate-100 text-slate-600'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-slate-700">
                          {p.attendanceRate}%
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            p.duesStatus === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}>
                            {p.duesStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => onDeletePlayer(p.id)}
                            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-100 transition-all"
                            title="Remove Athlete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 2: Coaches CRUD Directory */}
          {activeTab === 'coaches' && (
            <div className="space-y-6">
              {showCoachForm && (
                <form onSubmit={handleCoachSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4 animate-in slide-in-from-top-4 duration-200">
                  <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                    <h4 className="text-xs font-bold uppercase text-slate-500">Register New Coach Profile</h4>
                    <button type="button" onClick={() => setShowCoachForm(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">&times;</button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Coach Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Pep Guardiola"
                        value={newCoach.name}
                        onChange={e => setNewCoach({...newCoach, name: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Specialization Area</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Counter attack patterns"
                        value={newCoach.specialization}
                        onChange={e => setNewCoach({...newCoach, specialization: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Licensing Standard</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. UEFA Pro, USSF A"
                        value={newCoach.license}
                        onChange={e => setNewCoach({...newCoach, license: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Hourly Consultation Rate ($)</label>
                      <input
                        type="number"
                        required
                        value={newCoach.hourlyRate}
                        onChange={e => setNewCoach({...newCoach, hourlyRate: Number(e.target.value)})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Years Experience</label>
                      <input
                        type="number"
                        required
                        value={newCoach.experienceYears}
                        onChange={e => setNewCoach({...newCoach, experienceYears: Number(e.target.value)})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="pep@club.com"
                        value={newCoach.email}
                        onChange={e => setNewCoach({...newCoach, email: e.target.value})}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowCoachForm(false)}
                      className="px-4 py-2 border border-slate-200 bg-white text-slate-600 rounded-lg text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                    >
                      Add Coach Profile
                    </button>
                  </div>
                </form>
              )}

              {/* Coaches list layout */}
              <div className="grid md:grid-cols-3 gap-6">
                {coaches.map((c) => (
                  <div key={c.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl font-bold text-xs">
                          {c.license.split(' ')[0]}
                        </div>
                        <button
                          onClick={() => onDeleteCoach(c.id)}
                          className="text-slate-300 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{c.name}</h4>
                        <p className="text-[11px] text-emerald-600 font-bold uppercase mt-0.5">{c.specialization}</p>
                      </div>

                      <hr className="border-slate-200" />

                      <div className="space-y-2 text-[11px] text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Mail size={12} className="text-slate-400" />
                          <span className="truncate max-w-[200px]">{c.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone size={12} className="text-slate-400" />
                          <span>{c.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={12} className="text-slate-400" />
                          <span>Joined: {c.joinedAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-3 border-t border-slate-200 flex justify-between items-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Consult rate</span>
                        <strong className="text-slate-800 font-extrabold">${c.hourlyRate}/hr</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Staff Rating</span>
                        <strong className="text-slate-800">★ {c.rating.toFixed(1)}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Simulated Payments Logs */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Receipt Ledger</h4>
                  <p className="text-xs text-slate-400">Ledger displaying memberships checkout transactions and simulated card dues receipts.</p>
                </div>
                <button
                  onClick={() => setShowPaymentForm(!showPaymentForm)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                >
                  <Plus size={14} /> Record Manual Payment
                </button>
              </div>

              {showPaymentForm && (
                <form onSubmit={handlePaymentSubmit} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4 max-w-md animate-in slide-in-from-top-4 duration-200">
                  <h4 className="text-xs font-bold text-slate-500 uppercase">Simulate Member Payment</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">For Athlete</label>
                      <select
                        required
                        value={paymentForm.userId}
                        onChange={e => setPaymentForm({...paymentForm, userId: e.target.value})}
                        className="w-full p-2 bg-white border border-slate-200 rounded text-xs outline-none"
                      >
                        <option value="">-- Choose Athlete --</option>
                        {players.map(p => (
                          <option key={p.id} value={p.id}>{p.name} ({p.team})</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Amount ($)</label>
                        <input
                          type="number"
                          required
                          value={paymentForm.amount}
                          onChange={e => setPaymentForm({...paymentForm, amount: Number(e.target.value)})}
                          className="w-full p-2 bg-white border border-slate-200 rounded text-xs outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Type</label>
                        <select
                          value={paymentForm.type}
                          onChange={e => setPaymentForm({...paymentForm, type: e.target.value as any})}
                          className="w-full p-2 bg-white border border-slate-200 rounded text-xs outline-none text-slate-600"
                        >
                          <option>Membership</option>
                          <option>Training Gear</option>
                          <option>Camp Registration</option>
                          <option>Coach Session</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button type="button" onClick={() => setShowPaymentForm(false)} className="px-3 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-600">Cancel</button>
                    <button type="submit" className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold">Record Transaction</button>
                  </div>
                </form>
              )}

              {/* Payment Receipt Cards/Ledger */}
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                {payments.slice().reverse().map((pay) => (
                  <div key={pay.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center hover:border-slate-200 transition-all">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">
                        {pay.type}
                      </span>
                      <h4 className="text-xs font-extrabold text-slate-800 mt-1">{pay.userName}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">Simulated via: {pay.paymentMethod} | {pay.date}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-extrabold text-emerald-600">+${pay.amount}.00</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                        {pay.status} ✓
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Subscriptions Plans Pricing Setup */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Configure Membership Pricing Plans</h4>
                <p className="text-xs text-slate-400">Edit prices for monthly subscriptions dynamically. These pricing updates propagate instantly to the Landing Checkout page!</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {subscriptionPlans.map((plan) => {
                  const isEditing = editingPlanId === plan.id;
                  return (
                    <div key={plan.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-slate-800 text-sm">{plan.name} Plan</h4>
                          {!isEditing ? (
                            <button
                              onClick={() => {
                                setEditingPlanId(plan.id);
                                setEditingPrice(plan.price);
                              }}
                              className="p-1 bg-white border border-slate-200 rounded text-slate-500 hover:text-slate-800"
                            >
                              <Edit2 size={12} />
                            </button>
                          ) : (
                            <div className="flex gap-1">
                              <button onClick={() => handleSavePrice(plan.id)} className="p-1 bg-emerald-500 text-white rounded"><Check size={12} /></button>
                              <button onClick={() => setEditingPlanId(null)} className="p-1 bg-slate-200 text-slate-600 rounded"><X size={12} /></button>
                            </div>
                          )}
                        </div>

                        <div className="flex items-baseline gap-1.5">
                          {isEditing ? (
                            <div className="flex items-center gap-1">
                              <span className="text-slate-400 font-bold">$</span>
                              <input
                                type="number"
                                value={editingPrice}
                                onChange={(e) => setEditingPrice(Number(e.target.value))}
                                className="w-16 p-1 bg-white border border-slate-200 rounded text-sm outline-none font-bold text-slate-800"
                              />
                            </div>
                          ) : (
                            <span className="text-3xl font-extrabold text-slate-800">${plan.price}</span>
                          )}
                          <span className="text-slate-400 text-xs font-semibold">/month</span>
                        </div>

                        <hr className="border-slate-200/80" />

                        <ul className="space-y-1.5 text-[11px] text-slate-500 font-medium">
                          {plan.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-emerald-600">✓</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 mt-3 border-t border-slate-200/60 text-[10px] text-slate-400 font-medium">
                        Active on player register cards.
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
