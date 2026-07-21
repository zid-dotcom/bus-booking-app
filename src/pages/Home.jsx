import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowRightLeft, Search, Shield, Clock, CreditCard, ThumbsUp, Star, Bus } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { cn } from '../utils/cn';

export default function Home() {
  const navigate = useNavigate();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState(new Date());
  const [passengers, setPassengers] = useState(1);

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/search');
  };

  const popularRoutes = [
    { from: 'Bangalore', to: 'Chennai', price: 650, time: '6h 30m', trips: 45 },
    { from: 'Mumbai', to: 'Pune', price: 400, time: '3h 15m', trips: 120 },
    { from: 'Delhi', to: 'Jaipur', price: 550, time: '5h 00m', trips: 60 },
    { from: 'Hyderabad', to: 'Goa', price: 1200, time: '14h 00m', trips: 15 },
    { from: 'Kochi', to: 'Bangalore', price: 950, time: '9h 45m', trips: 30 },
  ];

  const operators = [
    { name: 'VRL Travels', rating: 4.8, routes: 1250, price: 500, logo: 'V' },
    { name: 'SRS Travels', rating: 4.6, routes: 850, price: 450, logo: 'S' },
    { name: 'IntrCity', rating: 4.9, routes: 450, price: 600, logo: 'I' },
    { name: 'Zingbus', rating: 4.7, routes: 320, price: 550, logo: 'Z' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] md:min-h-[600px] md:h-[600px] flex items-center justify-center pt-24 pb-12 md:py-0">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=3538&auto=format&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Book Your Next <span className="text-primary-500">Journey</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              Experience premium travel with our modern fleet. Safe, comfortable, and always on time.
            </p>
          </motion.div>

          {/* Search Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl p-4 md:p-6 shadow-2xl max-w-5xl mx-auto"
          >
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 w-full relative">
                <label className="block text-sm font-medium text-gray-500 mb-1 ml-1">From</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Leaving from"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                className="bg-gray-100 hover:bg-gray-200 p-3 rounded-full md:mt-6 transition-transform hover:scale-110 shadow-sm"
              >
                <ArrowRightLeft className="w-5 h-5 text-gray-600" />
              </button>

              <div className="flex-1 w-full relative">
                <label className="block text-sm font-medium text-gray-500 mb-1 ml-1">To</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Going to"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div className="w-full md:w-48 relative">
                <label className="block text-sm font-medium text-gray-500 mb-1 ml-1">Date</label>
                <div className="relative flex items-center">
                  <Calendar className="absolute left-3 text-primary-500 w-5 h-5 z-10 pointer-events-none" />
                  <DatePicker
                    selected={date}
                    onChange={(d) => setDate(d)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                    minDate={new Date()}
                  />
                </div>
              </div>

              <div className="w-full md:w-32 relative">
                <label className="block text-sm font-medium text-gray-500 mb-1 ml-1">Passengers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500 w-5 h-5" />
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto md:mt-6 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose BusGo</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We provide the best booking experience with our premium partners.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Secure Payments', desc: '100% secure payment processing with all major cards and UPI.' },
              { icon: Clock, title: 'Live Tracking', desc: 'Track your bus in real-time with our advanced GPS system.' },
              { icon: CreditCard, title: 'Lowest Prices', desc: 'Guaranteed lowest prices and amazing daily discounts.' },
              { icon: ThumbsUp, title: '24/7 Support', desc: 'Round the clock customer support for all your travel needs.' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:border-primary-100 transition-all group"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Routes</h2>
              <p className="text-gray-500">Discover our most traveled destinations</p>
            </div>
            <button className="text-primary-600 font-medium hover:text-primary-700 hidden md:block">View All Routes</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularRoutes.map((route, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-gray-900">{route.from}</span>
                    <ArrowRightLeft className="w-4 h-4 text-gray-400" />
                    <span className="font-bold text-lg text-gray-900">{route.to}</span>
                  </div>
                  <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                    ₹{route.price}
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {route.time}</span>
                  <span>{route.trips} Daily Trips</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Operators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Top Rated Operators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operators.map((op, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 text-white rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform">
                  {op.logo}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1">{op.name}</h3>
                <div className="flex items-center justify-center gap-1 text-yellow-400 mb-3">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-gray-700 font-medium text-sm">{op.rating}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 px-2">
                  <span>{op.routes} Routes</span>
                  <span>From ₹{op.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* App Promo */}
      <section className="py-20 bg-primary-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-white md:w-1/2">
              <h2 className="text-4xl font-bold mb-6">Book tickets on the go!</h2>
              <p className="text-primary-100 text-lg mb-8 max-w-md">
                Download our app for exclusive mobile-only discounts, live tracking, and a seamless booking experience.
              </p>
              <div className="flex gap-4">
                <button className="bg-black text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors">
                  Get it on Google Play
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors">
                  Download on App Store
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-[500px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 w-32 h-6 bg-gray-800 rounded-b-2xl" />
                <div className="text-white text-center">
                  <Bus className="w-16 h-16 mx-auto mb-4 text-primary-500" />
                  <span className="font-bold text-2xl">BusGo App</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
