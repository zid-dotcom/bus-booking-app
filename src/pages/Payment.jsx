import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, Building2, CheckCircle2, ShieldCheck, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Payment() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const totalAmount = 1893; // Fixed for demo

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/confirmation');
    }, 2000); // Simulate API call
  };

  const paymentOptions = [
    { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI (GPay, PhonePe, Paytm)', icon: Wallet },
    { id: 'netbanking', name: 'Net Banking', icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Payment Methods */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Payment Options</h2>

            <div className="flex flex-col md:flex-row gap-8">
              {/* Sidebar Tabs */}
              <div className="md:w-1/3 flex flex-col gap-2">
                {paymentOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPaymentMethod(option.id)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-4 rounded-xl text-left transition-all font-medium border",
                      paymentMethod === option.id 
                        ? "bg-primary-50 border-primary-500 text-primary-700 shadow-sm"
                        : "bg-white border-transparent text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    <option.icon className={cn("w-5 h-5", paymentMethod === option.id ? "text-primary-600" : "text-gray-400")} />
                    {option.name}
                  </button>
                ))}
              </div>

              {/* Payment Details Form */}
              <div className="md:w-2/3">
                {paymentMethod === 'card' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                    <div className="bg-gray-50 p-4 rounded-xl flex items-center justify-between mb-6">
                      <span className="font-semibold text-gray-700">Amount to pay</span>
                      <span className="text-xl font-bold text-primary-600">₹{totalAmount}</span>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                        <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry (MM/YY)</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                          <input type="password" placeholder="***" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none" required />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isProcessing}
                        className={cn(
                          "w-full text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 mt-6",
                          isProcessing ? "bg-gray-400 cursor-not-allowed" : "bg-primary-600 hover:bg-primary-700 hover:-translate-y-1"
                        )}
                      >
                        {isProcessing ? 'Processing Payment...' : `Pay ₹${totalAmount}`}
                      </button>
                    </form>
                  </motion.div>
                )}

                {paymentMethod === 'upi' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 text-center py-8">
                    <Wallet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-900">Pay via UPI</h3>
                    <p className="text-gray-500 text-sm mb-6">Enter your UPI ID to receive a payment request on your UPI app.</p>
                    
                    <form onSubmit={handlePayment} className="max-w-sm mx-auto">
                      <input type="text" placeholder="username@upi" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none mb-4 text-center" required />
                      <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-all shadow-md"
                      >
                         {isProcessing ? 'Verifying...' : 'Verify & Pay'}
                      </button>
                    </form>
                  </motion.div>
                )}

                {paymentMethod === 'netbanking' && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 py-8">
                    <p className="text-gray-500 text-sm mb-4">Select your bank to proceed with the payment.</p>
                    <div className="grid grid-cols-2 gap-4">
                      {['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak', 'Yes Bank'].map((bank) => (
                        <button key={bank} type="button" className="border border-gray-200 rounded-lg py-3 px-4 text-sm font-medium text-gray-700 hover:border-primary-500 hover:text-primary-600 transition-colors">
                          {bank}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-gray-500 border-t border-gray-100 pt-6">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              100% Safe and Secure Payments. Powered by Stripe.
            </div>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Details</h3>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Route</span>
                <span className="font-semibold text-gray-900">Bangalore to Chennai</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Date</span>
                <span className="font-semibold text-gray-900">24 Oct, 21:30</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Seats</span>
                <span className="font-semibold text-gray-900">L1A, L1B</span>
              </div>
            </div>

            <div className="border-t border-dashed border-gray-200 my-6"></div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Base Fare</span>
                <span className="font-medium text-gray-900">₹1798</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-medium text-gray-900">₹45</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Insurance</span>
                <span className="font-medium text-gray-900">₹50</span>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center">
              <span className="text-gray-900 font-bold">Total Pay</span>
              <span className="text-2xl font-bold text-primary-600">₹{totalAmount}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
