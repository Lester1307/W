import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import LandingPage from './components/LandingPage';
import PlayerPortal from './components/PlayerPortal';
import CoachPortal from './components/CoachPortal';
import ManagerPortal from './components/ManagerPortal';
import AuthPage from './components/AuthPage';

import { Player, Coach, PracticeSession, CoachMessage, ScrimmageRequest, PaymentRecord, SubscriptionPlan } from './types';
import { 
  INITIAL_PLAYERS, 
  INITIAL_COACHES, 
  INITIAL_PRACTICES, 
  INITIAL_MESSAGES, 
  INITIAL_SCRIMMAGES, 
  INITIAL_PAYMENTS, 
  SUBSCRIPTION_PLANS 
} from './data';

import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc, 
  onSnapshot, 
  getDoc,
  writeBatch
} from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { db, auth } from './lib/firebase';

import { Sparkles, UserCheck, ShieldAlert, BookOpen, AlertCircle, Lock, Trophy, LogOut } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'landing' | 'player' | 'coach' | 'manager'>('landing');

  // Unified Reactive Firestore States
  const [players, setPlayers] = useState<Player[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [practices, setPractices] = useState<PracticeSession[]>([]);
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [scrimmages, setScrimmages] = useState<ScrimmageRequest[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [subscriptionPlans, setSubscriptionPlans] = useState<SubscriptionPlan[]>([]);

  // Auth States
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // 1. Setup Auth Listener
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setCurrentUser(userSnap.data());
          } else {
            const baseProfile = {
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Athlete',
              email: firebaseUser.email || '',
              role: 'Player',
              joinedAt: new Date().toISOString().split('T')[0]
            };
            await setDoc(userRef, baseProfile);
            setCurrentUser(baseProfile);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setCurrentUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  // 2. Setup Real-time Synchronizations with Auto-Seeding (when user is logged in)
  useEffect(() => {
    if (!currentUser) return;

    const unsubPlayers = onSnapshot(collection(db, 'players'), (snapshot) => {
      if (snapshot.empty) {
        // Run seed batch
        INITIAL_PLAYERS.forEach(async (p) => {
          await setDoc(doc(db, 'players', p.id), p);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as Player);
        setPlayers(list);
      }
    });

    const unsubCoaches = onSnapshot(collection(db, 'coaches'), (snapshot) => {
      if (snapshot.empty) {
        INITIAL_COACHES.forEach(async (c) => {
          await setDoc(doc(db, 'coaches', c.id), c);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as Coach);
        setCoaches(list);
      }
    });

    const unsubPractices = onSnapshot(collection(db, 'practices'), (snapshot) => {
      if (snapshot.empty) {
        INITIAL_PRACTICES.forEach(async (p) => {
          await setDoc(doc(db, 'practices', p.id), p);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as PracticeSession);
        setPractices(list);
      }
    });

    const unsubMessages = onSnapshot(collection(db, 'messages'), (snapshot) => {
      if (snapshot.empty) {
        INITIAL_MESSAGES.forEach(async (m) => {
          await setDoc(doc(db, 'messages', m.id), m);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as CoachMessage);
        const sorted = list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setMessages(sorted);
      }
    });

    const unsubScrimmages = onSnapshot(collection(db, 'scrimmages'), (snapshot) => {
      if (snapshot.empty) {
        INITIAL_SCRIMMAGES.forEach(async (s) => {
          await setDoc(doc(db, 'scrimmages', s.id), s);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as ScrimmageRequest);
        setScrimmages(list);
      }
    });

    const unsubPayments = onSnapshot(collection(db, 'payments'), (snapshot) => {
      if (snapshot.empty) {
        INITIAL_PAYMENTS.forEach(async (pay) => {
          await setDoc(doc(db, 'payments', pay.id), pay);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as PaymentRecord);
        const sorted = list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setPayments(sorted);
      }
    });

    const unsubPlans = onSnapshot(collection(db, 'plans'), (snapshot) => {
      if (snapshot.empty) {
        SUBSCRIPTION_PLANS.forEach(async (plan) => {
          await setDoc(doc(db, 'plans', plan.id), plan);
        });
      } else {
        const list = snapshot.docs.map(d => d.data() as SubscriptionPlan);
        const orderMap: Record<string, number> = { sub_basic: 0, sub_pro: 1, sub_elite: 2 };
        const sorted = list.sort((a, b) => (orderMap[a.id] ?? 0) - (orderMap[b.id] ?? 0));
        setSubscriptionPlans(sorted);
      }
    });

    return () => {
      unsubPlayers();
      unsubCoaches();
      unsubPractices();
      unsubMessages();
      unsubScrimmages();
      unsubPayments();
      unsubPlans();
    };
  }, [currentUser]);

  // Logout Helper
  const handleSignOut = async () => {
    await signOut(auth);
    setCurrentUser(null);
    setCurrentTab('landing');
  };

  // State manipulation endpoints using Firestore DB
  const handleAddPlayer = async (player: Player) => {
    await setDoc(doc(db, 'players', player.id), player);
  };

  const handleDeletePlayer = async (id: string) => {
    await deleteDoc(doc(db, 'players', id));
  };

  const handleAddCoach = async (coach: Coach) => {
    await setDoc(doc(db, 'coaches', coach.id), coach);
  };

  const handleDeleteCoach = async (id: string) => {
    await deleteDoc(doc(db, 'coaches', id));
  };

  const handleAddPractice = async (practice: Omit<PracticeSession, 'id'>) => {
    const id = 'session_' + Date.now();
    const session: PracticeSession = {
      ...practice,
      id,
    };
    await setDoc(doc(db, 'practices', id), session);
  };

  const handleDeletePractice = async (id: string) => {
    await deleteDoc(doc(db, 'practices', id));
  };

  const handleAddMessage = async (msg: Omit<CoachMessage, 'id'>) => {
    const id = 'msg_' + Date.now();
    const message: CoachMessage = {
      ...msg,
      id,
    };
    await setDoc(doc(db, 'messages', id), message);
  };

  const handleAddScrimmage = async (scrim: Omit<ScrimmageRequest, 'id'>) => {
    const id = 'scrim_' + Date.now();
    const scrimmage: ScrimmageRequest = {
      ...scrim,
      id,
    };
    await setDoc(doc(db, 'scrimmages', id), scrimmage);
  };

  const handleDeleteScrimmage = async (id: string) => {
    await deleteDoc(doc(db, 'scrimmages', id));
  };

  const handleAddPayment = async (pay: Omit<PaymentRecord, 'id'>) => {
    const id = 'pay_' + Date.now();
    const record: PaymentRecord = {
      ...pay,
      id,
    };
    await setDoc(doc(db, 'payments', id), record);
  };

  const handleUpdateSubscriptionPrice = async (planId: string, newPrice: number) => {
    await updateDoc(doc(db, 'plans', planId), { price: newPrice });
  };

  const handleUpdatePlayerSubscription = async (playerId: string, planName: string) => {
    await updateDoc(doc(db, 'players', playerId), { subscriptionPlan: planName, duesStatus: 'Paid' });
    try {
      await updateDoc(doc(db, 'users', playerId), { subscriptionPlan: planName, duesStatus: 'Paid' });
    } catch (_) {}
  };

  const handleUpdateRSVP = async (practiceId: string, status: 'Going' | 'Decline' | 'Tentative') => {
    const p = practices.find(session => session.id === practiceId);
    if (p) {
      const diff = status === 'Going' ? 1 : 0;
      const count = Math.min(p.maxAttendees, p.attendeesCount + diff);
      await updateDoc(doc(db, 'practices', practiceId), { attendeesCount: count });
    }
  };

  const handlePayDues = async (playerId: string) => {
    const matchedPlayer = players.find(p => p.id === playerId);
    if (!matchedPlayer) return;

    await handleAddPayment({
      userId: matchedPlayer.id,
      userName: matchedPlayer.name,
      amount: 79,
      date: new Date().toISOString().split('T')[0],
      type: 'Membership',
      paymentMethod: 'Instant Dues Transfer',
      status: 'Completed',
    });

    await updateDoc(doc(db, 'players', playerId), { duesStatus: 'Paid' });
    try {
      await updateDoc(doc(db, 'users', playerId), { duesStatus: 'Paid' });
    } catch (_) {}
  };

  // Reset entire Firestore Database and reseed back to default
  const handleResetDemoData = async () => {
    if (confirm("Clear live Firestore databases and reseed defaults?")) {
      setAuthLoading(true);
      try {
        // Just delete local storage cache so Firebase snapshots can cleanly re-seed
        localStorage.clear();
        
        // Batch delete and reseed
        const collectionsToReset = ['players', 'coaches', 'practices', 'messages', 'scrimmages', 'payments', 'plans'];
        for (const col of collectionsToReset) {
          // In real Firestore, deletes should be done by deleting docs, but clearing collections is enough here
          // We can just trigger empty states to allow the code's auto-seeding to run!
          const deleteEndpoint = async (item: any) => {
            try {
              await deleteDoc(doc(db, col, item.id));
            } catch (_) {}
          };
          if (col === 'players') players.forEach(deleteEndpoint);
          if (col === 'coaches') coaches.forEach(deleteEndpoint);
          if (col === 'practices') practices.forEach(deleteEndpoint);
          if (col === 'messages') messages.forEach(deleteEndpoint);
          if (col === 'scrimmages') scrimmages.forEach(deleteEndpoint);
          if (col === 'payments') payments.forEach(deleteEndpoint);
          if (col === 'plans') subscriptionPlans.forEach(deleteEndpoint);
        }

        alert("Database cleared. resyncing data...");
        window.location.reload();
      } catch (err) {
        console.error(err);
      } finally {
        setAuthLoading(false);
      }
    }
  };

  // Check role-based constraints
  const canAccessPlayerTab = !currentUser || currentUser.role === 'Player' || currentUser.role === 'Manager';
  const canAccessCoachTab = !currentUser || currentUser.role === 'Coach' || currentUser.role === 'Manager';
  const canAccessManagerTab = !currentUser || currentUser.role === 'Manager';

  const isRestricted = 
    (currentTab === 'player' && !canAccessPlayerTab) ||
    (currentTab === 'coach' && !canAccessCoachTab) ||
    (currentTab === 'manager' && !canAccessManagerTab);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* Floating Header Switcher Instructions Bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-white/95 px-4 py-3 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <p className="text-xs font-semibold tracking-wide">
            <span className="text-emerald-400">Firebase Operations Online</span>: Full auth & sync dashboard active!
          </p>
        </div>

        {/* Short Guided Toggles */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] uppercase text-slate-400 font-bold hidden sm:inline">Portal quick links:</span>
          <div className="inline-flex rounded-lg bg-slate-800 p-1 border border-slate-700/60">
            <button 
              onClick={() => setCurrentTab('landing')}
              className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                currentTab === 'landing' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button 
              onClick={() => setCurrentTab('player')}
              className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                currentTab === 'player' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              Athlete Portal
            </button>
            <button 
              onClick={() => setCurrentTab('coach')}
              className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                currentTab === 'coach' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              Coach Portal
            </button>
            <button 
              onClick={() => setCurrentTab('manager')}
              className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                currentTab === 'manager' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              Manager Portal
            </button>
          </div>

          <button
            onClick={handleResetDemoData}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-bold text-slate-300 transition-all cursor-pointer"
            title="Reset and seed Firebase"
          >
            Reset Seed
          </button>
        </div>
      </div>

      {/* Main Top Header Navigation */}
      <Navigation currentTab={currentTab} onTabChange={setCurrentTab} currentUser={currentUser} onSignOut={handleSignOut} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dynamic Instructional Banner depending on the active tab */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs mb-8 flex items-center gap-3.5">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            {currentTab === 'landing' && <BookOpen size={18} />}
            {currentTab === 'player' && <UserCheck size={18} />}
            {currentTab === 'coach' && <Sparkles size={18} />}
            {currentTab === 'manager' && <ShieldAlert size={18} />}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {currentTab === 'landing' && "Simulate Subscription Purchase"}
              {currentTab === 'player' && "Drag-and-Drop Playbook"}
              {currentTab === 'coach' && "Coach Messaging & External Scrimmage"}
              {currentTab === 'manager' && "Operations Hub & pricing setup"}
            </h4>
            <p className="text-[11px] text-slate-500 font-medium">
              {currentTab === 'landing' && "Click 'Purchase Membership' under standard, pro, or elite plans to register a simulated billing transaction!"}
              {currentTab === 'player' && "Drag the GK, LW, RW or soccer ball icons directly inside the green field pitch tactics canvas to outline drilling strategies!"}
              {currentTab === 'coach' && "Leave custom tactics advices on the collaborative forum board or propose training scrimmage requests with local competitor clubs."}
              {currentTab === 'manager' && "Add, delete, or review licensed coaches or players rosters. Prices changed here will instantly update the landing subscription cards!"}
            </p>
          </div>
        </div>

        {/* Auth Loading Cover */}
        {authLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Syncing Firebase Auth Sessions...</p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            
            {/* 1. If trying to access any Portal tab but not signed in -> Render Auth Page */}
            {currentTab !== 'landing' && !currentUser ? (
              <div className="space-y-8">
                <div className="max-w-md mx-auto text-center space-y-2">
                  <div className="inline-flex p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
                    <Lock size={20} />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Authentication Required</h3>
                  <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto">
                    To access the Athlete, Coach, or Management portal operations, please sign in or register a new club account below.
                  </p>
                </div>
                <AuthPage onAuthSuccess={(profile) => setCurrentUser(profile)} />
              </div>
            ) : isRestricted ? (
              /* 2. Access Restriction Screen (Role mismatch) */
              <div className="max-w-md mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-xl text-center space-y-6">
                <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto border border-red-100">
                  <ShieldAlert size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-800">Roster Access Denied</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Your active registered profile role is <strong>{currentUser?.role}</strong>. You do not have permissions to access the {currentTab === 'player' ? 'Athlete' : currentTab === 'coach' ? 'Coach' : 'Manager'} Portal.
                  </p>
                </div>
                
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-left space-y-1.5">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Diagnostics</p>
                  <p className="text-xs text-slate-700 font-medium">Name: <span className="font-semibold">{currentUser?.name}</span></p>
                  <p className="text-xs text-slate-700 font-medium">Role Access: <span className="font-semibold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold uppercase">{currentUser?.role}</span></p>
                </div>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setCurrentTab('landing')}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Return to Overview
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut size={13} /> Change User
                  </button>
                </div>
              </div>
            ) : (
              /* 3. Permitted Portal Views */
              <>
                {currentTab === 'landing' && (
                  <LandingPage 
                    players={players} 
                    onAddPayment={handleAddPayment} 
                    onUpdatePlayerSubscription={handleUpdatePlayerSubscription} 
                  />
                )}

                {currentTab === 'player' && (
                  <PlayerPortal 
                    players={players} 
                    practices={practices} 
                    onUpdateRSVP={handleUpdateRSVP} 
                    onPayDues={handlePayDues}
                    currentUser={currentUser}
                  />
                )}

                {currentTab === 'coach' && (
                  <CoachPortal 
                    coaches={coaches} 
                    players={players} 
                    practices={practices} 
                    messages={messages} 
                    scrimmages={scrimmages} 
                    onAddPractice={handleAddPractice} 
                    onAddMessage={handleAddMessage} 
                    onAddScrimmage={handleAddScrimmage} 
                    onDeletePractice={handleDeletePractice} 
                    onDeleteScrimmage={handleDeleteScrimmage} 
                  />
                )}

                {currentTab === 'manager' && (
                  <ManagerPortal 
                    players={players} 
                    coaches={coaches} 
                    payments={payments} 
                    subscriptionPlans={subscriptionPlans} 
                    onAddPlayer={handleAddPlayer} 
                    onDeletePlayer={handleDeletePlayer} 
                    onAddCoach={handleAddCoach} 
                    onDeleteCoach={handleDeleteCoach} 
                    onAddPayment={handleAddPayment} 
                    onUpdateSubscriptionPrice={handleUpdateSubscriptionPrice} 
                  />
                )}
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 font-medium">
        <p>&copy; {new Date().getFullYear()} ClubManager Pro. All live sports operational databases synchronized.</p>
      </footer>
    </div>
  );
}
