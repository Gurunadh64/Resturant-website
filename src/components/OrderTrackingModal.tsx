import React, { useState, useEffect } from 'react';
import { 
  X, 
  Bike, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Share2, 
  Copy, 
  Check, 
  Navigation, 
  ChefHat, 
  PackageCheck, 
  ShieldCheck, 
  Send, 
  MessageSquare, 
  Sparkles,
  Smartphone
} from 'lucide-react';
import { useOrderTracking } from '../context/OrderTrackingContext';
import { useLanguage } from '../context/LanguageContext';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { DeliveryStatus } from '../types';

export const OrderTrackingModal: React.FC = () => {
  const { 
    activeOrder, 
    isTrackingModalOpen, 
    setIsTrackingModalOpen, 
    updateOrderStatus, 
    sendOutForDeliveryNotification 
  } = useOrderTracking();

  const { language } = useLanguage();

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [smsNotice, setSmsNotice] = useState<string | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(18 * 60);

  // Live ETA countdown timer simulation
  useEffect(() => {
    if (!isTrackingModalOpen || !activeOrder) return;
    if (activeOrder.status !== 'out_for_delivery') return;

    const timer = setInterval(() => {
      setRemainingSeconds(prev => (prev > 60 ? prev - 1 : 60));
    }, 1000);

    return () => clearInterval(timer);
  }, [isTrackingModalOpen, activeOrder?.status]);

  if (!isTrackingModalOpen || !activeOrder) return null;

  const trackingUrl = activeOrder.trackingUrl || `${window.location.origin}/?track=${activeOrder.orderId}`;

  const formatCountdown = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(trackingUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyMessage = () => {
    const msg = 
      `Namaskaram ${activeOrder.customerName} Garu! 🛵\n` +
      `Your order #${activeOrder.orderId} from Sri Konaseema Ruchulu is OUT FOR DELIVERY!\n` +
      `Track your food live here: ${trackingUrl}\n` +
      `Delivery Partner: ${activeOrder.riderName} (+91 ${activeOrder.riderPhone})\n` +
      `Arriving in ~15-20 Mins. Dhanyavaadamulu! 🙏`;

    navigator.clipboard.writeText(msg);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2500);
  };

  const handleSendWhatsAppNotification = () => {
    sendOutForDeliveryNotification(activeOrder, 'whatsapp');
  };

  const handleSendSmsNotification = () => {
    const res = sendOutForDeliveryNotification(activeOrder, 'sms');
    setSmsNotice(res.message);
    setTimeout(() => setSmsNotice(null), 4000);
  };

  const steps: { key: DeliveryStatus; title: string; titleTe: string; desc: string; icon: any }[] = [
    {
      key: 'placed',
      title: 'Order Confirmed',
      titleTe: 'ఆర్డర్ నమోదైంది',
      desc: 'Received & forwarded to our master chefs in Piduguralla.',
      icon: CheckCircle2
    },
    {
      key: 'preparing',
      title: 'Chefs Cooking',
      titleTe: 'వంటకం తయారవుతోంది',
      desc: 'Simmering in clay pots with fresh stone-pounded Godavari masalas.',
      icon: ChefHat
    },
    {
      key: 'packed',
      title: 'Sealed & Packed',
      titleTe: 'ప్యాకింగ్ పూర్తయింది',
      desc: 'Piping hot food packed in tamper-proof thermal insulation bags.',
      icon: PackageCheck
    },
    {
      key: 'out_for_delivery',
      title: 'Out for Delivery',
      titleTe: 'డెలివరీకి బయలుదేరింది',
      desc: 'Delivery partner has picked up and is en route to your address.',
      icon: Bike
    },
    {
      key: 'delivered',
      title: 'Delivered',
      titleTe: 'చేరింది (విందు ఆరగించండి)',
      desc: 'Delivered to your doorstep. Savor the authentic Konaseema taste!',
      icon: Sparkles
    }
  ];

  const getStepIndex = (status: DeliveryStatus) => {
    switch (status) {
      case 'placed': return 0;
      case 'preparing': return 1;
      case 'packed': return 2;
      case 'out_for_delivery': return 3;
      case 'delivered': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = getStepIndex(activeOrder.status);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-charcoal-900 border border-gold-500/30 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col">
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-charcoal-950 border-b border-charcoal-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-leaf-600/20 text-leaf-400 border border-leaf-500/40 flex items-center justify-center">
              <Bike className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-leaf-500 animate-ping"></span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-leaf-400">
                  {language === 'te' ? 'లైవ్ ఆర్డర్ ట్రాకింగ్' : 'Live Order Tracking'}
                </span>
                <span className="text-charcoal-600">•</span>
                <span className="text-xs font-mono font-bold text-gold-400">#{activeOrder.orderId}</span>
              </div>
              <h3 className="font-cinzel text-base sm:text-lg font-bold text-cream-50 leading-tight">
                Sri Konaseema Ruchulu Delivery
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsTrackingModalOpen(false)}
            className="p-2 rounded-xl text-cream-400 hover:text-cream-100 hover:bg-charcoal-800 transition"
            aria-label="Close Tracking Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* 1. OUT FOR DELIVERY DEDICATED BANNER */}
          {activeOrder.status === 'out_for_delivery' && (
            <div className="relative rounded-2xl bg-gradient-to-r from-leaf-950/80 via-charcoal-850 to-charcoal-900 border-2 border-leaf-500/70 p-4 sm:p-5 shadow-[0_0_25px_rgba(34,197,94,0.15)] overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-leaf-500/20 border border-leaf-400/40 text-[11px] font-bold text-leaf-300">
                    <Bike className="w-3.5 h-3.5 animate-bounce" />
                    <span>{language === 'te' ? 'డెలివరీకి బయలుదేరింది!' : 'Out for Delivery Now!'}</span>
                  </div>
                  <h4 className="font-cinzel text-base sm:text-lg font-bold text-cream-50">
                    Hot Food on the Way to {activeOrder.customerName}
                  </h4>
                  <p className="text-xs text-cream-300">
                    Rider is en route. Live ETA: <strong className="text-gold-400 font-mono text-sm">{formatCountdown(remainingSeconds)}</strong>
                  </p>
                </div>

                {/* Direct Send Notification Action Button */}
                <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                  <button
                    onClick={handleSendWhatsAppNotification}
                    className="py-2.5 px-4 rounded-xl bg-leaf-600 hover:bg-leaf-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-leaf-glow transition-all"
                    title="Send pre-filled WhatsApp message with live tracking link"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Tracking via WhatsApp</span>
                  </button>

                  <button
                    onClick={handleSendSmsNotification}
                    className="py-2.5 px-3 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-gold-300 border border-gold-500/40 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Send SMS</span>
                  </button>
                </div>
              </div>

              {/* Toast for SMS simulation */}
              {smsNotice && (
                <div className="mt-3 p-2.5 rounded-xl bg-leaf-900/90 border border-leaf-500 text-xs text-leaf-200 flex items-center space-x-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-leaf-400 shrink-0" />
                  <span>{smsNotice}</span>
                </div>
              )}
            </div>
          )}

          {/* 2. SHAREABLE TRACKING LINK BOX */}
          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cream-300 flex items-center space-x-1.5">
                <Share2 className="w-3.5 h-3.5 text-gold-400" />
                <span>Customer Live Tracking Link</span>
              </span>
              <span className="text-[10px] text-cream-400">Shareable with anyone</span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={trackingUrl}
                className="flex-1 bg-charcoal-900 border border-charcoal-700 rounded-xl px-3 py-2 text-xs font-mono text-gold-300 focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-cream-100 border border-charcoal-700 text-xs font-semibold flex items-center space-x-1.5 transition"
                title="Copy Link"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-leaf-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                onClick={handleCopyMessage}
                className="px-3.5 py-2 rounded-xl bg-leaf-600/20 hover:bg-leaf-600/30 text-leaf-300 border border-leaf-500/40 text-xs font-semibold flex items-center space-x-1.5 transition"
                title="Copy full WhatsApp pre-formatted dispatch message"
              >
                {copiedMsg ? <Check className="w-3.5 h-3.5 text-leaf-400" /> : <MessageSquare className="w-3.5 h-3.5" />}
                <span>{copiedMsg ? 'Message Copied!' : 'Copy Text'}</span>
              </button>
            </div>
          </div>

          {/* 3. MULTI-STEP PROGRESS TIMELINE */}
          <div className="p-4 sm:p-5 rounded-2xl bg-charcoal-850/70 border border-charcoal-800 space-y-4">
            <h4 className="text-xs font-bold text-cream-400 uppercase tracking-wider flex items-center justify-between">
              <span>Delivery Status Timeline</span>
              <span className="text-gold-400 font-normal capitalize">Current: {activeOrder.status.replace(/_/g, ' ')}</span>
            </h4>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-charcoal-700">
              {steps.map((st, idx) => {
                const isPassed = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;

                return (
                  <div key={st.key} className="relative flex items-start space-x-3.5">
                    {/* Step Icon Beacon */}
                    <div
                      className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                        isCurrent
                          ? 'bg-leaf-500 text-charcoal-950 ring-4 ring-leaf-500/20 animate-pulse'
                          : isPassed
                          ? 'bg-gold-500 text-charcoal-950'
                          : 'bg-charcoal-800 text-charcoal-600'
                      }`}
                    >
                      {isPassed ? <Check className="w-3 h-3 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-charcoal-600" />}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-bold ${isCurrent ? 'text-leaf-400' : isPassed ? 'text-cream-50' : 'text-cream-400'}`}>
                          {language === 'te' ? st.titleTe : st.title}
                        </span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-leaf-500/20 text-leaf-300 animate-pulse">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-cream-400 mt-0.5 leading-relaxed">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. LIVE INTERACTIVE SIMULATED GPS MAP VIEW */}
          <div className="p-4 sm:p-5 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-cream-200 flex items-center space-x-1.5">
                <Navigation className="w-3.5 h-3.5 text-copper-400" />
                <span>Live Route Simulation</span>
              </span>
              <span className="text-[11px] text-gold-400 font-mono">Piduguralla Bypass Route</span>
            </div>

            {/* Stylized Highway Map Canvas */}
            <div className="relative h-44 rounded-xl bg-charcoal-900 border border-charcoal-800 overflow-hidden p-3 flex flex-col justify-between">
              {/* Map background grid styling */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Start Point */}
              <div className="relative z-10 flex items-center space-x-2 text-xs">
                <div className="w-7 h-7 rounded-lg bg-gold-500 text-charcoal-950 font-bold flex items-center justify-center shrink-0 shadow">
                  <ChefHat className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gold-400 font-bold block">RESTAURANT KITCHEN</span>
                  <p className="text-xs text-cream-100 font-semibold truncate max-w-[280px]">
                    Sri Konaseema Ruchulu, Piduguralla Bypass Rd
                  </p>
                </div>
              </div>

              {/* Moving Route Line & Motorbike Animation */}
              <div className="relative z-10 my-2 px-8">
                <div className="h-1.5 w-full bg-charcoal-800 rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-gold-500 via-leaf-400 to-leaf-500 transition-all duration-1000"
                    style={{
                      width:
                        activeOrder.status === 'delivered'
                          ? '100%'
                          : activeOrder.status === 'out_for_delivery'
                          ? '65%'
                          : activeOrder.status === 'packed'
                          ? '35%'
                          : '15%'
                    }}
                  />
                </div>
                
                {/* Motorbike Indicator floating over route */}
                {activeOrder.status === 'out_for_delivery' && (
                  <div
                    className="absolute -top-3.5 left-[62%] -translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-leaf-500 text-charcoal-950 shadow-lg border-2 border-white animate-bounce"
                    title="Rider on the move"
                  >
                    <Bike className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* End Point (Customer) */}
              <div className="relative z-10 flex items-center justify-between text-xs pt-1 border-t border-charcoal-800/80">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-copper-500 text-charcoal-950 font-bold flex items-center justify-center shrink-0 shadow">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-copper-400 font-bold block">DELIVERY DESTINATION</span>
                    <p className="text-xs text-cream-100 font-semibold truncate max-w-[240px]">
                      {activeOrder.addressOrTable}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-cream-400 block">ESTIMATED TIME</span>
                  <span className="font-mono text-sm font-bold text-leaf-400">
                    {activeOrder.status === 'delivered' ? 'Delivered' : formatCountdown(remainingSeconds)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5. DELIVERY HERO / RIDER PROFILE CARD */}
          <div className="p-4 rounded-2xl bg-charcoal-850 border border-charcoal-800 flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-charcoal-800 border border-gold-500/40 flex items-center justify-center text-gold-400 text-xl font-bold">
                👨🏽‍🍳
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h5 className="font-bold text-sm text-cream-50">{activeOrder.riderName}</h5>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-leaf-500/20 text-leaf-300 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Partner
                  </span>
                </div>
                <p className="text-xs text-cream-400 mt-0.5">{activeOrder.riderVehicle}</p>
              </div>
            </div>

            <a
              href={`tel:${activeOrder.riderPhone}`}
              className="px-3.5 py-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-gold-400 border border-gold-500/40 text-xs font-semibold flex items-center space-x-1.5 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Rider</span>
            </a>
          </div>

          {/* 6. ORDER SUMMARY ACCORDION */}
          <div className="p-4 rounded-2xl bg-charcoal-950 border border-charcoal-800 space-y-2 text-xs">
            <div className="flex justify-between text-cream-300 font-semibold border-b border-charcoal-800 pb-2">
              <span>Customer: {activeOrder.customerName} ({activeOrder.customerPhone})</span>
              <span className="text-gold-400">Total: ₹{activeOrder.total}</span>
            </div>
            <div className="space-y-1 pt-1">
              {activeOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-cream-400">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="font-mono text-cream-200">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7. STAFF / DEMO SIMULATION CONTROLS */}
          <div className="p-3.5 rounded-2xl bg-charcoal-950/80 border border-gold-500/20 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-cream-400">
              <span className="font-semibold text-gold-400 flex items-center space-x-1">
                <span>⚙️ Demo / Staff Simulation Mode:</span>
              </span>
              <span>Click to test status triggers</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
              {(['placed', 'preparing', 'packed', 'out_for_delivery', 'delivered'] as DeliveryStatus[]).map(st => (
                <button
                  key={st}
                  onClick={() => updateOrderStatus(activeOrder.orderId, st)}
                  className={`py-1.5 px-2 rounded-lg font-semibold text-[11px] transition capitalize truncate ${
                    activeOrder.status === st
                      ? 'bg-gold-500 text-charcoal-950 shadow'
                      : 'bg-charcoal-850 hover:bg-charcoal-800 text-cream-300 border border-charcoal-750'
                  }`}
                >
                  {st.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="p-4 bg-charcoal-950 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`tel:${RESTAURANT_INFO.rawPhone}`}
            className="text-xs text-gold-400 hover:text-gold-300 flex items-center space-x-1"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Need Help? Call Restaurant: {RESTAURANT_INFO.formattedPhone}</span>
          </a>

          <button
            onClick={() => setIsTrackingModalOpen(false)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-cream-100 font-semibold text-xs transition"
          >
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
};
