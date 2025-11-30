import { MapPin, Brain, Clock, Users } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Planning",
      description: "Let our intelligent AI create personalized trip itineraries based on your preferences"
    },
    {
      icon: MapPin,
      title: "Discover Destinations",
      description: "Explore thousands of amazing destinations with detailed guides and recommendations"
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Plan your entire trip in minutes instead of hours with our smart automation"
    },
    {
      icon: Users,
      title: "Travel Together",
      description: "Collaborate with friends and family to create the perfect group travel plan"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <p className="text-xl text-gray-600">Everything you need for the perfect trip planning experience</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
