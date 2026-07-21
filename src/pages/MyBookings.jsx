import { motion } from 'framer-motion';
import { Bus, Calendar, MapPin, Download, XCircle, Clock } from 'lucide-react';

export default function MyBookings() {
  const bookings = [
    {
      id: 'BUSGO-89247A',
      operator: 'IntrCity SmartBus',
      from: 'Bangalore',
      to: 'Chennai',
      date: '24 Oct 2023',
      time: '21:30',
      seats: 'L1A, L1B',
      status: 'upcoming',
      amount: 1893
    },
    {
      id: 'BUSGO-77312B',
      operator: 'VRL Travels',
      from: 'Mumbai',
      to: 'Pune',
      date: '10 Sep 2023',
      time: '08:00',
      seats: 'U4, U5',
      status: 'completed',
      amount: 950
    },
    {
      id: 'BUSGO-65291C',
      operator: 'SRS Travels',
      from: 'Delhi',
      to: 'Jaipur',
      date: '05 Aug 2023',
      time: '23:15',
      seats: 'L3W',
      status: 'cancelled',
      amount: 600
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

        <div className="space-y-6">
          {bookings.map((booking, idx) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
                
                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                      ${booking.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : ''}
                      ${booking.status === 'completed' ? 'bg-green-100 text-green-700' : ''}
                      ${booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : ''}
                    `}>
                      {booking.status}
                    </span>
                    <span className="text-sm font-medium text-gray-500">ID: {booking.id}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">{booking.operator}</h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-4">
                    <div className="flex items-center gap-1"><MapPin className="w-4 h-4 text-primary-500" /> {booking.from} <span className="mx-1">→</span> {booking.to}</div>
                    <div className="flex items-center gap-1"><Calendar className="w-4 h-4 text-primary-500" /> {booking.date}</div>
                    <div className="flex items-center gap-1"><Clock className="w-4 h-4 text-primary-500" /> {booking.time}</div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4">
                    <div className="text-sm">
                      <span className="text-gray-500">Seats:</span> <span className="font-bold text-gray-900">{booking.seats}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Amount:</span> <span className="font-bold text-gray-900">₹{booking.amount}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="md:w-48 flex flex-col justify-center gap-3 md:border-l border-gray-100 md:pl-6">
                  {booking.status === 'upcoming' && (
                    <>
                      <button className="w-full bg-white border border-primary-500 text-primary-600 hover:bg-primary-50 font-semibold py-2 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                        <Download className="w-4 h-4" /> E-Ticket
                      </button>
                      <button className="w-full bg-white border border-red-200 text-red-600 hover:bg-red-50 font-semibold py-2 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                        <XCircle className="w-4 h-4" /> Cancel
                      </button>
                    </>
                  )}
                  {booking.status === 'completed' && (
                    <button className="w-full bg-primary-50 text-primary-700 font-semibold py-2 px-4 rounded-xl hover:bg-primary-100 transition-colors text-sm">
                      Book Again
                    </button>
                  )}
                  {booking.status === 'cancelled' && (
                    <span className="text-center text-sm font-medium text-gray-500">Refund Processed</span>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
