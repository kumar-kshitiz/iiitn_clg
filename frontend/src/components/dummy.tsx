import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import "../styles/navbar.css";
const MENU_ITEMS = [
    { 
        id: 1, 
        title: 'ABOUT US', 
        links: ['Act (PPP)', 'Statute', 'Institute Profile', 'Facilities', 'Annual Report', 'MoU'] 
      },
      { 
        id: 2, 
        title: 'GOVERNANCE', 
        categories: [
          {
            title: 'Committee',
            links: ['Board Of Governors', 'Financial Committee', 'Senate', 'Building Works Committee']
          },
          {
            title: 'Administration',
            links: ['Chairman', 'Director', 'Registrar', 'Staff']
          }
        ]
      },
      {
        id: 3,
        title: 'DEPARTMENT',
        categories: [
          {
            title: 'Basic Science',
            links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
          },
          {
            title: 'Computer Science',
            links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
          },
          {
            title: 'Electronics & Communication',
            links: ['About Department', 'BoS', 'Achievements', 'Research', 'Faculty', 'Staff', 'Projects', 'Laboratory', 'Events']
          },
          {
            title: 'Doctoral Programme',
            links: ['Overview (PhD)', 'Doctoral Programmer Features', 'Research Areas', 'Operational Details', 'Important Proformas', 'CheckLists', 'Contact Us']
          },
          {
            title: 'Programs',
            links: ['B. Tech', 'PG Diploma', 'PHD', 'M. Tech', 'Curriculum', 'Reports']
          }
        ]
      },
      {
        id: 4,
        title: 'ADMISSIONS',
        links: ['Undergraduate B.Tech', 'Postgraduate', 'UG Academic Rule Book', 'PG Academic Rule Book']
      },
      {
        id: 5,
        title: 'ALUMNI',
        links: ['Member Login', 'Members', 'About Us']
      },
      {
        id: 6,
        title: 'PLACEMENTS',
        path: '/placements',
        links: [
          'About Us',
          'Why Recruit from IIITN Nagpur?',
          'Placement Statistics',
          'For Companies',
          'For Students',
          'Contact T&P',
          'Internships'
        ]
      },
      {
        id: 7,
        title: 'STUDENTS',
        links: ['Activities', 'Achievements', 'Clinical Counselling', 'Scholarships', 'Hostel', 'Students Mess','Facilities', 'Download', 'Convocation 2023', 'Fees']
      },
      {
        id: 8,
        title: 'NIRF',
        links: ['NIRF 2025', 'NIRF 2024', 'NIRF 2023']
      },
      {
        id: 9,
        title: 'OTHERS',
        links: ['Consultancy', 'Institution Innovation Council', 'Official Documents', 'Electoral Literacy Club', 'Guess House', 'Press Release']
      }
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <Menu className="h-6 w-6 text-gray-700" />
              </button>
              <a href="/" className="ml-4 flex items-center space-x-2">
                <div className="text-xl font-bold text-gray-900">IIIT</div>
                <div className="text-sm text-gray-600">Nagpur</div>
              </a>
            </div>

            <div className="flex items-center">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-64 pl-10 pr-4 py-2 rounded-full text-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
              <a href="/login" className="ml-4 text-sm font-medium text-gray-700 hover:text-orange-600">Login</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex justify-between items-center py-6">
              <div className="text-2xl font-bold text-white">Menu</div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-md text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-8">
              <div className="space-y-2">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.title}
                    onMouseEnter={() => setActiveMenu(item.title)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      activeMenu === item.title
                        ? 'bg-orange-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                {activeMenu && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-medium text-white mb-6">{activeMenu}</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {MENU_ITEMS.find(item => item.title === activeMenu)?.links.map((link) => (
                        <a
                          key={link}
                          href={`/${link.toLowerCase().replace(/\s+/g, '-')}`}
                          className="text-gray-300 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-orange-600">
              <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
                <div className="text-white text-sm">© 2025 IIIT Nagpur. All rights reserved.</div>
                <div className="flex space-x-6">
                  <a href="#" className="text-white hover:text-orange-200">Contact</a>
                  <a href="#" className="text-white hover:text-orange-200">Directory</a>
                  <a href="#" className="text-white hover:text-orange-200">Emergency</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;