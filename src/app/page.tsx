"use client";

import { useState } from "react";
import { 
  Scissors,
  Star,
  CheckCircle2,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MapPin,
  Phone,
  Flame,
  Droplets,
  Crosshair
} from "lucide-react";

export default function Home() {
  const [selectedService, setSelectedService] = useState<"standard" | "special" | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Pricing
  const price = selectedService === "standard" ? 30 : selectedService === "special" ? 45 : 0;

  // Calendar Helpers
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const calendarCells = [];
  for (let i = 0; i < firstDayOfMonth; i++) calendarCells.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarCells.push(i);

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      alert("Please select a date and time from the calendar.");
      return;
    }
    alert(`Booking confirmed for ${selectedDate.toDateString()} at ${selectedTime}!`);
  };

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Background Texture / Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950" />
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      {/* Modern Brutalist Navbar */}
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-xl px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-shrink-1">
            <div className="bg-amber-500 p-1.5 rounded-md">
              <Scissors className="w-5 h-5 text-neutral-950 flex-shrink-0 -rotate-90" />
            </div>
            <span className="font-black text-lg tracking-tighter uppercase text-white truncate">
              Premium<span className="text-amber-500">Cuts</span>
            </span>
          </div>

          <nav className="hidden sm:flex items-center gap-8 flex-shrink-0">
            <a href="#services" className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
              Services
            </a>
            <a href="#booking" className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">
              Book
            </a>
          </nav>

          <a href="#booking" className="px-5 py-2.5 rounded-md text-xs font-black bg-white text-neutral-950 hover:bg-neutral-200 transition-all flex items-center gap-2 uppercase tracking-wider">
            Book Now <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Edgy Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border-l-2 border-amber-500 bg-neutral-900 text-amber-500 text-[10px] font-black mb-8 tracking-widest uppercase">
          <Flame className="w-3.5 h-3.5" /> Est. 2026
        </div>
        
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-white max-w-4xl leading-[0.9] mb-8 uppercase">
          Fade. <br />
          <span className="text-neutral-500">Shave.</span> <br />
          <span className="text-amber-500">Conquer.</span>
        </h1>
        
        <p className="text-neutral-400 text-base sm:text-lg leading-relaxed mb-10 font-medium max-w-xl mx-auto">
          Sharp lines, classic techniques, and a modern edge. Book your seat at the city's most exclusive grooming lounge.
        </p>

        <a href="#booking" className="h-14 px-8 rounded-md bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black text-sm flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-widest shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)]">
          Secure Your Chair
        </a>
      </section>

      {/* Barbershop Highlights */}
      <section id="services" className="relative z-10 max-w-5xl mx-auto px-6 mb-24 w-full scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-neutral-800 bg-neutral-900/50 p-8 rounded-xl flex flex-col items-start hover:border-neutral-700 transition-colors">
            <Crosshair className="w-8 h-8 text-amber-500 mb-5" />
            <h3 className="font-black text-white text-xl tracking-tight mb-2 uppercase">Precision Cuts</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Every angle calculated. Every fade blended to perfection.
            </p>
          </div>
          <div className="border border-neutral-800 bg-neutral-900/50 p-8 rounded-xl flex flex-col items-start hover:border-neutral-700 transition-colors">
            <Droplets className="w-8 h-8 text-amber-500 mb-5" />
            <h3 className="font-black text-white text-xl tracking-tight mb-2 uppercase">Hot Towel Shave</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Traditional straight razor shaves with premium essential oils.
            </p>
          </div>
          <div className="border border-neutral-800 bg-neutral-900/50 p-8 rounded-xl flex flex-col items-start hover:border-neutral-700 transition-colors">
            <Star className="w-8 h-8 text-amber-500 mb-5" />
            <h3 className="font-black text-white text-xl tracking-tight mb-2 uppercase">The V.I.P. Vibe</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Complimentary drinks, curated music, and zero rush.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="relative z-10 max-w-4xl mx-auto px-6 mb-24 w-full scroll-mt-24">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
            Book Appointment
          </h2>
          <div className="h-[2px] flex-grow bg-neutral-800" />
        </div>

        <div className="border border-neutral-800 bg-neutral-900/80 p-6 md:p-10 rounded-2xl">
          <form onSubmit={handleBooking} className="space-y-12">
            
            {/* Step 1: Select Service */}
            <div>
              <h3 className="text-sm font-black text-amber-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
                01 // Select Service
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => setSelectedService("standard")}
                  className={`flex flex-col p-6 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedService === "standard"
                      ? "border-white bg-white/5"
                      : "border-neutral-800 hover:border-neutral-600 bg-neutral-950/50"
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-black tracking-tight text-lg text-white uppercase">Standard Cut</h4>
                    <span className="font-black text-amber-500 text-lg">$30</span>
                  </div>
                  <p className="text-sm text-neutral-400">Signature haircut, neck shave, and hot towel finish.</p>
                  {selectedService === "standard" && (
                    <div className="mt-5 text-[10px] uppercase font-black text-white flex items-center gap-1.5 bg-white/10 w-fit px-2 py-1 rounded-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                    </div>
                  )}
                </div>

                <div
                  onClick={() => setSelectedService("special")}
                  className={`flex flex-col p-6 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedService === "special"
                      ? "border-white bg-white/5"
                      : "border-neutral-800 hover:border-neutral-600 bg-neutral-950/50"
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-black tracking-tight text-lg text-white uppercase">The Works</h4>
                    <span className="font-black text-amber-500 text-lg">$45</span>
                  </div>
                  <p className="text-sm text-neutral-400">Haircut, beard sculpting, straight razor lineup & styling.</p>
                  {selectedService === "special" && (
                    <div className="mt-5 text-[10px] uppercase font-black text-white flex items-center gap-1.5 bg-white/10 w-fit px-2 py-1 rounded-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2: Date & Time Calendar */}
            <div>
              <h3 className="text-sm font-black text-amber-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
                02 // Date & Time
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Calendar Widget */}
                <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-xl">
                  <div className="flex justify-between items-center mb-6">
                    <button type="button" onClick={prevMonth} className="p-1 hover:text-white text-neutral-500 transition-colors">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="font-black text-sm uppercase tracking-widest text-white">
                      {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </div>
                    <button type="button" onClick={nextMonth} className="p-1 hover:text-white text-neutral-500 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 mb-3 text-center text-[10px] font-black text-neutral-600 uppercase tracking-widest">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => <div key={day}>{day}</div>)}
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1">
                    {calendarCells.map((day, idx) => {
                      if (!day) return <div key={idx} className="p-2" />;
                      
                      const thisDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                      const isPast = thisDate < new Date(new Date().setHours(0,0,0,0));
                      const isSelected = selectedDate?.toDateString() === thisDate.toDateString();

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isPast}
                          onClick={() => setSelectedDate(thisDate)}
                          className={`
                            aspect-square flex items-center justify-center rounded-md text-xs font-bold transition-all
                            ${isPast ? 'text-neutral-800 cursor-not-allowed' : 'hover:bg-neutral-800 text-neutral-300'}
                            ${isSelected ? 'bg-white text-neutral-950 hover:bg-neutral-200' : ''}
                          `}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Selection */}
                <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-xl flex flex-col">
                  <div className="flex items-center gap-2 mb-6 text-xs font-black uppercase tracking-widest text-neutral-400">
                    <CalendarIcon className="w-4 h-4 text-amber-500" /> Slots
                  </div>
                  
                  {!selectedDate ? (
                    <div className="flex-grow flex flex-col items-center justify-center text-center text-neutral-600 p-4">
                      <p className="text-xs font-bold uppercase tracking-widest">Select a Date First</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {timeSlots.map(time => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`
                            py-3 px-2 rounded-md text-xs font-black tracking-widest transition-all border
                            ${selectedTime === time 
                              ? 'bg-amber-500 border-amber-500 text-neutral-950' 
                              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white'}
                          `}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Summary Box */}
            <div className={`transition-all duration-500 overflow-hidden ${selectedService ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-xl">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Service</span>
                  <span className="text-sm font-black text-white">{selectedService === "standard" ? "Standard Cut" : "The Works"}</span>
                </div>
                {selectedDate && selectedTime && (
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Time</span>
                    <span className="text-sm font-black text-amber-500">{selectedDate.toLocaleDateString()} @ {selectedTime}</span>
                  </div>
                )}
                
                <div className="h-px bg-neutral-800 my-4" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-black uppercase tracking-widest text-white">Total</span>
                  <span className="text-2xl font-black text-white">${price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Payment</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Pay at Shop</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedService || !selectedDate || !selectedTime}
              className="w-full py-5 rounded-xl text-sm font-black bg-white text-neutral-950 hover:bg-neutral-200 transition-all active:scale-[0.98] uppercase tracking-widest disabled:opacity-20 disabled:cursor-not-allowed"
            >
              {(!selectedService || !selectedDate || !selectedTime) 
                ? "Complete Steps"
                : "Confirm Appointment"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer & Contact */}
      <footer className="border-t border-neutral-800 bg-neutral-950 relative z-10">
        <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Scissors className="w-5 h-5 text-amber-500 -rotate-90" />
              <span className="font-black text-lg tracking-tighter uppercase text-white">
                Premium<span className="text-amber-500">Cuts</span>
              </span>
            </div>
            <p className="text-sm text-neutral-400 max-w-xs font-medium leading-relaxed">
              Elevating the standard of men's grooming. Walk in a man, walk out a gentleman.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end justify-center space-y-4">
            <div className="flex items-center gap-3 text-neutral-300">
              <Phone className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-bold tracking-widest uppercase">0912 345 6789</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-300">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-bold tracking-widest uppercase">123 Grooming Ave, District</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-neutral-900 py-6 text-center">
          <p className="text-[10px] text-neutral-600 tracking-widest font-bold uppercase">
            © {new Date().getFullYear()} Premium Cuts. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
