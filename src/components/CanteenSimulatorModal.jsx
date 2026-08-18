import React, { useState } from 'react';
import { X, Utensils, Clock, CheckCircle2, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';

export default function CanteenSimulatorModal({ isOpen, onClose }) {
  const [cart, setCart] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('12:30 PM - 01:00 PM');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const menuItems = [
    { id: 1, name: 'Special Veg Thali', price: '₹90', prepTime: '10 min', cal: '450 kcal' },
    { id: 2, name: 'Paneer Butter Masala Combo', price: '₹120', prepTime: '12 min', cal: '520 kcal' },
    { id: 3, name: 'South Indian Dosa Platter', price: '₹70', prepTime: '8 min', cal: '340 kcal' },
    { id: 4, name: 'Fresh Cold Coffee & Sandwich', price: '₹60', prepTime: '5 min', cal: '280 kcal' }
  ];

  const timeSlots = ['12:00 PM - 12:30 PM', '12:30 PM - 01:00 PM', '01:00 PM - 01:30 PM', '01:30 PM - 02:00 PM'];

  const toggleCart = (item) => {
    if (cart.find((i) => i.id === item.id)) {
      setCart(cart.filter((i) => i.id !== item.id));
    } else {
      setCart([...cart, item]);
    }
  };

  const handleConfirmOrder = () => {
    setOrderConfirmed(true);
    setTimeout(() => {
      setOrderConfirmed(false);
      setCart([]);
      onClose();
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-slate-700/80 light-theme:border-slate-300 shadow-2xl overflow-hidden relative my-8">
        {/* Header */}
        <div className="p-6 bg-slate-900/90 light-theme:bg-slate-100 flex items-center justify-between border-b border-slate-800 light-theme:border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900 flex items-center gap-2">
                Canteen Pre-booking Simulator
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  -25% Wait Time
                </span>
              </h3>
              <p className="text-xs text-slate-400 light-theme:text-slate-600">
                Interactive preview of Anushka's Canteen Meal Pre-booking Application
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 light-theme:bg-slate-200 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {orderConfirmed ? (
            <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-100 light-theme:text-slate-900">
                Meal Pre-booked Successfully!
              </h4>
              <p className="text-sm text-slate-400 mt-2">
                Your queue token generated. Pickup window: <strong className="text-emerald-400">{selectedSlot}</strong>.
              </p>
              <span className="mt-4 px-4 py-1.5 rounded-full text-xs font-mono bg-slate-900 text-cyan-400 border border-slate-800">
                Frictionless Checkout Complete
              </span>
            </div>
          ) : (
            <>
              {/* Slot selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 light-theme:text-slate-700 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-400" /> Select Lunch Pickup Time Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        selectedSlot === slot
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                          : 'bg-slate-900/80 light-theme:bg-slate-100 border-slate-800 light-theme:border-slate-300 text-slate-400'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Grid */}
              <div>
                <label className="text-xs font-bold text-slate-300 light-theme:text-slate-700 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-emerald-400" /> Available Menu Items
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {menuItems.map((item) => {
                    const isAdded = cart.some((i) => i.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                          isAdded
                            ? 'bg-emerald-950/30 border-emerald-500/50'
                            : 'bg-slate-900/60 light-theme:bg-slate-50 border-slate-800 light-theme:border-slate-200'
                        }`}
                      >
                        <div>
                          <h5 className="text-sm font-bold text-slate-100 light-theme:text-slate-900">
                            {item.name}
                          </h5>
                          <span className="text-xs text-slate-400">{item.cal} • Prep: {item.prepTime}</span>
                          <span className="block text-sm font-extrabold text-emerald-400 font-mono mt-1">
                            {item.price}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleCart(item)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            isAdded
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-800 text-slate-200 hover:bg-emerald-500/20 hover:text-emerald-300'
                          }`}
                        >
                          {isAdded ? 'Added ✓' : '+ Add'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-slate-800 light-theme:border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400">Cart Total ({cart.length} items):</span>
                  <span className="block text-lg font-bold text-emerald-400 font-mono">
                    ₹{cart.reduce((acc, curr) => acc + parseInt(curr.price.replace('₹', '')), 0)}
                  </span>
                </div>

                <button
                  disabled={cart.length === 0}
                  onClick={handleConfirmOrder}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-40 transition-all shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4" /> Pre-book Meal Now
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
