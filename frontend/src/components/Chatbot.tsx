import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { getTickets, createBooking } from '../lib/api';

interface ChatMessage {
  type: 'user' | 'bot';
  text: string;
}

interface BookingState {
  ticketTypeId?: string;
  quantity?: number;
  date?: string;
  timeslot?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { type: 'bot', text: 'Hello! I can help you book tickets for the museum. What would you like to do?' },
  ]);
  const [input, setInput] = useState('');
  const [tickets, setTickets] = useState<any[]>([]);
  const [bookingState, setBookingState] = useState<BookingState>({});
  const [currentStep, setCurrentStep] = useState<'greeting' | 'ticketType' | 'quantity' | 'date' | 'timeslot' | 'name' | 'email' | 'phone' | 'confirm'>('greeting');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadTickets();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadTickets = async () => {
    try {
      const response = await getTickets();
      setTickets(response.data);
      return response.data;
    } catch (error) {
      console.error('Failed to load tickets:', error);
      return [];
    }
  };

  const addMessage = (text: string, type: 'user' | 'bot' = 'bot') => {
    setMessages(prev => [...prev, { type, text }]);
  };

  const handleUserMessage = async (userText: string) => {
    addMessage(userText, 'user');
    const lowerText = userText.toLowerCase();

    // Process based on current step
    switch (currentStep) {
      case 'greeting':
        if (lowerText.includes('book') || lowerText.includes('ticket')) {
          let availableTickets = tickets;
          if (tickets.length === 0) {
            addMessage('Loading ticket options... Please wait a moment.');
            availableTickets = await loadTickets();
            setTickets(availableTickets);
          }
          
          if (availableTickets.length > 0) {
            setCurrentStep('ticketType');
            const ticketList = availableTickets.map((t, i) => `${i + 1}. ${t.title} - ₹${t.price}`).join('\n');
            addMessage(`Great! Let's book your tickets. Here are the available options:\n${ticketList}\n\nWhich ticket type would you like? (Enter the number or name)`);
          } else {
            addMessage('Sorry, I could not load ticket options. Please try again later.');
          }
        } else {
          addMessage('I can help you book museum tickets. Would you like to book tickets?');
        }
        break;

      case 'ticketType':
        const selectedTicket = tickets.find((t, i) => 
          lowerText.includes((i + 1).toString()) || 
          lowerText.includes(t.title.toLowerCase()) ||
          lowerText.includes(t.slug)
        );
        if (selectedTicket) {
          setBookingState({ ...bookingState, ticketTypeId: selectedTicket.id });
          setCurrentStep('quantity');
          addMessage(`Perfect! You selected ${selectedTicket.title}. How many tickets would you like?`);
        } else {
          addMessage('Please select a valid ticket type. You can enter the number or name.');
        }
        break;

      case 'quantity':
        const qty = parseInt(userText);
        if (qty && qty > 0 && qty <= 10) {
          setBookingState({ ...bookingState, quantity: qty });
          setCurrentStep('date');
          addMessage(`Got it! ${qty} ticket(s). What date would you like to visit? (Format: YYYY-MM-DD, e.g., 2024-12-25)`);
        } else {
          addMessage('Please enter a valid number between 1 and 10.');
        }
        break;

      case 'date':
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (dateRegex.test(userText)) {
          const selectedDate = new Date(userText);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (selectedDate >= today) {
            setBookingState({ ...bookingState, date: userText });
            setCurrentStep('timeslot');
            addMessage(`Great! Date set to ${userText}. What time slot would you prefer?\nAvailable slots: 10:00 AM, 11:00 AM, 12:00 PM, 2:00 PM, 3:00 PM, 4:00 PM, 5:00 PM`);
          } else {
            addMessage('Please select a date from today onwards.');
          }
        } else {
          addMessage('Please enter the date in YYYY-MM-DD format (e.g., 2024-12-25).');
        }
        break;

      case 'timeslot':
        const timeslots = ['10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
        const selectedSlot = timeslots.find(slot => lowerText.includes(slot.toLowerCase().replace(' ', '')));
        if (selectedSlot) {
          setBookingState({ ...bookingState, timeslot: selectedSlot });
          setCurrentStep('name');
          addMessage(`Time slot ${selectedSlot} selected! What's your full name?`);
        } else {
          addMessage('Please select a valid time slot from the list.');
        }
        break;

      case 'name':
        if (userText.trim().length >= 2) {
          setBookingState({ ...bookingState, name: userText.trim() });
          setCurrentStep('email');
          addMessage(`Nice to meet you, ${userText.trim()}! What's your email address?`);
        } else {
          addMessage('Please enter a valid name.');
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(userText)) {
          setBookingState({ ...bookingState, email: userText.trim() });
          setCurrentStep('phone');
          addMessage(`Email registered! What's your phone number?`);
        } else {
          addMessage('Please enter a valid email address.');
        }
        break;

      case 'phone':
        if (userText.trim().length >= 10) {
          setBookingState({ ...bookingState, phone: userText.trim() });
          setCurrentStep('confirm');
          const ticket = tickets.find(t => t.id === bookingState.ticketTypeId) || 
                        (tickets.length > 0 ? tickets[0] : null);
          addMessage(`Perfect! Here's your booking summary:\n\nTicket: ${ticket?.title || 'Selected Ticket'}\nQuantity: ${bookingState.quantity}\nDate: ${bookingState.date}\nTime: ${bookingState.timeslot}\nName: ${bookingState.name}\nEmail: ${bookingState.email}\nPhone: ${bookingState.phone}\n\nWould you like to confirm and proceed to payment? (yes/no)`);
        } else {
          addMessage('Please enter a valid phone number (at least 10 digits).');
        }
        break;

      case 'confirm':
        if (lowerText.includes('yes') || lowerText.includes('confirm') || lowerText.includes('proceed')) {
          addMessage('Creating your booking...');
          try {
            // Ensure all required fields are present
            if (!bookingState.ticketTypeId || !bookingState.quantity || !bookingState.date || 
                !bookingState.timeslot || !bookingState.name || !bookingState.email || !bookingState.phone) {
              addMessage('Sorry, some booking information is missing. Let\'s start over.');
              setCurrentStep('greeting');
              setBookingState({});
              return;
            }
            
            const response = await createBooking({
              ...bookingState,
              quantity: bookingState.quantity!,
            });
            addMessage('Booking created successfully! Redirecting to payment...');
            setTimeout(() => {
              navigate(`/payment/${response.data.id}`);
              setIsOpen(false);
            }, 1500);
          } catch (error: any) {
            addMessage(`Sorry, there was an error: ${error.response?.data?.error || 'Failed to create booking'}`);
            setCurrentStep('greeting');
            setBookingState({});
          }
        } else {
          addMessage('Booking cancelled. Would you like to start over?');
          setCurrentStep('greeting');
          setBookingState({});
        }
        break;
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleUserMessage(input);
    setInput('');
  };

  return (
    <>
      {/* Enhanced Chatbot Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="fixed bottom-6 right-6 bg-gradient-to-br from-teal to-teal-600 text-white w-16 h-16 rounded-full shadow-2xl hover:shadow-teal/50 transition-all flex items-center justify-center text-2xl z-50 border-4 border-white/20 hover:border-gold/50 animate-bounce-subtle"
          >
            <MessageCircle size={28} />
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Enhanced Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-2 md:right-6 w-[calc(100vw-1rem)] md:w-96 h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border-4 border-teal overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-teal to-teal-600 text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Museum Assistant</h3>
                  <p className="text-xs text-teal-100">We're here to help!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gold transition-colors p-1 rounded-full hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg shadow-md ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-br from-maroon to-maroon-700 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal transition-all"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-br from-teal to-teal-600 text-white px-6 py-3 rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all shadow-lg flex items-center gap-2"
                >
                  <Send size={18} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
