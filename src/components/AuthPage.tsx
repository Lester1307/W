import React, { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { Trophy, Shield, User, Mail, Lock, UserCheck, Phone, Award, Star, BookOpen, AlertCircle, Sparkles } from 'lucide-react';

interface AuthPageProps {
  onAuthSuccess: (userProfile: any) => void;
}

export default function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<'Player' | 'Coach' | 'Manager'>('Player');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  
  // Player specific fields
  const [age, setAge] = useState<number>(18);
  const [team, setTeam] = useState('Under-19 Elites');
  const [position, setPosition] = useState('Forward');

  // Coach specific fields
  const [specialization, setSpecialization] = useState('Defensive Strategy');
  const [license, setLicense] = useState('USSF B License');
  const [hourlyRate, setHourlyRate] = useState<number>(60);
  const [experienceYears, setExperienceYears] = useState<number>(5);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        // Sign up with Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Build base user profile
        const userProfile: any = {
          id: user.uid,
          uid: user.uid,
          name,
          email,
          role,
          phone,
          joinedAt: new Date().toISOString().split('T')[0]
        };

        // Add role-specific details
        if (role === 'Player') {
          userProfile.age = age;
          userProfile.team = team;
          userProfile.position = position;
          userProfile.status = 'Active';
          userProfile.duesStatus = 'Pending';
          userProfile.attendanceRate = 100;
          userProfile.goals = 0;
          userProfile.assists = 0;
          userProfile.subscriptionPlan = 'None';
        } else if (role === 'Coach') {
          userProfile.specialization = specialization;
          userProfile.license = license;
          userProfile.hourlyRate = hourlyRate;
          userProfile.experienceYears = experienceYears;
          userProfile.rating = 5.0;
        }

        // Save to Firestore under users collection
        await setDoc(doc(db, 'users', user.uid), userProfile);
        
        // Also save to corresponding specific state collection if Player or Coach
        if (role === 'Player') {
          await setDoc(doc(db, 'players', user.uid), {
            id: user.uid,
            name,
            age,
            team,
            position,
            status: 'Active',
            email,
            phone,
            duesStatus: 'Pending',
            joinedAt: userProfile.joinedAt,
            attendanceRate: 100,
            goals: 0,
            assists: 0
          });
        } else if (role === 'Coach') {
          await setDoc(doc(db, 'coaches', user.uid), {
            id: user.uid,
            name,
            specialization,
            license,
            email,
            phone,
            hourlyRate,
            rating: 5.0,
            experienceYears,
            joinedAt: userProfile.joinedAt
          });
        }

        onAuthSuccess(userProfile);
      } else {
        // Sign in with Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Fetch user profile from Firestore
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          onAuthSuccess(docSnap.data());
        } else {
          // Fallback if user document is somehow missing
          const fallbackProfile = {
            id: user.uid,
            uid: user.uid,
            name: user.displayName || email.split('@')[0],
            email: email,
            role: 'Player',
            joinedAt: new Date().toISOString().split('T')[0]
          };
          onAuthSuccess(fallbackProfile);
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
      {/* Brand Header Banner */}
      <div className="bg-slate-900 text-white p-8 text-center relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-emerald-600/10 rounded-full blur-2xl" />
        
        <div className="relative inline-flex p-3 bg-emerald-600 rounded-2xl mb-4 text-white shadow-lg shadow-emerald-950/45">
          <Trophy size={26} />
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">ClubManager <span className="text-emerald-400">Pro</span></h2>
        <p className="text-slate-400 text-xs mt-1.5 font-mono tracking-widest uppercase">Secure Firebase Gate</p>
      </div>

      <div className="p-8">
        {/* Sign In vs Sign Up Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setIsSignUp(false); setError(null); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              !isSignUp ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsSignUp(true); setError(null); }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
              isSignUp ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="space-y-3 mb-5">
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-medium flex items-center gap-2.5">
              <AlertCircle size={15} className="shrink-0" />
              <span className="leading-relaxed">{error}</span>
            </div>

            {error.includes('operation-not-allowed') && (
              <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl text-xs space-y-2.5 shadow-xs animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 font-bold text-amber-800 uppercase tracking-wide">
                  <Sparkles size={14} className="animate-pulse text-amber-600" />
                  <span>How to fix this in Firebase Console:</span>
                </div>
                <p className="font-medium text-slate-600 leading-relaxed">
                  The <strong>Email/Password</strong> sign-in provider is currently disabled for this Firebase project. To enable it:
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 font-medium text-slate-700 leading-relaxed">
                  <li>Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline font-bold hover:text-emerald-600">Firebase Console</a>.</li>
                  <li>Open your project (e.g. <strong>sports-club-760e2</strong>).</li>
                  <li>Click on <strong>Authentication</strong> in the left sidebar menu (under Build).</li>
                  <li>Click on the <strong>"Sign-in method"</strong> tab at the top.</li>
                  <li>Click <strong>"Add new provider"</strong> and select <strong>"Email/Password"</strong>.</li>
                  <li>Toggle the first <strong>"Enable"</strong> switch (keep Passwordless link disabled) and click <strong>"Save"</strong>.</li>
                </ol>
                <p className="text-[10px] text-amber-700/80 font-bold italic pt-1 border-t border-amber-200/60">
                  Note: Once enabled, return here and try creating your account or signing in again!
                </p>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Sign Up Fields */}
          {isSignUp && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400"><User size={16} /></span>
                  <input
                    type="text"
                    required
                    placeholder="Michael Jordan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400"><Phone size={16} /></span>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-800"
                  />
                </div>
              </div>

              {/* Role Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Your Club Role</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('Player')}
                    className={`py-2 px-1 border rounded-xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      role === 'Player'
                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-700 font-extrabold'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <User size={16} />
                    <span>Athlete</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('Coach')}
                    className={`py-2 px-1 border rounded-xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      role === 'Coach'
                        ? 'border-blue-500 bg-blue-50/50 text-blue-700 font-extrabold'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <Award size={16} />
                    <span>Coach</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('Manager')}
                    className={`py-2 px-1 border rounded-xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
                      role === 'Manager'
                        ? 'border-purple-500 bg-purple-50/50 text-purple-700 font-extrabold'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <Shield size={16} />
                    <span>Manager</span>
                  </button>
                </div>
              </div>

              {/* Role specific forms */}
              {role === 'Player' && (
                <div className="p-3 bg-emerald-50/30 border border-emerald-100 rounded-xl space-y-3">
                  <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sparkles size={11} /> Athlete Membership Profile
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Age</label>
                      <input
                        type="number"
                        min={5}
                        max={90}
                        value={age}
                        onChange={(e) => setAge(parseInt(e.target.value) || 18)}
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Squad / Team</label>
                      <select
                        value={team}
                        onChange={(e) => setTeam(e.target.value)}
                        className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                      >
                        <option value="Under-19 Elites">U19 Elites</option>
                        <option value="Women First Team">Women First</option>
                        <option value="Men First Team">Men First</option>
                        <option value="All Squads">All Squads</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Position</label>
                    <input
                      type="text"
                      placeholder="Striker, Midfielder, GK..."
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                    />
                  </div>
                </div>
              )}

              {role === 'Coach' && (
                <div className="p-3 bg-blue-50/30 border border-blue-100 rounded-xl space-y-3">
                  <p className="text-[10px] text-blue-700 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Award size={11} /> Licensed Coaching Profile
                  </p>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Specialization</label>
                    <input
                      type="text"
                      placeholder="Defensive strategy, Wing play, Conditioning..."
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Hourly Rate ($)</label>
                      <input
                        type="number"
                        min={1}
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(parseInt(e.target.value) || 60)}
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Experience (Yrs)</label>
                      <input
                        type="number"
                        min={0}
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(parseInt(e.target.value) || 0)}
                        className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">License Level</label>
                    <input
                      type="text"
                      placeholder="UEFA Pro License, USSF A License..."
                      value={license}
                      onChange={(e) => setLicense(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Common Email & Password fields */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-400"><Mail size={16} /></span>
              <input
                type="email"
                required
                placeholder="athlete@clubmanager.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-400"><Lock size={16} /></span>
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-800"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-xl font-bold transition-all text-center block text-sm mt-6 text-white shadow-lg ${
              isSignUp 
                ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-200' 
                : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-200'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Processing...
              </span>
            ) : isSignUp ? (
              'Complete Registration'
            ) : (
              'Sign In to Dashboard'
            )}
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 font-medium mt-6">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
            className="text-emerald-600 hover:text-emerald-500 font-bold underline bg-transparent border-none cursor-pointer"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
}
