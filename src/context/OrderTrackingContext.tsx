import React, { createContext, useContext, useState, useEffect } from 'react';
import { TrackedOrder, DeliveryStatus, OrderType, PaymentMethod } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface OrderTrackingContextType {
  activeOrder: TrackedOrder | null;
  isTrackingModalOpen: boolean;
  setIsTrackingModalOpen: (open: boolean) => void;
  openTrackerForOrder: (orderOrId: TrackedOrder | string) => void;
  saveAndTrackOrder: (receipt: {
    orderId: string;
    customerName: string;
    customerPhone: string;
    addressOrTable: string;
    orderType: string;
    items: { name: string; quantity: number; price: number }[];
    subtotal: number;
    taxes: number;
    deliveryFee: number;
    total: number;
    paymentMethod: PaymentMethod;
    paymentStatus: string;
  }) => TrackedOrder;
  updateOrderStatus: (orderId: string, newStatus: DeliveryStatus) => void;
  sendOutForDeliveryNotification: (order: TrackedOrder, channel?: 'whatsapp' | 'sms') => {
    success: boolean;
    channel: 'whatsapp' | 'sms';
    message: string;
    shareUrl?: string;
  };
  allOrders: TrackedOrder[];
}

const OrderTrackingContext = createContext<OrderTrackingContextType | undefined>(undefined);

const STORAGE_KEY = 'skr_tracked_orders_v1';

// Seed demo order so users can test immediately
const createDefaultDemoOrder = (): TrackedOrder => {
  const orderId = 'SKR-842910';
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  return {
    orderId,
    customerName: 'Srinivasa Rao',
    customerPhone: '9876543210',
    addressOrTable: 'Flat 402, Godavari Residency, Piduguralla',
    orderType: 'delivery',
    status: 'out_for_delivery',
    statusTimestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    riderName: 'Raju (Delivery Hero)',
    riderPhone: '9347863043',
    riderVehicle: 'Honda Activa (AP 07 BK 4521)',
    estimatedMinutes: 18,
    items: [
      { name: 'Clay Handi Chicken Dum Biryani', quantity: 2, price: 340 },
      { name: 'Signature Andhra Banana Leaf Thali', quantity: 1, price: 280 }
    ],
    subtotal: 960,
    taxes: 48,
    deliveryFee: 40,
    total: 1048,
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    trackingUrl: `${origin}/?track=${orderId}`,
    outForDeliveryNotified: false,
    createdAt: new Date().toISOString()
  };
};

