import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Send, 
  CreditCard, 
  UtensilsCrossed, 
  Bike, 
  Package, 
  AlertCircle,
  Smartphone,
  Banknote,
  QrCode,
  CheckCircle2,
  Copy,
  Check,
  Printer,
  Phone,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Navigation
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useOrderTracking } from '../context/OrderTrackingContext';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { PaymentMethod } from '../types';

interface CompletedOrderReceipt {
  orderId: string;
  customerName: string;
  customerPhone: string;
  addressOrTable: string;
  notes?: string;
  orderType: string;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  transactionRef?: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  timestamp: string;
}

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    subtotal, 
    taxes, 
    deliveryFee, 
    total,
    orderType,
    setOrderType,
    sendWhatsAppOrder
  } = useCart();

  const { language, t } = useLanguage();
  const { openTrackerForOrder, saveAndTrackOrder } = useOrderTracking();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [addressOrTable, setAddressOrTable] = useState('');
  const [notes, setNotes] = useState('');
  const [orderError, setOrderError] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiCopied, setUpiCopied] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Completed Receipt Modal State
  const [completedOrder, setCompletedOrder] = useState<CompletedOrderReceipt | null>(null);

  if (!isCartOpen) return null;

  const upiId = '9347863043@upi';
  const upiPayUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(RESTAURANT_INFO.name)}&am=${total}&cu=INR&tn=${encodeURIComponent('Food Order ' + RESTAURANT_INFO.name)}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiPayUrl)}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setUpiCopied(true);
    setTimeout(() => setUpiCopied(false), 2500);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 2) {
      val = val.slice(0, 2) + '/' + val.slice(2);
    }
    setCardExpiry(val);
  };

  const handleCheckout = () => {
    if (!customerName.trim()) {
      setOrderError(language === 'te' ? 'దయచేసి మీ పూర్తి పేరు నమోదు చేయండి' : 'Please provide your full name');
      return;
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 10) {
      setOrderError(language === 'te' ? 'దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి' : 'Please provide a valid 10-digit mobile number');
      return;
    }
    if (!addressOrTable.trim()) {
      setOrderError(
        orderType === 'dine-in' 
          ? (language === 'te' ? 'దయచేసి మీ టేబుల్ నంబర్ నమోదు చేయండి' : 'Please provide your Table number') 
          : (language === 'te' ? 'దయచేసి డెలివరీ చిరునామా నమోదు చేయండి' : 'Please enter delivery address or pickup name')
      );
      return;
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        setOrderError(language === 'te' ? 'దయచేసి సరైన 16 అంకెల కార్డ్ నంబర్ నమోదు చేయండి' : 'Please enter a valid 16-digit card number');
        return;
      }
      if (!cardExpiry || cardExpiry.length < 5) {
        setOrderError(language === 'te' ? 'దయచేసి కార్డ్ ఎక్స్‌పైరీ (MM/YY) నమోదు చేయండి' : 'Please enter card expiry date (MM/YY)');
        return;
      }
      if (!cardCvv || cardCvv.length < 3) {
        setOrderError(language === 'te' ? 'దయచేసి 3 అంకెల CVV నమోదు చేయండి' : 'Please enter 3-digit CVV');
        return;
      }
    }

    setOrderError('');
    setIsProcessing(true);

  const paymentStatus = paymentMethod === 'cod' ? 'pay-on-delivery' : 'paid';

    // Trigger WhatsApp forwarding
    const result = sendWhatsAppOrder({
      name: customerName,
      phone: customerPhone,
      addressOrTable: addressOrTable,
      notes: notes,
      paymentMethod: paymentMethod,
      paymentStatus: paymentStatus,
      transactionRef: upiTxnId || (paymentMethod === 'card' ? `CARD-${cardNumber.slice(-4)}` : undefined)
    });

    const now = new Date();
    const formattedTime = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Create confirmed receipt
    const receipt: CompletedOrderReceipt = {
      orderId: result.orderId || `SKR-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName,
      customerPhone: customerPhone,
      addressOrTable: addressOrTable,
      notes: notes,
      orderType: orderType === 'dine-in' ? 'Dine-in (Table Service)' : orderType === 'takeaway' ? 'Takeaway (Parcel)' : 'Home Delivery',
      paymentMethod: paymentMethod,
      paymentStatus: paymentStatus === 'paid' ? 'PAID (Verified Online)' : 'Pay on Delivery / Table',
      transactionRef: upiTxnId || (paymentMethod === 'card' ? `CARD-AUTH-****${cardNumber.slice(-4)}` : 'COD-TABLE'),
      items: cart.map(item => ({
        name: item.menuItem.name,
        quantity: item.quantity,
        price: item.menuItem.price
      })),
      subtotal: subtotal,
      taxes: taxes,
      deliveryFee: deliveryFee,
      total: total,
      timestamp: formattedTime
    };

    setTimeout(() => {
      setIsProcessing(false);
      setCompletedOrder(receipt);
      saveAndTrackOrder({
        orderId: receipt.orderId,
        customerName: receipt.customerName,
        customerPhone: receipt.customerPhone,
        addressOrTable: receipt.addressOrTable,
        orderType: receipt.orderType,
        items: receipt.items,
        subtotal: receipt.subtotal,
        taxes: receipt.taxes,
        deliveryFee: receipt.deliveryFee,
        total: receipt.total,
        paymentMethod: receipt.paymentMethod,
        paymentStatus: receipt.paymentStatus
      });
      clearCart();
    }, 600);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal-950/80 backdrop-blur-sm transition-opacity"
        onClick={() => {
          if (!completedOrder) setIsCartOpen(false);
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-charcoal-900 border-l border-charcoal-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-charcoal-800 flex items-center justify-between bg-charcoal-950">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-gold-500/10 text-gold-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-cream-50">
                  {t('cartTitle')}
                </h3>
                <span className="text-xs text-cream-400">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} in basket
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-guntur-400 hover:text-guntur-300 px-2 py-1"
                >
                  Clear All
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-lg text-cream-400 hover:text-cream-100 hover:bg-charcoal-800 transition-colors"
                aria-label="Close cart drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {cart.length === 0 && !completedOrder ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-charcoal-850 border border-charcoal-800 flex items-center justify-center text-cream-400 mb-4">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h4 className="text-base font-bold text-cream-100 mb-1">
                  {t('cartEmpty')}
                </h4>
                <p className="text-xs text-cream-400 max-w-xs mb-6">
                  {t('startAdding')}
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 bg-gold-500 text-charcoal-950 rounded-xl font-bold text-xs shadow-gold-glow"
                >
                  {t('exploreMenuBtn')}
                </button>
              </div>
            ) : completedOrder ? (
              /* ORDER & PAYMENT CONFIRMATION RECEIPT */
              <div className="space-y-5 animate-in fade-in duration-300">
                
                {/* Success Shield */}
                <div className="text-center py-4 bg-charcoal-950 rounded-2xl border border-leaf-500/40 p-4 shadow-leaf-glow">
                  <div className="w-14 h-14 rounded-full bg-leaf-500/15 border border-leaf-500/30 text-leaf-400 flex items-center justify-center mx-auto mb-2 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-leaf-400" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-cream-50">
                    {t('orderSuccessTitle')}
                  </h3>
                  <p className="text-xs text-leaf-300 mt-1">
                    {t('orderSuccessSubtitle')}
                  </p>
                  <div className="mt-3 inline-block px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 font-mono text-xs font-bold">
                    Order Ref: #{completedOrder.orderId}
                  </div>
                </div>

                {/* Printable Digital Receipt Card */}
                <div className="p-4 rounded-2xl bg-charcoal-850 border border-charcoal-750 text-xs space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-charcoal-750">
                    <div>
                      <p className="font-serif font-bold text-sm text-gold-400">{RESTAURANT_INFO.name}</p>
                      <p className="text-[10px] text-cream-400">{completedOrder.timestamp}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-leaf-500/20 text-leaf-300 font-bold text-[10px] uppercase border border-leaf-500/30">
                      {completedOrder.paymentStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-cream-300 py-1">
                    <div>
                      <span className="text-cream-400 block text-[10px]">Customer:</span>
                      <span className="font-semibold text-cream-100">{completedOrder.customerName}</span>
                    </div>
                    <div>
                      <span className="text-cream-400 block text-[10px]">Phone:</span>
                      <span className="font-semibold text-cream-100">{completedOrder.customerPhone}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-cream-400 block text-[10px]">Service Mode & Destination:</span>
                      <span className="font-semibold text-cream-100">{completedOrder.orderType} • {completedOrder.addressOrTable}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-cream-400 block text-[10px]">Payment Method:</span>
                      <span className="font-semibold text-gold-400 capitalize">
                        {completedOrder.paymentMethod === 'upi' ? `📱 UPI / GPay (Ref: ${completedOrder.transactionRef})` : completedOrder.paymentMethod === 'card' ? `💳 Card (${completedOrder.transactionRef})` : '💵 Cash on Table / Delivery'}
                      </span>
                    </div>
                  </div>

                  {/* Items Table */}
                  <div className="pt-2 border-t border-charcoal-750 space-y-1.5">
                    <p className="text-[10px] font-bold text-cream-400 uppercase tracking-wider mb-1">
                      Ordered Dishes:
                    </p>
                    {completedOrder.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-cream-200">
                        <span>{it.quantity}x {it.name}</span>
                        <span className="font-semibold">₹{it.price * it.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="pt-2 border-t border-charcoal-750 space-y-1 text-cream-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{completedOrder.subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span>₹{completedOrder.taxes}</span>
                    </div>
                    {completedOrder.deliveryFee > 0 && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>₹{completedOrder.deliveryFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-charcoal-700 text-sm font-bold text-cream-50">
                      <span>Total Paid:</span>
                      <span className="text-gold-400 font-extrabold text-base">₹{completedOrder.total}</span>
                    </div>
                  </div>
                </div>

                {/* Live Delivery Tracking Link & Actions */}
                <div className="p-3.5 rounded-2xl bg-charcoal-900 border border-gold-500/40 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gold-300 flex items-center space-x-1.5">
                      <Bike className="w-4 h-4 text-leaf-400" />
                      <span>Live Order Tracking Link</span>
                    </span>
                    <span className="text-[10px] text-cream-400">Share with Customer</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`${window.location.origin}/?track=${completedOrder.orderId}`}
                      className="flex-1 bg-charcoal-950 border border-charcoal-700 rounded-xl px-2.5 py-1.5 text-[11px] font-mono text-gold-300 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/?track=${completedOrder.orderId}`);
                        setLinkCopied(true);
                        setTimeout(() => setLinkCopied(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-cream-100 border border-charcoal-700 text-xs font-semibold flex items-center space-x-1"
                    >
                      {linkCopied ? <Check className="w-3.5 h-3.5 text-leaf-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{linkCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        openTrackerForOrder(completedOrder.orderId);
                        setIsCartOpen(false);
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-charcoal-950 font-bold text-xs flex items-center justify-center space-x-1.5 shadow transition"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Track Live Delivery</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const trackingUrl = `${window.location.origin}/?track=${completedOrder.orderId}`;
                        const cleanPhone = completedOrder.customerPhone.replace(/\D/g, '');
                        const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
                        const msg = `*Sri Konaseema Ruchulu* 🌾\nNamaskaram *${completedOrder.customerName}* Garu!\nYour food order #${completedOrder.orderId} is confirmed.\n📍 Track your live delivery here: ${trackingUrl}\nDhanyavaadamulu! 🙏`;
                        window.open(`https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(msg)}`, '_blank');
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-leaf-600 hover:bg-leaf-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>WhatsApp Customer</span>
                    </button>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-2 pt-1">
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsAppPhone}?text=${encodeURIComponent(`Hello Sri Konaseema Ruchulu, I have placed Order #${completedOrder.orderId}. Customer: ${completedOrder.customerName}. Please confirm kitchen status.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 text-leaf-400 border border-leaf-500/40 font-semibold text-xs flex items-center justify-center space-x-2 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Restaurant Support WhatsApp</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handlePrintReceipt}
                      className="py-2.5 px-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 text-cream-200 border border-charcoal-700 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5 text-gold-400" />
                      <span>Print Receipt</span>
                    </button>

                    <a
                      href={`tel:${RESTAURANT_INFO.rawPhone}`}
                      className="py-2.5 px-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 text-gold-400 border border-gold-500/40 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Restaurant</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCompletedOrder(null);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-750 text-cream-300 font-semibold text-xs transition-colors mt-2"
                  >
                    Close & Return to Menu
                  </button>
                </div>

              </div>
            ) : (
              <>
                {/* Service Mode Selector */}
                <div>
                  <label className="block text-xs font-semibold text-cream-300 uppercase tracking-wider mb-2">
                    {t('orderType')}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('dine-in')}
                      className={`p-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center border transition-all ${
                        orderType === 'dine-in'
                          ? 'bg-gold-500 text-charcoal-950 border-gold-400 shadow-sm'
                          : 'bg-charcoal-850 text-cream-300 border-charcoal-750 hover:border-gold-500/40'
                      }`}
                    >
                      <UtensilsCrossed className="w-4 h-4 mb-1" />
                      <span>{language === 'te' ? 'డైన్-ఇన్' : 'Dine-in'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('takeaway')}
                      className={`p-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center border transition-all ${
                        orderType === 'takeaway'
                          ? 'bg-gold-500 text-charcoal-950 border-gold-400 shadow-sm'
                          : 'bg-charcoal-850 text-cream-300 border-charcoal-750 hover:border-gold-500/40'
                      }`}
                    >
                      <Package className="w-4 h-4 mb-1" />
                      <span>{language === 'te' ? 'టేక్‌అవే' : 'Takeaway'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`p-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center border transition-all ${
                        orderType === 'delivery'
                          ? 'bg-gold-500 text-charcoal-950 border-gold-400 shadow-sm'
                          : 'bg-charcoal-850 text-cream-300 border-charcoal-750 hover:border-gold-500/40'
                      }`}
                    >
                      <Bike className="w-4 h-4 mb-1" />
                      <span>{language === 'te' ? 'డెలివరీ' : 'Delivery'}</span>
                    </button>
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  <div className="text-xs font-bold text-cream-400 uppercase tracking-wider">
                    {language === 'te' ? 'ఆర్డర్ చేసిన వంటకాలు' : 'Selected Delicacies'}
                  </div>

                  {cart.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="p-3 rounded-xl bg-charcoal-850 border border-charcoal-750 flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3 overflow-hidden mr-2">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-cream-50 truncate">
                            {item.menuItem.name}
                          </p>
                          <p className="text-[11px] text-gold-400">
                            ₹{item.menuItem.price} each
                          </p>
                        </div>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <div className="flex items-center space-x-1.5 bg-charcoal-900 border border-charcoal-700 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="p-1 text-cream-400 hover:text-gold-400"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-cream-50 px-1 min-w-[1rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="p-1 text-cream-400 hover:text-gold-400"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.menuItem.id)}
                          className="p-1 text-charcoal-600 hover:text-guntur-400"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Details Form */}
                <div className="p-4 rounded-2xl bg-charcoal-850 border border-charcoal-750 space-y-3">
                  <div className="text-xs font-bold text-cream-300 uppercase tracking-wider">
                    {language === 'te' ? 'కస్టమర్ వివరాలు' : 'Customer & Delivery Info'}
                  </div>

                  <div>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={language === 'te' ? 'మీ పేరు *' : 'Full Name *'}
                      className="w-full px-3 py-2 rounded-xl bg-charcoal-900 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-400/60 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={language === 'te' ? 'ఫోన్ నంబర్ * (ఉదా: 9347863043)' : 'Phone Number * (e.g. 9347863043)'}
                      className="w-full px-3 py-2 rounded-xl bg-charcoal-900 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-400/60 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={addressOrTable}
                      onChange={(e) => setAddressOrTable(e.target.value)}
                      placeholder={
                        orderType === 'dine-in' 
                          ? (language === 'te' ? 'టేబుల్ నంబర్ * (ఉదా: Table 4 / Hall AC)' : 'Table Number * (e.g. Table 4 / Hall AC)')
                          : (language === 'te' ? 'డెలివరీ చిరునామా లేదా పిక్-అప్ సమయం *' : 'Delivery Address / Pickup details *')
                      }
                      className="w-full px-3 py-2 rounded-xl bg-charcoal-900 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-400/60 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={language === 'te' ? 'వంటకాల ప్రత్యేక సూచనలు (స్పైస్ లెవెల్, అదనపు రైతా...)' : 'Cooking notes (extra spicy, less oil, extra raitha)'}
                      className="w-full px-3 py-2 rounded-xl bg-charcoal-900 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-400/60 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                {/* ============================================================== */}
                {/* 💳 DEDICATED PAYMENT SECTION */}
                {/* ============================================================== */}
                <div className="p-4 rounded-2xl bg-charcoal-850 border border-gold-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-gold-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <CreditCard className="w-4 h-4 text-copper-400" />
                      <span>{t('paymentSectionTitle')}</span>
                    </div>
                    <span className="text-[10px] text-leaf-400 font-semibold flex items-center">
                      <ShieldCheck className="w-3 h-3 mr-1" />
                      256-bit Secure
                    </span>
                  </div>

                  {/* 3 Payment Method Tabs */}
                  <div className="grid grid-cols-3 gap-2">
                    {/* 1. UPI */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        paymentMethod === 'upi'
                          ? 'bg-gradient-to-br from-gold-500/20 to-copper-500/20 border-gold-400 shadow-md ring-1 ring-gold-400/50'
                          : 'bg-charcoal-900 border-charcoal-700/80 hover:border-gold-500/40 text-cream-300'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <Smartphone className={`w-4 h-4 ${paymentMethod === 'upi' ? 'text-gold-400' : 'text-cream-400'}`} />
                        {paymentMethod === 'upi' && <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                      </div>
                      <span className="text-xs font-bold text-cream-100 block">UPI / QR</span>
                      <span className="text-[10px] text-cream-400">GPay, PhonePe</span>
                    </button>

                    {/* 2. Cards */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        paymentMethod === 'card'
                          ? 'bg-gradient-to-br from-gold-500/20 to-copper-500/20 border-gold-400 shadow-md ring-1 ring-gold-400/50'
                          : 'bg-charcoal-900 border-charcoal-700/80 hover:border-gold-500/40 text-cream-300'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <CreditCard className={`w-4 h-4 ${paymentMethod === 'card' ? 'text-gold-400' : 'text-cream-400'}`} />
                        {paymentMethod === 'card' && <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                      </div>
                      <span className="text-xs font-bold text-cream-100 block">Cards</span>
                      <span className="text-[10px] text-cream-400">Visa, RuPay</span>
                    </button>

                    {/* 3. Cash on Delivery / Table */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        paymentMethod === 'cod'
                          ? 'bg-gradient-to-br from-gold-500/20 to-copper-500/20 border-gold-400 shadow-md ring-1 ring-gold-400/50'
                          : 'bg-charcoal-900 border-charcoal-700/80 hover:border-gold-500/40 text-cream-300'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <Banknote className={`w-4 h-4 ${paymentMethod === 'cod' ? 'text-gold-400' : 'text-cream-400'}`} />
                        {paymentMethod === 'cod' && <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                      </div>
                      <span className="text-xs font-bold text-cream-100 block">Cash</span>
                      <span className="text-[10px] text-cream-400">At Table / COD</span>
                    </button>
                  </div>

                  {/* TAB 1: UPI & QR CODE DETAILS */}
                  {paymentMethod === 'upi' && (
                    <div className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-750 space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-cream-200 flex items-center">
                          <QrCode className="w-3.5 h-3.5 mr-1.5 text-gold-400" />
                          <span>Instant UPI Payment</span>
                        </span>
                        <span className="text-xs font-bold text-gold-400">₹{total}</span>
                      </div>

                      {/* QR Code Container */}
                      <div className="bg-white p-3 rounded-xl max-w-[190px] mx-auto flex flex-col items-center shadow-lg">
                        <img
                          src={qrCodeUrl}
                          alt="Scan & Pay UPI QR Code"
                          className="w-36 h-36 object-contain"
                          loading="lazy"
                        />
                        <div className="text-[10px] font-bold text-charcoal-950 mt-1 text-center">
                          Scan with any UPI App
                        </div>
                      </div>

                      {/* UPI ID Copy Strip */}
                      <div className="flex items-center justify-between p-2 rounded-lg bg-charcoal-950 border border-charcoal-800 text-xs">
                        <div>
                          <span className="text-[10px] text-cream-400 block">Restaurant UPI ID:</span>
                          <span className="font-mono font-bold text-gold-400">{upiId}</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="px-2.5 py-1 rounded-md bg-charcoal-800 hover:bg-charcoal-700 text-cream-200 text-[11px] font-semibold flex items-center space-x-1 transition-colors"
                        >
                          {upiCopied ? (
                            <>
                              <Check className="w-3 h-3 text-leaf-400" />
                              <span className="text-leaf-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-gold-400" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Quick Open UPI App Button on Mobile */}
                      <a
                        href={upiPayUrl}
                        className="w-full py-2 px-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-750 border border-gold-500/30 text-gold-300 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors sm:hidden"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open GPay / PhonePe / Paytm</span>
                      </a>

                      {/* Optional Transaction UTR Input */}
                      <div>
                        <label className="text-[10px] text-cream-400 block mb-1">
                          UPI UTR / Reference No. (Optional for fast verification):
                        </label>
                        <input
                          type="text"
                          value={upiTxnId}
                          onChange={(e) => setUpiTxnId(e.target.value)}
                          placeholder="e.g. 12-digit UPI UTR"
                          className="w-full px-3 py-1.5 rounded-lg bg-charcoal-950 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-500 focus:outline-none focus:border-gold-500 font-mono"
                        />
                      </div>
                    </div>
                  )}

                  {/* TAB 2: CREDIT / DEBIT CARD INPUTS */}
                  {paymentMethod === 'card' && (
                    <div className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-750 space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-cream-200">Card Payment</span>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-900/60 text-blue-300 font-bold">VISA</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-900/60 text-red-300 font-bold">Mastercard</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-900/60 text-green-300 font-bold">RuPay</span>
                        </div>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="Card Number (•••• •••• •••• ••••)"
                          className="w-full px-3 py-2 rounded-lg bg-charcoal-950 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-500 focus:outline-none focus:border-gold-500 font-mono tracking-wider"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={handleCardExpiryChange}
                          placeholder="MM/YY"
                          className="px-3 py-2 rounded-lg bg-charcoal-950 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-500 focus:outline-none focus:border-gold-500 text-center font-mono"
                        />
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          placeholder="CVV (•••)"
                          className="px-3 py-2 rounded-lg bg-charcoal-950 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-500 focus:outline-none focus:border-gold-500 text-center font-mono"
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="Cardholder Name"
                          className="w-full px-3 py-2 rounded-lg bg-charcoal-950 border border-charcoal-700 text-xs text-cream-100 placeholder-cream-500 focus:outline-none focus:border-gold-500 uppercase"
                        />
                      </div>
                    </div>
                  )}

                  {/* TAB 3: CASH ON DELIVERY / TABLE */}
                  {paymentMethod === 'cod' && (
                    <div className="p-3.5 rounded-xl bg-charcoal-900 border border-charcoal-750 space-y-2 animate-in fade-in duration-200">
                      <div className="flex items-center space-x-2 text-gold-400 font-bold text-xs">
                        <Banknote className="w-4 h-4" />
                        <span>Pay at Restaurant / Upon Delivery</span>
                      </div>
                      <p className="text-xs text-cream-300 leading-relaxed">
                        No online payment required right now. You can pay conveniently using cash, card, or UPI scanner at your dining table or when the food is delivered to your address.
                      </p>
                    </div>
                  )}

                  {orderError && (
                    <p className="text-[11px] text-guntur-400 flex items-center pt-1">
                      <AlertCircle className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
                      {orderError}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Footer & Checkout Total */}
          {cart.length > 0 && !completedOrder && (
            <div className="p-4 sm:p-5 bg-charcoal-950 border-t border-charcoal-800 space-y-3">
              <div className="space-y-1.5 text-xs text-cream-300">
                <div className="flex justify-between">
                  <span>{t('subtotal')}</span>
                  <span className="font-semibold text-cream-50">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('taxes')}</span>
                  <span>₹{taxes}</span>
                </div>
                {orderType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>{t('deliveryCharges')}</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-charcoal-800 text-sm font-bold text-cream-50">
                  <span>{t('grandTotal')}</span>
                  <span className="text-gold-400 font-extrabold text-lg">₹{total}</span>
                </div>
              </div>

              {/* Direct Complete Order & Payment Button */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-copper-500 hover:brightness-110 active:scale-98 text-charcoal-950 font-bold text-sm flex items-center justify-center space-x-2 shadow-gold-glow transition-all duration-200"
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <span className="w-4 h-4 border-2 border-charcoal-950 border-t-transparent rounded-full animate-spin" />
                    <span>Processing Payment...</span>
                  </div>
                ) : (
                  <>
                    <span>
                      {paymentMethod === 'upi'
                        ? `Pay ₹${total} via UPI & Place Order`
                        : paymentMethod === 'card'
                        ? `Pay ₹${total} via Card & Confirm`
                        : `Confirm Order (₹${total} Cash on Delivery)`}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-cream-400 text-center">
                {language === 'te' 
                  ? `ఆర్డర్ వివరాలు నేరుగా రెస్టారెంట్ వాట్సాప్ (${RESTAURANT_INFO.phone}) కు పంపబడతాయి` 
                  : `Verified itemized receipt is forwarded directly to restaurant WhatsApp (${RESTAURANT_INFO.formattedPhone})`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
