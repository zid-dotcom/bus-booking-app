import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Share2, Printer, MapPin, Clock } from 'lucide-react';

export default function BookingConfirmation() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Success Header */}
          <div className="bg-green-500 p-8 text-center text-white relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="relative z-10 w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <CheckCircle className="w-12 h-12 text-green-500" />
            </motion.div>
            <h1 className="relative z-10 text-3xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="relative z-10 text-green-100">Your ticket has been sent to your email and phone.</p>
            <div className="relative z-10 mt-6 inline-block bg-green-600/50 px-6 py-2 rounded-full font-mono text-xl tracking-wider font-bold">
              ID: BUSGO-89247A
            </div>
          </div>

          {/* Ticket Details */}
          <div className="p-8">
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">IntrCity SmartBus</h2>
                <p className="text-sm text-gray-500">A/C Sleeper (2+1)</p>
              </div>
              <div className="text-right">
                <div className="bg-gray-100 text-gray-800 px-3 py-1 rounded font-bold text-sm">PNR: 9948271</div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-8 relative">
              <div className="w-1/3 text-center">
                <p className="text-3xl font-bold text-gray-900 mb-1">21:30</p>
                <p className="text-sm text-gray-500 font-medium mb-1">24 Oct, Tue</p>
                <p className="text-xs text-gray-400">Bangalore (Madiwala)</p>
              </div>
              <div className="w-1/3 flex flex-col items-center">
                <span className="text-xs text-gray-400 bg-white px-2 relative z-10">8h 30m</span>
                <div className="w-full border-t-2 border-dashed border-gray-300 absolute top-1/2 -translate-y-1/2"></div>
                <Clock className="w-5 h-5 text-gray-400 mt-2 bg-white relative z-10" />
              </div>
              <div className="w-1/3 text-center">
                <p className="text-3xl font-bold text-gray-900 mb-1">06:00</p>
                <p className="text-sm text-gray-500 font-medium mb-1">25 Oct, Wed</p>
                <p className="text-xs text-gray-400">Chennai (Koyambedu)</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Passenger Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 font-medium">1. John Doe (M, 28)</span>
                  <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded border border-gray-200">Seat: L1A</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 font-medium">2. Jane Doe (F, 26)</span>
                  <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded border border-gray-200">Seat: L1B</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex-1 bg-white border-2 border-gray-200 hover:border-primary-500 hover:text-primary-600 text-gray-700 font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2">
                <Download className="w-5 h-5" /> Download Ticket
              </button>
              <button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30">
                <MapPin className="w-5 h-5" /> Track Bus
              </button>
            </div>
            
            <div className="mt-8 text-center flex items-center justify-center gap-6">
              <button className="text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-medium transition-colors">
                <Printer className="w-4 h-4" /> Print
              </button>
              <button className="text-gray-500 hover:text-gray-900 flex items-center gap-1 text-sm font-medium transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-8">
          <Link to="/" className="text-primary-600 font-bold hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
