import React from 'react';
import { Library, Dumbbell, Coffee, FlaskRound as Flask, Wifi, Users } from 'lucide-react';

interface FacilityProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

const FacilityCard: React.FC<FacilityProps> = ({ title, description, icon, imageUrl }) => (
  <div className="bg-orange-500 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
    <div className="h-48 overflow-hidden">
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-6 ">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-blue-600">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const facilities = [
  {
    title: "Modern Library",
    description: "State-of-the-art library with extensive digital and physical resources, study spaces, and research materials.",
    icon: <Library size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Gym",
    description: "Comprehensive athletic facilities including gym, indoor courts, and professional training equipment.",
    icon: <Dumbbell size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Student Cafeteria",
    description: "Spacious dining area serving fresh, nutritious meals with various cuisine options.",
    icon: <Coffee size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Research Labs",
    description: "Advanced laboratories equipped with cutting-edge technology for scientific research and experiments.",
    icon: <Flask size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Wi-Fi Campus",
    description: "High-speed internet connectivity throughout the campus for seamless learning experience.",
    icon: <Wifi size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Student Commons",
    description: "Collaborative spaces designed for group studies, social interactions, and student activities.",
    icon: <Users size={24} />,
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

function Facilities() {
  return (
    <div className="min-h-screen bg-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our World-Class Facilities
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience excellence with our state-of-the-art facilities designed to enhance your learning journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <FacilityCard
              key={index}
              title={facility.title}
              description={facility.description}
              icon={facility.icon}
              imageUrl={facility.imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Facilities;