import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Users, 
  ChevronRight, 
  Home, 
  MessageCircle, 
  Wallet, 
  User, 
  Plus, 
  Share2, 
  Send,
  Mountain,
  Building2,
  Music,
  UtensilsCrossed,
  Heart,
  Baby,
  Plane,
  Clock,
  CreditCard,
  ArrowLeft,
  Star,
  Navigation,
  ChevronLeft,
  ChevronDown
} from 'lucide-react';

type Screen = 'onboarding' | 'home' | 'planning' | 'itinerary' | 'chat' | 'wallet';
type PlanningStep = 'basics' | 'preferences' | 'loading' | 'complete';

interface TripData {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: { adults: number; children: number };
  interests: string[];
  budget: 'budget' | 'mid-range' | 'luxury';
}

interface Trip {
  id: string;
  title: string;
  destination: string;
  dates: string;
  image: string;
  status: 'upcoming' | 'past';
}

interface ItineraryActivity {
  time: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  location: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [planningStep, setPlanningStep] = useState<PlanningStep>('basics');
  const [selectedTrip, setSelectedTrip] = useState<string>('1');
  const [selectedDay, setSelectedDay] = useState(1);
  const [chatMessages, setChatMessages] = useState([
    { type: 'ai', text: 'Hi! I\'m your AI travel assistant. How can I help you customize your trip?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [walletBalance] = useState(10000);

  const [tripData, setTripData] = useState<TripData>({
    destination: '',
    startDate: '',
    endDate: '',
    travelers: { adults: 2, children: 0 },
    interests: [],
    budget: 'mid-range'
  });

  const interests = [
    { id: 'adventure', label: 'Adventure', icon: Mountain, color: 'bg-green-100 text-green-800' },
    { id: 'heritage', label: 'Heritage', icon: Building2, color: 'bg-amber-100 text-amber-800' },
    { id: 'nightlife', label: 'Nightlife', icon: Music, color: 'bg-purple-100 text-purple-800' },
    { id: 'foodie', label: 'Foodie', icon: UtensilsCrossed, color: 'bg-red-100 text-red-800' },
    { id: 'relaxation', label: 'Relaxation', icon: Heart, color: 'bg-pink-100 text-pink-800' },
    { id: 'family', label: 'Family', icon: Baby, color: 'bg-blue-100 text-blue-800' }
  ];

  const mockTrips: Trip[] = [
    {
      id: '1',
      title: '5-Day Adventure in Rishikesh',
      destination: 'Rishikesh',
      dates: 'Dec 15-19, 2024',
      image: 'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg',
      status: 'upcoming'
    },
    {
      id: '2',
      title: 'Weekend in Manali',
      destination: 'Manali',
      dates: 'Nov 8-10, 2024',
      image: 'https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg',
      status: 'past'
    }
  ];

  const destinations = [
    'Weekend in Manali',
    'Heritage Tour of Jaipur',
    'Beach Paradise in Goa',
    'Mountain Retreat in Shimla',
    'Cultural Delhi Experience',
    'Backwaters of Kerala'
  ];

  const mockItinerary: { [key: number]: ItineraryActivity[] } = {
    1: [
      {
        time: '09:00 AM',
        title: 'Arrival in Rishikesh',
        description: 'Check into riverside accommodation and freshen up',
        icon: Home,
        location: 'Hotel Ganga Kinare'
      },
      {
        time: '02:00 PM',
        title: 'River Rafting on the Ganges',
        description: 'Thrilling white water rafting experience with professional guides',
        icon: Mountain,
        location: 'Brahmapuri to Rishikesh'
      },
      {
        time: '06:00 PM',
        title: 'Ganga Aarti at Triveni Ghat',
        description: 'Witness the mesmerizing evening prayer ceremony',
        icon: Heart,
        location: 'Triveni Ghat'
      }
    ],
    2: [
      {
        time: '06:00 AM',
        title: 'Sunrise Yoga Session',
        description: 'Morning yoga by the Ganges with experienced instructor',
        icon: Heart,
        location: 'Parmarth Niketan Ashram'
      },
      {
        time: '10:00 AM',
        title: 'Beatles Ashram Visit',
        description: 'Explore the abandoned ashram with colorful graffiti art',
        icon: Building2,
        location: 'Chaurasi Kutia'
      },
      {
        time: '03:00 PM',
        title: 'Bungee Jumping Adventure',
        description: 'Experience India\'s highest bungee jump at 83 meters',
        icon: Mountain,
        location: 'Jumpin Heights'
      }
    ]
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    const newMessages = [
      ...chatMessages,
      { type: 'user', text: chatInput },
      { type: 'ai', text: 'I understand you\'d like to modify your itinerary. Let me help you with that! What specific changes would you like to make?' }
    ];
    setChatMessages(newMessages);
    setChatInput('');
  };

  const renderOnboarding = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.3
      }}></div>
      
      <div className="relative z-10 text-center max-w-md">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Plane className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">TripCraft AI</h1>
        </div>
        
        <h2 className="text-2xl font-semibold text-white mb-4">
          Crafting Your Perfect Adventure with AI
        </h2>
        
        <p className="text-blue-100 text-lg mb-8 leading-relaxed">
          Get personalized, end-to-end itineraries tailored to your budget and interests. 
          Plan less, explore more.
        </p>
        
        <button
          onClick={() => setCurrentScreen('home')}
          className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
  );

