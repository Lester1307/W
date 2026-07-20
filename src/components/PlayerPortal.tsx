import React, { useState, useRef, useEffect } from 'react';
import { Calendar, User, Clock, MapPin, CheckCircle, HelpCircle, XCircle, Sparkles, Plus, Award, Activity, HelpCircle as Info } from 'lucide-react';
import { Player, PracticeSession, DrillTactic } from '../types';
import { DRILL_TACTICS } from '../data';

interface PlayerPortalProps {
  players: Player[];
  practices: PracticeSession[];
  onUpdateRSVP: (practiceId: string, status: 'Going' | 'Decline' | 'Tentative') => void;
  onPayDues: (playerId: string) => void;
  currentUser?: any;
}

export default function PlayerPortal({ players, practices, onUpdateRSVP, onPayDues, currentUser }: PlayerPortalProps) {
  // Let the user switch between seeded players to explore their different states! This is extremely interactive.
  const [activePlayerId, setActivePlayerId] = useState<string>(players[0]?.id || 'p1');

  // Auto-lock the player if they are logged in as a Player
  useEffect(() => {
    if (currentUser && currentUser.role === 'Player') {
      const uid = currentUser.id || currentUser.uid;
      // Check if we can find the player in the list
      const found = players.find(p => p.id === uid);
      if (found) {
        setActivePlayerId(uid);
      } else if (players.length > 0) {
        // If they just registered, they might be in the players state but not populated.
        // We fallback to checking if there is a match or create a temporary player record
        const matchingPlayer = players.find(p => p.email === currentUser.email);
        if (matchingPlayer) {
          setActivePlayerId(matchingPlayer.id);
        }
      }
    }
  }, [currentUser, players]);

  const activePlayer = players.find(p => p.id === activePlayerId) || players[0];

  // Tactics board state
  const [selectedTactic, setSelectedTactic] = useState<DrillTactic>(DRILL_TACTICS[0]);
  const [drillPositions, setDrillPositions] = useState(DRILL_TACTICS[0].positions);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  // Sync drill positions when changing tactical template
  useEffect(() => {
    setDrillPositions(selectedTactic.positions);
  }, [selectedTactic]);

  // Handle Dragging on the Interactive Soccer Tactics Field
  const handleMouseDown = (index: number) => {
    setDraggingIndex(index);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingIndex === null || !canvasContainerRef.current) return;
    const rect = canvasContainerRef.current.getBoundingClientRect();
    
    // Calculate percentage coordinates
    let x = ((e.clientX - rect.left) / rect.width) * 100;
    let y = ((e.clientY - rect.top) / rect.height) * 100;

    // Boundary constraints
    x = Math.max(2, Math.min(98, x));
    y = Math.max(2, Math.min(98, y));

    setDrillPositions(prev => {
      const updated = [...prev];
      updated[draggingIndex] = { ...updated[draggingIndex], x, y };
      return updated;
    });
  };

  const handleMouseUp = () => {
    setDraggingIndex(null);
  };

  // Local state for RSVPs
  const [rsvps, setRsvps] = useState<Record<string, 'Going' | 'Decline' | 'Tentative'>>({});

  const handleRsvpAction = (practiceId: string, status: 'Going' | 'Decline' | 'Tentative') => {
    setRsvps(prev => ({ ...prev, [practiceId]: status }));
    onUpdateRSVP(practiceId, status);
  };

  if (!activePlayer) {
    return <div className="text-center py-12 text-slate-500">No athletes available in the roster. Please add some first!</div>;
  }

  return (
    <div className="space-y-10 py-4" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
      {/* Header with Player Switched / Selector */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interactive Player Portal</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-1">Athlete Playroom</h2>
          <p className="text-sm text-slate-500 mt-0.5">Simulate different athletes to see customized stats, drill diagrams, and payment options.</p>
        </div>

        {currentUser && currentUser.role === 'Player' ? (
          <div className="bg-emerald-50 text-emerald-800 px-4 py-2.5 rounded-xl border border-emerald-100 flex items-center gap-2 text-xs font-bold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Authenticated as: <span className="underline">{activePlayer?.name}</span> ({activePlayer?.team})
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <label className="text-xs font-bold text-slate-500 uppercase">View Athlete Profile:</label>
            <select
              value={activePlayerId}
              onChange={(e) => setActivePlayerId(e.target.value)}
              className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl outline-none text-sm font-semibold text-slate-700 transition-all cursor-pointer"
            >
              {players.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.team})</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Roster Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column: Athlete Profile Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-md border border-slate-700/30 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl border border-emerald-500/20">
                <User size={28} />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                activePlayer.status === 'Active' 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                ● {activePlayer.status}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight">{activePlayer.name}</h3>
              <p className="text-sm text-emerald-400 mt-0.5 font-medium">{activePlayer.position}</p>
              <p className="text-xs text-slate-400 mt-1">{activePlayer.team}</p>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Joined Club:</span>
                <span className="font-semibold text-white">{activePlayer.joinedAt}</span>
              </div>
              <div className="flex justify-between">
                <span>Age Group:</span>
                <span className="font-semibold text-white">{activePlayer.age} yrs</span>
              </div>
              <div className="flex justify-between">
                <span>Email:</span>
                <span className="font-semibold text-white text-xs truncate max-w-[160px]">{activePlayer.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Phone:</span>
                <span className="font-semibold text-white">{activePlayer.phone}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Subscription status:</span>
              <span className="font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 text-xs">
                {activePlayer.subscriptionPlan || 'Standard Player'}
              </span>
            </div>

            {/* Dues action */}
            <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/40 flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Pending Dues</p>
                <p className={`text-base font-bold mt-0.5 ${
                  activePlayer.duesStatus === 'Paid' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {activePlayer.duesStatus === 'Paid' ? 'No outstanding' : '$79.00'}
                </p>
              </div>

              {activePlayer.duesStatus !== 'Paid' ? (
                <button
                  onClick={() => onPayDues(activePlayer.id)}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-all"
                >
                  Pay Dues
                </button>
              ) : (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-lg">
                  Paid ✓
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (2/3 width on large): Statistics & Performance Charts */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Performance Metrics</h3>
              <Activity className="text-emerald-600" size={18} />
            </div>
            <p className="text-xs text-slate-400">Real-time statistics recorded by UEFA and USSF coaches during drills and friendly scrimmages.</p>

            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                <span className="text-3xl font-extrabold text-slate-800">{activePlayer.goals}</span>
                <p className="text-xs font-medium text-slate-400 uppercase mt-1">Goals scored</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                <span className="text-3xl font-extrabold text-slate-800">{activePlayer.assists}</span>
                <p className="text-xs font-medium text-slate-400 uppercase mt-1">Assists logged</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                <span className="text-3xl font-extrabold text-emerald-600">{activePlayer.attendanceRate}%</span>
                <p className="text-xs font-medium text-slate-400 uppercase mt-1">Attendance rate</p>
              </div>
            </div>
          </div>

          {/* SVG Performance Chart visualization */}
          <div className="pt-6">
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Athletic Progression Index</h4>
            <div className="relative h-44 bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex items-end p-4">
              {/* Simple beautiful SVG chart lines */}
              <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Horizontal Guide lines */}
                <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="50" x2="400" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeWidth="1" />

                {/* Shaded Area */}
                <path 
                  d={`M0 90 L50 ${90 - (activePlayer.attendanceRate / 2)} L120 40 L200 60 L280 ${90 - (activePlayer.goals * 2)} L350 15 L400 90 Z`}
                  fill="url(#chart-grad)"
                />
                {/* Curve line */}
                <path 
                  d={`M0 90 Q 25 ${90 - (activePlayer.attendanceRate / 2)}, 50 ${90 - (activePlayer.attendanceRate / 2)} T 120 40 T 200 60 T 280 ${90 - (activePlayer.goals * 2)} T 350 15 T 400 30`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                
                {/* Data points */}
                <circle cx="50" cy={90 - (activePlayer.attendanceRate / 2)} r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="120" cy="40" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="200" cy="60" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="280" cy={90 - (activePlayer.goals * 2)} r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="350" cy="15" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
              </svg>

              <div className="w-full flex justify-between text-[10px] font-bold text-slate-400 relative z-10">
                <span>Conditioning</span>
                <span>Speed Drills</span>
                <span>Tactical Passing</span>
                <span>Shooting Accuracy</span>
                <span>Game Impact</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tactics Board Playground */}
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 bg-amber-50 text-amber-600 rounded">
                <Sparkles size={14} />
              </span>
              <h3 className="text-xl font-bold text-slate-800">Playbook Tactics Board</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">Select a tactic from our licensed templates and **DRAG THE ICONS** below to design plays!</p>
          </div>

          <div className="flex gap-2 shrink-0">
            {DRILL_TACTICS.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTactic(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  selectedTactic.id === t.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {t.title.split(' ')[0]} Drill
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Soccer Pitch Canvas Simulator */}
          <div className="lg:col-span-2 relative">
            <div 
              ref={canvasContainerRef}
              className="relative w-full h-80 sm:h-96 rounded-2xl bg-emerald-700 border-4 border-emerald-800 shadow-inner overflow-hidden cursor-crosshair select-none"
              style={{
                backgroundImage: 'radial-gradient(#10b981 30%, #047857 90%)'
              }}
            >
              {/* Field Markings */}
              <div className="absolute inset-x-0 inset-y-0 border-2 border-white/20 m-4 pointer-events-none" />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-28 border-2 border-white/20 border-l-0 pointer-events-none" />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-28 border-2 border-white/20 border-r-0 pointer-events-none" />
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-0.5 h-full bg-white/20 pointer-events-none" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/20 pointer-events-none" />

              {/* Draggable Players & Icons */}
              {drillPositions.map((pos, idx) => (
                <div
                  key={idx}
                  onMouseDown={() => handleMouseDown(idx)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] shadow-lg border-2 cursor-grab active:cursor-grabbing transition-shadow hover:shadow-xl select-none ${
                    pos.role === 'attacker'
                      ? 'bg-blue-600 text-white border-blue-400'
                      : pos.role === 'defender'
                        ? 'bg-rose-600 text-white border-rose-400'
                        : 'bg-yellow-400 text-slate-900 border-yellow-200 text-base'
                  }`}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                  }}
                  title="Drag me!"
                >
                  {pos.label}
                </div>
              ))}
            </div>
            
            <div className="absolute bottom-2 right-2 bg-slate-950/70 text-slate-300 text-[10px] px-2 py-0.5 rounded backdrop-blur-xs">
              Interact: Drag circles to reconfigure positions.
            </div>
          </div>

          {/* Drill Instructions */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                  {selectedTactic.category} Module
                </span>
                <h4 className="text-base font-extrabold text-slate-800 mt-2">{selectedTactic.title}</h4>
              </div>
              
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedTactic.description}
              </p>

              <hr className="border-slate-200" />

              <div className="space-y-2">
                <h5 className="text-xs font-bold text-slate-500 uppercase">Tactic Coordinates</h5>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {drillPositions.map((p, idx) => (
                    <div key={idx} className="flex justify-between text-xs text-slate-500 font-mono">
                      <span>Unit {p.label} ({p.role})</span>
                      <span>X: {Math.round(p.x)}% Y: {Math.round(p.y)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 text-xs text-slate-400 flex items-center gap-1.5 border-t border-slate-200/60">
              <Info size={14} className="text-slate-400 shrink-0" />
              <span>Modify coordinates by dragging elements directly.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Practice Sessions & Match RSVPs */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Your Training Schedule</h3>
        <p className="text-xs text-slate-400">RSVP for upcoming club sessions. Coaches use this list to design positional drills.</p>

        <div className="grid md:grid-cols-2 gap-6">
          {practices.map((session) => {
            const currentRsvp = rsvps[session.id] || 'Tentative';
            return (
              <div key={session.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between space-y-4 hover:border-slate-200 transition-all">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {session.drillType}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                      currentRsvp === 'Going' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : currentRsvp === 'Decline' 
                          ? 'bg-rose-50 text-rose-700' 
                          : 'bg-amber-50 text-amber-700'
                    }`}>
                      {currentRsvp === 'Going' && <CheckCircle size={12} />}
                      {currentRsvp === 'Decline' && <XCircle size={12} />}
                      {currentRsvp === 'Tentative' && <HelpCircle size={12} />}
                      {currentRsvp}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-800 leading-tight">{session.title}</h4>
                  <p className="text-xs text-slate-400">{session.description}</p>
                </div>

                <div className="space-y-2.5 text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-400" />
                    <span>{session.date} ({session.time})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-slate-400" />
                    <span>{session.field}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-slate-400" />
                    <span>Led by <strong className="text-slate-700">{session.coachName}</strong></span>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div className="flex gap-2">
                  <button
                    onClick={() => handleRsvpAction(session.id, 'Going')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentRsvp === 'Going'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Going
                  </button>
                  <button
                    onClick={() => handleRsvpAction(session.id, 'Tentative')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentRsvp === 'Tentative'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Tentative
                  </button>
                  <button
                    onClick={() => handleRsvpAction(session.id, 'Decline')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentRsvp === 'Decline'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Decline
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
