import React, { useState } from 'react';
import { Trophy, Calendar, Users, Award, Shield, Check, Zap, CreditCard, Sparkles } from 'lucide-react';
import { SubscriptionPlan, PaymentRecord, Player } from '../types';
import { SUBSCRIPTION_PLANS } from '../data';

interface LandingPageProps {
  players: Player[];
  onAddPayment: (payment: Omit<PaymentRecord, 'id'>) => void;
  onUpdatePlayerSubscription: (playerId: string, planName: string) => void;
}

export default function LandingPage({ players, onAddPayment, onUpdatePlayerSubscription }: LandingPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [checkoutPlayerId, setCheckoutPlayerId] = useState<string>('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPlayerId || !selectedPlan) return;

    setIsProcessing(true);
    setTimeout(() => {
      const selectedPlayer = players.find(p => p.id === checkoutPlayerId);
      if (selectedPlayer) {
        onAddPayment({
          userId: selectedPlayer.id,
          userName: selectedPlayer.name,
          amount: selectedPlan.price,
          date: new Date().toISOString().split('T')[0],
          type: 'Membership',
          paymentMethod: 'Credit Card (Simulated)',
          status: 'Completed',
        });
        onUpdatePlayerSubscription(selectedPlayer.id, selectedPlan.name);
      }
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setSelectedPlan(null);
        setCheckoutPlayerId('');
        setCardNumber('');
        setCardExpiry('');
        setCardCvc('');
      }, 2500);
    }, 1500);
  };

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-radial from-emerald-800 to-slate-900 text-white p-8 md:p-16 shadow-xl border border-emerald-700/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-bold border border-emerald-500/20">
            <Sparkles size={14} className="animate-pulse" />
            Empowering Champions of Tomorrow
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Elevate Your Game at <br/>
            <span className="text-emerald-400 font-extrabold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">ClubManager Pro</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-xl">
            A state-of-the-art sports coaching, tactical development, and athletic tracking system. Coordinate rosters, practice playbooks, and subscription operations seamlessly.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#plans" className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-950/50 transition-all duration-200">
              View Club Plans
            </a>
            <div className="px-5 py-3 bg-slate-800/80 hover:bg-slate-800 backdrop-blur-sm text-slate-300 font-medium rounded-xl border border-slate-700 transition-all">
              Pre-populated with Playbook & Rosters
            </div>
          </div>
        </div>
      </div>

      {/* Overview Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Total Athletes</p>
            <h3 className="text-2xl font-bold text-slate-800">{players.length + 8} Active</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Championships</p>
            <h3 className="text-2xl font-bold text-slate-800">12 Trophies</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Practices Slated</p>
            <h3 className="text-2xl font-bold text-slate-800">8 Weekly</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-4">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-xl">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Elite Coaches</p>
            <h3 className="text-2xl font-bold text-slate-800">Licensed Pro</h3>
          </div>
        </div>
      </div>

      {/* Facilities & Overview Description */}
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xs">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-slate-800">World-Class Facilities & Tactics</h2>
          <p className="text-slate-500">
            We offer premium athletic spaces and modern software solutions to manage player rosters, build strategies, and maintain simple, recurring sports operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">1</div>
            <h4 className="text-lg font-bold text-slate-800">Premier Stadium Grounds</h4>
            <p className="text-slate-500 text-sm">
              Equipped with three grass courts and turf fields suitable for both training regimens and professional championship friendly scrimmages.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">2</div>
            <h4 className="text-lg font-bold text-slate-800">Tactics Board Playbooks</h4>
            <p className="text-slate-500 text-sm">
              Our digital drawing playbooks enable licensed coaches to present live defensive configurations and transitional counter-attack templates.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">3</div>
            <h4 className="text-lg font-bold text-slate-800">Unified Payment & Roster Hub</h4>
            <p className="text-slate-500 text-sm">
              Track athletes monthly dues, register recurring memberships, log individual scrimmage matches, and update club directories with single-click actions.
            </p>
          </div>
        </div>
      </div>

      {/* Subscription Plans Section */}
      <div id="plans" className="space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Simple Subscription Plans</h2>
          <p className="text-slate-500">
            Choose a suitable membership tier. All plans update immediately in the Management & Player dashboard roster systems!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-md relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
            >
              {plan.id === 'sub_pro' && (
                <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Zap size={12} fill="white" /> Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mt-1">Full club access</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-800">${plan.price}</span>
                  <span className="text-slate-400 text-sm">/{plan.interval}</span>
                </div>

                <hr className="border-slate-100" />

                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <div className="p-0.5 rounded-full bg-emerald-50 text-emerald-600 mt-0.5 shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={() => setSelectedPlan(plan)}
                  className={`w-full py-3 px-4 rounded-xl font-bold transition-all text-center block text-sm ${
                    plan.id === 'sub_pro'
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-200'
                      : plan.id === 'sub_elite'
                        ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-200'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-200'
                  }`}
                >
                  Purchase Membership
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription/Checkout Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 flex justify-between items-center relative">
              <div>
                <h3 className="text-lg font-bold">Secure Checkout</h3>
                <p className="text-xs text-slate-300">ClubManager Pro Operations Gate</p>
              </div>
              <button 
                onClick={() => setSelectedPlan(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              >
                <span className="text-xl font-medium">&times;</span>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {paymentSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-extrabold animate-bounce">
                    ✓
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">Payment Completed!</h4>
                  <p className="text-sm text-slate-500">
                    The member’s profile has been updated to <strong>{selectedPlan.name}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  {/* Order summary */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Order Summary</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-800">{selectedPlan.name} Plan</span>
                      <span className="font-extrabold text-slate-900">${selectedPlan.price}/mo</span>
                    </div>
                  </div>

                  {/* Player Association */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Associate with Club Member</label>
                    <select
                      required
                      value={checkoutPlayerId}
                      onChange={(e) => setCheckoutPlayerId(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-700 text-sm bg-white"
                    >
                      <option value="">-- Choose active roster player --</option>
                      {players.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.team})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Simulated Credit Card Inputs */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-slate-700">Simulated Card Details</label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="4000 1234 5678 9010"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                      <CreditCard className="absolute left-3.5 top-3 text-slate-400" size={16} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                      <input
                        type="password"
                        required
                        placeholder="CVC"
                        maxLength={3}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md shadow-emerald-100 transition-all text-sm flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Processing Payment...
                      </span>
                    ) : (
                      `Complete Payment $${selectedPlan.price}.00`
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
