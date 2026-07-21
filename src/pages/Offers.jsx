import { motion } from 'framer-motion';
import { Tag, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function Offers() {
  const [copied, setCopied] = useState('');

  const offers = [
    {
      id: 1,
      title: 'First Booking Offer',
      desc: 'Get flat 20% off on your first bus booking with us. Max discount ₹250.',
      code: 'FIRST20',
      expiry: 'Valid till 31 Dec',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      id: 2,
      title: 'Diwali Dhamaka',
      desc: 'Celebrate Diwali with family! Flat ₹300 off on minimum booking of ₹1500.',
      code: 'FESTIVE300',
      expiry: 'Valid till 15 Nov',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 3,
      title: 'Weekend Getaway',
      desc: 'Get 10% cashback on all weekend trips. Cashback credited within 24 hours.',
      code: 'WEEKEND10',
      expiry: 'Valid till 30 Nov',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'HDFC Bank Offer',
      desc: 'Extra 15% discount using HDFC Credit Cards. No minimum booking amount.',
      code: 'HDFC15',
      expiry: 'Valid till 31 Dec',
      color: 'from-blue-700 to-indigo-800'
    }
  ];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Offers & Discounts</h1>
          <p className="text-gray-500 text-lg">Save more on your journeys with our exclusive promo codes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col sm:flex-row group hover:shadow-xl transition-shadow"
            >
              {/* Left Color Banner */}
              <div className={`sm:w-1/3 bg-gradient-to-br ${offer.color} p-6 flex flex-col justify-center items-center text-white relative`}>
                <div className="absolute top-0 right-0 w-8 h-8 bg-white rounded-bl-full opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-white rounded-tr-full opacity-20"></div>
                <Tag className="w-10 h-10 mb-2 opacity-90" />
                <h3 className="font-bold text-xl text-center leading-tight">{offer.title}</h3>
              </div>
              
              {/* Right Content */}
              <div className="sm:w-2/3 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-gray-600 mb-4 line-clamp-2">{offer.desc}</p>
                  <p className="text-sm font-medium text-red-500 mb-6">{offer.expiry}</p>
                </div>
                
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200 border-dashed">
                  <span className="font-mono font-bold text-lg text-gray-900 tracking-wider px-2">{offer.code}</span>
                  <button 
                    onClick={() => handleCopy(offer.code)}
                    className="flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-700 bg-primary-50 px-4 py-2 rounded-lg transition-colors"
                  >
                    {copied === offer.code ? (
                      <><CheckCircle2 className="w-4 h-4" /> Copied</>
                    ) : (
                      <><Copy className="w-4 h-4" /> Copy</>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
