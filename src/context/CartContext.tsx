import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, OrderType, PaymentMethod } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  totalItems: number;
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  sendWhatsAppOrder: (customerDetails: {
    name: string;
    phone: string;
    addressOrTable: string;
    notes?: string;
    paymentMethod?: PaymentMethod;
    paymentStatus?: 'paid' | 'pending' | 'pay-on-delivery';
    transactionRef?: string;
  }) => { success: boolean; url?: string; message?: string; orderId?: string };
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('skr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('skr_cart', JSON.stringify(cart));
    } catch {
      // storage full or blocked
    }
  }, [cart]);

  const addToCart = (menuItem: MenuItem, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === menuItem.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { menuItem, quantity }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.menuItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.menuItem.id === itemId ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getItemQuantity = (itemId: string): number => {
    const found = cart.find((i) => i.menuItem.id === itemId);
    return found ? found.quantity : 0;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? (subtotal >= 500 ? 0 : 40) : 0;
  const total = subtotal + taxes + deliveryFee;

  const sendWhatsAppOrder = (customerDetails: {
    name: string;
    phone: string;
    addressOrTable: string;
    notes?: string;
    paymentMethod?: PaymentMethod;
    paymentStatus?: 'paid' | 'pending' | 'pay-on-delivery';
    transactionRef?: string;
  }) => {
    if (cart.length === 0) {
      return { success: false, message: 'Cart is empty' };
    }

    if (!customerDetails.name.trim() || !customerDetails.phone.trim()) {
      return { success: false, message: 'Please provide name and phone number' };
    }

    const orderId = `SKR-${Math.floor(100000 + Math.random() * 900000)}`;
    const serviceText = orderType === 'dine-in' ? '🍽️ Dine-in (Table Service)' : orderType === 'takeaway' ? '🥡 Takeaway (Parcel)' : '🛵 Home Delivery';
    
    let messageText = `*NEW FOOD ORDER #${orderId} - ${RESTAURANT_INFO.name}*\n`;
    messageText += `------------------------------------\n`;
    messageText += `*Service Mode:* ${serviceText}\n`;
    messageText += `*Customer Name:* ${customerDetails.name.trim()}\n`;
    messageText += `*Phone:* ${customerDetails.phone.trim()}\n`;
    messageText += `*Table / Address:* ${customerDetails.addressOrTable.trim()}\n`;
    if (customerDetails.notes?.trim()) {
      messageText += `*Special Instructions:* ${customerDetails.notes.trim()}\n`;
    }

    // Payment details in WhatsApp dispatch
    let paymentText = '💵 Cash on Delivery / Pay at Counter';
    if (customerDetails.paymentMethod === 'upi') {
      paymentText = `📱 UPI / QR (Ref: ${customerDetails.transactionRef?.trim() || 'Paid via UPI App'})`;
    } else if (customerDetails.paymentMethod === 'card') {
      paymentText = '💳 Card / Net Banking (Online Auth)';
    }
    messageText += `*Payment Method:* ${paymentText}\n`;
    messageText += `*Payment Status:* ${customerDetails.paymentStatus || 'Pending Confirmation'}\n`;
    messageText += `------------------------------------\n`;
    messageText += `*ITEMS ORDERED:*\n`;
    
    cart.forEach((item, index) => {
      const itemSub = item.menuItem.price * item.quantity;
      messageText += `${index + 1}. ${item.menuItem.name} x ${item.quantity} = ₹${itemSub}\n`;
    });

    messageText += `------------------------------------\n`;
    messageText += `*Subtotal:* ₹${subtotal}\n`;
    messageText += `*GST (5%):* ₹${taxes}\n`;
    if (deliveryFee > 0) {
      messageText += `*Delivery Fee:* ₹${deliveryFee}\n`;
    } else if (orderType === 'delivery') {
      messageText += `*Delivery Fee:* FREE (Order > ₹500)\n`;
    }
    messageText += `*TOTAL BILL:* ₹${total}\n`;
    messageText += `------------------------------------\n`;
    messageText += `_(Order Reference: #${orderId} via Sri Konaseema Ruchulu Web Portal)_`;

    const encoded = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsAppPhone}?text=${encoded}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    return { success: true, url: whatsappUrl, orderId };
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        totalItems,
        subtotal,
        taxes,
        deliveryFee,
        total,
        orderType,
        setOrderType,
        isCartOpen,
        setIsCartOpen,
        sendWhatsAppOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
