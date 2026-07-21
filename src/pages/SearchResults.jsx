import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Star, Clock, MapPin, ChevronDown, Wind, Coffee, Wifi, Usb } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchResults() {
  const navigate = useNavigate();
  const [buses] = useState([
    {
      id: 1,
      operator: 'IntrCity SmartBus',
      type: 'A/C Sleeper (2+1)',
      departure: '21:30',
      arrival: '06:00',
      duration: '8h 30m',
      from: 'Bangalore (Madiwala)',
      to: 'Chennai (Koyambedu)',
      rating: 4.8,
      reviews: 1240,
      price: 899,
      originalPrice: 1200,
      seatsLeft: 12,
      windowSeats: 4,
      amenities: ['wifi', 'water', 'blanket', 'charging']
    },
    {
      id: 2,
      operator: 'VRL Travels',
      type: 'Non A/C Seater/Sleeper (2+1)',
      departure: '22:15',
      arrival: '07:00',
      duration: '8h 45m',
      from: 'Bangalore (Majestic)',
      to: 'Chennai (T Nagar)',
      rating: 4.2,
      reviews: 850,
      price: 650,
      originalPrice: 800,
      seatsLeft: 20,
      windowSeats: 8,
      amenities: ['water', 'charging']
    },
    {
      id: 3,
      operator: 'SRS Travels',
      type: 'Volvo Multi-Axle A/C Semi Sleeper',
      departure: '23:00',
      arrival: '05:30',
      duration: '6h 30m',
      from: 'Bangalore (Silk Board)',
      to: 'Chennai (Guindy)',
      rating: 4.5,
      reviews: 2100,
      price: 1100,
      originalPrice: 1500,
      seatsLeft: 5,
      windowSeats: 2,
      amenities: ['wifi', 'water', 'blanket', 'charging', 'entertainment']
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary-500" />
                Filters
              </h3>
              <button className="text-sm text-primary-600 font-medium">Clear All</button>
            </div>

            <div className="space-y-6">
              {/* Departure Time */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Departure Time</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-3 py-2 text-sm border border-gray-200 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors">Before 6 AM</button>
                  <button className="px-3 py-2 text-sm border border-gray-200 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors">6 AM - 12 PM</button>
                  <button className="px-3 py-2 text-sm border border-gray-200 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors">12 PM - 6 PM</button>
                  <button className="px-3 py-2 text-sm border border-primary-500 bg-primary-50 text-primary-600 rounded-lg font-medium">After 6 PM</button>
                </div>
              </div>

              {/* Bus Type */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Bus Type</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                    <span className="text-gray-700">AC</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700">Non AC</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                    <span className="text-gray-700">Sleeper</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700">Seater</span>
                  </label>
                </div>
              </div>

              {/* Boarding Points */}
              <div className="border-t border-gray-100 pt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Boarding Point</h4>
                <div className="relative mb-3">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Search boarding point" className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500" />
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto no-scrollbar">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700 text-sm">Madiwala (12)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700 text-sm">Majestic (8)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700 text-sm">Silk Board (15)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="lg:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">24 Buses Found</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Sort by:</span>
              <select className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:outline-none focus:border-primary-500">
                <option>Cheapest First</option>
                <option>Early Departure</option>
                <option>Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {buses.map((bus, idx) => (
              <motion.div
                key={bus.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow p-5"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  {/* Bus Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{bus.operator}</h3>
                        <p className="text-sm text-gray-500">{bus.type}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-md text-sm font-semibold">
                        <Star className="w-4 h-4 fill-current" />
                        {bus.rating}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-8 my-6">
                      <div className="text-center">
                        <div className="text-xl font-bold text-gray-900">{bus.departure}</div>
                        <div className="text-sm text-gray-500 mt-1">{bus.from.split(' ')[0]}</div>
                      </div>
                      <div className="flex-1 flex flex-col items-center">
                        <span className="text-xs text-gray-400 mb-1">{bus.duration}</span>
                        <div className="w-full relative flex items-center justify-center">
                          <div className="h-[2px] w-full bg-gray-200 absolute"></div>
                          <Clock className="w-5 h-5 text-gray-400 bg-white relative z-10" />
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-gray-900">{bus.arrival}</div>
                        <div className="text-sm text-gray-500 mt-1">{bus.to.split(' ')[0]}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400">
                      {bus.amenities.includes('wifi') && <Wifi className="w-4 h-4" title="WiFi" />}
                      {bus.amenities.includes('charging') && <Usb className="w-4 h-4" title="Charging Point" />}
                      {bus.amenities.includes('water') && <Coffee className="w-4 h-4" title="Water Bottle" />}
                      {bus.amenities.includes('blanket') && <Wind className="w-4 h-4" title="Blanket" />}
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="md:w-48 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                    <div className="text-right mb-4 md:mb-0">
                      <div className="text-sm text-gray-400 line-through mb-1">₹{bus.originalPrice}</div>
                      <div className="text-2xl font-bold text-primary-600 mb-2">₹{bus.price}</div>
                      <div className="text-xs text-red-500 font-medium">{bus.seatsLeft} Seats left</div>
                      <div className="text-xs text-gray-500">{bus.windowSeats} Window seats</div>
                    </div>
                    
                    <button 
                      onClick={() => navigate('/seats')}
                      className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition-colors shadow-md shadow-primary-500/20"
                    >
                      View Seats
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchIcon(props) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  );
}
