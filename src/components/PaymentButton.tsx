'use client';

import { TOOL_CONFIG } from '@/config/tool-config';
import { ShoppingCart } from 'lucide-react';

interface PaymentButtonProps {
  onSuccess?: () => void;
  className?: string;
}

export default function PaymentButton({ onSuccess, className = '' }: PaymentButtonProps) {
  const handlePayment = () => {
    // Track payment click
    if (window.gtag) {
      window.gtag('event', 'begin_checkout', {
        value: TOOL_CONFIG.price,
        currency: TOOL_CONFIG.currency,
        items: [{
          item_name: TOOL_CONFIG.name,
          price: TOOL_CONFIG.price,
          quantity: 1
        }]
      });
    }

    // Determine which payment link to use
    const paymentLink = TOOL_CONFIG.gumroadLink || TOOL_CONFIG.lemonSqueezyLink;
    
    if (!paymentLink) {
      console.error('No payment link configured');
      return;
    }

    // For Gumroad, we can use their overlay
    if (TOOL_CONFIG.gumroadLink && window.Gumroad) {
      window.Gumroad.openOverlay(TOOL_CONFIG.gumroadLink);
      
      // Listen for successful purchase (Gumroad specific)
      window.addEventListener('gumroad_product_purchased', () => {
        if (onSuccess) onSuccess();
      });
    } else {
      // For other payment providers, open in new tab
      window.open(paymentLink, '_blank');
      
      // Simple success handling - in production, verify with webhook
      setTimeout(() => {
        if (confirm('Have you completed your purchase?')) {
          if (onSuccess) onSuccess();
        }
      }, 3000);
    }
  };

  return (
    <>
      <button
        onClick={handlePayment}
        className={`px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2 ${className}`}
      >
        <ShoppingCart className="w-5 h-5" />
        Get Unlimited Access - ${TOOL_CONFIG.price}
      </button>

      {/* Gumroad Script */}
      {TOOL_CONFIG.gumroadLink && (
        <script
          src="https://gumroad.com/js/gumroad.js"
          async
          defer
        />
      )}
    </>
  );
}