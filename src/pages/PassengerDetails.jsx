import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Info, ShieldCheck } from 'lucide-react';
import { cn } from '../utils/cn';

export default function PassengerDetails() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  // Hardcoded for demo
  const passengersCount = 2;
  const seats = ['L1A', 'L1B'];
  
  const onSubmit = (data) => {
    console.log(data);
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Form Area */}
        <div className="lg:w-2/3 space-y-6">
          <form id="passenger-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Mail className="text-primary-500 w-6 h-6" /> Contact Details
              </h2>
              <p className="text-sm text-gray-500 mb-6">Your ticket will be sent to these contact details.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email"
                    {...register("email", { required: "Email is required" })}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all",
                      errors.email ? "border-red-500 focus:ring-red-200" : "border-gray-200 focus:ring-primary-500 focus:border-primary-500"
                    )}
                    placeholder="Enter email address"
                  />
                  {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                  <input 
                    type="tel"
                    {...register("phone", { required: "Phone number is required" })}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:outline-none transition-all",
                      errors.phone ? "border-red-500 focus:ring-red-200" : "border-gray-200 focus:ring-primary-500 focus:border-primary-500"
                    )}
                    placeholder="Enter mobile number"
                  />
                  {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <User className="text-primary-500 w-6 h-6" /> Passenger Details
              </h2>

              {Array.from({ length: passengersCount }).map((_, idx) => (
                <div key={idx} className={cn("pb-8 mb-8 border-gray-100", idx !== passengersCount - 1 ? "border-b" : "")}>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-primary-100 text-primary-700 text-xs font-bold px-2 py-1 rounded">Seat {seats[idx]}</span>
                    <h3 className="font-semibold text-gray-800">Passenger {idx + 1}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input 
                        type="text"
                        {...register(`passengers.${idx}.name`, { required: "Name is required" })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                      <input 
                        type="number"
                        {...register(`passengers.${idx}.age`, { required: true, min: 1 })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                        placeholder="Age"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                      <select 
                        {...register(`passengers.${idx}.gender`, { required: true })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white"
                      >
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Travel Insurance */}
            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <input 
                  type="checkbox" 
                  {...register("insurance")}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" 
                  defaultChecked
                />
                <div>
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    Add Travel Insurance
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Secure your trip for just ₹25 per passenger. Covers medical emergencies, trip cancellation, and baggage loss.
                  </p>
                </div>
              </div>
            </div>

          </form>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Journey Details</h3>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-gray-900">IntrCity SmartBus</span>
                <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">A/C Sleeper</div>
              </div>
              <p className="text-sm text-gray-500">Bangalore to Chennai</p>
              <div className="mt-4 flex justify-between text-sm">
                <div>
                  <p className="font-semibold text-gray-900">21:30</p>
                  <p className="text-gray-500 text-xs mt-1">24 Oct</p>
                </div>
                <div className="text-center text-gray-400">
                  <span className="text-xs">8h 30m</span>
                  <div className="border-t border-gray-300 w-16 my-1"></div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">06:00</p>
                  <p className="text-gray-500 text-xs mt-1">25 Oct</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Base Fare ({passengersCount} Passengers)</span>
                <span className="font-semibold text-gray-900">₹{899 * passengersCount}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-semibold text-gray-900">₹45</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Insurance</span>
                <span className="font-semibold text-gray-900">₹{25 * passengersCount}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900">Total Amount</span>
              <span className="text-2xl font-bold text-primary-600">₹{(899 * passengersCount) + 45 + (25 * passengersCount)}</span>
            </div>

            <button
              type="submit"
              form="passenger-form"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary-500/30 hover:-translate-y-1"
            >
              Proceed to Payment
            </button>
            
            <p className="text-xs text-gray-500 text-center mt-4 flex items-center justify-center gap-1">
              <Info className="w-3 h-3" /> By clicking, you agree to our Terms & Conditions
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
