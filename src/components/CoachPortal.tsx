import React, { useState } from 'react';
import { Send, Users, Shield, MessageSquare, Calendar, Plus, Trash2, CheckCircle, Check, X, AlertCircle } from 'lucide-react';
import { Coach, Player, PracticeSession, CoachMessage, ScrimmageRequest } from '../types';

interface CoachPortalProps {
  coaches: Coach[];
  players: Player[];
  practices: PracticeSession[];
  messages: CoachMessage[];
  scrimmages: ScrimmageRequest[];
  onAddPractice: (practice: Omit<PracticeSession, 'id'>) => void;
  onAddMessage: (message: Omit<CoachMessage, 'id'>) => void;
  onAddScrimmage: (scrimmage: Omit<ScrimmageRequest, 'id'>) => void;
  onDeletePractice: (id: string) => void;
  onDeleteScrimmage: (id: string) => void;
}

export default function CoachPortal({
  coaches,
  players,
  practices,
  messages,
  scrimmages,
  onAddPractice,
  onAddMessage,
  onAddScrimmage,
  onDeletePractice,
  onDeleteScrimmage,
}: CoachPortalProps) {
  // Simulate which coach is viewing.
  const [activeCoachId, setActiveCoachId] = useState<string>(coaches[0]?.id || 'c1');
  const activeCoach = coaches.find(c => c.id === activeCoachId) || coaches[0];

  // Post message state
  const [msgTopic, setMsgTopic] = useState('');
  const [msgContent, setMsgContent] = useState('');

  // Create practice state
  const [showPracticeForm, setShowPracticeForm] = useState(false);
  const [practiceForm, setPracticeForm] = useState({
    title: '',
    date: '',
    time: '',
    field: 'Championship Field A',
    team: 'Under-19 Elites',
    drillType: 'Tactical Play',
    description: '',
    maxAttendees: 20,
  });

  // Create scrimmage state
  const [showScrimmageForm, setShowScrimmageForm] = useState(false);
  const [scrimmageForm, setScrimmageForm] = useState({
    opponentTeam: '',
    date: '',
    time: '',
    location: '',
    contactPerson: '',
    contactEmail: '',
    notes: '',
    scrimmageType: 'Practice Match' as any,
  });

  // Interactive attendance state (just simulation with instant visual feedback)
  const [presentPlayerIds, setPresentPlayerIds] = useState<Record<string, boolean>>({
    p1: true,
    p2: true,
    p3: false,
    p4: false,
    p5: true,
  });

  const toggleAttendance = (playerId: string) => {
    setPresentPlayerIds(prev => ({
      ...prev,
      [playerId]: !prev[playerId]
    }));
  };

  const handlePostMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgContent.trim() || !activeCoach) return;

    onAddMessage({
      senderName: activeCoach.name,
      senderRole: activeCoach.license,
      topic: msgTopic.trim() || 'General Strategy',
      content: msgContent.trim(),
      timestamp: new Date().toISOString(),
    });

    setMsgTopic('');
    setMsgContent('');
  };

  const handleCreatePractice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!practiceForm.title || !activeCoach) return;

    onAddPractice({
      title: practiceForm.title,
      date: practiceForm.date || new Date().toISOString().split('T')[0],
      time: practiceForm.time || '17:00 - 19:00',
      field: practiceForm.field,
      team: practiceForm.team,
      drillType: practiceForm.drillType,
      description: practiceForm.description || 'Standard tactical practice.',
      coachId: activeCoach.id,
      coachName: activeCoach.name,
      attendeesCount: 0,
      maxAttendees: Number(practiceForm.maxAttendees),
      status: 'Scheduled',
    });

    setShowPracticeForm(false);
    setPracticeForm({
      title: '',
      date: '',
      time: '',
      field: 'Championship Field A',
      team: 'Under-19 Elites',
      drillType: 'Tactical Play',
      description: '',
      maxAttendees: 20,
    });
  };

  const handleCreateScrimmage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scrimmageForm.opponentTeam) return;

    onAddScrimmage({
      opponentTeam: scrimmageForm.opponentTeam,
      date: scrimmageForm.date || new Date().toISOString().split('T')[0],
      time: scrimmageForm.time || '18:00',
      location: scrimmageForm.location || 'Championship Field A',
      contactPerson: scrimmageForm.contactPerson || 'Local Club Lead',
      contactEmail: scrimmageForm.contactEmail || 'contact@localclub.com',
      notes: scrimmageForm.notes || 'No extra notes.',
      scrimmageType: scrimmageForm.scrimmageType,
      status: 'Pending',
    });

    setShowScrimmageForm(false);
    setScrimmageForm({
      opponentTeam: '',
      date: '',
      time: '',
      location: '',
      contactPerson: '',
      contactEmail: '',
      notes: '',
      scrimmageType: 'Practice Match',
    });
  };

  if (!activeCoach) {
    return <div className="text-center py-12 text-slate-500">No coaches listed. Please add coaching profiles in the Manager Portal.</div>;
  }

  return (
    <div className="space-y-10 py-4">
      {/* Selector with Active Coach Profile */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="text-emerald-600 animate-pulse" size={16} />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Authorized Coach Dashboard</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-1">Coaches Tactical Portal</h2>
          <p className="text-sm text-slate-500 mt-0.5">Publish playbooks, coordinate scrimmages with external clubs, and logs team attendances.</p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-500 uppercase">Simulate Coach Profile:</label>
          <select
            value={activeCoachId}
            onChange={(e) => setActiveCoachId(e.target.value)}
            className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm font-semibold text-slate-700 transition-all cursor-pointer"
          >
            {coaches.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.specialization})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Columns (2/3 width): Messaging & Practices */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Coach to Coach Interaction (Board) */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs space-y-6">
            <div className="flex items-center gap-2">
              <MessageSquare className="text-emerald-600" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Coach-to-Coach Collaboration Board</h3>
            </div>
            
            <p className="text-xs text-slate-400 leading-normal">
              A private forum for club staff. Share strategic drill results, player progress indicators, or scrimmage suggestions.
            </p>

            {/* Post message Form */}
            <form onSubmit={handlePostMessage} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Topic (e.g. Defense strategy, Wing play overlaps)"
                  value={msgTopic}
                  onChange={e => setMsgTopic(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <span className="text-xs text-slate-400 font-mono flex items-center justify-end">
                  Posting as: <strong className="text-slate-600 ml-1">{activeCoach.name}</strong>
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Type advice, playbook notes or messages to other coaches..."
                  value={msgContent}
                  onChange={e => setMsgContent(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 shrink-0"
                >
                  <Send size={12} /> Send
                </button>
              </div>
            </form>

            {/* Messages Display */}
            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div key={msg.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1 hover:border-slate-200 transition-all">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-extrabold text-slate-700">{msg.senderName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                    Topic: {msg.topic || 'General Strategy'}
                  </p>
                  <p className="text-xs text-slate-600 leading-normal font-medium">{msg.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Coordination & Creation */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calendar className="text-emerald-600" size={20} />
                <h3 className="text-lg font-bold text-slate-800">Your Scheduled Practices</h3>
              </div>
              <button
                onClick={() => setShowPracticeForm(!showPracticeForm)}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
              >
                <Plus size={14} /> Schedule Session
              </button>
            </div>

            {showPracticeForm && (
              <form onSubmit={handleCreatePractice} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4 animate-in slide-in-from-top-3 duration-200">
                <h4 className="text-xs font-bold uppercase text-slate-500">New Training Session Details</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Session Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shooting Clinic & Volleys"
                      value={practiceForm.title}
                      onChange={e => setPracticeForm({...practiceForm, title: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Drill Type</label>
                    <select
                      value={practiceForm.drillType}
                      onChange={e => setPracticeForm({...practiceForm, drillType: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option>Tactical Play</option>
                      <option>Defense Practice</option>
                      <option>Offense Clinic</option>
                      <option>Aerobic Conditioning</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Field / Court</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Championship Field A"
                      value={practiceForm.field}
                      onChange={e => setPracticeForm({...practiceForm, field: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Target Squad</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Under-19 Elites"
                      value={practiceForm.team}
                      onChange={e => setPracticeForm({...practiceForm, team: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Date</label>
                    <input
                      type="date"
                      required
                      value={practiceForm.date}
                      onChange={e => setPracticeForm({...practiceForm, date: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Hours Schedule</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 16:00 - 18:00"
                      value={practiceForm.time}
                      onChange={e => setPracticeForm({...practiceForm, time: e.target.value})}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Coaching Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="Provide description of playbook drills, spacing setups, and expectations."
                    value={practiceForm.description}
                    onChange={e => setPracticeForm({...practiceForm, description: e.target.value})}
                    className="w-full p-3 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPracticeForm(false)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-xs text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
                  >
                    Confirm Session
                  </button>
                </div>
              </form>
            )}

            {/* Practices Grid List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {practices.filter(p => p.coachId === activeCoach.id || p.coachName === activeCoach.name).map((session) => (
                <div key={session.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col justify-between hover:border-slate-200 transition-all">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[10px] uppercase font-bold text-slate-400">{session.drillType}</span>
                      <button
                        onClick={() => onDeletePractice(session.id)}
                        className="text-slate-300 hover:text-rose-500 p-0.5 transition-colors"
                        title="Cancel Practice"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 leading-tight">{session.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{session.description}</p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-slate-200/50 space-y-1.5 text-[10px] text-slate-400 font-mono">
                    <div>Squad: <span className="text-slate-600 font-bold">{session.team}</span></div>
                    <div>Schedule: <span className="text-slate-600 font-bold">{session.date} ({session.time})</span></div>
                    <div>Location: <span className="text-slate-600 font-bold">{session.field}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Other Teams Scrimmage & Player Attendance */}
        <div className="space-y-8">
          
          {/* Other Teams coordination */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Users className="text-emerald-600" size={20} />
                <h3 className="text-lg font-bold text-slate-800">Other Teams Scrimmages</h3>
              </div>
              <button
                onClick={() => setShowScrimmageForm(!showScrimmageForm)}
                className="p-1 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200"
                title="Arrange scrimmage"
              >
                <Plus size={16} />
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              Coordinate joint practice sessions, friendly local league matches or tactical scrimmage trials.
            </p>

            {showScrimmageForm && (
              <form onSubmit={handleCreateScrimmage} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase">Propose Friendly Scrimmage</h4>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Opponent (e.g. Riverside FC)"
                    required
                    value={scrimmageForm.opponentTeam}
                    onChange={e => setScrimmageForm({...scrimmageForm, opponentTeam: e.target.value})}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      value={scrimmageForm.date}
                      onChange={e => setScrimmageForm({...scrimmageForm, date: e.target.value})}
                      className="px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Hours (e.g. 18:30)"
                      value={scrimmageForm.time}
                      onChange={e => setScrimmageForm({...scrimmageForm, time: e.target.value})}
                      className="px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Field Location"
                    value={scrimmageForm.location}
                    onChange={e => setScrimmageForm({...scrimmageForm, location: e.target.value})}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Opponent Contact Person"
                    value={scrimmageForm.contactPerson}
                    onChange={e => setScrimmageForm({...scrimmageForm, contactPerson: e.target.value})}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Contact Email"
                    value={scrimmageForm.contactEmail}
                    onChange={e => setScrimmageForm({...scrimmageForm, contactEmail: e.target.value})}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs outline-none"
                  />
                  <textarea
                    placeholder="Brief agenda/drills..."
                    rows={2}
                    value={scrimmageForm.notes}
                    onChange={e => setScrimmageForm({...scrimmageForm, notes: e.target.value})}
                    className="w-full p-2 bg-white border border-slate-200 rounded text-xs outline-none"
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowScrimmageForm(false)}
                    className="px-3 py-1.5 border border-slate-200 rounded text-[10px] text-slate-600 bg-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold"
                  >
                    Send Request
                  </button>
                </div>
              </form>
            )}

            {/* Scrimmages List */}
            <div className="space-y-4">
              {scrimmages.map((scrim) => (
                <div key={scrim.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {scrim.scrimmageType}
                      </span>
                      <h4 className="text-sm font-bold text-slate-800 mt-1.5">vs. {scrim.opponentTeam}</h4>
                    </div>

                    <button
                      onClick={() => onDeleteScrimmage(scrim.id)}
                      className="text-slate-300 hover:text-rose-500 transition-colors p-0.5"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="text-[11px] space-y-1 text-slate-500">
                    <div>📅 {scrim.date} (Hour: {scrim.time})</div>
                    <div>📍 Location: {scrim.location}</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-1 border-t border-slate-200/50 pt-1.5">
                      Contact: {scrim.contactPerson} ({scrim.contactEmail})
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs text-slate-400 font-medium">Status:</span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      scrim.status === 'Approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {scrim.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roster & Interactive Attendance Sheet */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Quick Attendance Log</h3>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                {players.filter(p => presentPlayerIds[p.id]).length} Present
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-normal">
              Mark attending players during active workouts. This dynamically impacts the individual players analytics index cards!
            </p>

            <div className="space-y-2 pt-2">
              {players.map((p) => {
                const isPresent = !!presentPlayerIds[p.id];
                return (
                  <div 
                    key={p.id}
                    onClick={() => toggleAttendance(p.id)}
                    className={`flex justify-between items-center p-2.5 rounded-xl border transition-all cursor-pointer select-none ${
                      isPresent 
                        ? 'bg-emerald-50/50 border-emerald-200/60 hover:bg-emerald-50' 
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{p.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{p.position}</p>
                    </div>

                    <button
                      type="button"
                      className={`p-1.5 rounded-full transition-all shrink-0 ${
                        isPresent
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-400 hover:bg-slate-300'
                      }`}
                    >
                      {isPresent ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
                    </button>
                  </div>
                );
              })}
            </div>
            
            <div className="text-[10px] text-slate-400 text-center font-medium">
              Click individual row cells to toggle member attendance status.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