export const OrderTrackingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allOrders, setAllOrders] = useState<TrackedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Error reading orders from localStorage', e);
    }
    return [createDefaultDemoOrder()];
  });

  const [activeOrder, setActiveOrder] = useState<TrackedOrder | null>(null);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allOrders));
    } catch (e) {
      console.warn('Error saving orders to localStorage', e);
    }
  }, [allOrders]);

  // Check URL query on mount for ?track=SKR-... or ?orderId=SKR-...
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const trackParam = params.get('track') || params.get('orderId');
    if (trackParam) {
      const found = allOrders.find(o => o.orderId.toLowerCase() === trackParam.toLowerCase());
      if (found) {
        setActiveOrder(found);
        setIsTrackingModalOpen(true);
      } else {
        // Fallback: create stub with this ID
        const stub: TrackedOrder = {
          ...createDefaultDemoOrder(),
          orderId: trackParam,
          trackingUrl: `${window.location.origin}/?track=${trackParam}`
        };
        setActiveOrder(stub);
        setIsTrackingModalOpen(true);
      }
    }
  }, [allOrders]);

  const openTrackerForOrder = (orderOrId: TrackedOrder | string) => {
    if (typeof orderOrId === 'string') {
      const found = allOrders.find(o => o.orderId.toLowerCase() === orderOrId.toLowerCase());
      if (found) {
        setActiveOrder(found);
      } else {
        const stub: TrackedOrder = {
          ...createDefaultDemoOrder(),
          orderId: orderOrId,
          trackingUrl: `${window.location.origin}/?track=${orderOrId}`
        };
        setActiveOrder(stub);
      }
    } else {
      setActiveOrder(orderOrId);
    }
    setIsTrackingModalOpen(true);
  };

  const saveAndTrackOrder = (receipt: {
    orderId: string;
    customerName: string;
    customerPhone: string;
    addressOrTable: string;
    orderType: string;
    items: { name: string; quantity: number; price: number }[];
    subtotal: number;
    taxes: number;
    deliveryFee: number;
    total: number;
    paymentMethod: PaymentMethod;
    paymentStatus: string;
  }): TrackedOrder => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
    const trackingUrl = `${origin}/?track=${receipt.orderId}`;

    const newOrder: TrackedOrder = {
      orderId: receipt.orderId,
      customerName: receipt.customerName || 'Valued Guest',
      customerPhone: receipt.customerPhone || '9876543210',
      addressOrTable: receipt.addressOrTable || 'Piduguralla',
      orderType: (receipt.orderType as OrderType) || 'delivery',
      status: 'placed',
      statusTimestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      riderName: 'Raju (Delivery Partner)',
      riderPhone: '9347863043',
      riderVehicle: 'Honda Activa (AP 07 BK 4521)',
      estimatedMinutes: 25,
      items: receipt.items,
      subtotal: receipt.subtotal,
      taxes: receipt.taxes,
      deliveryFee: receipt.deliveryFee,
      total: receipt.total,
      paymentMethod: receipt.paymentMethod,
      paymentStatus: receipt.paymentStatus,
      trackingUrl,
      outForDeliveryNotified: false,
      createdAt: new Date().toISOString()
    };

    setAllOrders(prev => [newOrder, ...prev.filter(o => o.orderId !== newOrder.orderId)]);
    setActiveOrder(newOrder);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: DeliveryStatus) => {
    const timestamp = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    setAllOrders(prev =>
      prev.map(ord => {
        if (ord.orderId === orderId) {
          const updated: TrackedOrder = {
            ...ord,
            status: newStatus,
            statusTimestamp: timestamp,
            estimatedMinutes:
              newStatus === 'delivered' ? 0 : newStatus === 'out_for_delivery' ? 12 : 20
          };
          if (activeOrder && activeOrder.orderId === orderId) {
            setActiveOrder(updated);
          }
          return updated;
        }
        return ord;
      })
    );
  };

  const sendOutForDeliveryNotification = (
    order: TrackedOrder,
    channel: 'whatsapp' | 'sms' = 'whatsapp'
  ) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
    const trackingUrl = order.trackingUrl || `${origin}/?track=${order.orderId}`;
    const cleanPhone = order.customerPhone.replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const itemsSummary = order.items.map(i => `${i.quantity}x ${i.name}`).join(', ');

    // Telugu & English friendly notification
    const message = 
      `*Sri Konaseema Ruchulu* 🌾\n` +
      `Namaskaram *${order.customerName}* Garu!\n\n` +
      `🛵 *YOUR FOOD ORDER IS OUT FOR DELIVERY!*\n` +
      `Order Ref: *#${order.orderId}*\n` +
      `Dishes: ${itemsSummary}\n\n` +
      `📍 *Track Live Delivery Here:*\n${trackingUrl}\n\n` +
      `🏍️ Delivery Hero: *${order.riderName}*\n` +
      `📞 Rider Phone: +91 ${order.riderPhone}\n` +
      `⏱️ Estimated Arrival: *${order.estimatedMinutes || 15} Mins*\n` +
      `Delivery To: ${order.addressOrTable}\n\n` +
      `Enjoy your hot Godavari feast! For help, call ${RESTAURANT_INFO.phone}. Dhanyavaadamulu! 🙏`;

    // Mark as notified in state
    setAllOrders(prev =>
      prev.map(o => (o.orderId === order.orderId ? { ...o, outForDeliveryNotified: true } : o))
    );
    if (activeOrder && activeOrder.orderId === order.orderId) {
      setActiveOrder(prev => (prev ? { ...prev, outForDeliveryNotified: true } : null));
    }

    if (channel === 'whatsapp') {
      const whatsappUrl = `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(message)}`;
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }
      return {
        success: true,
        channel: 'whatsapp' as const,
        message: 'WhatsApp notification dispatched to customer!',
        shareUrl: whatsappUrl
      };
    } else {
      // SMS simulation
      return {
        success: true,
        channel: 'sms' as const,
        message: `SMS dispatched to +91 ${order.customerPhone} with live tracking link!`
      };
    }
  };

  return (
    <OrderTrackingContext.Provider
      value={{
        activeOrder,
        isTrackingModalOpen,
        setIsTrackingModalOpen,
        openTrackerForOrder,
        saveAndTrackOrder,
        updateOrderStatus,
        sendOutForDeliveryNotification,
        allOrders
      }}
    >
      {children}
    </OrderTrackingContext.Provider>
  );
};

export const useOrderTracking = () => {
  const context = useContext(OrderTrackingContext);
  if (!context) {
    throw new Error('useOrderTracking must be used within an OrderTrackingProvider');
  }
  return context;
};