  const renderHome = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome, Alex!</h1>
        
        {/* Plan New Trip Card */}
        <div
          onClick={() => {
            setCurrentScreen('planning');
            setPlanningStep('basics');
          }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 mb-6 cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          <div className="flex items-center justify-between text-white">
            <div>
              <h2 className="text-xl font-semibold mb-2">Plan a New Trip</h2>
              <p className="text-blue-100">Create your perfect getaway</p>
            </div>
            <Plus className="w-8 h-8" />
          </div>
        </div>

        {/* My Trips Section */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">My Trips</h3>
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {mockTrips.map((trip) => (
              <div
                key={trip.id}
                onClick={() => {
                  setSelectedTrip(trip.id);
                  setCurrentScreen('itinerary');
                }}
                className="flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 w-72"
              >
                <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500 relative overflow-hidden">
                  <img 
                    src={trip.image}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900">{trip.title}</h4>
                  <p className="text-gray-600 text-sm">{trip.dates}</p>
                  <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${
                    trip.status === 'upcoming' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {trip.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Destinations */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Explore Destinations</h3>
          <div className="grid grid-cols-2 gap-4">
            {destinations.map((destination, index) => (
              <div
                key={destination}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-lg mb-3 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-medium text-gray-900 text-sm">{destination}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: 'Home', screen: 'home' as Screen },
            { icon: MapPin, label: 'Trips', screen: 'itinerary' as Screen },
            { icon: MessageCircle, label: 'AI Chat', screen: 'chat' as Screen },
            { icon: Wallet, label: 'Wallet', screen: 'wallet' as Screen },
            { icon: User, label: 'Profile', screen: 'home' as Screen }
          ].map(({ icon: Icon, label, screen }) => (
            <button
              key={label}
              onClick={() => setCurrentScreen(screen)}
              className={`flex flex-col items-center p-2 ${
                currentScreen === screen ? 'text-blue-600' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPlanningFlow = () => {
    if (planningStep === 'loading') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-6">
          <div className="text-center text-white">
            <div className="w-20 h-20 mx-auto mb-8 relative">
              <div className="absolute inset-0 border-4 border-white/30 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              <Plane className="w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Creating Your Perfect Journey</h2>
            <p className="text-blue-100">Our AI is crafting your personalized itinerary...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center mb-6">
            <button
              onClick={() => {
                if (planningStep === 'basics') {
                  setCurrentScreen('home');
                } else {
                  setPlanningStep('basics');
                }
              }}
              className="mr-4 p-2 hover:bg-gray-100 rounded-full"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <div className="flex space-x-2">
                <div className={`h-2 flex-1 rounded-full ${planningStep === 'basics' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                <div className={`h-2 flex-1 rounded-full ${planningStep === 'preferences' ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
              </div>
            </div>
          </div>

          {planningStep === 'basics' && (
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Where and When?</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={tripData.destination}
                      onChange={(e) => setTripData({ ...tripData, destination: e.target.value })}
                      placeholder="Where do you want to go?"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        value={tripData.startDate}
                        onChange={(e) => setTripData({ ...tripData, startDate: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        value={tripData.endDate}
                        onChange={(e) => setTripData({ ...tripData, endDate: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Travelers</label>
                  <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium">Adults</div>
                        <div className="text-sm text-gray-500">Age 18+</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setTripData({
                          ...tripData,
                          travelers: { ...tripData.travelers, adults: Math.max(1, tripData.travelers.adults - 1) }
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{tripData.travelers.adults}</span>
                      <button
                        onClick={() => setTripData({
                          ...tripData,
                          travelers: { ...tripData.travelers, adults: tripData.travelers.adults + 1 }
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4 mt-3">
                    <div className="flex items-center">
                      <Baby className="w-5 h-5 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium">Children</div>
                        <div className="text-sm text-gray-500">Under 18</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setTripData({
                          ...tripData,
                          travelers: { ...tripData.travelers, children: Math.max(0, tripData.travelers.children - 1) }
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{tripData.travelers.children}</span>
                      <button
                        onClick={() => setTripData({
                          ...tripData,
                          travelers: { ...tripData.travelers, children: tripData.travelers.children + 1 }
                        })}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setPlanningStep('preferences')}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {planningStep === 'preferences' && (
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Customize Your Vibe</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Interests</label>
                  <div className="grid grid-cols-2 gap-3">
                    {interests.map((interest) => {
                      const Icon = interest.icon;
                      const isSelected = tripData.interests.includes(interest.id);
                      return (
                        <button
                          key={interest.id}
                          onClick={() => {
                            const newInterests = isSelected
                              ? tripData.interests.filter(i => i !== interest.id)
                              : [...tripData.interests, interest.id];
                            setTripData({ ...tripData, interests: newInterests });
                          }}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                            isSelected 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <Icon className={`w-6 h-6 mx-auto mb-2 ${
                            isSelected ? 'text-blue-600' : 'text-gray-400'
                          }`} />
                          <div className={`text-sm font-medium ${
                            isSelected ? 'text-blue-600' : 'text-gray-700'
                          }`}>
                            {interest.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Budget</label>
                  <div className="space-y-3">
                    {[
                      { id: 'budget', label: 'Budget', symbol: '$', description: 'Cost-effective options' },
                      { id: 'mid-range', label: 'Mid-Range', symbol: '$$', description: 'Balanced comfort and cost' },
                      { id: 'luxury', label: 'Luxury', symbol: '$$$', description: 'Premium experiences' }
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setTripData({ ...tripData, budget: option.id as any })}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          tripData.budget === option.id 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className={`font-medium ${
                              tripData.budget === option.id ? 'text-blue-600' : 'text-gray-900'
                            }`}>
                              {option.label} {option.symbol}
                            </div>
                            <div className="text-sm text-gray-500">{option.description}</div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 ${
                            tripData.budget === option.id 
                              ? 'border-blue-500 bg-blue-500' 
                              : 'border-gray-300'
                          }`}>
                            {tripData.budget === option.id && (
                              <div className="w-full h-full bg-white rounded-full scale-50"></div>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setPlanningStep('loading');
                    setTimeout(() => {
                      setCurrentScreen('itinerary');
                      setPlanningStep('complete');
                    }, 3000);
                  }}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200"
                >
                  Generate Itinerary
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderItinerary = () => {
    const currentTrip = mockTrips.find(trip => trip.id === selectedTrip);
    const totalDays = 5; // Mock data

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-white shadow-sm">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setCurrentScreen('home')}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {currentTrip?.title || '5-Day Adventure in Rishikesh'}
            </h1>
            
            <div className="flex items-center text-gray-600 mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{currentTrip?.dates || 'Dec 15-19, 2024'}</span>
            </div>

            {/* Day Tabs */}
            <div className="flex space-x-2 overflow-x-auto">
              {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedDay === day
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Day {day}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {mockItinerary[selectedDay]?.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{activity.title}</h3>
                        <span className="text-sm text-gray-500 font-medium">{activity.time}</span>
                      </div>
                      <p className="text-gray-600 mb-3">{activity.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>{activity.location}</span>
                        </div>
                        <button className="flex items-center text-blue-600 text-sm font-medium hover:text-blue-700">
                          <Navigation className="w-4 h-4 mr-1" />
                          View on map
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Action Button */}
        <button
          onClick={() => setShowPaymentModal(true)}
          className="fixed bottom-24 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
        >
          <CreditCard className="w-5 h-5" />
          <span className="font-semibold">Book Trip</span>
        </button>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2">
          <div className="flex justify-around items-center">
            {[
              { icon: Home, label: 'Home', screen: 'home' as Screen },
              { icon: MapPin, label: 'Trips', screen: 'itinerary' as Screen },
              { icon: MessageCircle, label: 'AI Chat', screen: 'chat' as Screen },
              { icon: Wallet, label: 'Wallet', screen: 'wallet' as Screen },
              { icon: User, label: 'Profile', screen: 'home' as Screen }
            ].map(({ icon: Icon, label, screen }) => (
              <button
                key={label}
                onClick={() => setCurrentScreen(screen)}
                className={`flex flex-col items-center p-2 ${
                  currentScreen === screen ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderChat = () => (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      <div className="bg-white shadow-sm p-6 flex items-center">
        <button
          onClick={() => setCurrentScreen('home')}
          className="mr-4 p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">AI Travel Assistant</h1>
          <p className="text-sm text-green-600">Online</p>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {chatMessages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-900 shadow-sm border border-gray-100'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-white border-t border-gray-200">
        <div className="mb-4 flex flex-wrap gap-2">
          {[
            'Find vegetarian restaurants',
            'Check weather forecast',
            'Suggest budget alternatives',
            'Add shopping time'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => setChatInput(prompt)}
              className="px-3 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors duration-200"
            >
              {prompt}
            </button>
          ))}
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors duration-200"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-2">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: 'Home', screen: 'home' as Screen },
            { icon: MapPin, label: 'Trips', screen: 'itinerary' as Screen },
            { icon: MessageCircle, label: 'AI Chat', screen: 'chat' as Screen },
            { icon: Wallet, label: 'Wallet', screen: 'wallet' as Screen },
            { icon: User, label: 'Profile', screen: 'home' as Screen }
          ].map(({ icon: Icon, label, screen }) => (
            <button
              key={label}
              onClick={() => setCurrentScreen(screen)}
              className={`flex flex-col items-center p-2 ${
                currentScreen === screen ? 'text-blue-600' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderWallet = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm p-6">
        <div className="flex items-center mb-6">
          <button
            onClick={() => setCurrentScreen('home')}
            className="mr-4 p-2 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Wallet</h1>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 mb-2">Current Balance</p>
              <h2 className="text-3xl font-bold">₹ {walletBalance.toLocaleString()}</h2>
            </div>
            <Wallet className="w-12 h-12 text-blue-200" />
          </div>
          <button className="bg-white/20 text-white px-6 py-3 rounded-full font-semibold mt-4 hover:bg-white/30 transition-colors duration-200">
            Add Money
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Transaction History */}
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {[
            { type: 'credit', amount: 5000, description: 'Added via UPI', date: '2 days ago' },
            { type: 'debit', amount: 25000, description: 'Paid for Goa Trip', date: '5 days ago' },
            { type: 'credit', amount: 2000, description: 'Refund - Cancelled booking', date: '1 week ago' }
          ].map((transaction, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'credit' ? (
                      <Plus className={`w-5 h-5 text-green-600`} />
                    ) : (
                      <CreditCard className={`w-5 h-5 text-red-600`} />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <span className={`font-semibold ${
                  transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'credit' ? '+' : '-'}₹ {transaction.amount.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Confirm & Pay</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  ✕
                </button>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>5-Day Rishikesh Package</span>
                    <span>₹ 35,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Activities & Tours</span>
                    <span>₹ 12,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Accommodation</span>
                    <span>₹ 15,000</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Taxes & Fees</span>
                    <span>₹ 3,000</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹ 65,000</span>
                  </div>
                </div>
              </div>

              {/* Payment Options */}
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Wallet className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900">Pay with Wallet</p>
                        <p className="text-sm text-gray-600">Balance: ₹ {walletBalance.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="text-red-600 text-sm font-medium">
                      {walletBalance < 65000 ? 'Insufficient Balance' : ''}
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <CreditCard className="w-6 h-6 text-gray-600" />
                    <p className="font-medium text-gray-900">Other Payment Methods</p>
                  </div>
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Cardholder Name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity duration-200">
                  Pay ₹ 65,000
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2">
        <div className="flex justify-around items-center">
          {[
            { icon: Home, label: 'Home', screen: 'home' as Screen },
            { icon: MapPin, label: 'Trips', screen: 'itinerary' as Screen },
            { icon: MessageCircle, label: 'AI Chat', screen: 'chat' as Screen },
            { icon: Wallet, label: 'Wallet', screen: 'wallet' as Screen },
            { icon: User, label: 'Profile', screen: 'home' as Screen }
          ].map(({ icon: Icon, label, screen }) => (
            <button
              key={label}
              onClick={() => setCurrentScreen(screen)}
              className={`flex flex-col items-center p-2 ${
                currentScreen === screen ? 'text-blue-600' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="app">
      {currentScreen === 'onboarding' && renderOnboarding()}
      {currentScreen === 'home' && renderHome()}
      {currentScreen === 'planning' && renderPlanningFlow()}
      {currentScreen === 'itinerary' && renderItinerary()}
      {currentScreen === 'chat' && renderChat()}
      {currentScreen === 'wallet' && renderWallet()}
    </div>
  );
}

export default App;