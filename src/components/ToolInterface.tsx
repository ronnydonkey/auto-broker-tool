'use client';

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { TOOL_CONFIG } from '@/config/tool-config';
import CopyButton from './CopyButton';
import PaymentButton from './PaymentButton';
import toast from 'react-hot-toast';

export default function ToolInterface() {
  const [input, setInput] = useState('');
  const [outputs, setOutputs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [showPaywall, setShowPaywall] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user has exceeded free uses
    const stored = localStorage.getItem('usage_count');
    const currentUsage = stored ? parseInt(stored) : 0;
    
    if (currentUsage >= TOOL_CONFIG.freeUses && !localStorage.getItem('paid_user')) {
      setShowPaywall(true);
      return;
    }

    if (!input.trim() || loading) return;

    setLoading(true);
    setOutputs([]);

    try {
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input }),
      });

      if (!response.ok) throw new Error('Failed to generate');

      const data = await response.json();
      setOutputs(data.outputs);
      
      // Update usage count
      const newUsage = currentUsage + 1;
      localStorage.setItem('usage_count', newUsage.toString());
      setUsageCount(newUsage);
      
      // Track successful generation
      if (window.gtag) {
        window.gtag('event', 'generate_success', {
          tool_name: TOOL_CONFIG.name,
        });
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const remainingUses = TOOL_CONFIG.freeUses - usageCount;
  const isPaid = localStorage.getItem('paid_user') === 'true';

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your text here..."
            className="w-full min-h-[200px] p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            maxLength={TOOL_CONFIG.maxInputLength}
          />
          <div className="absolute bottom-2 right-2 text-sm text-gray-400">
            {input.length}/{TOOL_CONFIG.maxInputLength}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate
              </>
            )}
          </button>

          {!isPaid && (
            <div className="text-sm text-gray-600">
              {remainingUses > 0 ? (
                <span>{remainingUses} free uses remaining</span>
              ) : (
                <span className="text-red-600">Free uses exhausted</span>
              )}
            </div>
          )}
        </div>
      </form>

      {/* Output Section */}
      {outputs.length > 0 && (
        <div className="mt-8 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Results:</h3>
          {outputs.map((output, index) => (
            <div
              key={index}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200 relative group"
            >
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopyButton text={output} />
              </div>
              <h4 className="text-sm font-medium text-gray-600 mb-2">
                Option {index + 1}
              </h4>
              <p className="text-gray-800 pr-8">{output}</p>
            </div>
          ))}
        </div>
      )}

      {/* Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Unlock Unlimited Access</h3>
            <p className="text-gray-600 mb-6">
              You've used all {TOOL_CONFIG.freeUses} free generations. 
              Get unlimited access for just ${TOOL_CONFIG.price}!
            </p>
            <div className="flex gap-3">
              <PaymentButton 
                onSuccess={() => {
                  localStorage.setItem('paid_user', 'true');
                  setShowPaywall(false);
                  toast.success('Welcome! You now have unlimited access.');
                }}
              />
              <button
                onClick={() => setShowPaywall(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}