import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Shield, AlertCircle } from 'lucide-react';
import { cn } from '../utils/cn';

export default function SeatSelection() {
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Dummy seat layout (Lower Deck: 2+1 layout)
  const renderSeats = (type) => {
    const rows = 5;
    let seatMap = [];
    
    for (let i = 0; i < rows; i++) {
      let row = [];
      for (let j = 0; j < 3; j++) {
        const id = `${type}${i + 1}${['A', 'B', 'C'][j]}`;
        const isReserved = Math.random() > 0.7; // Randomly reserve seats
        const isSelected = selectedSeats.includes(id);
        
        row.push(
          <button
            key={id}
            disabled={isReserved}
            onClick={() => {
              if (isSelected) {
                setSelectedSeats(selectedSeats.filter(s => s !== id));
              } else if (selectedSeats.length < 6) {
                setSelectedSeats([...selectedSeats, id]);
              }
            }}
            className={cn(
              "w-12 h-16 rounded-t-xl rounded-b-md border-2 transition-all flex flex-col items-center justify-end pb-2 text-xs font-medium relative overflow-hidden",
              isReserved ? "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed" :
              isSelected ? "bg-primary-500 border-primary-600 text-white shadow-md" :
              "bg-white border-gray-300 text-gray-600 hover:border-primary-400"
            )}
          >
            {/* Pillow graphic */}
            <div className={cn(
              "absolute top-2 w-8 h-3 rounded-full opacity-50",
              isReserved ? "bg-gray-300" :
              isSelected ? "bg-primary-300" :
              "bg-gray-200"
            )} />
            {id}
          </button>
        );
      }
      seatMap.push(
        <div key={`row-${i}`} className="flex justify-between w-full mb-4">
          <div className="flex gap-3">
            {row[0]}
            {row[1]}
          </div>
          <div className="w-8"></div> {/* Aisle */}
          <div className="flex gap-3">
            {row[2]}
          </div>
        </div>
      );
    }
    return seatMap;
  };

  const ticketPrice = 899;
  const taxes = 45;
  const total = (ticketPrice * selectedSeats.length) + (selectedSeats.length > 0 ? taxes : 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Seat Layout */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Seats</h2>
            
            <div className="flex flex-wrap gap-6 mb-8 text-sm">
              <div className="flex items-center gap-2"><div className="w-5 h-5 rounded bg-white border-2 border-gray-300"></div> Available</div>
              <div className="flex items-center gap-2"><div className="w-5 h-5 rounded bg-primary-500 border-2 border-primary-600"></div> Selected</div>
              <div className="flex items-center gap-2"><div className="w-5 h-5 rounded bg-gray-200 border-2 border-gray-300"></div> Reserved</div>
            </div>

            <div className="flex justify-center">
              <div className="bg-gray-50 border-2 border-gray-200 rounded-3xl p-8 w-full max-w-sm relative">
                {/* Driver */}
                <div className="flex justify-end mb-12">
                  <div className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-gray-400 rounded-full"></div>
                  </div>
                </div>

                <h3 className="text-gray-500 text-sm font-semibold mb-4 border-b pb-2">Lower Deck</h3>
                {renderSeats('L')}

                <h3 className="text-gray-500 text-sm font-semibold mb-4 mt-8 border-b pb-2">Upper Deck (Sleeper)</h3>
                {renderSeats('U')}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary Sidebar */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Selected Seats</span>
                <span className="font-bold text-gray-900">
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Passengers</span>
                <span className="font-bold text-gray-900">{selectedSeats.length}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Base Fare</span>
                <span className="font-bold text-gray-900">₹{ticketPrice * selectedSeats.length}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-bold text-gray-900">₹{selectedSeats.length > 0 ? taxes : 0}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900">Total Amount</span>
              <span className="text-2xl font-bold text-primary-600">₹{total}</span>
            </div>

            <button
              disabled={selectedSeats.length === 0}
              onClick={() => navigate('/passenger-details')}
              className={cn(
                "w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2",
                selectedSeats.length > 0
                  ? "bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/30 hover:-translate-y-1"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              )}
            >
              Continue to Book <ChevronRight className="w-5 h-5" />
            </button>
            
            <div className="mt-6 bg-green-50 p-4 rounded-xl flex items-start gap-3">
              <Shield className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <p className="text-xs text-green-800">
                Your booking is protected by our Safe Travel Guarantee. Free cancellation up to 24 hours before departure.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
